/* Fichier fabriqué par outils/tele.mjs, ne pas modifier. MQTT.js et qrcode-generator : licence MIT. */
window.TELE=true;window.globalThis=window;
if(!window.queueMicrotask)window.queueMicrotask=function(f){Promise.resolve().then(f)};
if(!window.AbortController){window.AbortSignal=function(){this.aborted=false;this.f=[]};AbortSignal.prototype={constructor:AbortSignal,addEventListener:function(e,f){this.f.push(f)},removeEventListener:function(e,f){this.f=this.f.filter(function(x){return x!==f})},dispatchEvent:function(){}};
window.AbortController=function(){this.signal=new AbortSignal()};AbortController.prototype.abort=function(){var s=this.signal;if(s.aborted)return;s.aborted=true;s.f.forEach(function(f){f.call(s,{type:'abort',target:s})})}}
if(!Object.fromEntries)Object.fromEntries=function(L){var o={};Array.from(L).forEach(function(x){o[x[0]]=x[1]});return o};
if(!Array.prototype.flat)Array.prototype.flat=function(){return [].concat.apply([],this)};
if(!Array.prototype.flatMap)Array.prototype.flatMap=function(g){return [].concat.apply([],this.map(g))};
(()=>{var Un=Object.defineProperty;var Ln=e=>{throw TypeError(e)};var pa=(e,i,t)=>i in e?Un(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var ga=(e,i)=>{for(var t in i)Un(e,t,{get:i[t],enumerable:!0})};var De=(e,i,t)=>pa(e,typeof i!="symbol"?i+"":i,t),Ur=(e,i,t)=>i.has(e)||Ln("Cannot "+t);var C=(e,i,t)=>(Ur(e,i,"read from private field"),t?t.call(e):i.get(e)),Oe=(e,i,t)=>i.has(e)?Ln("Cannot add the same private member more than once"):i instanceof WeakSet?i.add(e):i.set(e,t),Se=(e,i,t,l)=>(Ur(e,i,"write to private field"),l?l.call(e,t):i.set(e,t),t),Ee=(e,i,t)=>(Ur(e,i,"access private method"),t);var hr=(e,i,t,l)=>({set _(c){Se(e,i,c,t)},get _(){return C(e,i,l)}});var Bn={};ga(Bn,{default:()=>Pn});var wn=Object.defineProperty,ba=Object.getOwnPropertyDescriptor,ma=Object.getOwnPropertyNames,ya=Object.prototype.hasOwnProperty,Ye=(e,i)=>()=>(e&&(i=e(e=0)),i),be=(e,i)=>()=>(i||e((i={exports:{}}).exports,i),i.exports),Ht=(e,i)=>{for(var t in i)wn(e,t,{get:i[t],enumerable:!0})},wa=(e,i,t,l)=>{if(i&&typeof i=="object"||typeof i=="function")for(let c of ma(i))!ya.call(e,c)&&c!==t&&wn(e,c,{get:()=>i[c],enumerable:!(l=ba(i,c))||l.enumerable});return e},xe=e=>wa(wn({},"__esModule",{value:!0}),e),he=Ye(()=>{}),Ce={};Ht(Ce,{_debugEnd:()=>Ri,_debugProcess:()=>ki,_events:()=>qi,_eventsCount:()=>Hi,_exiting:()=>di,_fatalExceptions:()=>Ai,_getActiveHandles:()=>Po,_getActiveRequests:()=>Co,_kill:()=>bi,_linkedBinding:()=>Ro,_maxListeners:()=>$i,_preload_modules:()=>Fi,_rawDebug:()=>ui,_startProfilerIdleNotifier:()=>Oi,_stopProfilerIdleNotifier:()=>Ci,_tickCallback:()=>Ti,abort:()=>Mi,addListener:()=>Vi,allowedNodeEnvironmentFlags:()=>Ei,arch:()=>Jr,argv:()=>ei,argv0:()=>Di,assert:()=>Bo,binding:()=>oi,chdir:()=>li,config:()=>pi,cpuUsage:()=>nr,cwd:()=>ai,debugPort:()=>ji,default:()=>_n,dlopen:()=>Oo,domain:()=>fi,emit:()=>Gi,emitWarning:()=>ni,env:()=>Xr,execArgv:()=>ti,execPath:()=>Ni,exit:()=>vi,features:()=>Si,hasUncaughtExceptionCaptureCallback:()=>xo,hrtime:()=>br,kill:()=>wi,listeners:()=>Uo,memoryUsage:()=>yi,moduleLoadList:()=>ci,nextTick:()=>To,off:()=>Ki,on:()=>ft,once:()=>zi,openStdin:()=>_i,pid:()=>Ui,platform:()=>Zr,ppid:()=>Li,prependListener:()=>Ji,prependOnceListener:()=>Zi,reallyExit:()=>gi,release:()=>hi,removeAllListeners:()=>Qi,removeListener:()=>Yi,resourceUsage:()=>mi,setSourceMapsEnabled:()=>Wi,setUncaughtExceptionCaptureCallback:()=>Ii,stderr:()=>Bi,stdin:()=>xi,stdout:()=>Pi,title:()=>Gr,umask:()=>si,uptime:()=>Mo,version:()=>ri,versions:()=>ii});function vn(e){throw new Error("Node.js process "+e+" is not supported by JSPM core outside of Node.js")}function va(){!Wt||!Dt||(Wt=!1,Dt.length?ht=Dt.concat(ht):ar=-1,ht.length&&Io())}function Io(){if(!Wt){var e=setTimeout(va,0);Wt=!0;for(var i=ht.length;i;){for(Dt=ht,ht=[];++ar<i;)Dt&&Dt[ar].run();ar=-1,i=ht.length}Dt=null,Wt=!1,clearTimeout(e)}}function To(e){var i=new Array(arguments.length-1);if(arguments.length>1)for(var t=1;t<arguments.length;t++)i[t-1]=arguments[t];ht.push(new ko(e,i)),ht.length===1&&!Wt&&setTimeout(Io,0)}function ko(e,i){this.fun=e,this.array=i}function Je(){}function Ro(e){vn("_linkedBinding")}function Oo(e){vn("dlopen")}function Co(){return[]}function Po(){return[]}function Bo(e,i){if(!e)throw new Error(i||"assertion error")}function xo(){return!1}function Mo(){return bt.now()/1e3}function br(e){var i=Math.floor((Date.now()-bt.now())*.001),t=bt.now()*.001,l=Math.floor(t)+i,c=Math.floor(t%1*1e9);return e&&(l=l-e[0],c=c-e[1],c<0&&(l--,c+=mr)),[l,c]}function ft(){return _n}function Uo(e){return[]}var ht,Wt,Dt,ar,Gr,Jr,Zr,Xr,ei,ti,ri,ii,ni,oi,si,ai,li,hi,ui,ci,fi,di,pi,gi,bi,nr,mi,yi,wi,vi,_i,Ei,Si,Ai,Ii,Ti,ki,Ri,Oi,Ci,Pi,Bi,xi,Mi,Ui,Li,Ni,ji,Di,Fi,Wi,bt,Lr,mr,$i,qi,Hi,Vi,zi,Ki,Yi,Qi,Gi,Ji,Zi,_n,_a=Ye(()=>{he(),ce(),ue(),ht=[],Wt=!1,ar=-1,ko.prototype.run=function(){this.fun.apply(null,this.array)},Gr="browser",Jr="x64",Zr="browser",Xr={PATH:"/usr/bin",LANG:navigator.language+".UTF-8",PWD:"/",HOME:"/home",TMP:"/tmp"},ei=["/usr/bin/node"],ti=[],ri="v16.8.0",ii={},ni=function(e,i){console.warn((i?i+": ":"")+e)},oi=function(e){vn("binding")},si=function(e){return 0},ai=function(){return"/"},li=function(e){},hi={name:"node",sourceUrl:"",headersUrl:"",libUrl:""},ui=Je,ci=[],fi={},di=!1,pi={},gi=Je,bi=Je,nr=function(){return{}},mi=nr,yi=nr,wi=Je,vi=Je,_i=Je,Ei={},Si={inspector:!1,debug:!1,uv:!1,ipv6:!1,tls_alpn:!1,tls_sni:!1,tls_ocsp:!1,tls:!1,cached_builtins:!0},Ai=Je,Ii=Je,Ti=Je,ki=Je,Ri=Je,Oi=Je,Ci=Je,Pi=void 0,Bi=void 0,xi=void 0,Mi=Je,Ui=2,Li=1,Ni="/bin/usr/node",ji=9229,Di="node",Fi=[],Wi=Je,bt={now:typeof performance<"u"?performance.now.bind(performance):void 0,timing:typeof performance<"u"?performance.timing:void 0},bt.now===void 0&&(Lr=Date.now(),bt.timing&&bt.timing.navigationStart&&(Lr=bt.timing.navigationStart),bt.now=()=>Date.now()-Lr),mr=1e9,br.bigint=function(e){var i=br(e);return typeof BigInt>"u"?i[0]*mr+i[1]:BigInt(i[0]*mr)+BigInt(i[1])},$i=10,qi={},Hi=0,Vi=ft,zi=ft,Ki=ft,Yi=ft,Qi=ft,Gi=Je,Ji=ft,Zi=ft,_n={version:ri,versions:ii,arch:Jr,platform:Zr,release:hi,_rawDebug:ui,moduleLoadList:ci,binding:oi,_linkedBinding:Ro,_events:qi,_eventsCount:Hi,_maxListeners:$i,on:ft,addListener:Vi,once:zi,off:Ki,removeListener:Yi,removeAllListeners:Qi,emit:Gi,prependListener:Ji,prependOnceListener:Zi,listeners:Uo,domain:fi,_exiting:di,config:pi,dlopen:Oo,uptime:Mo,_getActiveRequests:Co,_getActiveHandles:Po,reallyExit:gi,_kill:bi,cpuUsage:nr,resourceUsage:mi,memoryUsage:yi,kill:wi,exit:vi,openStdin:_i,allowedNodeEnvironmentFlags:Ei,assert:Bo,features:Si,_fatalExceptions:Ai,setUncaughtExceptionCaptureCallback:Ii,hasUncaughtExceptionCaptureCallback:xo,emitWarning:ni,nextTick:To,_tickCallback:Ti,_debugProcess:ki,_debugEnd:Ri,_startProfilerIdleNotifier:Oi,_stopProfilerIdleNotifier:Ci,stdout:Pi,stdin:xi,stderr:Bi,abort:Mi,umask:si,chdir:li,cwd:ai,env:Xr,title:Gr,argv:ei,execArgv:ti,pid:Ui,ppid:Li,execPath:Ni,debugPort:ji,hrtime:br,argv0:Di,_preload_modules:Fi,setSourceMapsEnabled:Wi}}),ue=Ye(()=>{_a()}),Qe={};Ht(Qe,{Buffer:()=>Ar,INSPECT_MAX_BYTES:()=>Lo,default:()=>dt,kMaxLength:()=>No});function Ea(){if(Xi)return Qt;Xi=!0,Qt.byteLength=s,Qt.toByteArray=a,Qt.fromByteArray=g;for(var e=[],i=[],t=typeof Uint8Array<"u"?Uint8Array:Array,l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",c=0,n=l.length;c<n;++c)e[c]=l[c],i[l.charCodeAt(c)]=c;i[45]=62,i[95]=63;function r(b){var m=b.length;if(m%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var y=b.indexOf("=");y===-1&&(y=m);var T=y===m?0:4-y%4;return[y,T]}function s(b){var m=r(b),y=m[0],T=m[1];return(y+T)*3/4-T}function o(b,m,y){return(m+y)*3/4-y}function a(b){var m,y=r(b),T=y[0],B=y[1],k=new t(o(b,T,B)),v=0,M=B>0?T-4:T,$;for($=0;$<M;$+=4)m=i[b.charCodeAt($)]<<18|i[b.charCodeAt($+1)]<<12|i[b.charCodeAt($+2)]<<6|i[b.charCodeAt($+3)],k[v++]=m>>16&255,k[v++]=m>>8&255,k[v++]=m&255;return B===2&&(m=i[b.charCodeAt($)]<<2|i[b.charCodeAt($+1)]>>4,k[v++]=m&255),B===1&&(m=i[b.charCodeAt($)]<<10|i[b.charCodeAt($+1)]<<4|i[b.charCodeAt($+2)]>>2,k[v++]=m>>8&255,k[v++]=m&255),k}function f(b){return e[b>>18&63]+e[b>>12&63]+e[b>>6&63]+e[b&63]}function p(b,m,y){for(var T,B=[],k=m;k<y;k+=3)T=(b[k]<<16&16711680)+(b[k+1]<<8&65280)+(b[k+2]&255),B.push(f(T));return B.join("")}function g(b){for(var m,y=b.length,T=y%3,B=[],k=16383,v=0,M=y-T;v<M;v+=k)B.push(p(b,v,v+k>M?M:v+k));return T===1?(m=b[y-1],B.push(e[m>>2]+e[m<<4&63]+"==")):T===2&&(m=(b[y-2]<<8)+b[y-1],B.push(e[m>>10]+e[m>>4&63]+e[m<<2&63]+"=")),B.join("")}return Qt}function Sa(){return en?or:(en=!0,or.read=function(e,i,t,l,c){var n,r,s=c*8-l-1,o=(1<<s)-1,a=o>>1,f=-7,p=t?c-1:0,g=t?-1:1,b=e[i+p];for(p+=g,n=b&(1<<-f)-1,b>>=-f,f+=s;f>0;n=n*256+e[i+p],p+=g,f-=8);for(r=n&(1<<-f)-1,n>>=-f,f+=l;f>0;r=r*256+e[i+p],p+=g,f-=8);if(n===0)n=1-a;else{if(n===o)return r?NaN:(b?-1:1)*(1/0);r=r+Math.pow(2,l),n=n-a}return(b?-1:1)*r*Math.pow(2,n-l)},or.write=function(e,i,t,l,c,n){var r,s,o,a=n*8-c-1,f=(1<<a)-1,p=f>>1,g=c===23?Math.pow(2,-24)-Math.pow(2,-77):0,b=l?0:n-1,m=l?1:-1,y=i<0||i===0&&1/i<0?1:0;for(i=Math.abs(i),isNaN(i)||i===1/0?(s=isNaN(i)?1:0,r=f):(r=Math.floor(Math.log(i)/Math.LN2),i*(o=Math.pow(2,-r))<1&&(r--,o*=2),r+p>=1?i+=g/o:i+=g*Math.pow(2,1-p),i*o>=2&&(r++,o/=2),r+p>=f?(s=0,r=f):r+p>=1?(s=(i*o-1)*Math.pow(2,c),r=r+p):(s=i*Math.pow(2,p-1)*Math.pow(2,c),r=0));c>=8;e[t+b]=s&255,b+=m,s/=256,c-=8);for(r=r<<c|s,a+=c;a>0;e[t+b]=r&255,b+=m,r/=256,a-=8);e[t+b-m]|=y*128},or)}function Aa(){if(tn)return Tt;tn=!0;let e=Ea(),i=Sa(),t=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;Tt.Buffer=r,Tt.SlowBuffer=B,Tt.INSPECT_MAX_BYTES=50;let l=2147483647;Tt.kMaxLength=l,r.TYPED_ARRAY_SUPPORT=c(),!r.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function c(){try{let u=new Uint8Array(1),h={foo:function(){return 42}};return Object.setPrototypeOf(h,Uint8Array.prototype),Object.setPrototypeOf(u,h),u.foo()===42}catch(u){return!1}}Object.defineProperty(r.prototype,"parent",{enumerable:!0,get:function(){if(r.isBuffer(this))return this.buffer}}),Object.defineProperty(r.prototype,"offset",{enumerable:!0,get:function(){if(r.isBuffer(this))return this.byteOffset}});function n(u){if(u>l)throw new RangeError('The value "'+u+'" is invalid for option "size"');let h=new Uint8Array(u);return Object.setPrototypeOf(h,r.prototype),h}function r(u,h,d){if(typeof u=="number"){if(typeof h=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return f(u)}return s(u,h,d)}r.poolSize=8192;function s(u,h,d){if(typeof u=="string")return p(u,h);if(ArrayBuffer.isView(u))return b(u);if(u==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof u);if(J(u,ArrayBuffer)||u&&J(u.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(J(u,SharedArrayBuffer)||u&&J(u.buffer,SharedArrayBuffer)))return m(u,h,d);if(typeof u=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let w=u.valueOf&&u.valueOf();if(w!=null&&w!==u)return r.from(w,h,d);let S=y(u);if(S)return S;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof u[Symbol.toPrimitive]=="function")return r.from(u[Symbol.toPrimitive]("string"),h,d);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof u)}r.from=function(u,h,d){return s(u,h,d)},Object.setPrototypeOf(r.prototype,Uint8Array.prototype),Object.setPrototypeOf(r,Uint8Array);function o(u){if(typeof u!="number")throw new TypeError('"size" argument must be of type number');if(u<0)throw new RangeError('The value "'+u+'" is invalid for option "size"')}function a(u,h,d){return o(u),u<=0?n(u):h!==void 0?typeof d=="string"?n(u).fill(h,d):n(u).fill(h):n(u)}r.alloc=function(u,h,d){return a(u,h,d)};function f(u){return o(u),n(u<0?0:T(u)|0)}r.allocUnsafe=function(u){return f(u)},r.allocUnsafeSlow=function(u){return f(u)};function p(u,h){if((typeof h!="string"||h==="")&&(h="utf8"),!r.isEncoding(h))throw new TypeError("Unknown encoding: "+h);let d=k(u,h)|0,w=n(d),S=w.write(u,h);return S!==d&&(w=w.slice(0,S)),w}function g(u){let h=u.length<0?0:T(u.length)|0,d=n(h);for(let w=0;w<h;w+=1)d[w]=u[w]&255;return d}function b(u){if(J(u,Uint8Array)){let h=new Uint8Array(u);return m(h.buffer,h.byteOffset,h.byteLength)}return g(u)}function m(u,h,d){if(h<0||u.byteLength<h)throw new RangeError('"offset" is outside of buffer bounds');if(u.byteLength<h+(d||0))throw new RangeError('"length" is outside of buffer bounds');let w;return h===void 0&&d===void 0?w=new Uint8Array(u):d===void 0?w=new Uint8Array(u,h):w=new Uint8Array(u,h,d),Object.setPrototypeOf(w,r.prototype),w}function y(u){if(r.isBuffer(u)){let h=T(u.length)|0,d=n(h);return d.length===0||u.copy(d,0,0,h),d}if(u.length!==void 0)return typeof u.length!="number"||G(u.length)?n(0):g(u);if(u.type==="Buffer"&&Array.isArray(u.data))return g(u.data)}function T(u){if(u>=l)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+l.toString(16)+" bytes");return u|0}function B(u){return+u!=u&&(u=0),r.alloc(+u)}r.isBuffer=function(u){return u!=null&&u._isBuffer===!0&&u!==r.prototype},r.compare=function(u,h){if(J(u,Uint8Array)&&(u=r.from(u,u.offset,u.byteLength)),J(h,Uint8Array)&&(h=r.from(h,h.offset,h.byteLength)),!r.isBuffer(u)||!r.isBuffer(h))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(u===h)return 0;let d=u.length,w=h.length;for(let S=0,N=Math.min(d,w);S<N;++S)if(u[S]!==h[S]){d=u[S],w=h[S];break}return d<w?-1:w<d?1:0},r.isEncoding=function(u){switch(String(u).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},r.concat=function(u,h){if(!Array.isArray(u))throw new TypeError('"list" argument must be an Array of Buffers');if(u.length===0)return r.alloc(0);let d;if(h===void 0)for(h=0,d=0;d<u.length;++d)h+=u[d].length;let w=r.allocUnsafe(h),S=0;for(d=0;d<u.length;++d){let N=u[d];if(J(N,Uint8Array))S+N.length>w.length?(r.isBuffer(N)||(N=r.from(N)),N.copy(w,S)):Uint8Array.prototype.set.call(w,N,S);else if(r.isBuffer(N))N.copy(w,S);else throw new TypeError('"list" argument must be an Array of Buffers');S+=N.length}return w};function k(u,h){if(r.isBuffer(u))return u.length;if(ArrayBuffer.isView(u)||J(u,ArrayBuffer))return u.byteLength;if(typeof u!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof u);let d=u.length,w=arguments.length>2&&arguments[2]===!0;if(!w&&d===0)return 0;let S=!1;for(;;)switch(h){case"ascii":case"latin1":case"binary":return d;case"utf8":case"utf-8":return F(u).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return d*2;case"hex":return d>>>1;case"base64":return X(u).length;default:if(S)return w?-1:F(u).length;h=(""+h).toLowerCase(),S=!0}}r.byteLength=k;function v(u,h,d){let w=!1;if((h===void 0||h<0)&&(h=0),h>this.length||((d===void 0||d>this.length)&&(d=this.length),d<=0)||(d>>>=0,h>>>=0,d<=h))return"";for(u||(u="utf8");;)switch(u){case"hex":return q(this,h,d);case"utf8":case"utf-8":return H(this,h,d);case"ascii":return fe(this,h,d);case"latin1":case"binary":return ae(this,h,d);case"base64":return A(this,h,d);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return me(this,h,d);default:if(w)throw new TypeError("Unknown encoding: "+u);u=(u+"").toLowerCase(),w=!0}}r.prototype._isBuffer=!0;function M(u,h,d){let w=u[h];u[h]=u[d],u[d]=w}r.prototype.swap16=function(){let u=this.length;if(u%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let h=0;h<u;h+=2)M(this,h,h+1);return this},r.prototype.swap32=function(){let u=this.length;if(u%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let h=0;h<u;h+=4)M(this,h,h+3),M(this,h+1,h+2);return this},r.prototype.swap64=function(){let u=this.length;if(u%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let h=0;h<u;h+=8)M(this,h,h+7),M(this,h+1,h+6),M(this,h+2,h+5),M(this,h+3,h+4);return this},r.prototype.toString=function(){let u=this.length;return u===0?"":arguments.length===0?H(this,0,u):v.apply(this,arguments)},r.prototype.toLocaleString=r.prototype.toString,r.prototype.equals=function(u){if(!r.isBuffer(u))throw new TypeError("Argument must be a Buffer");return this===u?!0:r.compare(this,u)===0},r.prototype.inspect=function(){let u="",h=Tt.INSPECT_MAX_BYTES;return u=this.toString("hex",0,h).replace(/(.{2})/g,"$1 ").trim(),this.length>h&&(u+=" ... "),"<Buffer "+u+">"},t&&(r.prototype[t]=r.prototype.inspect),r.prototype.compare=function(u,h,d,w,S){if(J(u,Uint8Array)&&(u=r.from(u,u.offset,u.byteLength)),!r.isBuffer(u))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof u);if(h===void 0&&(h=0),d===void 0&&(d=u?u.length:0),w===void 0&&(w=0),S===void 0&&(S=this.length),h<0||d>u.length||w<0||S>this.length)throw new RangeError("out of range index");if(w>=S&&h>=d)return 0;if(w>=S)return-1;if(h>=d)return 1;if(h>>>=0,d>>>=0,w>>>=0,S>>>=0,this===u)return 0;let N=S-w,oe=d-h,_e=Math.min(N,oe),Re=this.slice(w,S),Te=u.slice(h,d);for(let ke=0;ke<_e;++ke)if(Re[ke]!==Te[ke]){N=Re[ke],oe=Te[ke];break}return N<oe?-1:oe<N?1:0};function $(u,h,d,w,S){if(u.length===0)return-1;if(typeof d=="string"?(w=d,d=0):d>2147483647?d=2147483647:d<-2147483648&&(d=-2147483648),d=+d,G(d)&&(d=S?0:u.length-1),d<0&&(d=u.length+d),d>=u.length){if(S)return-1;d=u.length-1}else if(d<0)if(S)d=0;else return-1;if(typeof h=="string"&&(h=r.from(h,w)),r.isBuffer(h))return h.length===0?-1:I(u,h,d,w,S);if(typeof h=="number")return h=h&255,typeof Uint8Array.prototype.indexOf=="function"?S?Uint8Array.prototype.indexOf.call(u,h,d):Uint8Array.prototype.lastIndexOf.call(u,h,d):I(u,[h],d,w,S);throw new TypeError("val must be string, number or Buffer")}function I(u,h,d,w,S){let N=1,oe=u.length,_e=h.length;if(w!==void 0&&(w=String(w).toLowerCase(),w==="ucs2"||w==="ucs-2"||w==="utf16le"||w==="utf-16le")){if(u.length<2||h.length<2)return-1;N=2,oe/=2,_e/=2,d/=2}function Re(ke,Ie){return N===1?ke[Ie]:ke.readUInt16BE(Ie*N)}let Te;if(S){let ke=-1;for(Te=d;Te<oe;Te++)if(Re(u,Te)===Re(h,ke===-1?0:Te-ke)){if(ke===-1&&(ke=Te),Te-ke+1===_e)return ke*N}else ke!==-1&&(Te-=Te-ke),ke=-1}else for(d+_e>oe&&(d=oe-_e),Te=d;Te>=0;Te--){let ke=!0;for(let Ie=0;Ie<_e;Ie++)if(Re(u,Te+Ie)!==Re(h,Ie)){ke=!1;break}if(ke)return Te}return-1}r.prototype.includes=function(u,h,d){return this.indexOf(u,h,d)!==-1},r.prototype.indexOf=function(u,h,d){return $(this,u,h,d,!0)},r.prototype.lastIndexOf=function(u,h,d){return $(this,u,h,d,!1)};function R(u,h,d,w){d=Number(d)||0;let S=u.length-d;w?(w=Number(w),w>S&&(w=S)):w=S;let N=h.length;w>N/2&&(w=N/2);let oe;for(oe=0;oe<w;++oe){let _e=parseInt(h.substr(oe*2,2),16);if(G(_e))return oe;u[d+oe]=_e}return oe}function x(u,h,d,w){return j(F(h,u.length-d),u,d,w)}function V(u,h,d,w){return j(W(h),u,d,w)}function z(u,h,d,w){return j(X(h),u,d,w)}function re(u,h,d,w){return j(se(h,u.length-d),u,d,w)}r.prototype.write=function(u,h,d,w){if(h===void 0)w="utf8",d=this.length,h=0;else if(d===void 0&&typeof h=="string")w=h,d=this.length,h=0;else if(isFinite(h))h=h>>>0,isFinite(d)?(d=d>>>0,w===void 0&&(w="utf8")):(w=d,d=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let S=this.length-h;if((d===void 0||d>S)&&(d=S),u.length>0&&(d<0||h<0)||h>this.length)throw new RangeError("Attempt to write outside buffer bounds");w||(w="utf8");let N=!1;for(;;)switch(w){case"hex":return R(this,u,h,d);case"utf8":case"utf-8":return x(this,u,h,d);case"ascii":case"latin1":case"binary":return V(this,u,h,d);case"base64":return z(this,u,h,d);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return re(this,u,h,d);default:if(N)throw new TypeError("Unknown encoding: "+w);w=(""+w).toLowerCase(),N=!0}},r.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function A(u,h,d){return h===0&&d===u.length?e.fromByteArray(u):e.fromByteArray(u.slice(h,d))}function H(u,h,d){d=Math.min(u.length,d);let w=[],S=h;for(;S<d;){let N=u[S],oe=null,_e=N>239?4:N>223?3:N>191?2:1;if(S+_e<=d){let Re,Te,ke,Ie;switch(_e){case 1:N<128&&(oe=N);break;case 2:Re=u[S+1],(Re&192)===128&&(Ie=(N&31)<<6|Re&63,Ie>127&&(oe=Ie));break;case 3:Re=u[S+1],Te=u[S+2],(Re&192)===128&&(Te&192)===128&&(Ie=(N&15)<<12|(Re&63)<<6|Te&63,Ie>2047&&(Ie<55296||Ie>57343)&&(oe=Ie));break;case 4:Re=u[S+1],Te=u[S+2],ke=u[S+3],(Re&192)===128&&(Te&192)===128&&(ke&192)===128&&(Ie=(N&15)<<18|(Re&63)<<12|(Te&63)<<6|ke&63,Ie>65535&&Ie<1114112&&(oe=Ie))}}oe===null?(oe=65533,_e=1):oe>65535&&(oe-=65536,w.push(oe>>>10&1023|55296),oe=56320|oe&1023),w.push(oe),S+=_e}return Q(w)}let ee=4096;function Q(u){let h=u.length;if(h<=ee)return String.fromCharCode.apply(String,u);let d="",w=0;for(;w<h;)d+=String.fromCharCode.apply(String,u.slice(w,w+=ee));return d}function fe(u,h,d){let w="";d=Math.min(u.length,d);for(let S=h;S<d;++S)w+=String.fromCharCode(u[S]&127);return w}function ae(u,h,d){let w="";d=Math.min(u.length,d);for(let S=h;S<d;++S)w+=String.fromCharCode(u[S]);return w}function q(u,h,d){let w=u.length;(!h||h<0)&&(h=0),(!d||d<0||d>w)&&(d=w);let S="";for(let N=h;N<d;++N)S+=L[u[N]];return S}function me(u,h,d){let w=u.slice(h,d),S="";for(let N=0;N<w.length-1;N+=2)S+=String.fromCharCode(w[N]+w[N+1]*256);return S}r.prototype.slice=function(u,h){let d=this.length;u=~~u,h=h===void 0?d:~~h,u<0?(u+=d,u<0&&(u=0)):u>d&&(u=d),h<0?(h+=d,h<0&&(h=0)):h>d&&(h=d),h<u&&(h=u);let w=this.subarray(u,h);return Object.setPrototypeOf(w,r.prototype),w};function ie(u,h,d){if(u%1!==0||u<0)throw new RangeError("offset is not uint");if(u+h>d)throw new RangeError("Trying to access beyond buffer length")}r.prototype.readUintLE=r.prototype.readUIntLE=function(u,h,d){u=u>>>0,h=h>>>0,d||ie(u,h,this.length);let w=this[u],S=1,N=0;for(;++N<h&&(S*=256);)w+=this[u+N]*S;return w},r.prototype.readUintBE=r.prototype.readUIntBE=function(u,h,d){u=u>>>0,h=h>>>0,d||ie(u,h,this.length);let w=this[u+--h],S=1;for(;h>0&&(S*=256);)w+=this[u+--h]*S;return w},r.prototype.readUint8=r.prototype.readUInt8=function(u,h){return u=u>>>0,h||ie(u,1,this.length),this[u]},r.prototype.readUint16LE=r.prototype.readUInt16LE=function(u,h){return u=u>>>0,h||ie(u,2,this.length),this[u]|this[u+1]<<8},r.prototype.readUint16BE=r.prototype.readUInt16BE=function(u,h){return u=u>>>0,h||ie(u,2,this.length),this[u]<<8|this[u+1]},r.prototype.readUint32LE=r.prototype.readUInt32LE=function(u,h){return u=u>>>0,h||ie(u,4,this.length),(this[u]|this[u+1]<<8|this[u+2]<<16)+this[u+3]*16777216},r.prototype.readUint32BE=r.prototype.readUInt32BE=function(u,h){return u=u>>>0,h||ie(u,4,this.length),this[u]*16777216+(this[u+1]<<16|this[u+2]<<8|this[u+3])},r.prototype.readBigUInt64LE=D(function(u){u=u>>>0,Z(u,"offset");let h=this[u],d=this[u+7];(h===void 0||d===void 0)&&ye(u,this.length-8);let w=h+this[++u]*2**8+this[++u]*2**16+this[++u]*2**24,S=this[++u]+this[++u]*2**8+this[++u]*2**16+d*2**24;return BigInt(w)+(BigInt(S)<<BigInt(32))}),r.prototype.readBigUInt64BE=D(function(u){u=u>>>0,Z(u,"offset");let h=this[u],d=this[u+7];(h===void 0||d===void 0)&&ye(u,this.length-8);let w=h*2**24+this[++u]*2**16+this[++u]*2**8+this[++u],S=this[++u]*2**24+this[++u]*2**16+this[++u]*2**8+d;return(BigInt(w)<<BigInt(32))+BigInt(S)}),r.prototype.readIntLE=function(u,h,d){u=u>>>0,h=h>>>0,d||ie(u,h,this.length);let w=this[u],S=1,N=0;for(;++N<h&&(S*=256);)w+=this[u+N]*S;return S*=128,w>=S&&(w-=Math.pow(2,8*h)),w},r.prototype.readIntBE=function(u,h,d){u=u>>>0,h=h>>>0,d||ie(u,h,this.length);let w=h,S=1,N=this[u+--w];for(;w>0&&(S*=256);)N+=this[u+--w]*S;return S*=128,N>=S&&(N-=Math.pow(2,8*h)),N},r.prototype.readInt8=function(u,h){return u=u>>>0,h||ie(u,1,this.length),this[u]&128?(255-this[u]+1)*-1:this[u]},r.prototype.readInt16LE=function(u,h){u=u>>>0,h||ie(u,2,this.length);let d=this[u]|this[u+1]<<8;return d&32768?d|4294901760:d},r.prototype.readInt16BE=function(u,h){u=u>>>0,h||ie(u,2,this.length);let d=this[u+1]|this[u]<<8;return d&32768?d|4294901760:d},r.prototype.readInt32LE=function(u,h){return u=u>>>0,h||ie(u,4,this.length),this[u]|this[u+1]<<8|this[u+2]<<16|this[u+3]<<24},r.prototype.readInt32BE=function(u,h){return u=u>>>0,h||ie(u,4,this.length),this[u]<<24|this[u+1]<<16|this[u+2]<<8|this[u+3]},r.prototype.readBigInt64LE=D(function(u){u=u>>>0,Z(u,"offset");let h=this[u],d=this[u+7];(h===void 0||d===void 0)&&ye(u,this.length-8);let w=this[u+4]+this[u+5]*2**8+this[u+6]*2**16+(d<<24);return(BigInt(w)<<BigInt(32))+BigInt(h+this[++u]*2**8+this[++u]*2**16+this[++u]*2**24)}),r.prototype.readBigInt64BE=D(function(u){u=u>>>0,Z(u,"offset");let h=this[u],d=this[u+7];(h===void 0||d===void 0)&&ye(u,this.length-8);let w=(h<<24)+this[++u]*2**16+this[++u]*2**8+this[++u];return(BigInt(w)<<BigInt(32))+BigInt(this[++u]*2**24+this[++u]*2**16+this[++u]*2**8+d)}),r.prototype.readFloatLE=function(u,h){return u=u>>>0,h||ie(u,4,this.length),i.read(this,u,!0,23,4)},r.prototype.readFloatBE=function(u,h){return u=u>>>0,h||ie(u,4,this.length),i.read(this,u,!1,23,4)},r.prototype.readDoubleLE=function(u,h){return u=u>>>0,h||ie(u,8,this.length),i.read(this,u,!0,52,8)},r.prototype.readDoubleBE=function(u,h){return u=u>>>0,h||ie(u,8,this.length),i.read(this,u,!1,52,8)};function we(u,h,d,w,S,N){if(!r.isBuffer(u))throw new TypeError('"buffer" argument must be a Buffer instance');if(h>S||h<N)throw new RangeError('"value" argument is out of bounds');if(d+w>u.length)throw new RangeError("Index out of range")}r.prototype.writeUintLE=r.prototype.writeUIntLE=function(u,h,d,w){if(u=+u,h=h>>>0,d=d>>>0,!w){let oe=Math.pow(2,8*d)-1;we(this,u,h,d,oe,0)}let S=1,N=0;for(this[h]=u&255;++N<d&&(S*=256);)this[h+N]=u/S&255;return h+d},r.prototype.writeUintBE=r.prototype.writeUIntBE=function(u,h,d,w){if(u=+u,h=h>>>0,d=d>>>0,!w){let oe=Math.pow(2,8*d)-1;we(this,u,h,d,oe,0)}let S=d-1,N=1;for(this[h+S]=u&255;--S>=0&&(N*=256);)this[h+S]=u/N&255;return h+d},r.prototype.writeUint8=r.prototype.writeUInt8=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,1,255,0),this[h]=u&255,h+1},r.prototype.writeUint16LE=r.prototype.writeUInt16LE=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,2,65535,0),this[h]=u&255,this[h+1]=u>>>8,h+2},r.prototype.writeUint16BE=r.prototype.writeUInt16BE=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,2,65535,0),this[h]=u>>>8,this[h+1]=u&255,h+2},r.prototype.writeUint32LE=r.prototype.writeUInt32LE=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,4,4294967295,0),this[h+3]=u>>>24,this[h+2]=u>>>16,this[h+1]=u>>>8,this[h]=u&255,h+4},r.prototype.writeUint32BE=r.prototype.writeUInt32BE=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,4,4294967295,0),this[h]=u>>>24,this[h+1]=u>>>16,this[h+2]=u>>>8,this[h+3]=u&255,h+4};function E(u,h,d,w,S){te(h,w,S,u,d,7);let N=Number(h&BigInt(4294967295));u[d++]=N,N=N>>8,u[d++]=N,N=N>>8,u[d++]=N,N=N>>8,u[d++]=N;let oe=Number(h>>BigInt(32)&BigInt(4294967295));return u[d++]=oe,oe=oe>>8,u[d++]=oe,oe=oe>>8,u[d++]=oe,oe=oe>>8,u[d++]=oe,d}function U(u,h,d,w,S){te(h,w,S,u,d,7);let N=Number(h&BigInt(4294967295));u[d+7]=N,N=N>>8,u[d+6]=N,N=N>>8,u[d+5]=N,N=N>>8,u[d+4]=N;let oe=Number(h>>BigInt(32)&BigInt(4294967295));return u[d+3]=oe,oe=oe>>8,u[d+2]=oe,oe=oe>>8,u[d+1]=oe,oe=oe>>8,u[d]=oe,d+8}r.prototype.writeBigUInt64LE=D(function(u,h=0){return E(this,u,h,BigInt(0),BigInt("0xffffffffffffffff"))}),r.prototype.writeBigUInt64BE=D(function(u,h=0){return U(this,u,h,BigInt(0),BigInt("0xffffffffffffffff"))}),r.prototype.writeIntLE=function(u,h,d,w){if(u=+u,h=h>>>0,!w){let _e=Math.pow(2,8*d-1);we(this,u,h,d,_e-1,-_e)}let S=0,N=1,oe=0;for(this[h]=u&255;++S<d&&(N*=256);)u<0&&oe===0&&this[h+S-1]!==0&&(oe=1),this[h+S]=(u/N>>0)-oe&255;return h+d},r.prototype.writeIntBE=function(u,h,d,w){if(u=+u,h=h>>>0,!w){let _e=Math.pow(2,8*d-1);we(this,u,h,d,_e-1,-_e)}let S=d-1,N=1,oe=0;for(this[h+S]=u&255;--S>=0&&(N*=256);)u<0&&oe===0&&this[h+S+1]!==0&&(oe=1),this[h+S]=(u/N>>0)-oe&255;return h+d},r.prototype.writeInt8=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,1,127,-128),u<0&&(u=255+u+1),this[h]=u&255,h+1},r.prototype.writeInt16LE=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,2,32767,-32768),this[h]=u&255,this[h+1]=u>>>8,h+2},r.prototype.writeInt16BE=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,2,32767,-32768),this[h]=u>>>8,this[h+1]=u&255,h+2},r.prototype.writeInt32LE=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,4,2147483647,-2147483648),this[h]=u&255,this[h+1]=u>>>8,this[h+2]=u>>>16,this[h+3]=u>>>24,h+4},r.prototype.writeInt32BE=function(u,h,d){return u=+u,h=h>>>0,d||we(this,u,h,4,2147483647,-2147483648),u<0&&(u=4294967295+u+1),this[h]=u>>>24,this[h+1]=u>>>16,this[h+2]=u>>>8,this[h+3]=u&255,h+4},r.prototype.writeBigInt64LE=D(function(u,h=0){return E(this,u,h,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))}),r.prototype.writeBigInt64BE=D(function(u,h=0){return U(this,u,h,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function ge(u,h,d,w,S,N){if(d+w>u.length)throw new RangeError("Index out of range");if(d<0)throw new RangeError("Index out of range")}function ve(u,h,d,w,S){return h=+h,d=d>>>0,S||ge(u,h,d,4),i.write(u,h,d,w,23,4),d+4}r.prototype.writeFloatLE=function(u,h,d){return ve(this,u,h,!0,d)},r.prototype.writeFloatBE=function(u,h,d){return ve(this,u,h,!1,d)};function le(u,h,d,w,S){return h=+h,d=d>>>0,S||ge(u,h,d,8),i.write(u,h,d,w,52,8),d+8}r.prototype.writeDoubleLE=function(u,h,d){return le(this,u,h,!0,d)},r.prototype.writeDoubleBE=function(u,h,d){return le(this,u,h,!1,d)},r.prototype.copy=function(u,h,d,w){if(!r.isBuffer(u))throw new TypeError("argument should be a Buffer");if(d||(d=0),!w&&w!==0&&(w=this.length),h>=u.length&&(h=u.length),h||(h=0),w>0&&w<d&&(w=d),w===d||u.length===0||this.length===0)return 0;if(h<0)throw new RangeError("targetStart out of bounds");if(d<0||d>=this.length)throw new RangeError("Index out of range");if(w<0)throw new RangeError("sourceEnd out of bounds");w>this.length&&(w=this.length),u.length-h<w-d&&(w=u.length-h+d);let S=w-d;return this===u&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(h,d,w):Uint8Array.prototype.set.call(u,this.subarray(d,w),h),S},r.prototype.fill=function(u,h,d,w){if(typeof u=="string"){if(typeof h=="string"?(w=h,h=0,d=this.length):typeof d=="string"&&(w=d,d=this.length),w!==void 0&&typeof w!="string")throw new TypeError("encoding must be a string");if(typeof w=="string"&&!r.isEncoding(w))throw new TypeError("Unknown encoding: "+w);if(u.length===1){let N=u.charCodeAt(0);(w==="utf8"&&N<128||w==="latin1")&&(u=N)}}else typeof u=="number"?u=u&255:typeof u=="boolean"&&(u=Number(u));if(h<0||this.length<h||this.length<d)throw new RangeError("Out of range index");if(d<=h)return this;h=h>>>0,d=d===void 0?this.length:d>>>0,u||(u=0);let S;if(typeof u=="number")for(S=h;S<d;++S)this[S]=u;else{let N=r.isBuffer(u)?u:r.from(u,w),oe=N.length;if(oe===0)throw new TypeError('The value "'+u+'" is invalid for argument "value"');for(S=0;S<d-h;++S)this[S+h]=N[S%oe]}return this};let P={};function _(u,h,d){P[u]=class extends d{constructor(){super(),Object.defineProperty(this,"message",{value:h.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${u}]`,this.stack,delete this.name}get code(){return u}set code(w){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:w,writable:!0})}toString(){return`${this.name} [${u}]: ${this.message}`}}}_("ERR_BUFFER_OUT_OF_BOUNDS",function(u){return u?`${u} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError),_("ERR_INVALID_ARG_TYPE",function(u,h){return`The "${u}" argument must be of type number. Received type ${typeof h}`},TypeError),_("ERR_OUT_OF_RANGE",function(u,h,d){let w=`The value of "${u}" is out of range.`,S=d;return Number.isInteger(d)&&Math.abs(d)>2**32?S=K(String(d)):typeof d=="bigint"&&(S=String(d),(d>BigInt(2)**BigInt(32)||d<-(BigInt(2)**BigInt(32)))&&(S=K(S)),S+="n"),w+=` It must be ${h}. Received ${S}`,w},RangeError);function K(u){let h="",d=u.length,w=u[0]==="-"?1:0;for(;d>=w+4;d-=3)h=`_${u.slice(d-3,d)}${h}`;return`${u.slice(0,d)}${h}`}function ne(u,h,d){Z(h,"offset"),(u[h]===void 0||u[h+d]===void 0)&&ye(h,u.length-(d+1))}function te(u,h,d,w,S,N){if(u>d||u<h){let oe=typeof h=="bigint"?"n":"",_e;throw N>3?h===0||h===BigInt(0)?_e=`>= 0${oe} and < 2${oe} ** ${(N+1)*8}${oe}`:_e=`>= -(2${oe} ** ${(N+1)*8-1}${oe}) and < 2 ** ${(N+1)*8-1}${oe}`:_e=`>= ${h}${oe} and <= ${d}${oe}`,new P.ERR_OUT_OF_RANGE("value",_e,u)}ne(w,S,N)}function Z(u,h){if(typeof u!="number")throw new P.ERR_INVALID_ARG_TYPE(h,"number",u)}function ye(u,h,d){throw Math.floor(u)!==u?(Z(u,d),new P.ERR_OUT_OF_RANGE(d||"offset","an integer",u)):h<0?new P.ERR_BUFFER_OUT_OF_BOUNDS:new P.ERR_OUT_OF_RANGE(d||"offset",`>= ${d?1:0} and <= ${h}`,u)}let de=/[^+/0-9A-Za-z-_]/g;function O(u){if(u=u.split("=")[0],u=u.trim().replace(de,""),u.length<2)return"";for(;u.length%4!==0;)u=u+"=";return u}function F(u,h){h=h||1/0;let d,w=u.length,S=null,N=[];for(let oe=0;oe<w;++oe){if(d=u.charCodeAt(oe),d>55295&&d<57344){if(!S){if(d>56319){(h-=3)>-1&&N.push(239,191,189);continue}else if(oe+1===w){(h-=3)>-1&&N.push(239,191,189);continue}S=d;continue}if(d<56320){(h-=3)>-1&&N.push(239,191,189),S=d;continue}d=(S-55296<<10|d-56320)+65536}else S&&(h-=3)>-1&&N.push(239,191,189);if(S=null,d<128){if((h-=1)<0)break;N.push(d)}else if(d<2048){if((h-=2)<0)break;N.push(d>>6|192,d&63|128)}else if(d<65536){if((h-=3)<0)break;N.push(d>>12|224,d>>6&63|128,d&63|128)}else if(d<1114112){if((h-=4)<0)break;N.push(d>>18|240,d>>12&63|128,d>>6&63|128,d&63|128)}else throw new Error("Invalid code point")}return N}function W(u){let h=[];for(let d=0;d<u.length;++d)h.push(u.charCodeAt(d)&255);return h}function se(u,h){let d,w,S,N=[];for(let oe=0;oe<u.length&&!((h-=2)<0);++oe)d=u.charCodeAt(oe),w=d>>8,S=d%256,N.push(S),N.push(w);return N}function X(u){return e.toByteArray(O(u))}function j(u,h,d,w){let S;for(S=0;S<w&&!(S+d>=h.length||S>=u.length);++S)h[S+d]=u[S];return S}function J(u,h){return u instanceof h||u!=null&&u.constructor!=null&&u.constructor.name!=null&&u.constructor.name===h.name}function G(u){return u!==u}let L=(function(){let u="0123456789abcdef",h=new Array(256);for(let d=0;d<16;++d){let w=d*16;for(let S=0;S<16;++S)h[w+S]=u[d]+u[S]}return h})();function D(u){return typeof BigInt>"u"?Y:u}function Y(){throw new Error("BigInt not supported")}return Tt}var Qt,Xi,or,en,Tt,tn,dt,Ar,Lo,No,Ge=Ye(()=>{he(),ce(),ue(),Qt={},Xi=!1,or={},en=!1,Tt={},tn=!1,dt=Aa(),dt.Buffer,dt.SlowBuffer,dt.INSPECT_MAX_BYTES,dt.kMaxLength,Ar=dt.Buffer,Lo=dt.INSPECT_MAX_BYTES,No=dt.kMaxLength}),ce=Ye(()=>{Ge()}),Ia=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=class{constructor(t){this.aliasToTopic={},this.max=t}put(t,l){return l===0||l>this.max?!1:(this.aliasToTopic[l]=t,this.length=Object.keys(this.aliasToTopic).length,!0)}getTopicByAlias(t){return this.aliasToTopic[t]}clear(){this.aliasToTopic={}}};e.default=i}),He=be((e,i)=>{"use strict";he(),ce(),ue(),i.exports={ArrayIsArray(t){return Array.isArray(t)},ArrayPrototypeIncludes(t,l){return t.includes(l)},ArrayPrototypeIndexOf(t,l){return t.indexOf(l)},ArrayPrototypeJoin(t,l){return t.join(l)},ArrayPrototypeMap(t,l){return t.map(l)},ArrayPrototypePop(t,l){return t.pop(l)},ArrayPrototypePush(t,l){return t.push(l)},ArrayPrototypeSlice(t,l,c){return t.slice(l,c)},Error,FunctionPrototypeCall(t,l,...c){return t.call(l,...c)},FunctionPrototypeSymbolHasInstance(t,l){return Function.prototype[Symbol.hasInstance].call(t,l)},MathFloor:Math.floor,Number,NumberIsInteger:Number.isInteger,NumberIsNaN:Number.isNaN,NumberMAX_SAFE_INTEGER:Number.MAX_SAFE_INTEGER,NumberMIN_SAFE_INTEGER:Number.MIN_SAFE_INTEGER,NumberParseInt:Number.parseInt,ObjectDefineProperties(t,l){return Object.defineProperties(t,l)},ObjectDefineProperty(t,l,c){return Object.defineProperty(t,l,c)},ObjectGetOwnPropertyDescriptor(t,l){return Object.getOwnPropertyDescriptor(t,l)},ObjectKeys(t){return Object.keys(t)},ObjectSetPrototypeOf(t,l){return Object.setPrototypeOf(t,l)},Promise,PromisePrototypeCatch(t,l){return t.catch(l)},PromisePrototypeThen(t,l,c){return t.then(l,c)},PromiseReject(t){return Promise.reject(t)},ReflectApply:Reflect.apply,RegExpPrototypeTest(t,l){return t.test(l)},SafeSet:Set,String,StringPrototypeSlice(t,l,c){return t.slice(l,c)},StringPrototypeToLowerCase(t){return t.toLowerCase()},StringPrototypeToUpperCase(t){return t.toUpperCase()},StringPrototypeTrim(t){return t.trim()},Symbol,SymbolFor:Symbol.for,SymbolAsyncIterator:Symbol.asyncIterator,SymbolHasInstance:Symbol.hasInstance,SymbolIterator:Symbol.iterator,TypedArrayPrototypeSet(t,l,c){return t.set(l,c)},Uint8Array}}),wt=be((e,i)=>{"use strict";he(),ce(),ue();var t=(Ge(),xe(Qe)),l=Object.getPrototypeOf(async function(){}).constructor,c=globalThis.Blob||t.Blob,n=typeof c<"u"?function(s){return s instanceof c}:function(s){return!1},r=class extends Error{constructor(s){if(!Array.isArray(s))throw new TypeError(`Expected input to be an Array, got ${typeof s}`);let o="";for(let a=0;a<s.length;a++)o+=`    ${s[a].stack}
`;super(o),this.name="AggregateError",this.errors=s}};i.exports={AggregateError:r,kEmptyObject:Object.freeze({}),once(s){let o=!1;return function(...a){o||(o=!0,s.apply(this,a))}},createDeferredPromise:function(){let s,o;return{promise:new Promise((a,f)=>{s=a,o=f}),resolve:s,reject:o}},promisify(s){return new Promise((o,a)=>{s((f,...p)=>f?a(f):o(...p))})},debuglog(){return function(){}},format(s,...o){return s.replace(/%([sdifj])/g,function(...[a,f]){let p=o.shift();return f==="f"?p.toFixed(6):f==="j"?JSON.stringify(p):f==="s"&&typeof p=="object"?`${p.constructor!==Object?p.constructor.name:""} {}`.trim():p.toString()})},inspect(s){switch(typeof s){case"string":if(s.includes("'"))if(s.includes('"')){if(!s.includes("`")&&!s.includes("${"))return`\`${s}\``}else return`"${s}"`;return`'${s}'`;case"number":return isNaN(s)?"NaN":Object.is(s,-0)?String(s):s;case"bigint":return`${String(s)}n`;case"boolean":case"undefined":return String(s);case"object":return"{}"}},types:{isAsyncFunction(s){return s instanceof l},isArrayBufferView(s){return ArrayBuffer.isView(s)}},isBlob:n},i.exports.promisify.custom=Symbol.for("nodejs.util.promisify.custom")}),En=be((e,i)=>{"use strict";he(),ce(),ue();var{AbortController:t,AbortSignal:l}=typeof self<"u"?self:typeof window<"u"?window:void 0;i.exports=t,i.exports.AbortSignal=l,i.exports.default=t}),Xe=be((e,i)=>{"use strict";he(),ce(),ue();var{format:t,inspect:l,AggregateError:c}=wt(),n=globalThis.AggregateError||c,r=Symbol("kIsNodeError"),s=["string","function","number","object","Function","Object","boolean","bigint","symbol"],o=/^([A-Z][a-z0-9]*)+$/,a="__node_internal_",f={};function p(k,v){if(!k)throw new f.ERR_INTERNAL_ASSERTION(v)}function g(k){let v="",M=k.length,$=k[0]==="-"?1:0;for(;M>=$+4;M-=3)v=`_${k.slice(M-3,M)}${v}`;return`${k.slice(0,M)}${v}`}function b(k,v,M){if(typeof v=="function")return p(v.length<=M.length,`Code: ${k}; The provided arguments length (${M.length}) does not match the required ones (${v.length}).`),v(...M);let $=(v.match(/%[dfijoOs]/g)||[]).length;return p($===M.length,`Code: ${k}; The provided arguments length (${M.length}) does not match the required ones (${$}).`),M.length===0?v:t(v,...M)}function m(k,v,M){M||(M=Error);class $ extends M{constructor(...R){super(b(k,v,R))}toString(){return`${this.name} [${k}]: ${this.message}`}}Object.defineProperties($.prototype,{name:{value:M.name,writable:!0,enumerable:!1,configurable:!0},toString:{value(){return`${this.name} [${k}]: ${this.message}`},writable:!0,enumerable:!1,configurable:!0}}),$.prototype.code=k,$.prototype[r]=!0,f[k]=$}function y(k){let v=a+k.name;return Object.defineProperty(k,"name",{value:v}),k}function T(k,v){if(k&&v&&k!==v){if(Array.isArray(v.errors))return v.errors.push(k),v;let M=new n([v,k],v.message);return M.code=v.code,M}return k||v}var B=class extends Error{constructor(k="The operation was aborted",v=void 0){if(v!==void 0&&typeof v!="object")throw new f.ERR_INVALID_ARG_TYPE("options","Object",v);super(k,v),this.code="ABORT_ERR",this.name="AbortError"}};m("ERR_ASSERTION","%s",Error),m("ERR_INVALID_ARG_TYPE",(k,v,M)=>{p(typeof k=="string","'name' must be a string"),Array.isArray(v)||(v=[v]);let $="The ";k.endsWith(" argument")?$+=`${k} `:$+=`"${k}" ${k.includes(".")?"property":"argument"} `,$+="must be ";let I=[],R=[],x=[];for(let z of v)p(typeof z=="string","All expected entries have to be of type string"),s.includes(z)?I.push(z.toLowerCase()):o.test(z)?R.push(z):(p(z!=="object",'The value "object" should be written as "Object"'),x.push(z));if(R.length>0){let z=I.indexOf("object");z!==-1&&(I.splice(I,z,1),R.push("Object"))}if(I.length>0){switch(I.length){case 1:$+=`of type ${I[0]}`;break;case 2:$+=`one of type ${I[0]} or ${I[1]}`;break;default:{let z=I.pop();$+=`one of type ${I.join(", ")}, or ${z}`}}(R.length>0||x.length>0)&&($+=" or ")}if(R.length>0){switch(R.length){case 1:$+=`an instance of ${R[0]}`;break;case 2:$+=`an instance of ${R[0]} or ${R[1]}`;break;default:{let z=R.pop();$+=`an instance of ${R.join(", ")}, or ${z}`}}x.length>0&&($+=" or ")}switch(x.length){case 0:break;case 1:x[0].toLowerCase()!==x[0]&&($+="an "),$+=`${x[0]}`;break;case 2:$+=`one of ${x[0]} or ${x[1]}`;break;default:{let z=x.pop();$+=`one of ${x.join(", ")}, or ${z}`}}if(M==null)$+=`. Received ${M}`;else if(typeof M=="function"&&M.name)$+=`. Received function ${M.name}`;else if(typeof M=="object"){var V;if((V=M.constructor)!==null&&V!==void 0&&V.name)$+=`. Received an instance of ${M.constructor.name}`;else{let z=l(M,{depth:-1});$+=`. Received ${z}`}}else{let z=l(M,{colors:!1});z.length>25&&(z=`${z.slice(0,25)}...`),$+=`. Received type ${typeof M} (${z})`}return $},TypeError),m("ERR_INVALID_ARG_VALUE",(k,v,M="is invalid")=>{let $=l(v);return $.length>128&&($=$.slice(0,128)+"..."),`The ${k.includes(".")?"property":"argument"} '${k}' ${M}. Received ${$}`},TypeError),m("ERR_INVALID_RETURN_VALUE",(k,v,M)=>{var $;let I=M!=null&&($=M.constructor)!==null&&$!==void 0&&$.name?`instance of ${M.constructor.name}`:`type ${typeof M}`;return`Expected ${k} to be returned from the "${v}" function but got ${I}.`},TypeError),m("ERR_MISSING_ARGS",(...k)=>{p(k.length>0,"At least one arg needs to be specified");let v,M=k.length;switch(k=(Array.isArray(k)?k:[k]).map($=>`"${$}"`).join(" or "),M){case 1:v+=`The ${k[0]} argument`;break;case 2:v+=`The ${k[0]} and ${k[1]} arguments`;break;default:{let $=k.pop();v+=`The ${k.join(", ")}, and ${$} arguments`}break}return`${v} must be specified`},TypeError),m("ERR_OUT_OF_RANGE",(k,v,M)=>{p(v,'Missing "range" argument');let $;return Number.isInteger(M)&&Math.abs(M)>2**32?$=g(String(M)):typeof M=="bigint"?($=String(M),(M>BigInt(2)**BigInt(32)||M<-(BigInt(2)**BigInt(32)))&&($=g($)),$+="n"):$=l(M),`The value of "${k}" is out of range. It must be ${v}. Received ${$}`},RangeError),m("ERR_MULTIPLE_CALLBACK","Callback called multiple times",Error),m("ERR_METHOD_NOT_IMPLEMENTED","The %s method is not implemented",Error),m("ERR_STREAM_ALREADY_FINISHED","Cannot call %s after a stream was finished",Error),m("ERR_STREAM_CANNOT_PIPE","Cannot pipe, not readable",Error),m("ERR_STREAM_DESTROYED","Cannot call %s after a stream was destroyed",Error),m("ERR_STREAM_NULL_VALUES","May not write null values to stream",TypeError),m("ERR_STREAM_PREMATURE_CLOSE","Premature close",Error),m("ERR_STREAM_PUSH_AFTER_EOF","stream.push() after EOF",Error),m("ERR_STREAM_UNSHIFT_AFTER_END_EVENT","stream.unshift() after end event",Error),m("ERR_STREAM_WRITE_AFTER_END","write after end",Error),m("ERR_UNKNOWN_ENCODING","Unknown encoding: %s",TypeError),i.exports={AbortError:B,aggregateTwoErrors:y(T),hideStackFrames:y,codes:f}}),Or=be((e,i)=>{"use strict";he(),ce(),ue();var{ArrayIsArray:t,ArrayPrototypeIncludes:l,ArrayPrototypeJoin:c,ArrayPrototypeMap:n,NumberIsInteger:r,NumberIsNaN:s,NumberMAX_SAFE_INTEGER:o,NumberMIN_SAFE_INTEGER:a,NumberParseInt:f,ObjectPrototypeHasOwnProperty:p,RegExpPrototypeExec:g,String:b,StringPrototypeToUpperCase:m,StringPrototypeTrim:y}=He(),{hideStackFrames:T,codes:{ERR_SOCKET_BAD_PORT:B,ERR_INVALID_ARG_TYPE:k,ERR_INVALID_ARG_VALUE:v,ERR_OUT_OF_RANGE:M,ERR_UNKNOWN_SIGNAL:$}}=Xe(),{normalizeEncoding:I}=wt(),{isAsyncFunction:R,isArrayBufferView:x}=wt().types,V={};function z(j){return j===(j|0)}function re(j){return j===j>>>0}var A=/^[0-7]+$/,H="must be a 32-bit unsigned integer or an octal string";function ee(j,J,G){if(typeof j>"u"&&(j=G),typeof j=="string"){if(g(A,j)===null)throw new v(J,j,H);j=f(j,8)}return ae(j,J),j}var Q=T((j,J,G=a,L=o)=>{if(typeof j!="number")throw new k(J,"number",j);if(!r(j))throw new M(J,"an integer",j);if(j<G||j>L)throw new M(J,`>= ${G} && <= ${L}`,j)}),fe=T((j,J,G=-2147483648,L=2147483647)=>{if(typeof j!="number")throw new k(J,"number",j);if(!r(j))throw new M(J,"an integer",j);if(j<G||j>L)throw new M(J,`>= ${G} && <= ${L}`,j)}),ae=T((j,J,G=!1)=>{if(typeof j!="number")throw new k(J,"number",j);if(!r(j))throw new M(J,"an integer",j);let L=G?1:0,D=4294967295;if(j<L||j>D)throw new M(J,`>= ${L} && <= ${D}`,j)});function q(j,J){if(typeof j!="string")throw new k(J,"string",j)}function me(j,J,G=void 0,L){if(typeof j!="number")throw new k(J,"number",j);if(G!=null&&j<G||L!=null&&j>L||(G!=null||L!=null)&&s(j))throw new M(J,`${G!=null?`>= ${G}`:""}${G!=null&&L!=null?" && ":""}${L!=null?`<= ${L}`:""}`,j)}var ie=T((j,J,G)=>{if(!l(G,j)){let L="must be one of: "+c(n(G,D=>typeof D=="string"?`'${D}'`:b(D)),", ");throw new v(J,j,L)}});function we(j,J){if(typeof j!="boolean")throw new k(J,"boolean",j)}function E(j,J,G){return j==null||!p(j,J)?G:j[J]}var U=T((j,J,G=null)=>{let L=E(G,"allowArray",!1),D=E(G,"allowFunction",!1);if(!E(G,"nullable",!1)&&j===null||!L&&t(j)||typeof j!="object"&&(!D||typeof j!="function"))throw new k(J,"Object",j)}),ge=T((j,J)=>{if(j!=null&&typeof j!="object"&&typeof j!="function")throw new k(J,"a dictionary",j)}),ve=T((j,J,G=0)=>{if(!t(j))throw new k(J,"Array",j);if(j.length<G){let L=`must be longer than ${G}`;throw new v(J,j,L)}});function le(j,J){ve(j,J);for(let G=0;G<j.length;G++)q(j[G],`${J}[${G}]`)}function P(j,J){ve(j,J);for(let G=0;G<j.length;G++)we(j[G],`${J}[${G}]`)}function _(j,J="signal"){if(q(j,J),V[j]===void 0)throw V[m(j)]!==void 0?new $(j+" (signals must use all capital letters)"):new $(j)}var K=T((j,J="buffer")=>{if(!x(j))throw new k(J,["Buffer","TypedArray","DataView"],j)});function ne(j,J){let G=I(J),L=j.length;if(G==="hex"&&L%2!==0)throw new v("encoding",J,`is invalid for data of length ${L}`)}function te(j,J="Port",G=!0){if(typeof j!="number"&&typeof j!="string"||typeof j=="string"&&y(j).length===0||+j!==+j>>>0||j>65535||j===0&&!G)throw new B(J,j,G);return j|0}var Z=T((j,J)=>{if(j!==void 0&&(j===null||typeof j!="object"||!("aborted"in j)))throw new k(J,"AbortSignal",j)}),ye=T((j,J)=>{if(typeof j!="function")throw new k(J,"Function",j)}),de=T((j,J)=>{if(typeof j!="function"||R(j))throw new k(J,"Function",j)}),O=T((j,J)=>{if(j!==void 0)throw new k(J,"undefined",j)});function F(j,J,G){if(!l(G,j))throw new k(J,`('${c(G,"|")}')`,j)}var W=/^(?:<[^>]*>)(?:\s*;\s*[^;"\s]+(?:=(")?[^;"\s]*\1)?)*$/;function se(j,J){if(typeof j>"u"||!g(W,j))throw new v(J,j,'must be an array or string of format "</styles.css>; rel=preload; as=style"')}function X(j){if(typeof j=="string")return se(j,"hints"),j;if(t(j)){let J=j.length,G="";if(J===0)return G;for(let L=0;L<J;L++){let D=j[L];se(D,"hints"),G+=D,L!==J-1&&(G+=", ")}return G}throw new v("hints",j,'must be an array or string of format "</styles.css>; rel=preload; as=style"')}i.exports={isInt32:z,isUint32:re,parseFileMode:ee,validateArray:ve,validateStringArray:le,validateBooleanArray:P,validateBoolean:we,validateBuffer:K,validateDictionary:ge,validateEncoding:ne,validateFunction:ye,validateInt32:fe,validateInteger:Q,validateNumber:me,validateObject:U,validateOneOf:ie,validatePlainFunction:de,validatePort:te,validateSignalName:_,validateString:q,validateUint32:ae,validateUndefined:O,validateUnion:F,validateAbortSignal:Z,validateLinkHeaderValue:X}}),Vt=be((e,i)=>{he(),ce(),ue();var t=i.exports={},l,c;function n(){throw new Error("setTimeout has not been defined")}function r(){throw new Error("clearTimeout has not been defined")}(function(){try{typeof setTimeout=="function"?l=setTimeout:l=n}catch(B){l=n}try{typeof clearTimeout=="function"?c=clearTimeout:c=r}catch(B){c=r}})();function s(B){if(l===setTimeout)return setTimeout(B,0);if((l===n||!l)&&setTimeout)return l=setTimeout,setTimeout(B,0);try{return l(B,0)}catch(k){try{return l.call(null,B,0)}catch(v){return l.call(this,B,0)}}}function o(B){if(c===clearTimeout)return clearTimeout(B);if((c===r||!c)&&clearTimeout)return c=clearTimeout,clearTimeout(B);try{return c(B)}catch(k){try{return c.call(null,B)}catch(v){return c.call(this,B)}}}var a=[],f=!1,p,g=-1;function b(){!f||!p||(f=!1,p.length?a=p.concat(a):g=-1,a.length&&m())}function m(){if(!f){var B=s(b);f=!0;for(var k=a.length;k;){for(p=a,a=[];++g<k;)p&&p[g].run();g=-1,k=a.length}p=null,f=!1,o(B)}}t.nextTick=function(B){var k=new Array(arguments.length-1);if(arguments.length>1)for(var v=1;v<arguments.length;v++)k[v-1]=arguments[v];a.push(new y(B,k)),a.length===1&&!f&&s(m)};function y(B,k){this.fun=B,this.array=k}y.prototype.run=function(){this.fun.apply(null,this.array)},t.title="browser",t.browser=!0,t.env={},t.argv=[],t.version="",t.versions={};function T(){}t.on=T,t.addListener=T,t.once=T,t.off=T,t.removeListener=T,t.removeAllListeners=T,t.emit=T,t.prependListener=T,t.prependOnceListener=T,t.listeners=function(B){return[]},t.binding=function(B){throw new Error("process.binding is not supported")},t.cwd=function(){return"/"},t.chdir=function(B){throw new Error("process.chdir is not supported")},t.umask=function(){return 0}}),Et=be((e,i)=>{"use strict";he(),ce(),ue();var{Symbol:t,SymbolAsyncIterator:l,SymbolIterator:c,SymbolFor:n}=He(),r=t("kDestroyed"),s=t("kIsErrored"),o=t("kIsReadable"),a=t("kIsDisturbed"),f=n("nodejs.webstream.isClosedPromise"),p=n("nodejs.webstream.controllerErrorFunction");function g(E,U=!1){var ge;return!!(E&&typeof E.pipe=="function"&&typeof E.on=="function"&&(!U||typeof E.pause=="function"&&typeof E.resume=="function")&&(!E._writableState||((ge=E._readableState)===null||ge===void 0?void 0:ge.readable)!==!1)&&(!E._writableState||E._readableState))}function b(E){var U;return!!(E&&typeof E.write=="function"&&typeof E.on=="function"&&(!E._readableState||((U=E._writableState)===null||U===void 0?void 0:U.writable)!==!1))}function m(E){return!!(E&&typeof E.pipe=="function"&&E._readableState&&typeof E.on=="function"&&typeof E.write=="function")}function y(E){return E&&(E._readableState||E._writableState||typeof E.write=="function"&&typeof E.on=="function"||typeof E.pipe=="function"&&typeof E.on=="function")}function T(E){return!!(E&&!y(E)&&typeof E.pipeThrough=="function"&&typeof E.getReader=="function"&&typeof E.cancel=="function")}function B(E){return!!(E&&!y(E)&&typeof E.getWriter=="function"&&typeof E.abort=="function")}function k(E){return!!(E&&!y(E)&&typeof E.readable=="object"&&typeof E.writable=="object")}function v(E){return T(E)||B(E)||k(E)}function M(E,U){return E==null?!1:U===!0?typeof E[l]=="function":U===!1?typeof E[c]=="function":typeof E[l]=="function"||typeof E[c]=="function"}function $(E){if(!y(E))return null;let U=E._writableState,ge=E._readableState,ve=U||ge;return!!(E.destroyed||E[r]||ve!=null&&ve.destroyed)}function I(E){if(!b(E))return null;if(E.writableEnded===!0)return!0;let U=E._writableState;return U!=null&&U.errored?!1:typeof(U==null?void 0:U.ended)!="boolean"?null:U.ended}function R(E,U){if(!b(E))return null;if(E.writableFinished===!0)return!0;let ge=E._writableState;return ge!=null&&ge.errored?!1:typeof(ge==null?void 0:ge.finished)!="boolean"?null:!!(ge.finished||U===!1&&ge.ended===!0&&ge.length===0)}function x(E){if(!g(E))return null;if(E.readableEnded===!0)return!0;let U=E._readableState;return!U||U.errored?!1:typeof(U==null?void 0:U.ended)!="boolean"?null:U.ended}function V(E,U){if(!g(E))return null;let ge=E._readableState;return ge!=null&&ge.errored?!1:typeof(ge==null?void 0:ge.endEmitted)!="boolean"?null:!!(ge.endEmitted||U===!1&&ge.ended===!0&&ge.length===0)}function z(E){return E&&E[o]!=null?E[o]:typeof(E==null?void 0:E.readable)!="boolean"?null:$(E)?!1:g(E)&&E.readable&&!V(E)}function re(E){return typeof(E==null?void 0:E.writable)!="boolean"?null:$(E)?!1:b(E)&&E.writable&&!I(E)}function A(E,U){return y(E)?$(E)?!0:!((U==null?void 0:U.readable)!==!1&&z(E)||(U==null?void 0:U.writable)!==!1&&re(E)):null}function H(E){var U,ge;return y(E)?E.writableErrored?E.writableErrored:(U=(ge=E._writableState)===null||ge===void 0?void 0:ge.errored)!==null&&U!==void 0?U:null:null}function ee(E){var U,ge;return y(E)?E.readableErrored?E.readableErrored:(U=(ge=E._readableState)===null||ge===void 0?void 0:ge.errored)!==null&&U!==void 0?U:null:null}function Q(E){if(!y(E))return null;if(typeof E.closed=="boolean")return E.closed;let U=E._writableState,ge=E._readableState;return typeof(U==null?void 0:U.closed)=="boolean"||typeof(ge==null?void 0:ge.closed)=="boolean"?(U==null?void 0:U.closed)||(ge==null?void 0:ge.closed):typeof E._closed=="boolean"&&fe(E)?E._closed:null}function fe(E){return typeof E._closed=="boolean"&&typeof E._defaultKeepAlive=="boolean"&&typeof E._removedConnection=="boolean"&&typeof E._removedContLen=="boolean"}function ae(E){return typeof E._sent100=="boolean"&&fe(E)}function q(E){var U;return typeof E._consuming=="boolean"&&typeof E._dumped=="boolean"&&((U=E.req)===null||U===void 0?void 0:U.upgradeOrConnect)===void 0}function me(E){if(!y(E))return null;let U=E._writableState,ge=E._readableState,ve=U||ge;return!ve&&ae(E)||!!(ve&&ve.autoDestroy&&ve.emitClose&&ve.closed===!1)}function ie(E){var U;return!!(E&&((U=E[a])!==null&&U!==void 0?U:E.readableDidRead||E.readableAborted))}function we(E){var U,ge,ve,le,P,_,K,ne,te,Z;return!!(E&&((U=(ge=(ve=(le=(P=(_=E[s])!==null&&_!==void 0?_:E.readableErrored)!==null&&P!==void 0?P:E.writableErrored)!==null&&le!==void 0?le:(K=E._readableState)===null||K===void 0?void 0:K.errorEmitted)!==null&&ve!==void 0?ve:(ne=E._writableState)===null||ne===void 0?void 0:ne.errorEmitted)!==null&&ge!==void 0?ge:(te=E._readableState)===null||te===void 0?void 0:te.errored)!==null&&U!==void 0?U:!((Z=E._writableState)===null||Z===void 0)&&Z.errored))}i.exports={kDestroyed:r,isDisturbed:ie,kIsDisturbed:a,isErrored:we,kIsErrored:s,isReadable:z,kIsReadable:o,kIsClosedPromise:f,kControllerErrorFunction:p,isClosed:Q,isDestroyed:$,isDuplexNodeStream:m,isFinished:A,isIterable:M,isReadableNodeStream:g,isReadableStream:T,isReadableEnded:x,isReadableFinished:V,isReadableErrored:ee,isNodeStream:y,isWebStream:v,isWritable:re,isWritableNodeStream:b,isWritableStream:B,isWritableEnded:I,isWritableFinished:R,isWritableErrored:H,isServerRequest:q,isServerResponse:ae,willEmitClose:me,isTransformStream:k}}),Ct=be((e,i)=>{he(),ce(),ue();var t=Vt(),{AbortError:l,codes:c}=Xe(),{ERR_INVALID_ARG_TYPE:n,ERR_STREAM_PREMATURE_CLOSE:r}=c,{kEmptyObject:s,once:o}=wt(),{validateAbortSignal:a,validateFunction:f,validateObject:p,validateBoolean:g}=Or(),{Promise:b,PromisePrototypeThen:m}=He(),{isClosed:y,isReadable:T,isReadableNodeStream:B,isReadableStream:k,isReadableFinished:v,isReadableErrored:M,isWritable:$,isWritableNodeStream:I,isWritableStream:R,isWritableFinished:x,isWritableErrored:V,isNodeStream:z,willEmitClose:re,kIsClosedPromise:A}=Et();function H(q){return q.setHeader&&typeof q.abort=="function"}var ee=()=>{};function Q(q,me,ie){var we,E;if(arguments.length===2?(ie=me,me=s):me==null?me=s:p(me,"options"),f(ie,"callback"),a(me.signal,"options.signal"),ie=o(ie),k(q)||R(q))return fe(q,me,ie);if(!z(q))throw new n("stream",["ReadableStream","WritableStream","Stream"],q);let U=(we=me.readable)!==null&&we!==void 0?we:B(q),ge=(E=me.writable)!==null&&E!==void 0?E:I(q),ve=q._writableState,le=q._readableState,P=()=>{q.writable||ne()},_=re(q)&&B(q)===U&&I(q)===ge,K=x(q,!1),ne=()=>{K=!0,q.destroyed&&(_=!1),!(_&&(!q.readable||U))&&(!U||te)&&ie.call(q)},te=v(q,!1),Z=()=>{te=!0,q.destroyed&&(_=!1),!(_&&(!q.writable||ge))&&(!ge||K)&&ie.call(q)},ye=X=>{ie.call(q,X)},de=y(q),O=()=>{de=!0;let X=V(q)||M(q);if(X&&typeof X!="boolean")return ie.call(q,X);if(U&&!te&&B(q,!0)&&!v(q,!1))return ie.call(q,new r);if(ge&&!K&&!x(q,!1))return ie.call(q,new r);ie.call(q)},F=()=>{de=!0;let X=V(q)||M(q);if(X&&typeof X!="boolean")return ie.call(q,X);ie.call(q)},W=()=>{q.req.on("finish",ne)};H(q)?(q.on("complete",ne),_||q.on("abort",O),q.req?W():q.on("request",W)):ge&&!ve&&(q.on("end",P),q.on("close",P)),!_&&typeof q.aborted=="boolean"&&q.on("aborted",O),q.on("end",Z),q.on("finish",ne),me.error!==!1&&q.on("error",ye),q.on("close",O),de?t.nextTick(O):ve!=null&&ve.errorEmitted||le!=null&&le.errorEmitted?_||t.nextTick(F):(!U&&(!_||T(q))&&(K||$(q)===!1)||!ge&&(!_||$(q))&&(te||T(q)===!1)||le&&q.req&&q.aborted)&&t.nextTick(F);let se=()=>{ie=ee,q.removeListener("aborted",O),q.removeListener("complete",ne),q.removeListener("abort",O),q.removeListener("request",W),q.req&&q.req.removeListener("finish",ne),q.removeListener("end",P),q.removeListener("close",P),q.removeListener("finish",ne),q.removeListener("end",Z),q.removeListener("error",ye),q.removeListener("close",O)};if(me.signal&&!de){let X=()=>{let j=ie;se(),j.call(q,new l(void 0,{cause:me.signal.reason}))};if(me.signal.aborted)t.nextTick(X);else{let j=ie;ie=o((...J)=>{me.signal.removeEventListener("abort",X),j.apply(q,J)}),me.signal.addEventListener("abort",X)}}return se}function fe(q,me,ie){let we=!1,E=ee;if(me.signal)if(E=()=>{we=!0,ie.call(q,new l(void 0,{cause:me.signal.reason}))},me.signal.aborted)t.nextTick(E);else{let ge=ie;ie=o((...ve)=>{me.signal.removeEventListener("abort",E),ge.apply(q,ve)}),me.signal.addEventListener("abort",E)}let U=(...ge)=>{we||t.nextTick(()=>ie.apply(q,ge))};return m(q[A].promise,U,U),ee}function ae(q,me){var ie;let we=!1;return me===null&&(me=s),(ie=me)!==null&&ie!==void 0&&ie.cleanup&&(g(me.cleanup,"cleanup"),we=me.cleanup),new b((E,U)=>{let ge=Q(q,me,ve=>{we&&ge(),ve?U(ve):E()})})}i.exports=Q,i.exports.finished=ae}),Jt=be((e,i)=>{"use strict";he(),ce(),ue();var t=Vt(),{aggregateTwoErrors:l,codes:{ERR_MULTIPLE_CALLBACK:c},AbortError:n}=Xe(),{Symbol:r}=He(),{kDestroyed:s,isDestroyed:o,isFinished:a,isServerRequest:f}=Et(),p=r("kDestroy"),g=r("kConstruct");function b(A,H,ee){A&&(A.stack,H&&!H.errored&&(H.errored=A),ee&&!ee.errored&&(ee.errored=A))}function m(A,H){let ee=this._readableState,Q=this._writableState,fe=Q||ee;return Q!=null&&Q.destroyed||ee!=null&&ee.destroyed?(typeof H=="function"&&H(),this):(b(A,Q,ee),Q&&(Q.destroyed=!0),ee&&(ee.destroyed=!0),fe.constructed?y(this,A,H):this.once(p,function(ae){y(this,l(ae,A),H)}),this)}function y(A,H,ee){let Q=!1;function fe(ae){if(Q)return;Q=!0;let q=A._readableState,me=A._writableState;b(ae,me,q),me&&(me.closed=!0),q&&(q.closed=!0),typeof ee=="function"&&ee(ae),ae?t.nextTick(T,A,ae):t.nextTick(B,A)}try{A._destroy(H||null,fe)}catch(ae){fe(ae)}}function T(A,H){k(A,H),B(A)}function B(A){let H=A._readableState,ee=A._writableState;ee&&(ee.closeEmitted=!0),H&&(H.closeEmitted=!0),(ee!=null&&ee.emitClose||H!=null&&H.emitClose)&&A.emit("close")}function k(A,H){let ee=A._readableState,Q=A._writableState;Q!=null&&Q.errorEmitted||ee!=null&&ee.errorEmitted||(Q&&(Q.errorEmitted=!0),ee&&(ee.errorEmitted=!0),A.emit("error",H))}function v(){let A=this._readableState,H=this._writableState;A&&(A.constructed=!0,A.closed=!1,A.closeEmitted=!1,A.destroyed=!1,A.errored=null,A.errorEmitted=!1,A.reading=!1,A.ended=A.readable===!1,A.endEmitted=A.readable===!1),H&&(H.constructed=!0,H.destroyed=!1,H.closed=!1,H.closeEmitted=!1,H.errored=null,H.errorEmitted=!1,H.finalCalled=!1,H.prefinished=!1,H.ended=H.writable===!1,H.ending=H.writable===!1,H.finished=H.writable===!1)}function M(A,H,ee){let Q=A._readableState,fe=A._writableState;if(fe!=null&&fe.destroyed||Q!=null&&Q.destroyed)return this;Q!=null&&Q.autoDestroy||fe!=null&&fe.autoDestroy?A.destroy(H):H&&(H.stack,fe&&!fe.errored&&(fe.errored=H),Q&&!Q.errored&&(Q.errored=H),ee?t.nextTick(k,A,H):k(A,H))}function $(A,H){if(typeof A._construct!="function")return;let ee=A._readableState,Q=A._writableState;ee&&(ee.constructed=!1),Q&&(Q.constructed=!1),A.once(g,H),!(A.listenerCount(g)>1)&&t.nextTick(I,A)}function I(A){let H=!1;function ee(Q){if(H){M(A,Q!=null?Q:new c);return}H=!0;let fe=A._readableState,ae=A._writableState,q=ae||fe;fe&&(fe.constructed=!0),ae&&(ae.constructed=!0),q.destroyed?A.emit(p,Q):Q?M(A,Q,!0):t.nextTick(R,A)}try{A._construct(Q=>{t.nextTick(ee,Q)})}catch(Q){t.nextTick(ee,Q)}}function R(A){A.emit(g)}function x(A){return(A==null?void 0:A.setHeader)&&typeof A.abort=="function"}function V(A){A.emit("close")}function z(A,H){A.emit("error",H),t.nextTick(V,A)}function re(A,H){!A||o(A)||(!H&&!a(A)&&(H=new n),f(A)?(A.socket=null,A.destroy(H)):x(A)?A.abort():x(A.req)?A.req.abort():typeof A.destroy=="function"?A.destroy(H):typeof A.close=="function"?A.close():H?t.nextTick(z,A,H):t.nextTick(V,A),A.destroyed||(A[s]=!0))}i.exports={construct:$,destroyer:re,destroy:m,undestroy:v,errorOrDestroy:M}});function Be(){Be.init.call(this)}function yr(e){if(typeof e!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof e)}function jo(e){return e._maxListeners===void 0?Be.defaultMaxListeners:e._maxListeners}function Nn(e,i,t,l){var c,n,r,s;if(yr(t),(n=e._events)===void 0?(n=e._events=Object.create(null),e._eventsCount=0):(n.newListener!==void 0&&(e.emit("newListener",i,t.listener?t.listener:t),n=e._events),r=n[i]),r===void 0)r=n[i]=t,++e._eventsCount;else if(typeof r=="function"?r=n[i]=l?[t,r]:[r,t]:l?r.unshift(t):r.push(t),(c=jo(e))>0&&r.length>c&&!r.warned){r.warned=!0;var o=new Error("Possible EventEmitter memory leak detected. "+r.length+" "+String(i)+" listeners added. Use emitter.setMaxListeners() to increase limit");o.name="MaxListenersExceededWarning",o.emitter=e,o.type=i,o.count=r.length,s=o,console&&console.warn&&console.warn(s)}return e}function Ta(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function jn(e,i,t){var l={fired:!1,wrapFn:void 0,target:e,type:i,listener:t},c=Ta.bind(l);return c.listener=t,l.wrapFn=c,c}function Dn(e,i,t){var l=e._events;if(l===void 0)return[];var c=l[i];return c===void 0?[]:typeof c=="function"?t?[c.listener||c]:[c]:t?(function(n){for(var r=new Array(n.length),s=0;s<r.length;++s)r[s]=n[s].listener||n[s];return r})(c):Do(c,c.length)}function Fn(e){var i=this._events;if(i!==void 0){var t=i[e];if(typeof t=="function")return 1;if(t!==void 0)return t.length}return 0}function Do(e,i){for(var t=new Array(i),l=0;l<i;++l)t[l]=e[l];return t}var Wn,$n,Pt,Nr,jr,Dr,tt,qn=Ye(()=>{he(),ce(),ue(),Pt=typeof Reflect=="object"?Reflect:null,Nr=Pt&&typeof Pt.apply=="function"?Pt.apply:function(e,i,t){return Function.prototype.apply.call(e,i,t)},$n=Pt&&typeof Pt.ownKeys=="function"?Pt.ownKeys:Object.getOwnPropertySymbols?function(e){return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e))}:function(e){return Object.getOwnPropertyNames(e)},jr=Number.isNaN||function(e){return e!=e},Wn=Be,Be.EventEmitter=Be,Be.prototype._events=void 0,Be.prototype._eventsCount=0,Be.prototype._maxListeners=void 0,Dr=10,Object.defineProperty(Be,"defaultMaxListeners",{enumerable:!0,get:function(){return Dr},set:function(e){if(typeof e!="number"||e<0||jr(e))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+e+".");Dr=e}}),Be.init=function(){this._events!==void 0&&this._events!==Object.getPrototypeOf(this)._events||(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0},Be.prototype.setMaxListeners=function(e){if(typeof e!="number"||e<0||jr(e))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+e+".");return this._maxListeners=e,this},Be.prototype.getMaxListeners=function(){return jo(this)},Be.prototype.emit=function(e){for(var i=[],t=1;t<arguments.length;t++)i.push(arguments[t]);var l=e==="error",c=this._events;if(c!==void 0)l=l&&c.error===void 0;else if(!l)return!1;if(l){var n;if(i.length>0&&(n=i[0]),n instanceof Error)throw n;var r=new Error("Unhandled error."+(n?" ("+n.message+")":""));throw r.context=n,r}var s=c[e];if(s===void 0)return!1;if(typeof s=="function")Nr(s,this,i);else{var o=s.length,a=Do(s,o);for(t=0;t<o;++t)Nr(a[t],this,i)}return!0},Be.prototype.addListener=function(e,i){return Nn(this,e,i,!1)},Be.prototype.on=Be.prototype.addListener,Be.prototype.prependListener=function(e,i){return Nn(this,e,i,!0)},Be.prototype.once=function(e,i){return yr(i),this.on(e,jn(this,e,i)),this},Be.prototype.prependOnceListener=function(e,i){return yr(i),this.prependListener(e,jn(this,e,i)),this},Be.prototype.removeListener=function(e,i){var t,l,c,n,r;if(yr(i),(l=this._events)===void 0)return this;if((t=l[e])===void 0)return this;if(t===i||t.listener===i)--this._eventsCount==0?this._events=Object.create(null):(delete l[e],l.removeListener&&this.emit("removeListener",e,t.listener||i));else if(typeof t!="function"){for(c=-1,n=t.length-1;n>=0;n--)if(t[n]===i||t[n].listener===i){r=t[n].listener,c=n;break}if(c<0)return this;c===0?t.shift():(function(s,o){for(;o+1<s.length;o++)s[o]=s[o+1];s.pop()})(t,c),t.length===1&&(l[e]=t[0]),l.removeListener!==void 0&&this.emit("removeListener",e,r||i)}return this},Be.prototype.off=Be.prototype.removeListener,Be.prototype.removeAllListeners=function(e){var i,t,l;if((t=this._events)===void 0)return this;if(t.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):t[e]!==void 0&&(--this._eventsCount==0?this._events=Object.create(null):delete t[e]),this;if(arguments.length===0){var c,n=Object.keys(t);for(l=0;l<n.length;++l)(c=n[l])!=="removeListener"&&this.removeAllListeners(c);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(typeof(i=t[e])=="function")this.removeListener(e,i);else if(i!==void 0)for(l=i.length-1;l>=0;l--)this.removeListener(e,i[l]);return this},Be.prototype.listeners=function(e){return Dn(this,e,!0)},Be.prototype.rawListeners=function(e){return Dn(this,e,!1)},Be.listenerCount=function(e,i){return typeof e.listenerCount=="function"?e.listenerCount(i):Fn.call(e,i)},Be.prototype.listenerCount=Fn,Be.prototype.eventNames=function(){return this._eventsCount>0?$n(this._events):[]},tt=Wn,tt.EventEmitter,tt.defaultMaxListeners,tt.init,tt.listenerCount,tt.EventEmitter,tt.defaultMaxListeners,tt.init,tt.listenerCount}),zt={};Ht(zt,{EventEmitter:()=>Fo,default:()=>tt,defaultMaxListeners:()=>Wo,init:()=>$o,listenerCount:()=>qo,on:()=>Ho,once:()=>Vo});var Fo,Wo,$o,qo,Ho,Vo,Zt=Ye(()=>{he(),ce(),ue(),qn(),qn(),tt.once=function(e,i){return new Promise((t,l)=>{function c(...r){n!==void 0&&e.removeListener("error",n),t(r)}let n;i!=="error"&&(n=r=>{e.removeListener(name,c),l(r)},e.once("error",n)),e.once(i,c)})},tt.on=function(e,i){let t=[],l=[],c=null,n=!1,r={async next(){let a=t.shift();if(a)return createIterResult(a,!1);if(c){let f=Promise.reject(c);return c=null,f}return n?createIterResult(void 0,!0):new Promise((f,p)=>l.push({resolve:f,reject:p}))},async return(){e.removeListener(i,s),e.removeListener("error",o),n=!0;for(let a of l)a.resolve(createIterResult(void 0,!0));return createIterResult(void 0,!0)},throw(a){c=a,e.removeListener(i,s),e.removeListener("error",o)},[Symbol.asyncIterator](){return this}};return e.on(i,s),e.on("error",o),r;function s(...a){let f=l.shift();f?f.resolve(createIterResult(a,!1)):t.push(a)}function o(a){n=!0;let f=l.shift();f?f.reject(a):c=a,r.return()}},{EventEmitter:Fo,defaultMaxListeners:Wo,init:$o,listenerCount:qo,on:Ho,once:Vo}=tt}),Sn=be((e,i)=>{"use strict";he(),ce(),ue();var{ArrayIsArray:t,ObjectSetPrototypeOf:l}=He(),{EventEmitter:c}=(Zt(),xe(zt));function n(s){c.call(this,s)}l(n.prototype,c.prototype),l(n,c),n.prototype.pipe=function(s,o){let a=this;function f(B){s.writable&&s.write(B)===!1&&a.pause&&a.pause()}a.on("data",f);function p(){a.readable&&a.resume&&a.resume()}s.on("drain",p),!s._isStdio&&(!o||o.end!==!1)&&(a.on("end",b),a.on("close",m));let g=!1;function b(){g||(g=!0,s.end())}function m(){g||(g=!0,typeof s.destroy=="function"&&s.destroy())}function y(B){T(),c.listenerCount(this,"error")===0&&this.emit("error",B)}r(a,"error",y),r(s,"error",y);function T(){a.removeListener("data",f),s.removeListener("drain",p),a.removeListener("end",b),a.removeListener("close",m),a.removeListener("error",y),s.removeListener("error",y),a.removeListener("end",T),a.removeListener("close",T),s.removeListener("close",T)}return a.on("end",T),a.on("close",T),s.on("close",T),s.emit("pipe",a),s};function r(s,o,a){if(typeof s.prependListener=="function")return s.prependListener(o,a);!s._events||!s._events[o]?s.on(o,a):t(s._events[o])?s._events[o].unshift(a):s._events[o]=[a,s._events[o]]}i.exports={Stream:n,prependListener:r}}),Cr=be((e,i)=>{"use strict";he(),ce(),ue();var{AbortError:t,codes:l}=Xe(),{isNodeStream:c,isWebStream:n,kControllerErrorFunction:r}=Et(),s=Ct(),{ERR_INVALID_ARG_TYPE:o}=l,a=(f,p)=>{if(typeof f!="object"||!("aborted"in f))throw new o(p,"AbortSignal",f)};i.exports.addAbortSignal=function(f,p){if(a(f,"signal"),!c(p)&&!n(p))throw new o("stream",["ReadableStream","WritableStream","Stream"],p);return i.exports.addAbortSignalNoValidate(f,p)},i.exports.addAbortSignalNoValidate=function(f,p){if(typeof f!="object"||!("aborted"in f))return p;let g=c(p)?()=>{p.destroy(new t(void 0,{cause:f.reason}))}:()=>{p[r](new t(void 0,{cause:f.reason}))};return f.aborted?g():(f.addEventListener("abort",g),s(p,()=>f.removeEventListener("abort",g))),p}}),ka=be((e,i)=>{"use strict";he(),ce(),ue();var{StringPrototypeSlice:t,SymbolIterator:l,TypedArrayPrototypeSet:c,Uint8Array:n}=He(),{Buffer:r}=(Ge(),xe(Qe)),{inspect:s}=wt();i.exports=class{constructor(){this.head=null,this.tail=null,this.length=0}push(o){let a={data:o,next:null};this.length>0?this.tail.next=a:this.head=a,this.tail=a,++this.length}unshift(o){let a={data:o,next:this.head};this.length===0&&(this.tail=a),this.head=a,++this.length}shift(){if(this.length===0)return;let o=this.head.data;return this.length===1?this.head=this.tail=null:this.head=this.head.next,--this.length,o}clear(){this.head=this.tail=null,this.length=0}join(o){if(this.length===0)return"";let a=this.head,f=""+a.data;for(;(a=a.next)!==null;)f+=o+a.data;return f}concat(o){if(this.length===0)return r.alloc(0);let a=r.allocUnsafe(o>>>0),f=this.head,p=0;for(;f;)c(a,f.data,p),p+=f.data.length,f=f.next;return a}consume(o,a){let f=this.head.data;if(o<f.length){let p=f.slice(0,o);return this.head.data=f.slice(o),p}return o===f.length?this.shift():a?this._getString(o):this._getBuffer(o)}first(){return this.head.data}*[l](){for(let o=this.head;o;o=o.next)yield o.data}_getString(o){let a="",f=this.head,p=0;do{let g=f.data;if(o>g.length)a+=g,o-=g.length;else{o===g.length?(a+=g,++p,f.next?this.head=f.next:this.head=this.tail=null):(a+=t(g,0,o),this.head=f,f.data=t(g,o));break}++p}while((f=f.next)!==null);return this.length-=p,a}_getBuffer(o){let a=r.allocUnsafe(o),f=o,p=this.head,g=0;do{let b=p.data;if(o>b.length)c(a,b,f-o),o-=b.length;else{o===b.length?(c(a,b,f-o),++g,p.next?this.head=p.next:this.head=this.tail=null):(c(a,new n(b.buffer,b.byteOffset,o),f-o),this.head=p,p.data=b.slice(o));break}++g}while((p=p.next)!==null);return this.length-=g,a}[Symbol.for("nodejs.util.inspect.custom")](o,a){return s(this,{...a,depth:0,customInspect:!1})}}}),An=be((e,i)=>{"use strict";he(),ce(),ue();var{MathFloor:t,NumberIsInteger:l}=He(),{ERR_INVALID_ARG_VALUE:c}=Xe().codes;function n(o,a,f){return o.highWaterMark!=null?o.highWaterMark:a?o[f]:null}function r(o){return o?16:16*1024}function s(o,a,f,p){let g=n(a,p,f);if(g!=null){if(!l(g)||g<0){let b=p?`options.${f}`:"options.highWaterMark";throw new c(b,g)}return t(g)}return r(o.objectMode)}i.exports={getHighWaterMark:s,getDefaultHighWaterMark:r}});function Hn(e){var i=e.length;if(i%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var t=e.indexOf("=");return t===-1&&(t=i),[t,t===i?0:4-t%4]}function Ra(e,i,t){for(var l,c,n=[],r=i;r<t;r+=3)l=(e[r]<<16&16711680)+(e[r+1]<<8&65280)+(255&e[r+2]),n.push(st[(c=l)>>18&63]+st[c>>12&63]+st[c>>6&63]+st[63&c]);return n.join("")}function mt(e){if(e>2147483647)throw new RangeError('The value "'+e+'" is invalid for option "size"');var i=new Uint8Array(e);return Object.setPrototypeOf(i,pe.prototype),i}function pe(e,i,t){if(typeof e=="number"){if(typeof i=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return rn(e)}return zo(e,i,t)}function zo(e,i,t){if(typeof e=="string")return(function(n,r){if(typeof r=="string"&&r!==""||(r="utf8"),!pe.isEncoding(r))throw new TypeError("Unknown encoding: "+r);var s=0|Yo(n,r),o=mt(s),a=o.write(n,r);return a!==s&&(o=o.slice(0,a)),o})(e,i);if(ArrayBuffer.isView(e))return Fr(e);if(e==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof e);if(yt(e,ArrayBuffer)||e&&yt(e.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(yt(e,SharedArrayBuffer)||e&&yt(e.buffer,SharedArrayBuffer)))return Oa(e,i,t);if(typeof e=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');var l=e.valueOf&&e.valueOf();if(l!=null&&l!==e)return pe.from(l,i,t);var c=(function(n){if(pe.isBuffer(n)){var r=0|In(n.length),s=mt(r);return s.length===0||n.copy(s,0,0,r),s}if(n.length!==void 0)return typeof n.length!="number"||Tn(n.length)?mt(0):Fr(n);if(n.type==="Buffer"&&Array.isArray(n.data))return Fr(n.data)})(e);if(c)return c;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof e[Symbol.toPrimitive]=="function")return pe.from(e[Symbol.toPrimitive]("string"),i,t);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof e)}function Ko(e){if(typeof e!="number")throw new TypeError('"size" argument must be of type number');if(e<0)throw new RangeError('The value "'+e+'" is invalid for option "size"')}function rn(e){return Ko(e),mt(e<0?0:0|In(e))}function Fr(e){for(var i=e.length<0?0:0|In(e.length),t=mt(i),l=0;l<i;l+=1)t[l]=255&e[l];return t}function Oa(e,i,t){if(i<0||e.byteLength<i)throw new RangeError('"offset" is outside of buffer bounds');if(e.byteLength<i+(t||0))throw new RangeError('"length" is outside of buffer bounds');var l;return l=i===void 0&&t===void 0?new Uint8Array(e):t===void 0?new Uint8Array(e,i):new Uint8Array(e,i,t),Object.setPrototypeOf(l,pe.prototype),l}function In(e){if(e>=2147483647)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x7fffffff bytes");return 0|e}function Yo(e,i){if(pe.isBuffer(e))return e.length;if(ArrayBuffer.isView(e)||yt(e,ArrayBuffer))return e.byteLength;if(typeof e!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof e);var t=e.length,l=arguments.length>2&&arguments[2]===!0;if(!l&&t===0)return 0;for(var c=!1;;)switch(i){case"ascii":case"latin1":case"binary":return t;case"utf8":case"utf-8":return nn(e).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return 2*t;case"hex":return t>>>1;case"base64":return Zo(e).length;default:if(c)return l?-1:nn(e).length;i=(""+i).toLowerCase(),c=!0}}function Ca(e,i,t){var l=!1;if((i===void 0||i<0)&&(i=0),i>this.length||((t===void 0||t>this.length)&&(t=this.length),t<=0)||(t>>>=0)<=(i>>>=0))return"";for(e||(e="utf8");;)switch(e){case"hex":return Da(this,i,t);case"utf8":case"utf-8":return Go(this,i,t);case"ascii":return Na(this,i,t);case"latin1":case"binary":return ja(this,i,t);case"base64":return La(this,i,t);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Fa(this,i,t);default:if(l)throw new TypeError("Unknown encoding: "+e);e=(e+"").toLowerCase(),l=!0}}function Bt(e,i,t){var l=e[i];e[i]=e[t],e[t]=l}function Vn(e,i,t,l,c){if(e.length===0)return-1;if(typeof t=="string"?(l=t,t=0):t>2147483647?t=2147483647:t<-2147483648&&(t=-2147483648),Tn(t=+t)&&(t=c?0:e.length-1),t<0&&(t=e.length+t),t>=e.length){if(c)return-1;t=e.length-1}else if(t<0){if(!c)return-1;t=0}if(typeof i=="string"&&(i=pe.from(i,l)),pe.isBuffer(i))return i.length===0?-1:zn(e,i,t,l,c);if(typeof i=="number")return i&=255,typeof Uint8Array.prototype.indexOf=="function"?c?Uint8Array.prototype.indexOf.call(e,i,t):Uint8Array.prototype.lastIndexOf.call(e,i,t):zn(e,[i],t,l,c);throw new TypeError("val must be string, number or Buffer")}function zn(e,i,t,l,c){var n,r=1,s=e.length,o=i.length;if(l!==void 0&&((l=String(l).toLowerCase())==="ucs2"||l==="ucs-2"||l==="utf16le"||l==="utf-16le")){if(e.length<2||i.length<2)return-1;r=2,s/=2,o/=2,t/=2}function a(b,m){return r===1?b[m]:b.readUInt16BE(m*r)}if(c){var f=-1;for(n=t;n<s;n++)if(a(e,n)===a(i,f===-1?0:n-f)){if(f===-1&&(f=n),n-f+1===o)return f*r}else f!==-1&&(n-=n-f),f=-1}else for(t+o>s&&(t=s-o),n=t;n>=0;n--){for(var p=!0,g=0;g<o;g++)if(a(e,n+g)!==a(i,g)){p=!1;break}if(p)return n}return-1}function Pa(e,i,t,l){t=Number(t)||0;var c=e.length-t;l?(l=Number(l))>c&&(l=c):l=c;var n=i.length;l>n/2&&(l=n/2);for(var r=0;r<l;++r){var s=parseInt(i.substr(2*r,2),16);if(Tn(s))return r;e[t+r]=s}return r}function Ba(e,i,t,l){return Pr(nn(i,e.length-t),e,t,l)}function Qo(e,i,t,l){return Pr((function(c){for(var n=[],r=0;r<c.length;++r)n.push(255&c.charCodeAt(r));return n})(i),e,t,l)}function xa(e,i,t,l){return Qo(e,i,t,l)}function Ma(e,i,t,l){return Pr(Zo(i),e,t,l)}function Ua(e,i,t,l){return Pr((function(c,n){for(var r,s,o,a=[],f=0;f<c.length&&!((n-=2)<0);++f)r=c.charCodeAt(f),s=r>>8,o=r%256,a.push(o),a.push(s);return a})(i,e.length-t),e,t,l)}function La(e,i,t){return i===0&&t===e.length?Ir.fromByteArray(e):Ir.fromByteArray(e.slice(i,t))}function Go(e,i,t){t=Math.min(e.length,t);for(var l=[],c=i;c<t;){var n,r,s,o,a=e[c],f=null,p=a>239?4:a>223?3:a>191?2:1;if(c+p<=t)switch(p){case 1:a<128&&(f=a);break;case 2:(192&(n=e[c+1]))==128&&(o=(31&a)<<6|63&n)>127&&(f=o);break;case 3:n=e[c+1],r=e[c+2],(192&n)==128&&(192&r)==128&&(o=(15&a)<<12|(63&n)<<6|63&r)>2047&&(o<55296||o>57343)&&(f=o);break;case 4:n=e[c+1],r=e[c+2],s=e[c+3],(192&n)==128&&(192&r)==128&&(192&s)==128&&(o=(15&a)<<18|(63&n)<<12|(63&r)<<6|63&s)>65535&&o<1114112&&(f=o)}f===null?(f=65533,p=1):f>65535&&(f-=65536,l.push(f>>>10&1023|55296),f=56320|1023&f),l.push(f),c+=p}return(function(g){var b=g.length;if(b<=4096)return String.fromCharCode.apply(String,g);for(var m="",y=0;y<b;)m+=String.fromCharCode.apply(String,g.slice(y,y+=4096));return m})(l)}function Na(e,i,t){var l="";t=Math.min(e.length,t);for(var c=i;c<t;++c)l+=String.fromCharCode(127&e[c]);return l}function ja(e,i,t){var l="";t=Math.min(e.length,t);for(var c=i;c<t;++c)l+=String.fromCharCode(e[c]);return l}function Da(e,i,t){var l=e.length;(!i||i<0)&&(i=0),(!t||t<0||t>l)&&(t=l);for(var c="",n=i;n<t;++n)c+=es[e[n]];return c}function Fa(e,i,t){for(var l=e.slice(i,t),c="",n=0;n<l.length;n+=2)c+=String.fromCharCode(l[n]+256*l[n+1]);return c}function ze(e,i,t){if(e%1!=0||e<0)throw new RangeError("offset is not uint");if(e+i>t)throw new RangeError("Trying to access beyond buffer length")}function Ze(e,i,t,l,c,n){if(!pe.isBuffer(e))throw new TypeError('"buffer" argument must be a Buffer instance');if(i>c||i<n)throw new RangeError('"value" argument is out of bounds');if(t+l>e.length)throw new RangeError("Index out of range")}function Jo(e,i,t,l,c,n){if(t+l>e.length)throw new RangeError("Index out of range");if(t<0)throw new RangeError("Index out of range")}function Kn(e,i,t,l,c){return i=+i,t>>>=0,c||Jo(e,0,t,4),jt.write(e,i,t,l,23,4),t+4}function Yn(e,i,t,l,c){return i=+i,t>>>=0,c||Jo(e,0,t,8),jt.write(e,i,t,l,52,8),t+8}function nn(e,i){var t;i=i||1/0;for(var l=e.length,c=null,n=[],r=0;r<l;++r){if((t=e.charCodeAt(r))>55295&&t<57344){if(!c){if(t>56319){(i-=3)>-1&&n.push(239,191,189);continue}if(r+1===l){(i-=3)>-1&&n.push(239,191,189);continue}c=t;continue}if(t<56320){(i-=3)>-1&&n.push(239,191,189),c=t;continue}t=65536+(c-55296<<10|t-56320)}else c&&(i-=3)>-1&&n.push(239,191,189);if(c=null,t<128){if((i-=1)<0)break;n.push(t)}else if(t<2048){if((i-=2)<0)break;n.push(t>>6|192,63&t|128)}else if(t<65536){if((i-=3)<0)break;n.push(t>>12|224,t>>6&63|128,63&t|128)}else{if(!(t<1114112))throw new Error("Invalid code point");if((i-=4)<0)break;n.push(t>>18|240,t>>12&63|128,t>>6&63|128,63&t|128)}}return n}function Zo(e){return Ir.toByteArray((function(i){if((i=(i=i.split("=")[0]).trim().replace(Xo,"")).length<2)return"";for(;i.length%4!=0;)i+="=";return i})(e))}function Pr(e,i,t,l){for(var c=0;c<l&&!(c+t>=i.length||c>=e.length);++c)i[c+t]=e[c];return c}function yt(e,i){return e instanceof i||e!=null&&e.constructor!=null&&e.constructor.name!=null&&e.constructor.name===i.name}function Tn(e){return e!=e}function Qn(e,i){for(var t in e)i[t]=e[t]}function xt(e,i,t){return nt(e,i,t)}function er(e){var i;switch(this.encoding=(function(t){var l=(function(c){if(!c)return"utf8";for(var n;;)switch(c){case"utf8":case"utf-8":return"utf8";case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return"utf16le";case"latin1":case"binary":return"latin1";case"base64":case"ascii":case"hex":return c;default:if(n)return;c=(""+c).toLowerCase(),n=!0}})(t);if(typeof l!="string"&&(Tr.isEncoding===on||!on(t)))throw new Error("Unknown encoding: "+t);return l||t})(e),this.encoding){case"utf16le":this.text=$a,this.end=qa,i=4;break;case"utf8":this.fillLast=Wa,i=4;break;case"base64":this.text=Ha,this.end=Va,i=3;break;default:return this.write=za,this.end=Ka,void 0}this.lastNeed=0,this.lastTotal=0,this.lastChar=Tr.allocUnsafe(i)}function Wr(e){return e<=127?0:e>>5==6?2:e>>4==14?3:e>>3==30?4:e>>6==2?-1:-2}function Wa(e){var i=this.lastTotal-this.lastNeed,t=(function(l,c,n){if((192&c[0])!=128)return l.lastNeed=0,"\uFFFD";if(l.lastNeed>1&&c.length>1){if((192&c[1])!=128)return l.lastNeed=1,"\uFFFD";if(l.lastNeed>2&&c.length>2&&(192&c[2])!=128)return l.lastNeed=2,"\uFFFD"}})(this,e);return t!==void 0?t:this.lastNeed<=e.length?(e.copy(this.lastChar,i,0,this.lastNeed),this.lastChar.toString(this.encoding,0,this.lastTotal)):(e.copy(this.lastChar,i,0,e.length),this.lastNeed-=e.length,void 0)}function $a(e,i){if((e.length-i)%2==0){var t=e.toString("utf16le",i);if(t){var l=t.charCodeAt(t.length-1);if(l>=55296&&l<=56319)return this.lastNeed=2,this.lastTotal=4,this.lastChar[0]=e[e.length-2],this.lastChar[1]=e[e.length-1],t.slice(0,-1)}return t}return this.lastNeed=1,this.lastTotal=2,this.lastChar[0]=e[e.length-1],e.toString("utf16le",i,e.length-1)}function qa(e){var i=e&&e.length?this.write(e):"";if(this.lastNeed){var t=this.lastTotal-this.lastNeed;return i+this.lastChar.toString("utf16le",0,t)}return i}function Ha(e,i){var t=(e.length-i)%3;return t===0?e.toString("base64",i):(this.lastNeed=3-t,this.lastTotal=3,t===1?this.lastChar[0]=e[e.length-1]:(this.lastChar[0]=e[e.length-2],this.lastChar[1]=e[e.length-1]),e.toString("base64",i,e.length-t))}function Va(e){var i=e&&e.length?this.write(e):"";return this.lastNeed?i+this.lastChar.toString("base64",0,3-this.lastNeed):i}function za(e){return e.toString(this.encoding)}function Ka(e){return e&&e.length?this.write(e):""}var Gn,st,et,Jn,ur,Mt,Zn,Xn,at,Ir,jt,$r,Xo,es,tr,rr,nt,eo,Gt,Tr,on,to=Ye(()=>{for(he(),ce(),ue(),Gn={byteLength:function(e){var i=Hn(e),t=i[0],l=i[1];return 3*(t+l)/4-l},toByteArray:function(e){var i,t,l=Hn(e),c=l[0],n=l[1],r=new Jn((function(a,f,p){return 3*(f+p)/4-p})(0,c,n)),s=0,o=n>0?c-4:c;for(t=0;t<o;t+=4)i=et[e.charCodeAt(t)]<<18|et[e.charCodeAt(t+1)]<<12|et[e.charCodeAt(t+2)]<<6|et[e.charCodeAt(t+3)],r[s++]=i>>16&255,r[s++]=i>>8&255,r[s++]=255&i;return n===2&&(i=et[e.charCodeAt(t)]<<2|et[e.charCodeAt(t+1)]>>4,r[s++]=255&i),n===1&&(i=et[e.charCodeAt(t)]<<10|et[e.charCodeAt(t+1)]<<4|et[e.charCodeAt(t+2)]>>2,r[s++]=i>>8&255,r[s++]=255&i),r},fromByteArray:function(e){for(var i,t=e.length,l=t%3,c=[],n=0,r=t-l;n<r;n+=16383)c.push(Ra(e,n,n+16383>r?r:n+16383));return l===1?(i=e[t-1],c.push(st[i>>2]+st[i<<4&63]+"==")):l===2&&(i=(e[t-2]<<8)+e[t-1],c.push(st[i>>10]+st[i>>4&63]+st[i<<2&63]+"=")),c.join("")}},st=[],et=[],Jn=typeof Uint8Array<"u"?Uint8Array:Array,ur="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Mt=0,Zn=ur.length;Mt<Zn;++Mt)st[Mt]=ur[Mt],et[ur.charCodeAt(Mt)]=Mt;et[45]=62,et[95]=63,Xn={read:function(e,i,t,l,c){var n,r,s=8*c-l-1,o=(1<<s)-1,a=o>>1,f=-7,p=t?c-1:0,g=t?-1:1,b=e[i+p];for(p+=g,n=b&(1<<-f)-1,b>>=-f,f+=s;f>0;n=256*n+e[i+p],p+=g,f-=8);for(r=n&(1<<-f)-1,n>>=-f,f+=l;f>0;r=256*r+e[i+p],p+=g,f-=8);if(n===0)n=1-a;else{if(n===o)return r?NaN:1/0*(b?-1:1);r+=Math.pow(2,l),n-=a}return(b?-1:1)*r*Math.pow(2,n-l)},write:function(e,i,t,l,c,n){var r,s,o,a=8*n-c-1,f=(1<<a)-1,p=f>>1,g=c===23?Math.pow(2,-24)-Math.pow(2,-77):0,b=l?0:n-1,m=l?1:-1,y=i<0||i===0&&1/i<0?1:0;for(i=Math.abs(i),isNaN(i)||i===1/0?(s=isNaN(i)?1:0,r=f):(r=Math.floor(Math.log(i)/Math.LN2),i*(o=Math.pow(2,-r))<1&&(r--,o*=2),(i+=r+p>=1?g/o:g*Math.pow(2,1-p))*o>=2&&(r++,o/=2),r+p>=f?(s=0,r=f):r+p>=1?(s=(i*o-1)*Math.pow(2,c),r+=p):(s=i*Math.pow(2,p-1)*Math.pow(2,c),r=0));c>=8;e[t+b]=255&s,b+=m,s/=256,c-=8);for(r=r<<c|s,a+=c;a>0;e[t+b]=255&r,b+=m,r/=256,a-=8);e[t+b-m]|=128*y}},at={},Ir=Gn,jt=Xn,$r=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null,at.Buffer=pe,at.SlowBuffer=function(e){return+e!=e&&(e=0),pe.alloc(+e)},at.INSPECT_MAX_BYTES=50,at.kMaxLength=2147483647,pe.TYPED_ARRAY_SUPPORT=(function(){try{var e=new Uint8Array(1),i={foo:function(){return 42}};return Object.setPrototypeOf(i,Uint8Array.prototype),Object.setPrototypeOf(e,i),e.foo()===42}catch(t){return!1}})(),pe.TYPED_ARRAY_SUPPORT||typeof console>"u"||typeof console.error!="function"||console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."),Object.defineProperty(pe.prototype,"parent",{enumerable:!0,get:function(){if(pe.isBuffer(this))return this.buffer}}),Object.defineProperty(pe.prototype,"offset",{enumerable:!0,get:function(){if(pe.isBuffer(this))return this.byteOffset}}),pe.poolSize=8192,pe.from=function(e,i,t){return zo(e,i,t)},Object.setPrototypeOf(pe.prototype,Uint8Array.prototype),Object.setPrototypeOf(pe,Uint8Array),pe.alloc=function(e,i,t){return(function(l,c,n){return Ko(l),l<=0?mt(l):c!==void 0?typeof n=="string"?mt(l).fill(c,n):mt(l).fill(c):mt(l)})(e,i,t)},pe.allocUnsafe=function(e){return rn(e)},pe.allocUnsafeSlow=function(e){return rn(e)},pe.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==pe.prototype},pe.compare=function(e,i){if(yt(e,Uint8Array)&&(e=pe.from(e,e.offset,e.byteLength)),yt(i,Uint8Array)&&(i=pe.from(i,i.offset,i.byteLength)),!pe.isBuffer(e)||!pe.isBuffer(i))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===i)return 0;for(var t=e.length,l=i.length,c=0,n=Math.min(t,l);c<n;++c)if(e[c]!==i[c]){t=e[c],l=i[c];break}return t<l?-1:l<t?1:0},pe.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},pe.concat=function(e,i){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return pe.alloc(0);var t;if(i===void 0)for(i=0,t=0;t<e.length;++t)i+=e[t].length;var l=pe.allocUnsafe(i),c=0;for(t=0;t<e.length;++t){var n=e[t];if(yt(n,Uint8Array)&&(n=pe.from(n)),!pe.isBuffer(n))throw new TypeError('"list" argument must be an Array of Buffers');n.copy(l,c),c+=n.length}return l},pe.byteLength=Yo,pe.prototype._isBuffer=!0,pe.prototype.swap16=function(){var e=this.length;if(e%2!=0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(var i=0;i<e;i+=2)Bt(this,i,i+1);return this},pe.prototype.swap32=function(){var e=this.length;if(e%4!=0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(var i=0;i<e;i+=4)Bt(this,i,i+3),Bt(this,i+1,i+2);return this},pe.prototype.swap64=function(){var e=this.length;if(e%8!=0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(var i=0;i<e;i+=8)Bt(this,i,i+7),Bt(this,i+1,i+6),Bt(this,i+2,i+5),Bt(this,i+3,i+4);return this},pe.prototype.toString=function(){var e=this.length;return e===0?"":arguments.length===0?Go(this,0,e):Ca.apply(this,arguments)},pe.prototype.toLocaleString=pe.prototype.toString,pe.prototype.equals=function(e){if(!pe.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e||pe.compare(this,e)===0},pe.prototype.inspect=function(){var e="",i=at.INSPECT_MAX_BYTES;return e=this.toString("hex",0,i).replace(/(.{2})/g,"$1 ").trim(),this.length>i&&(e+=" ... "),"<Buffer "+e+">"},$r&&(pe.prototype[$r]=pe.prototype.inspect),pe.prototype.compare=function(e,i,t,l,c){if(yt(e,Uint8Array)&&(e=pe.from(e,e.offset,e.byteLength)),!pe.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(i===void 0&&(i=0),t===void 0&&(t=e?e.length:0),l===void 0&&(l=0),c===void 0&&(c=this.length),i<0||t>e.length||l<0||c>this.length)throw new RangeError("out of range index");if(l>=c&&i>=t)return 0;if(l>=c)return-1;if(i>=t)return 1;if(this===e)return 0;for(var n=(c>>>=0)-(l>>>=0),r=(t>>>=0)-(i>>>=0),s=Math.min(n,r),o=this.slice(l,c),a=e.slice(i,t),f=0;f<s;++f)if(o[f]!==a[f]){n=o[f],r=a[f];break}return n<r?-1:r<n?1:0},pe.prototype.includes=function(e,i,t){return this.indexOf(e,i,t)!==-1},pe.prototype.indexOf=function(e,i,t){return Vn(this,e,i,t,!0)},pe.prototype.lastIndexOf=function(e,i,t){return Vn(this,e,i,t,!1)},pe.prototype.write=function(e,i,t,l){if(i===void 0)l="utf8",t=this.length,i=0;else if(t===void 0&&typeof i=="string")l=i,t=this.length,i=0;else{if(!isFinite(i))throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");i>>>=0,isFinite(t)?(t>>>=0,l===void 0&&(l="utf8")):(l=t,t=void 0)}var c=this.length-i;if((t===void 0||t>c)&&(t=c),e.length>0&&(t<0||i<0)||i>this.length)throw new RangeError("Attempt to write outside buffer bounds");l||(l="utf8");for(var n=!1;;)switch(l){case"hex":return Pa(this,e,i,t);case"utf8":case"utf-8":return Ba(this,e,i,t);case"ascii":return Qo(this,e,i,t);case"latin1":case"binary":return xa(this,e,i,t);case"base64":return Ma(this,e,i,t);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ua(this,e,i,t);default:if(n)throw new TypeError("Unknown encoding: "+l);l=(""+l).toLowerCase(),n=!0}},pe.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}},pe.prototype.slice=function(e,i){var t=this.length;(e=~~e)<0?(e+=t)<0&&(e=0):e>t&&(e=t),(i=i===void 0?t:~~i)<0?(i+=t)<0&&(i=0):i>t&&(i=t),i<e&&(i=e);var l=this.subarray(e,i);return Object.setPrototypeOf(l,pe.prototype),l},pe.prototype.readUIntLE=function(e,i,t){e>>>=0,i>>>=0,t||ze(e,i,this.length);for(var l=this[e],c=1,n=0;++n<i&&(c*=256);)l+=this[e+n]*c;return l},pe.prototype.readUIntBE=function(e,i,t){e>>>=0,i>>>=0,t||ze(e,i,this.length);for(var l=this[e+--i],c=1;i>0&&(c*=256);)l+=this[e+--i]*c;return l},pe.prototype.readUInt8=function(e,i){return e>>>=0,i||ze(e,1,this.length),this[e]},pe.prototype.readUInt16LE=function(e,i){return e>>>=0,i||ze(e,2,this.length),this[e]|this[e+1]<<8},pe.prototype.readUInt16BE=function(e,i){return e>>>=0,i||ze(e,2,this.length),this[e]<<8|this[e+1]},pe.prototype.readUInt32LE=function(e,i){return e>>>=0,i||ze(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+16777216*this[e+3]},pe.prototype.readUInt32BE=function(e,i){return e>>>=0,i||ze(e,4,this.length),16777216*this[e]+(this[e+1]<<16|this[e+2]<<8|this[e+3])},pe.prototype.readIntLE=function(e,i,t){e>>>=0,i>>>=0,t||ze(e,i,this.length);for(var l=this[e],c=1,n=0;++n<i&&(c*=256);)l+=this[e+n]*c;return l>=(c*=128)&&(l-=Math.pow(2,8*i)),l},pe.prototype.readIntBE=function(e,i,t){e>>>=0,i>>>=0,t||ze(e,i,this.length);for(var l=i,c=1,n=this[e+--l];l>0&&(c*=256);)n+=this[e+--l]*c;return n>=(c*=128)&&(n-=Math.pow(2,8*i)),n},pe.prototype.readInt8=function(e,i){return e>>>=0,i||ze(e,1,this.length),128&this[e]?-1*(255-this[e]+1):this[e]},pe.prototype.readInt16LE=function(e,i){e>>>=0,i||ze(e,2,this.length);var t=this[e]|this[e+1]<<8;return 32768&t?4294901760|t:t},pe.prototype.readInt16BE=function(e,i){e>>>=0,i||ze(e,2,this.length);var t=this[e+1]|this[e]<<8;return 32768&t?4294901760|t:t},pe.prototype.readInt32LE=function(e,i){return e>>>=0,i||ze(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24},pe.prototype.readInt32BE=function(e,i){return e>>>=0,i||ze(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]},pe.prototype.readFloatLE=function(e,i){return e>>>=0,i||ze(e,4,this.length),jt.read(this,e,!0,23,4)},pe.prototype.readFloatBE=function(e,i){return e>>>=0,i||ze(e,4,this.length),jt.read(this,e,!1,23,4)},pe.prototype.readDoubleLE=function(e,i){return e>>>=0,i||ze(e,8,this.length),jt.read(this,e,!0,52,8)},pe.prototype.readDoubleBE=function(e,i){return e>>>=0,i||ze(e,8,this.length),jt.read(this,e,!1,52,8)},pe.prototype.writeUIntLE=function(e,i,t,l){e=+e,i>>>=0,t>>>=0,l||Ze(this,e,i,t,Math.pow(2,8*t)-1,0);var c=1,n=0;for(this[i]=255&e;++n<t&&(c*=256);)this[i+n]=e/c&255;return i+t},pe.prototype.writeUIntBE=function(e,i,t,l){e=+e,i>>>=0,t>>>=0,l||Ze(this,e,i,t,Math.pow(2,8*t)-1,0);var c=t-1,n=1;for(this[i+c]=255&e;--c>=0&&(n*=256);)this[i+c]=e/n&255;return i+t},pe.prototype.writeUInt8=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,1,255,0),this[i]=255&e,i+1},pe.prototype.writeUInt16LE=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,2,65535,0),this[i]=255&e,this[i+1]=e>>>8,i+2},pe.prototype.writeUInt16BE=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,2,65535,0),this[i]=e>>>8,this[i+1]=255&e,i+2},pe.prototype.writeUInt32LE=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,4,4294967295,0),this[i+3]=e>>>24,this[i+2]=e>>>16,this[i+1]=e>>>8,this[i]=255&e,i+4},pe.prototype.writeUInt32BE=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,4,4294967295,0),this[i]=e>>>24,this[i+1]=e>>>16,this[i+2]=e>>>8,this[i+3]=255&e,i+4},pe.prototype.writeIntLE=function(e,i,t,l){if(e=+e,i>>>=0,!l){var c=Math.pow(2,8*t-1);Ze(this,e,i,t,c-1,-c)}var n=0,r=1,s=0;for(this[i]=255&e;++n<t&&(r*=256);)e<0&&s===0&&this[i+n-1]!==0&&(s=1),this[i+n]=(e/r>>0)-s&255;return i+t},pe.prototype.writeIntBE=function(e,i,t,l){if(e=+e,i>>>=0,!l){var c=Math.pow(2,8*t-1);Ze(this,e,i,t,c-1,-c)}var n=t-1,r=1,s=0;for(this[i+n]=255&e;--n>=0&&(r*=256);)e<0&&s===0&&this[i+n+1]!==0&&(s=1),this[i+n]=(e/r>>0)-s&255;return i+t},pe.prototype.writeInt8=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,1,127,-128),e<0&&(e=255+e+1),this[i]=255&e,i+1},pe.prototype.writeInt16LE=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,2,32767,-32768),this[i]=255&e,this[i+1]=e>>>8,i+2},pe.prototype.writeInt16BE=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,2,32767,-32768),this[i]=e>>>8,this[i+1]=255&e,i+2},pe.prototype.writeInt32LE=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,4,2147483647,-2147483648),this[i]=255&e,this[i+1]=e>>>8,this[i+2]=e>>>16,this[i+3]=e>>>24,i+4},pe.prototype.writeInt32BE=function(e,i,t){return e=+e,i>>>=0,t||Ze(this,e,i,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[i]=e>>>24,this[i+1]=e>>>16,this[i+2]=e>>>8,this[i+3]=255&e,i+4},pe.prototype.writeFloatLE=function(e,i,t){return Kn(this,e,i,!0,t)},pe.prototype.writeFloatBE=function(e,i,t){return Kn(this,e,i,!1,t)},pe.prototype.writeDoubleLE=function(e,i,t){return Yn(this,e,i,!0,t)},pe.prototype.writeDoubleBE=function(e,i,t){return Yn(this,e,i,!1,t)},pe.prototype.copy=function(e,i,t,l){if(!pe.isBuffer(e))throw new TypeError("argument should be a Buffer");if(t||(t=0),l||l===0||(l=this.length),i>=e.length&&(i=e.length),i||(i=0),l>0&&l<t&&(l=t),l===t||e.length===0||this.length===0)return 0;if(i<0)throw new RangeError("targetStart out of bounds");if(t<0||t>=this.length)throw new RangeError("Index out of range");if(l<0)throw new RangeError("sourceEnd out of bounds");l>this.length&&(l=this.length),e.length-i<l-t&&(l=e.length-i+t);var c=l-t;if(this===e&&typeof Uint8Array.prototype.copyWithin=="function")this.copyWithin(i,t,l);else if(this===e&&t<i&&i<l)for(var n=c-1;n>=0;--n)e[n+i]=this[n+t];else Uint8Array.prototype.set.call(e,this.subarray(t,l),i);return c},pe.prototype.fill=function(e,i,t,l){if(typeof e=="string"){if(typeof i=="string"?(l=i,i=0,t=this.length):typeof t=="string"&&(l=t,t=this.length),l!==void 0&&typeof l!="string")throw new TypeError("encoding must be a string");if(typeof l=="string"&&!pe.isEncoding(l))throw new TypeError("Unknown encoding: "+l);if(e.length===1){var c=e.charCodeAt(0);(l==="utf8"&&c<128||l==="latin1")&&(e=c)}}else typeof e=="number"?e&=255:typeof e=="boolean"&&(e=Number(e));if(i<0||this.length<i||this.length<t)throw new RangeError("Out of range index");if(t<=i)return this;var n;if(i>>>=0,t=t===void 0?this.length:t>>>0,e||(e=0),typeof e=="number")for(n=i;n<t;++n)this[n]=e;else{var r=pe.isBuffer(e)?e:pe.from(e,l),s=r.length;if(s===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(n=0;n<t-i;++n)this[n+i]=r[n%s]}return this},Xo=/[^+/0-9A-Za-z-_]/g,es=(function(){for(var e=new Array(256),i=0;i<16;++i)for(var t=16*i,l=0;l<16;++l)e[t+l]="0123456789abcdef"[i]+"0123456789abcdef"[l];return e})(),at.Buffer,at.INSPECT_MAX_BYTES,at.kMaxLength,tr={},rr=at,nt=rr.Buffer,nt.from&&nt.alloc&&nt.allocUnsafe&&nt.allocUnsafeSlow?tr=rr:(Qn(rr,tr),tr.Buffer=xt),xt.prototype=Object.create(nt.prototype),Qn(nt,xt),xt.from=function(e,i,t){if(typeof e=="number")throw new TypeError("Argument must not be a number");return nt(e,i,t)},xt.alloc=function(e,i,t){if(typeof e!="number")throw new TypeError("Argument must be a number");var l=nt(e);return i!==void 0?typeof t=="string"?l.fill(i,t):l.fill(i):l.fill(0),l},xt.allocUnsafe=function(e){if(typeof e!="number")throw new TypeError("Argument must be a number");return nt(e)},xt.allocUnsafeSlow=function(e){if(typeof e!="number")throw new TypeError("Argument must be a number");return rr.SlowBuffer(e)},eo=tr,Gt={},Tr=eo.Buffer,on=Tr.isEncoding||function(e){switch((e=""+e)&&e.toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":case"raw":return!0;default:return!1}},Gt.StringDecoder=er,er.prototype.write=function(e){if(e.length===0)return"";var i,t;if(this.lastNeed){if((i=this.fillLast(e))===void 0)return"";t=this.lastNeed,this.lastNeed=0}else t=0;return t<e.length?i?i+this.text(e,t):this.text(e,t):i||""},er.prototype.end=function(e){var i=e&&e.length?this.write(e):"";return this.lastNeed?i+"\uFFFD":i},er.prototype.text=function(e,i){var t=(function(c,n,r){var s=n.length-1;if(s<r)return 0;var o=Wr(n[s]);return o>=0?(o>0&&(c.lastNeed=o-1),o):--s<r||o===-2?0:(o=Wr(n[s]))>=0?(o>0&&(c.lastNeed=o-2),o):--s<r||o===-2?0:(o=Wr(n[s]))>=0?(o>0&&(o===2?o=0:c.lastNeed=o-3),o):0})(this,e,i);if(!this.lastNeed)return e.toString("utf8",i);this.lastTotal=t;var l=e.length-(t-this.lastNeed);return e.copy(this.lastChar,0,l),e.toString("utf8",i,l)},er.prototype.fillLast=function(e){if(this.lastNeed<=e.length)return e.copy(this.lastChar,this.lastTotal-this.lastNeed,0,this.lastNeed),this.lastChar.toString(this.encoding,0,this.lastTotal);e.copy(this.lastChar,this.lastTotal-this.lastNeed,0,e.length),this.lastNeed-=e.length},Gt.StringDecoder,Gt.StringDecoder}),ts={};Ht(ts,{StringDecoder:()=>rs,default:()=>Gt});var rs,Ya=Ye(()=>{he(),ce(),ue(),to(),to(),rs=Gt.StringDecoder}),is=be((e,i)=>{"use strict";he(),ce(),ue();var t=Vt(),{PromisePrototypeThen:l,SymbolAsyncIterator:c,SymbolIterator:n}=He(),{Buffer:r}=(Ge(),xe(Qe)),{ERR_INVALID_ARG_TYPE:s,ERR_STREAM_NULL_VALUES:o}=Xe().codes;function a(f,p,g){let b;if(typeof p=="string"||p instanceof r)return new f({objectMode:!0,...g,read(){this.push(p),this.push(null)}});let m;if(p&&p[c])m=!0,b=p[c]();else if(p&&p[n])m=!1,b=p[n]();else throw new s("iterable",["Iterable"],p);let y=new f({objectMode:!0,highWaterMark:1,...g}),T=!1;y._read=function(){T||(T=!0,k())},y._destroy=function(v,M){l(B(v),()=>t.nextTick(M,v),$=>t.nextTick(M,$||v))};async function B(v){let M=v!=null,$=typeof b.throw=="function";if(M&&$){let{value:I,done:R}=await b.throw(v);if(await I,R)return}if(typeof b.return=="function"){let{value:I}=await b.return();await I}}async function k(){for(;;){try{let{value:v,done:M}=m?await b.next():b.next();if(M)y.push(null);else{let $=v&&typeof v.then=="function"?await v:v;if($===null)throw T=!1,new o;if(y.push($))continue;T=!1}}catch(v){y.destroy(v)}break}}return y}i.exports=a}),Br=be((e,i)=>{he(),ce(),ue();var t=Vt(),{ArrayPrototypeIndexOf:l,NumberIsInteger:c,NumberIsNaN:n,NumberParseInt:r,ObjectDefineProperties:s,ObjectKeys:o,ObjectSetPrototypeOf:a,Promise:f,SafeSet:p,SymbolAsyncIterator:g,Symbol:b}=He();i.exports=E,E.ReadableState=we;var{EventEmitter:m}=(Zt(),xe(zt)),{Stream:y,prependListener:T}=Sn(),{Buffer:B}=(Ge(),xe(Qe)),{addAbortSignal:k}=Cr(),v=Ct(),M=wt().debuglog("stream",h=>{M=h}),$=ka(),I=Jt(),{getHighWaterMark:R,getDefaultHighWaterMark:x}=An(),{aggregateTwoErrors:V,codes:{ERR_INVALID_ARG_TYPE:z,ERR_METHOD_NOT_IMPLEMENTED:re,ERR_OUT_OF_RANGE:A,ERR_STREAM_PUSH_AFTER_EOF:H,ERR_STREAM_UNSHIFT_AFTER_END_EVENT:ee}}=Xe(),{validateObject:Q}=Or(),fe=b("kPaused"),{StringDecoder:ae}=(Ya(),xe(ts)),q=is();a(E.prototype,y.prototype),a(E,y);var me=()=>{},{errorOrDestroy:ie}=I;function we(h,d,w){typeof w!="boolean"&&(w=d instanceof vt()),this.objectMode=!!(h&&h.objectMode),w&&(this.objectMode=this.objectMode||!!(h&&h.readableObjectMode)),this.highWaterMark=h?R(this,h,"readableHighWaterMark",w):x(!1),this.buffer=new $,this.length=0,this.pipes=[],this.flowing=null,this.ended=!1,this.endEmitted=!1,this.reading=!1,this.constructed=!0,this.sync=!0,this.needReadable=!1,this.emittedReadable=!1,this.readableListening=!1,this.resumeScheduled=!1,this[fe]=null,this.errorEmitted=!1,this.emitClose=!h||h.emitClose!==!1,this.autoDestroy=!h||h.autoDestroy!==!1,this.destroyed=!1,this.errored=null,this.closed=!1,this.closeEmitted=!1,this.defaultEncoding=h&&h.defaultEncoding||"utf8",this.awaitDrainWriters=null,this.multiAwaitDrain=!1,this.readingMore=!1,this.dataEmitted=!1,this.decoder=null,this.encoding=null,h&&h.encoding&&(this.decoder=new ae(h.encoding),this.encoding=h.encoding)}function E(h){if(!(this instanceof E))return new E(h);let d=this instanceof vt();this._readableState=new we(h,this,d),h&&(typeof h.read=="function"&&(this._read=h.read),typeof h.destroy=="function"&&(this._destroy=h.destroy),typeof h.construct=="function"&&(this._construct=h.construct),h.signal&&!d&&k(h.signal,this)),y.call(this,h),I.construct(this,()=>{this._readableState.needReadable&&te(this,this._readableState)})}E.prototype.destroy=I.destroy,E.prototype._undestroy=I.undestroy,E.prototype._destroy=function(h,d){d(h)},E.prototype[m.captureRejectionSymbol]=function(h){this.destroy(h)},E.prototype.push=function(h,d){return U(this,h,d,!1)},E.prototype.unshift=function(h,d){return U(this,h,d,!0)};function U(h,d,w,S){M("readableAddChunk",d);let N=h._readableState,oe;if(N.objectMode||(typeof d=="string"?(w=w||N.defaultEncoding,N.encoding!==w&&(S&&N.encoding?d=B.from(d,w).toString(N.encoding):(d=B.from(d,w),w=""))):d instanceof B?w="":y._isUint8Array(d)?(d=y._uint8ArrayToBuffer(d),w=""):d!=null&&(oe=new z("chunk",["string","Buffer","Uint8Array"],d))),oe)ie(h,oe);else if(d===null)N.reading=!1,_(h,N);else if(N.objectMode||d&&d.length>0)if(S)if(N.endEmitted)ie(h,new ee);else{if(N.destroyed||N.errored)return!1;ge(h,N,d,!0)}else if(N.ended)ie(h,new H);else{if(N.destroyed||N.errored)return!1;N.reading=!1,N.decoder&&!w?(d=N.decoder.write(d),N.objectMode||d.length!==0?ge(h,N,d,!1):te(h,N)):ge(h,N,d,!1)}else S||(N.reading=!1,te(h,N));return!N.ended&&(N.length<N.highWaterMark||N.length===0)}function ge(h,d,w,S){d.flowing&&d.length===0&&!d.sync&&h.listenerCount("data")>0?(d.multiAwaitDrain?d.awaitDrainWriters.clear():d.awaitDrainWriters=null,d.dataEmitted=!0,h.emit("data",w)):(d.length+=d.objectMode?1:w.length,S?d.buffer.unshift(w):d.buffer.push(w),d.needReadable&&K(h)),te(h,d)}E.prototype.isPaused=function(){let h=this._readableState;return h[fe]===!0||h.flowing===!1},E.prototype.setEncoding=function(h){let d=new ae(h);this._readableState.decoder=d,this._readableState.encoding=this._readableState.decoder.encoding;let w=this._readableState.buffer,S="";for(let N of w)S+=d.write(N);return w.clear(),S!==""&&w.push(S),this._readableState.length=S.length,this};var ve=1073741824;function le(h){if(h>ve)throw new A("size","<= 1GiB",h);return h--,h|=h>>>1,h|=h>>>2,h|=h>>>4,h|=h>>>8,h|=h>>>16,h++,h}function P(h,d){return h<=0||d.length===0&&d.ended?0:d.objectMode?1:n(h)?d.flowing&&d.length?d.buffer.first().length:d.length:h<=d.length?h:d.ended?d.length:0}E.prototype.read=function(h){M("read",h),h===void 0?h=NaN:c(h)||(h=r(h,10));let d=this._readableState,w=h;if(h>d.highWaterMark&&(d.highWaterMark=le(h)),h!==0&&(d.emittedReadable=!1),h===0&&d.needReadable&&((d.highWaterMark!==0?d.length>=d.highWaterMark:d.length>0)||d.ended))return M("read: emitReadable",d.length,d.ended),d.length===0&&d.ended?G(this):K(this),null;if(h=P(h,d),h===0&&d.ended)return d.length===0&&G(this),null;let S=d.needReadable;if(M("need readable",S),(d.length===0||d.length-h<d.highWaterMark)&&(S=!0,M("length less than watermark",S)),d.ended||d.reading||d.destroyed||d.errored||!d.constructed)S=!1,M("reading, ended or constructing",S);else if(S){M("do read"),d.reading=!0,d.sync=!0,d.length===0&&(d.needReadable=!0);try{this._read(d.highWaterMark)}catch(oe){ie(this,oe)}d.sync=!1,d.reading||(h=P(w,d))}let N;return h>0?N=J(h,d):N=null,N===null?(d.needReadable=d.length<=d.highWaterMark,h=0):(d.length-=h,d.multiAwaitDrain?d.awaitDrainWriters.clear():d.awaitDrainWriters=null),d.length===0&&(d.ended||(d.needReadable=!0),w!==h&&d.ended&&G(this)),N!==null&&!d.errorEmitted&&!d.closeEmitted&&(d.dataEmitted=!0,this.emit("data",N)),N};function _(h,d){if(M("onEofChunk"),!d.ended){if(d.decoder){let w=d.decoder.end();w&&w.length&&(d.buffer.push(w),d.length+=d.objectMode?1:w.length)}d.ended=!0,d.sync?K(h):(d.needReadable=!1,d.emittedReadable=!0,ne(h))}}function K(h){let d=h._readableState;M("emitReadable",d.needReadable,d.emittedReadable),d.needReadable=!1,d.emittedReadable||(M("emitReadable",d.flowing),d.emittedReadable=!0,t.nextTick(ne,h))}function ne(h){let d=h._readableState;M("emitReadable_",d.destroyed,d.length,d.ended),!d.destroyed&&!d.errored&&(d.length||d.ended)&&(h.emit("readable"),d.emittedReadable=!1),d.needReadable=!d.flowing&&!d.ended&&d.length<=d.highWaterMark,se(h)}function te(h,d){!d.readingMore&&d.constructed&&(d.readingMore=!0,t.nextTick(Z,h,d))}function Z(h,d){for(;!d.reading&&!d.ended&&(d.length<d.highWaterMark||d.flowing&&d.length===0);){let w=d.length;if(M("maybeReadMore read 0"),h.read(0),w===d.length)break}d.readingMore=!1}E.prototype._read=function(h){throw new re("_read()")},E.prototype.pipe=function(h,d){let w=this,S=this._readableState;S.pipes.length===1&&(S.multiAwaitDrain||(S.multiAwaitDrain=!0,S.awaitDrainWriters=new p(S.awaitDrainWriters?[S.awaitDrainWriters]:[]))),S.pipes.push(h),M("pipe count=%d opts=%j",S.pipes.length,d);let N=(!d||d.end!==!1)&&h!==t.stdout&&h!==t.stderr?_e:je;S.endEmitted?t.nextTick(N):w.once("end",N),h.on("unpipe",oe);function oe(qe,Ke){M("onunpipe"),qe===w&&Ke&&Ke.hasUnpiped===!1&&(Ke.hasUnpiped=!0,ke())}function _e(){M("onend"),h.end()}let Re,Te=!1;function ke(){M("cleanup"),h.removeListener("close",Me),h.removeListener("finish",Ve),Re&&h.removeListener("drain",Re),h.removeListener("error",Ae),h.removeListener("unpipe",oe),w.removeListener("end",_e),w.removeListener("end",je),w.removeListener("data",$e),Te=!0,Re&&S.awaitDrainWriters&&(!h._writableState||h._writableState.needDrain)&&Re()}function Ie(){Te||(S.pipes.length===1&&S.pipes[0]===h?(M("false write response, pause",0),S.awaitDrainWriters=h,S.multiAwaitDrain=!1):S.pipes.length>1&&S.pipes.includes(h)&&(M("false write response, pause",S.awaitDrainWriters.size),S.awaitDrainWriters.add(h)),w.pause()),Re||(Re=ye(w,h),h.on("drain",Re))}w.on("data",$e);function $e(qe){M("ondata");let Ke=h.write(qe);M("dest.write",Ke),Ke===!1&&Ie()}function Ae(qe){if(M("onerror",qe),je(),h.removeListener("error",Ae),h.listenerCount("error")===0){let Ke=h._writableState||h._readableState;Ke&&!Ke.errorEmitted?ie(h,qe):h.emit("error",qe)}}T(h,"error",Ae);function Me(){h.removeListener("finish",Ve),je()}h.once("close",Me);function Ve(){M("onfinish"),h.removeListener("close",Me),je()}h.once("finish",Ve);function je(){M("unpipe"),w.unpipe(h)}return h.emit("pipe",w),h.writableNeedDrain===!0?S.flowing&&Ie():S.flowing||(M("pipe resume"),w.resume()),h};function ye(h,d){return function(){let w=h._readableState;w.awaitDrainWriters===d?(M("pipeOnDrain",1),w.awaitDrainWriters=null):w.multiAwaitDrain&&(M("pipeOnDrain",w.awaitDrainWriters.size),w.awaitDrainWriters.delete(d)),(!w.awaitDrainWriters||w.awaitDrainWriters.size===0)&&h.listenerCount("data")&&h.resume()}}E.prototype.unpipe=function(h){let d=this._readableState,w={hasUnpiped:!1};if(d.pipes.length===0)return this;if(!h){let N=d.pipes;d.pipes=[],this.pause();for(let oe=0;oe<N.length;oe++)N[oe].emit("unpipe",this,{hasUnpiped:!1});return this}let S=l(d.pipes,h);return S===-1?this:(d.pipes.splice(S,1),d.pipes.length===0&&this.pause(),h.emit("unpipe",this,w),this)},E.prototype.on=function(h,d){let w=y.prototype.on.call(this,h,d),S=this._readableState;return h==="data"?(S.readableListening=this.listenerCount("readable")>0,S.flowing!==!1&&this.resume()):h==="readable"&&!S.endEmitted&&!S.readableListening&&(S.readableListening=S.needReadable=!0,S.flowing=!1,S.emittedReadable=!1,M("on readable",S.length,S.reading),S.length?K(this):S.reading||t.nextTick(O,this)),w},E.prototype.addListener=E.prototype.on,E.prototype.removeListener=function(h,d){let w=y.prototype.removeListener.call(this,h,d);return h==="readable"&&t.nextTick(de,this),w},E.prototype.off=E.prototype.removeListener,E.prototype.removeAllListeners=function(h){let d=y.prototype.removeAllListeners.apply(this,arguments);return(h==="readable"||h===void 0)&&t.nextTick(de,this),d};function de(h){let d=h._readableState;d.readableListening=h.listenerCount("readable")>0,d.resumeScheduled&&d[fe]===!1?d.flowing=!0:h.listenerCount("data")>0?h.resume():d.readableListening||(d.flowing=null)}function O(h){M("readable nexttick read 0"),h.read(0)}E.prototype.resume=function(){let h=this._readableState;return h.flowing||(M("resume"),h.flowing=!h.readableListening,F(this,h)),h[fe]=!1,this};function F(h,d){d.resumeScheduled||(d.resumeScheduled=!0,t.nextTick(W,h,d))}function W(h,d){M("resume",d.reading),d.reading||h.read(0),d.resumeScheduled=!1,h.emit("resume"),se(h),d.flowing&&!d.reading&&h.read(0)}E.prototype.pause=function(){return M("call pause flowing=%j",this._readableState.flowing),this._readableState.flowing!==!1&&(M("pause"),this._readableState.flowing=!1,this.emit("pause")),this._readableState[fe]=!0,this};function se(h){let d=h._readableState;for(M("flow",d.flowing);d.flowing&&h.read()!==null;);}E.prototype.wrap=function(h){let d=!1;h.on("data",S=>{!this.push(S)&&h.pause&&(d=!0,h.pause())}),h.on("end",()=>{this.push(null)}),h.on("error",S=>{ie(this,S)}),h.on("close",()=>{this.destroy()}),h.on("destroy",()=>{this.destroy()}),this._read=()=>{d&&h.resume&&(d=!1,h.resume())};let w=o(h);for(let S=1;S<w.length;S++){let N=w[S];this[N]===void 0&&typeof h[N]=="function"&&(this[N]=h[N].bind(h))}return this},E.prototype[g]=function(){return X(this)},E.prototype.iterator=function(h){return h!==void 0&&Q(h,"options"),X(this,h)};function X(h,d){typeof h.read!="function"&&(h=E.wrap(h,{objectMode:!0}));let w=j(h,d);return w.stream=h,w}async function*j(h,d){let w=me;function S(_e){this===h?(w(),w=me):w=_e}h.on("readable",S);let N,oe=v(h,{writable:!1},_e=>{N=_e?V(N,_e):null,w(),w=me});try{for(;;){let _e=h.destroyed?null:h.read();if(_e!==null)yield _e;else{if(N)throw N;if(N===null)return;await new f(S)}}}catch(_e){throw N=V(N,_e),N}finally{(N||(d==null?void 0:d.destroyOnReturn)!==!1)&&(N===void 0||h._readableState.autoDestroy)?I.destroyer(h,null):(h.off("readable",S),oe())}}s(E.prototype,{readable:{__proto__:null,get(){let h=this._readableState;return!!h&&h.readable!==!1&&!h.destroyed&&!h.errorEmitted&&!h.endEmitted},set(h){this._readableState&&(this._readableState.readable=!!h)}},readableDidRead:{__proto__:null,enumerable:!1,get:function(){return this._readableState.dataEmitted}},readableAborted:{__proto__:null,enumerable:!1,get:function(){return!!(this._readableState.readable!==!1&&(this._readableState.destroyed||this._readableState.errored)&&!this._readableState.endEmitted)}},readableHighWaterMark:{__proto__:null,enumerable:!1,get:function(){return this._readableState.highWaterMark}},readableBuffer:{__proto__:null,enumerable:!1,get:function(){return this._readableState&&this._readableState.buffer}},readableFlowing:{__proto__:null,enumerable:!1,get:function(){return this._readableState.flowing},set:function(h){this._readableState&&(this._readableState.flowing=h)}},readableLength:{__proto__:null,enumerable:!1,get(){return this._readableState.length}},readableObjectMode:{__proto__:null,enumerable:!1,get(){return this._readableState?this._readableState.objectMode:!1}},readableEncoding:{__proto__:null,enumerable:!1,get(){return this._readableState?this._readableState.encoding:null}},errored:{__proto__:null,enumerable:!1,get(){return this._readableState?this._readableState.errored:null}},closed:{__proto__:null,get(){return this._readableState?this._readableState.closed:!1}},destroyed:{__proto__:null,enumerable:!1,get(){return this._readableState?this._readableState.destroyed:!1},set(h){this._readableState&&(this._readableState.destroyed=h)}},readableEnded:{__proto__:null,enumerable:!1,get(){return this._readableState?this._readableState.endEmitted:!1}}}),s(we.prototype,{pipesCount:{__proto__:null,get(){return this.pipes.length}},paused:{__proto__:null,get(){return this[fe]!==!1},set(h){this[fe]=!!h}}}),E._fromList=J;function J(h,d){if(d.length===0)return null;let w;return d.objectMode?w=d.buffer.shift():!h||h>=d.length?(d.decoder?w=d.buffer.join(""):d.buffer.length===1?w=d.buffer.first():w=d.buffer.concat(d.length),d.buffer.clear()):w=d.buffer.consume(h,d.decoder),w}function G(h){let d=h._readableState;M("endReadable",d.endEmitted),d.endEmitted||(d.ended=!0,t.nextTick(L,d,h))}function L(h,d){if(M("endReadableNT",h.endEmitted,h.length),!h.errored&&!h.closeEmitted&&!h.endEmitted&&h.length===0){if(h.endEmitted=!0,d.emit("end"),d.writable&&d.allowHalfOpen===!1)t.nextTick(D,d);else if(h.autoDestroy){let w=d._writableState;(!w||w.autoDestroy&&(w.finished||w.writable===!1))&&d.destroy()}}}function D(h){h.writable&&!h.writableEnded&&!h.destroyed&&h.end()}E.from=function(h,d){return q(E,h,d)};var Y;function u(){return Y===void 0&&(Y={}),Y}E.fromWeb=function(h,d){return u().newStreamReadableFromReadableStream(h,d)},E.toWeb=function(h,d){return u().newReadableStreamFromStreamReadable(h,d)},E.wrap=function(h,d){var w,S;return new E({objectMode:(w=(S=h.readableObjectMode)!==null&&S!==void 0?S:h.objectMode)!==null&&w!==void 0?w:!0,...d,destroy(N,oe){I.destroyer(h,N),oe(N)}}).wrap(h)}}),ns=be((e,i)=>{he(),ce(),ue();var t=Vt(),{ArrayPrototypeSlice:l,Error:c,FunctionPrototypeSymbolHasInstance:n,ObjectDefineProperty:r,ObjectDefineProperties:s,ObjectSetPrototypeOf:o,StringPrototypeToLowerCase:a,Symbol:f,SymbolHasInstance:p}=He();i.exports=ae,ae.WritableState=Q;var{EventEmitter:g}=(Zt(),xe(zt)),b=Sn().Stream,{Buffer:m}=(Ge(),xe(Qe)),y=Jt(),{addAbortSignal:T}=Cr(),{getHighWaterMark:B,getDefaultHighWaterMark:k}=An(),{ERR_INVALID_ARG_TYPE:v,ERR_METHOD_NOT_IMPLEMENTED:M,ERR_MULTIPLE_CALLBACK:$,ERR_STREAM_CANNOT_PIPE:I,ERR_STREAM_DESTROYED:R,ERR_STREAM_ALREADY_FINISHED:x,ERR_STREAM_NULL_VALUES:V,ERR_STREAM_WRITE_AFTER_END:z,ERR_UNKNOWN_ENCODING:re}=Xe().codes,{errorOrDestroy:A}=y;o(ae.prototype,b.prototype),o(ae,b);function H(){}var ee=f("kOnFinished");function Q(O,F,W){typeof W!="boolean"&&(W=F instanceof vt()),this.objectMode=!!(O&&O.objectMode),W&&(this.objectMode=this.objectMode||!!(O&&O.writableObjectMode)),this.highWaterMark=O?B(this,O,"writableHighWaterMark",W):k(!1),this.finalCalled=!1,this.needDrain=!1,this.ending=!1,this.ended=!1,this.finished=!1,this.destroyed=!1;let se=!!(O&&O.decodeStrings===!1);this.decodeStrings=!se,this.defaultEncoding=O&&O.defaultEncoding||"utf8",this.length=0,this.writing=!1,this.corked=0,this.sync=!0,this.bufferProcessing=!1,this.onwrite=E.bind(void 0,F),this.writecb=null,this.writelen=0,this.afterWriteTickInfo=null,fe(this),this.pendingcb=0,this.constructed=!0,this.prefinished=!1,this.errorEmitted=!1,this.emitClose=!O||O.emitClose!==!1,this.autoDestroy=!O||O.autoDestroy!==!1,this.errored=null,this.closed=!1,this.closeEmitted=!1,this[ee]=[]}function fe(O){O.buffered=[],O.bufferedIndex=0,O.allBuffers=!0,O.allNoop=!0}Q.prototype.getBuffer=function(){return l(this.buffered,this.bufferedIndex)},r(Q.prototype,"bufferedRequestCount",{__proto__:null,get(){return this.buffered.length-this.bufferedIndex}});function ae(O){let F=this instanceof vt();if(!F&&!n(ae,this))return new ae(O);this._writableState=new Q(O,this,F),O&&(typeof O.write=="function"&&(this._write=O.write),typeof O.writev=="function"&&(this._writev=O.writev),typeof O.destroy=="function"&&(this._destroy=O.destroy),typeof O.final=="function"&&(this._final=O.final),typeof O.construct=="function"&&(this._construct=O.construct),O.signal&&T(O.signal,this)),b.call(this,O),y.construct(this,()=>{let W=this._writableState;W.writing||le(this,W),ne(this,W)})}r(ae,p,{__proto__:null,value:function(O){return n(this,O)?!0:this!==ae?!1:O&&O._writableState instanceof Q}}),ae.prototype.pipe=function(){A(this,new I)};function q(O,F,W,se){let X=O._writableState;if(typeof W=="function")se=W,W=X.defaultEncoding;else{if(!W)W=X.defaultEncoding;else if(W!=="buffer"&&!m.isEncoding(W))throw new re(W);typeof se!="function"&&(se=H)}if(F===null)throw new V;if(!X.objectMode)if(typeof F=="string")X.decodeStrings!==!1&&(F=m.from(F,W),W="buffer");else if(F instanceof m)W="buffer";else if(b._isUint8Array(F))F=b._uint8ArrayToBuffer(F),W="buffer";else throw new v("chunk",["string","Buffer","Uint8Array"],F);let j;return X.ending?j=new z:X.destroyed&&(j=new R("write")),j?(t.nextTick(se,j),A(O,j,!0),j):(X.pendingcb++,me(O,X,F,W,se))}ae.prototype.write=function(O,F,W){return q(this,O,F,W)===!0},ae.prototype.cork=function(){this._writableState.corked++},ae.prototype.uncork=function(){let O=this._writableState;O.corked&&(O.corked--,O.writing||le(this,O))},ae.prototype.setDefaultEncoding=function(O){if(typeof O=="string"&&(O=a(O)),!m.isEncoding(O))throw new re(O);return this._writableState.defaultEncoding=O,this};function me(O,F,W,se,X){let j=F.objectMode?1:W.length;F.length+=j;let J=F.length<F.highWaterMark;return J||(F.needDrain=!0),F.writing||F.corked||F.errored||!F.constructed?(F.buffered.push({chunk:W,encoding:se,callback:X}),F.allBuffers&&se!=="buffer"&&(F.allBuffers=!1),F.allNoop&&X!==H&&(F.allNoop=!1)):(F.writelen=j,F.writecb=X,F.writing=!0,F.sync=!0,O._write(W,se,F.onwrite),F.sync=!1),J&&!F.errored&&!F.destroyed}function ie(O,F,W,se,X,j,J){F.writelen=se,F.writecb=J,F.writing=!0,F.sync=!0,F.destroyed?F.onwrite(new R("write")):W?O._writev(X,F.onwrite):O._write(X,j,F.onwrite),F.sync=!1}function we(O,F,W,se){--F.pendingcb,se(W),ve(F),A(O,W)}function E(O,F){let W=O._writableState,se=W.sync,X=W.writecb;if(typeof X!="function"){A(O,new $);return}W.writing=!1,W.writecb=null,W.length-=W.writelen,W.writelen=0,F?(F.stack,W.errored||(W.errored=F),O._readableState&&!O._readableState.errored&&(O._readableState.errored=F),se?t.nextTick(we,O,W,F,X):we(O,W,F,X)):(W.buffered.length>W.bufferedIndex&&le(O,W),se?W.afterWriteTickInfo!==null&&W.afterWriteTickInfo.cb===X?W.afterWriteTickInfo.count++:(W.afterWriteTickInfo={count:1,cb:X,stream:O,state:W},t.nextTick(U,W.afterWriteTickInfo)):ge(O,W,1,X))}function U({stream:O,state:F,count:W,cb:se}){return F.afterWriteTickInfo=null,ge(O,F,W,se)}function ge(O,F,W,se){for(!F.ending&&!O.destroyed&&F.length===0&&F.needDrain&&(F.needDrain=!1,O.emit("drain"));W-- >0;)F.pendingcb--,se();F.destroyed&&ve(F),ne(O,F)}function ve(O){if(O.writing)return;for(let X=O.bufferedIndex;X<O.buffered.length;++X){var F;let{chunk:j,callback:J}=O.buffered[X],G=O.objectMode?1:j.length;O.length-=G,J((F=O.errored)!==null&&F!==void 0?F:new R("write"))}let W=O[ee].splice(0);for(let X=0;X<W.length;X++){var se;W[X]((se=O.errored)!==null&&se!==void 0?se:new R("end"))}fe(O)}function le(O,F){if(F.corked||F.bufferProcessing||F.destroyed||!F.constructed)return;let{buffered:W,bufferedIndex:se,objectMode:X}=F,j=W.length-se;if(!j)return;let J=se;if(F.bufferProcessing=!0,j>1&&O._writev){F.pendingcb-=j-1;let G=F.allNoop?H:D=>{for(let Y=J;Y<W.length;++Y)W[Y].callback(D)},L=F.allNoop&&J===0?W:l(W,J);L.allBuffers=F.allBuffers,ie(O,F,!0,F.length,L,"",G),fe(F)}else{do{let{chunk:G,encoding:L,callback:D}=W[J];W[J++]=null;let Y=X?1:G.length;ie(O,F,!1,Y,G,L,D)}while(J<W.length&&!F.writing);J===W.length?fe(F):J>256?(W.splice(0,J),F.bufferedIndex=0):F.bufferedIndex=J}F.bufferProcessing=!1}ae.prototype._write=function(O,F,W){if(this._writev)this._writev([{chunk:O,encoding:F}],W);else throw new M("_write()")},ae.prototype._writev=null,ae.prototype.end=function(O,F,W){let se=this._writableState;typeof O=="function"?(W=O,O=null,F=null):typeof F=="function"&&(W=F,F=null);let X;if(O!=null){let j=q(this,O,F);j instanceof c&&(X=j)}return se.corked&&(se.corked=1,this.uncork()),X||(!se.errored&&!se.ending?(se.ending=!0,ne(this,se,!0),se.ended=!0):se.finished?X=new x("end"):se.destroyed&&(X=new R("end"))),typeof W=="function"&&(X||se.finished?t.nextTick(W,X):se[ee].push(W)),this};function P(O){return O.ending&&!O.destroyed&&O.constructed&&O.length===0&&!O.errored&&O.buffered.length===0&&!O.finished&&!O.writing&&!O.errorEmitted&&!O.closeEmitted}function _(O,F){let W=!1;function se(X){if(W){A(O,X!=null?X:$());return}if(W=!0,F.pendingcb--,X){let j=F[ee].splice(0);for(let J=0;J<j.length;J++)j[J](X);A(O,X,F.sync)}else P(F)&&(F.prefinished=!0,O.emit("prefinish"),F.pendingcb++,t.nextTick(te,O,F))}F.sync=!0,F.pendingcb++;try{O._final(se)}catch(X){se(X)}F.sync=!1}function K(O,F){!F.prefinished&&!F.finalCalled&&(typeof O._final=="function"&&!F.destroyed?(F.finalCalled=!0,_(O,F)):(F.prefinished=!0,O.emit("prefinish")))}function ne(O,F,W){P(F)&&(K(O,F),F.pendingcb===0&&(W?(F.pendingcb++,t.nextTick((se,X)=>{P(X)?te(se,X):X.pendingcb--},O,F)):P(F)&&(F.pendingcb++,te(O,F))))}function te(O,F){F.pendingcb--,F.finished=!0;let W=F[ee].splice(0);for(let se=0;se<W.length;se++)W[se]();if(O.emit("finish"),F.autoDestroy){let se=O._readableState;(!se||se.autoDestroy&&(se.endEmitted||se.readable===!1))&&O.destroy()}}s(ae.prototype,{closed:{__proto__:null,get(){return this._writableState?this._writableState.closed:!1}},destroyed:{__proto__:null,get(){return this._writableState?this._writableState.destroyed:!1},set(O){this._writableState&&(this._writableState.destroyed=O)}},writable:{__proto__:null,get(){let O=this._writableState;return!!O&&O.writable!==!1&&!O.destroyed&&!O.errored&&!O.ending&&!O.ended},set(O){this._writableState&&(this._writableState.writable=!!O)}},writableFinished:{__proto__:null,get(){return this._writableState?this._writableState.finished:!1}},writableObjectMode:{__proto__:null,get(){return this._writableState?this._writableState.objectMode:!1}},writableBuffer:{__proto__:null,get(){return this._writableState&&this._writableState.getBuffer()}},writableEnded:{__proto__:null,get(){return this._writableState?this._writableState.ending:!1}},writableNeedDrain:{__proto__:null,get(){let O=this._writableState;return O?!O.destroyed&&!O.ending&&O.needDrain:!1}},writableHighWaterMark:{__proto__:null,get(){return this._writableState&&this._writableState.highWaterMark}},writableCorked:{__proto__:null,get(){return this._writableState?this._writableState.corked:0}},writableLength:{__proto__:null,get(){return this._writableState&&this._writableState.length}},errored:{__proto__:null,enumerable:!1,get(){return this._writableState?this._writableState.errored:null}},writableAborted:{__proto__:null,enumerable:!1,get:function(){return!!(this._writableState.writable!==!1&&(this._writableState.destroyed||this._writableState.errored)&&!this._writableState.finished)}}});var Z=y.destroy;ae.prototype.destroy=function(O,F){let W=this._writableState;return!W.destroyed&&(W.bufferedIndex<W.buffered.length||W[ee].length)&&t.nextTick(ve,W),Z.call(this,O,F),this},ae.prototype._undestroy=y.undestroy,ae.prototype._destroy=function(O,F){F(O)},ae.prototype[g.captureRejectionSymbol]=function(O){this.destroy(O)};var ye;function de(){return ye===void 0&&(ye={}),ye}ae.fromWeb=function(O,F){return de().newStreamWritableFromWritableStream(O,F)},ae.toWeb=function(O){return de().newWritableStreamFromStreamWritable(O)}}),Qa=be((e,i)=>{he(),ce(),ue();var t=Vt(),l=(Ge(),xe(Qe)),{isReadable:c,isWritable:n,isIterable:r,isNodeStream:s,isReadableNodeStream:o,isWritableNodeStream:a,isDuplexNodeStream:f}=Et(),p=Ct(),{AbortError:g,codes:{ERR_INVALID_ARG_TYPE:b,ERR_INVALID_RETURN_VALUE:m}}=Xe(),{destroyer:y}=Jt(),T=vt(),B=Br(),{createDeferredPromise:k}=wt(),v=is(),M=globalThis.Blob||l.Blob,$=typeof M<"u"?function(re){return re instanceof M}:function(re){return!1},I=globalThis.AbortController||En().AbortController,{FunctionPrototypeCall:R}=He(),x=class extends T{constructor(re){super(re),(re==null?void 0:re.readable)===!1&&(this._readableState.readable=!1,this._readableState.ended=!0,this._readableState.endEmitted=!0),(re==null?void 0:re.writable)===!1&&(this._writableState.writable=!1,this._writableState.ending=!0,this._writableState.ended=!0,this._writableState.finished=!0)}};i.exports=function re(A,H){if(f(A))return A;if(o(A))return z({readable:A});if(a(A))return z({writable:A});if(s(A))return z({writable:!1,readable:!1});if(typeof A=="function"){let{value:Q,write:fe,final:ae,destroy:q}=V(A);if(r(Q))return v(x,Q,{objectMode:!0,write:fe,final:ae,destroy:q});let me=Q==null?void 0:Q.then;if(typeof me=="function"){let ie,we=R(me,Q,E=>{if(E!=null)throw new m("nully","body",E)},E=>{y(ie,E)});return ie=new x({objectMode:!0,readable:!1,write:fe,final(E){ae(async()=>{try{await we,t.nextTick(E,null)}catch(U){t.nextTick(E,U)}})},destroy:q})}throw new m("Iterable, AsyncIterable or AsyncFunction",H,Q)}if($(A))return re(A.arrayBuffer());if(r(A))return v(x,A,{objectMode:!0,writable:!1});if(typeof(A==null?void 0:A.writable)=="object"||typeof(A==null?void 0:A.readable)=="object"){let Q=A!=null&&A.readable?o(A==null?void 0:A.readable)?A==null?void 0:A.readable:re(A.readable):void 0,fe=A!=null&&A.writable?a(A==null?void 0:A.writable)?A==null?void 0:A.writable:re(A.writable):void 0;return z({readable:Q,writable:fe})}let ee=A==null?void 0:A.then;if(typeof ee=="function"){let Q;return R(ee,A,fe=>{fe!=null&&Q.push(fe),Q.push(null)},fe=>{y(Q,fe)}),Q=new x({objectMode:!0,writable:!1,read(){}})}throw new b(H,["Blob","ReadableStream","WritableStream","Stream","Iterable","AsyncIterable","Function","{ readable, writable } pair","Promise"],A)};function V(re){let{promise:A,resolve:H}=k(),ee=new I,Q=ee.signal;return{value:re((async function*(){for(;;){let fe=A;A=null;let{chunk:ae,done:q,cb:me}=await fe;if(t.nextTick(me),q)return;if(Q.aborted)throw new g(void 0,{cause:Q.reason});({promise:A,resolve:H}=k()),yield ae}})(),{signal:Q}),write(fe,ae,q){let me=H;H=null,me({chunk:fe,done:!1,cb:q})},final(fe){let ae=H;H=null,ae({done:!0,cb:fe})},destroy(fe,ae){ee.abort(),ae(fe)}}}function z(re){let A=re.readable&&typeof re.readable.read!="function"?B.wrap(re.readable):re.readable,H=re.writable,ee=!!c(A),Q=!!n(H),fe,ae,q,me,ie;function we(E){let U=me;me=null,U?U(E):E&&ie.destroy(E)}return ie=new x({readableObjectMode:!!(A!=null&&A.readableObjectMode),writableObjectMode:!!(H!=null&&H.writableObjectMode),readable:ee,writable:Q}),Q&&(p(H,E=>{Q=!1,E&&y(A,E),we(E)}),ie._write=function(E,U,ge){H.write(E,U)?ge():fe=ge},ie._final=function(E){H.end(),ae=E},H.on("drain",function(){if(fe){let E=fe;fe=null,E()}}),H.on("finish",function(){if(ae){let E=ae;ae=null,E()}})),ee&&(p(A,E=>{ee=!1,E&&y(A,E),we(E)}),A.on("readable",function(){if(q){let E=q;q=null,E()}}),A.on("end",function(){ie.push(null)}),ie._read=function(){for(;;){let E=A.read();if(E===null){q=ie._read;return}if(!ie.push(E))return}}),ie._destroy=function(E,U){!E&&me!==null&&(E=new g),q=null,fe=null,ae=null,me===null?U(E):(me=U,y(H,E),y(A,E))},ie}}),vt=be((e,i)=>{"use strict";he(),ce(),ue();var{ObjectDefineProperties:t,ObjectGetOwnPropertyDescriptor:l,ObjectKeys:c,ObjectSetPrototypeOf:n}=He();i.exports=o;var r=Br(),s=ns();n(o.prototype,r.prototype),n(o,r);{let g=c(s.prototype);for(let b=0;b<g.length;b++){let m=g[b];o.prototype[m]||(o.prototype[m]=s.prototype[m])}}function o(g){if(!(this instanceof o))return new o(g);r.call(this,g),s.call(this,g),g?(this.allowHalfOpen=g.allowHalfOpen!==!1,g.readable===!1&&(this._readableState.readable=!1,this._readableState.ended=!0,this._readableState.endEmitted=!0),g.writable===!1&&(this._writableState.writable=!1,this._writableState.ending=!0,this._writableState.ended=!0,this._writableState.finished=!0)):this.allowHalfOpen=!0}t(o.prototype,{writable:{__proto__:null,...l(s.prototype,"writable")},writableHighWaterMark:{__proto__:null,...l(s.prototype,"writableHighWaterMark")},writableObjectMode:{__proto__:null,...l(s.prototype,"writableObjectMode")},writableBuffer:{__proto__:null,...l(s.prototype,"writableBuffer")},writableLength:{__proto__:null,...l(s.prototype,"writableLength")},writableFinished:{__proto__:null,...l(s.prototype,"writableFinished")},writableCorked:{__proto__:null,...l(s.prototype,"writableCorked")},writableEnded:{__proto__:null,...l(s.prototype,"writableEnded")},writableNeedDrain:{__proto__:null,...l(s.prototype,"writableNeedDrain")},destroyed:{__proto__:null,get(){return this._readableState===void 0||this._writableState===void 0?!1:this._readableState.destroyed&&this._writableState.destroyed},set(g){this._readableState&&this._writableState&&(this._readableState.destroyed=g,this._writableState.destroyed=g)}}});var a;function f(){return a===void 0&&(a={}),a}o.fromWeb=function(g,b){return f().newStreamDuplexFromReadableWritablePair(g,b)},o.toWeb=function(g){return f().newReadableWritablePairFromDuplex(g)};var p;o.from=function(g){return p||(p=Qa()),p(g,"body")}}),os=be((e,i)=>{"use strict";he(),ce(),ue();var{ObjectSetPrototypeOf:t,Symbol:l}=He();i.exports=o;var{ERR_METHOD_NOT_IMPLEMENTED:c}=Xe().codes,n=vt(),{getHighWaterMark:r}=An();t(o.prototype,n.prototype),t(o,n);var s=l("kCallback");function o(p){if(!(this instanceof o))return new o(p);let g=p?r(this,p,"readableHighWaterMark",!0):null;g===0&&(p={...p,highWaterMark:null,readableHighWaterMark:g,writableHighWaterMark:p.writableHighWaterMark||0}),n.call(this,p),this._readableState.sync=!1,this[s]=null,p&&(typeof p.transform=="function"&&(this._transform=p.transform),typeof p.flush=="function"&&(this._flush=p.flush)),this.on("prefinish",f)}function a(p){typeof this._flush=="function"&&!this.destroyed?this._flush((g,b)=>{if(g){p?p(g):this.destroy(g);return}b!=null&&this.push(b),this.push(null),p&&p()}):(this.push(null),p&&p())}function f(){this._final!==a&&a.call(this)}o.prototype._final=a,o.prototype._transform=function(p,g,b){throw new c("_transform()")},o.prototype._write=function(p,g,b){let m=this._readableState,y=this._writableState,T=m.length;this._transform(p,g,(B,k)=>{if(B){b(B);return}k!=null&&this.push(k),y.ended||T===m.length||m.length<m.highWaterMark?b():this[s]=b})},o.prototype._read=function(){if(this[s]){let p=this[s];this[s]=null,p()}}}),ss=be((e,i)=>{"use strict";he(),ce(),ue();var{ObjectSetPrototypeOf:t}=He();i.exports=c;var l=os();t(c.prototype,l.prototype),t(c,l);function c(n){if(!(this instanceof c))return new c(n);l.call(this,n)}c.prototype._transform=function(n,r,s){s(null,n)}}),kn=be((e,i)=>{he(),ce(),ue();var t=Vt(),{ArrayIsArray:l,Promise:c,SymbolAsyncIterator:n}=He(),r=Ct(),{once:s}=wt(),o=Jt(),a=vt(),{aggregateTwoErrors:f,codes:{ERR_INVALID_ARG_TYPE:p,ERR_INVALID_RETURN_VALUE:g,ERR_MISSING_ARGS:b,ERR_STREAM_DESTROYED:m,ERR_STREAM_PREMATURE_CLOSE:y},AbortError:T}=Xe(),{validateFunction:B,validateAbortSignal:k}=Or(),{isIterable:v,isReadable:M,isReadableNodeStream:$,isNodeStream:I,isTransformStream:R,isWebStream:x,isReadableStream:V,isReadableEnded:z}=Et(),re=globalThis.AbortController||En().AbortController,A,H;function ee(U,ge,ve){let le=!1;U.on("close",()=>{le=!0});let P=r(U,{readable:ge,writable:ve},_=>{le=!_});return{destroy:_=>{le||(le=!0,o.destroyer(U,_||new m("pipe")))},cleanup:P}}function Q(U){return B(U[U.length-1],"streams[stream.length - 1]"),U.pop()}function fe(U){if(v(U))return U;if($(U))return ae(U);throw new p("val",["Readable","Iterable","AsyncIterable"],U)}async function*ae(U){H||(H=Br()),yield*H.prototype[n].call(U)}async function q(U,ge,ve,{end:le}){let P,_=null,K=Z=>{if(Z&&(P=Z),_){let ye=_;_=null,ye()}},ne=()=>new c((Z,ye)=>{P?ye(P):_=()=>{P?ye(P):Z()}});ge.on("drain",K);let te=r(ge,{readable:!1},K);try{ge.writableNeedDrain&&await ne();for await(let Z of U)ge.write(Z)||await ne();le&&ge.end(),await ne(),ve()}catch(Z){ve(P!==Z?f(P,Z):Z)}finally{te(),ge.off("drain",K)}}async function me(U,ge,ve,{end:le}){R(ge)&&(ge=ge.writable);let P=ge.getWriter();try{for await(let _ of U)await P.ready,P.write(_).catch(()=>{});await P.ready,le&&await P.close(),ve()}catch(_){try{await P.abort(_),ve(_)}catch(K){ve(K)}}}function ie(...U){return we(U,s(Q(U)))}function we(U,ge,ve){if(U.length===1&&l(U[0])&&(U=U[0]),U.length<2)throw new b("streams");let le=new re,P=le.signal,_=ve==null?void 0:ve.signal,K=[];k(_,"options.signal");function ne(){F(new T)}_==null||_.addEventListener("abort",ne);let te,Z,ye=[],de=0;function O(J){F(J,--de===0)}function F(J,G){if(J&&(!te||te.code==="ERR_STREAM_PREMATURE_CLOSE")&&(te=J),!(!te&&!G)){for(;ye.length;)ye.shift()(te);_==null||_.removeEventListener("abort",ne),le.abort(),G&&(te||K.forEach(L=>L()),t.nextTick(ge,te,Z))}}let W;for(let J=0;J<U.length;J++){let G=U[J],L=J<U.length-1,D=J>0,Y=L||(ve==null?void 0:ve.end)!==!1,u=J===U.length-1;if(I(G)){let h=function(d){d&&d.name!=="AbortError"&&d.code!=="ERR_STREAM_PREMATURE_CLOSE"&&O(d)};var se=h;if(Y){let{destroy:d,cleanup:w}=ee(G,L,D);ye.push(d),M(G)&&u&&K.push(w)}G.on("error",h),M(G)&&u&&K.push(()=>{G.removeListener("error",h)})}if(J===0)if(typeof G=="function"){if(W=G({signal:P}),!v(W))throw new g("Iterable, AsyncIterable or Stream","source",W)}else v(G)||$(G)||R(G)?W=G:W=a.from(G);else if(typeof G=="function"){if(R(W)){var X;W=fe((X=W)===null||X===void 0?void 0:X.readable)}else W=fe(W);if(W=G(W,{signal:P}),L){if(!v(W,!0))throw new g("AsyncIterable",`transform[${J-1}]`,W)}else{var j;A||(A=ss());let h=new A({objectMode:!0}),d=(j=W)===null||j===void 0?void 0:j.then;if(typeof d=="function")de++,d.call(W,N=>{Z=N,N!=null&&h.write(N),Y&&h.end(),t.nextTick(O)},N=>{h.destroy(N),t.nextTick(O,N)});else if(v(W,!0))de++,q(W,h,O,{end:Y});else if(V(W)||R(W)){let N=W.readable||W;de++,q(N,h,O,{end:Y})}else throw new g("AsyncIterable or Promise","destination",W);W=h;let{destroy:w,cleanup:S}=ee(W,!1,!0);ye.push(w),u&&K.push(S)}}else if(I(G)){if($(W)){de+=2;let h=E(W,G,O,{end:Y});M(G)&&u&&K.push(h)}else if(R(W)||V(W)){let h=W.readable||W;de++,q(h,G,O,{end:Y})}else if(v(W))de++,q(W,G,O,{end:Y});else throw new p("val",["Readable","Iterable","AsyncIterable","ReadableStream","TransformStream"],W);W=G}else if(x(G)){if($(W))de++,me(fe(W),G,O,{end:Y});else if(V(W)||v(W))de++,me(W,G,O,{end:Y});else if(R(W))de++,me(W.readable,G,O,{end:Y});else throw new p("val",["Readable","Iterable","AsyncIterable","ReadableStream","TransformStream"],W);W=G}else W=a.from(G)}return(P!=null&&P.aborted||_!=null&&_.aborted)&&t.nextTick(ne),W}function E(U,ge,ve,{end:le}){let P=!1;if(ge.on("close",()=>{P||ve(new y)}),U.pipe(ge,{end:!1}),le){let K=function(){P=!0,ge.end()};var _=K;z(U)?t.nextTick(K):U.once("end",K)}else ve();return r(U,{readable:!0,writable:!1},K=>{let ne=U._readableState;K&&K.code==="ERR_STREAM_PREMATURE_CLOSE"&&ne&&ne.ended&&!ne.errored&&!ne.errorEmitted?U.once("end",ve).once("error",ve):ve(K)}),r(ge,{readable:!1,writable:!0},ve)}i.exports={pipelineImpl:we,pipeline:ie}}),as=be((e,i)=>{"use strict";he(),ce(),ue();var{pipeline:t}=kn(),l=vt(),{destroyer:c}=Jt(),{isNodeStream:n,isReadable:r,isWritable:s,isWebStream:o,isTransformStream:a,isWritableStream:f,isReadableStream:p}=Et(),{AbortError:g,codes:{ERR_INVALID_ARG_VALUE:b,ERR_MISSING_ARGS:m}}=Xe(),y=Ct();i.exports=function(...T){if(T.length===0)throw new m("streams");if(T.length===1)return l.from(T[0]);let B=[...T];if(typeof T[0]=="function"&&(T[0]=l.from(T[0])),typeof T[T.length-1]=="function"){let A=T.length-1;T[A]=l.from(T[A])}for(let A=0;A<T.length;++A)if(!(!n(T[A])&&!o(T[A]))){if(A<T.length-1&&!(r(T[A])||p(T[A])||a(T[A])))throw new b(`streams[${A}]`,B[A],"must be readable");if(A>0&&!(s(T[A])||f(T[A])||a(T[A])))throw new b(`streams[${A}]`,B[A],"must be writable")}let k,v,M,$,I;function R(A){let H=$;$=null,H?H(A):A?I.destroy(A):!re&&!z&&I.destroy()}let x=T[0],V=t(T,R),z=!!(s(x)||f(x)||a(x)),re=!!(r(V)||p(V)||a(V));if(I=new l({writableObjectMode:!!(x!=null&&x.writableObjectMode),readableObjectMode:!!(V!=null&&V.writableObjectMode),writable:z,readable:re}),z){if(n(x))I._write=function(H,ee,Q){x.write(H,ee)?Q():k=Q},I._final=function(H){x.end(),v=H},x.on("drain",function(){if(k){let H=k;k=null,H()}});else if(o(x)){let H=(a(x)?x.writable:x).getWriter();I._write=async function(ee,Q,fe){try{await H.ready,H.write(ee).catch(()=>{}),fe()}catch(ae){fe(ae)}},I._final=async function(ee){try{await H.ready,H.close().catch(()=>{}),v=ee}catch(Q){ee(Q)}}}let A=a(V)?V.readable:V;y(A,()=>{if(v){let H=v;v=null,H()}})}if(re){if(n(V))V.on("readable",function(){if(M){let A=M;M=null,A()}}),V.on("end",function(){I.push(null)}),I._read=function(){for(;;){let A=V.read();if(A===null){M=I._read;return}if(!I.push(A))return}};else if(o(V)){let A=(a(V)?V.readable:V).getReader();I._read=async function(){for(;;)try{let{value:H,done:ee}=await A.read();if(!I.push(H))return;if(ee){I.push(null);return}}catch(H){return}}}}return I._destroy=function(A,H){!A&&$!==null&&(A=new g),M=null,k=null,v=null,$===null?H(A):($=H,n(V)&&c(V,A))},I}}),Ga=be((e,i)=>{"use strict";he(),ce(),ue();var t=globalThis.AbortController||En().AbortController,{codes:{ERR_INVALID_ARG_VALUE:l,ERR_INVALID_ARG_TYPE:c,ERR_MISSING_ARGS:n,ERR_OUT_OF_RANGE:r},AbortError:s}=Xe(),{validateAbortSignal:o,validateInteger:a,validateObject:f}=Or(),p=He().Symbol("kWeak"),{finished:g}=Ct(),b=as(),{addAbortSignalNoValidate:m}=Cr(),{isWritable:y,isNodeStream:T}=Et(),{ArrayPrototypePush:B,MathFloor:k,Number:v,NumberIsNaN:M,Promise:$,PromiseReject:I,PromisePrototypeThen:R,Symbol:x}=He(),V=x("kEmpty"),z=x("kEof");function re(le,P){if(P!=null&&f(P,"options"),(P==null?void 0:P.signal)!=null&&o(P.signal,"options.signal"),T(le)&&!y(le))throw new l("stream",le,"must be writable");let _=b(this,le);return P!=null&&P.signal&&m(P.signal,_),_}function A(le,P){if(typeof le!="function")throw new c("fn",["Function","AsyncFunction"],le);P!=null&&f(P,"options"),(P==null?void 0:P.signal)!=null&&o(P.signal,"options.signal");let _=1;return(P==null?void 0:P.concurrency)!=null&&(_=k(P.concurrency)),a(_,"concurrency",1),async function*(){var K,ne;let te=new t,Z=this,ye=[],de=te.signal,O={signal:de},F=()=>te.abort();P!=null&&(K=P.signal)!==null&&K!==void 0&&K.aborted&&F(),P==null||(ne=P.signal)===null||ne===void 0||ne.addEventListener("abort",F);let W,se,X=!1;function j(){X=!0}async function J(){try{for await(let D of Z){var G;if(X)return;if(de.aborted)throw new s;try{D=le(D,O)}catch(Y){D=I(Y)}D!==V&&(typeof((G=D)===null||G===void 0?void 0:G.catch)=="function"&&D.catch(j),ye.push(D),W&&(W(),W=null),!X&&ye.length&&ye.length>=_&&await new $(Y=>{se=Y}))}ye.push(z)}catch(D){let Y=I(D);R(Y,void 0,j),ye.push(Y)}finally{var L;X=!0,W&&(W(),W=null),P==null||(L=P.signal)===null||L===void 0||L.removeEventListener("abort",F)}}J();try{for(;;){for(;ye.length>0;){let G=await ye[0];if(G===z)return;if(de.aborted)throw new s;G!==V&&(yield G),ye.shift(),se&&(se(),se=null)}await new $(G=>{W=G})}}finally{te.abort(),X=!0,se&&(se(),se=null)}}.call(this)}function H(le=void 0){return le!=null&&f(le,"options"),(le==null?void 0:le.signal)!=null&&o(le.signal,"options.signal"),async function*(){let P=0;for await(let K of this){var _;if(le!=null&&(_=le.signal)!==null&&_!==void 0&&_.aborted)throw new s({cause:le.signal.reason});yield[P++,K]}}.call(this)}async function ee(le,P=void 0){for await(let _ of q.call(this,le,P))return!0;return!1}async function Q(le,P=void 0){if(typeof le!="function")throw new c("fn",["Function","AsyncFunction"],le);return!await ee.call(this,async(..._)=>!await le(..._),P)}async function fe(le,P){for await(let _ of q.call(this,le,P))return _}async function ae(le,P){if(typeof le!="function")throw new c("fn",["Function","AsyncFunction"],le);async function _(K,ne){return await le(K,ne),V}for await(let K of A.call(this,_,P));}function q(le,P){if(typeof le!="function")throw new c("fn",["Function","AsyncFunction"],le);async function _(K,ne){return await le(K,ne)?K:V}return A.call(this,_,P)}var me=class extends n{constructor(){super("reduce"),this.message="Reduce of an empty stream requires an initial value"}};async function ie(le,P,_){var K;if(typeof le!="function")throw new c("reducer",["Function","AsyncFunction"],le);_!=null&&f(_,"options"),(_==null?void 0:_.signal)!=null&&o(_.signal,"options.signal");let ne=arguments.length>1;if(_!=null&&(K=_.signal)!==null&&K!==void 0&&K.aborted){let O=new s(void 0,{cause:_.signal.reason});throw this.once("error",()=>{}),await g(this.destroy(O)),O}let te=new t,Z=te.signal;if(_!=null&&_.signal){let O={once:!0,[p]:this};_.signal.addEventListener("abort",()=>te.abort(),O)}let ye=!1;try{for await(let O of this){var de;if(ye=!0,_!=null&&(de=_.signal)!==null&&de!==void 0&&de.aborted)throw new s;ne?P=await le(P,O,{signal:Z}):(P=O,ne=!0)}if(!ye&&!ne)throw new me}finally{te.abort()}return P}async function we(le){le!=null&&f(le,"options"),(le==null?void 0:le.signal)!=null&&o(le.signal,"options.signal");let P=[];for await(let K of this){var _;if(le!=null&&(_=le.signal)!==null&&_!==void 0&&_.aborted)throw new s(void 0,{cause:le.signal.reason});B(P,K)}return P}function E(le,P){let _=A.call(this,le,P);return async function*(){for await(let K of _)yield*K}.call(this)}function U(le){if(le=v(le),M(le))return 0;if(le<0)throw new r("number",">= 0",le);return le}function ge(le,P=void 0){return P!=null&&f(P,"options"),(P==null?void 0:P.signal)!=null&&o(P.signal,"options.signal"),le=U(le),async function*(){var _;if(P!=null&&(_=P.signal)!==null&&_!==void 0&&_.aborted)throw new s;for await(let ne of this){var K;if(P!=null&&(K=P.signal)!==null&&K!==void 0&&K.aborted)throw new s;le--<=0&&(yield ne)}}.call(this)}function ve(le,P=void 0){return P!=null&&f(P,"options"),(P==null?void 0:P.signal)!=null&&o(P.signal,"options.signal"),le=U(le),async function*(){var _;if(P!=null&&(_=P.signal)!==null&&_!==void 0&&_.aborted)throw new s;for await(let ne of this){var K;if(P!=null&&(K=P.signal)!==null&&K!==void 0&&K.aborted)throw new s;if(le-- >0)yield ne;else return}}.call(this)}i.exports.streamReturningOperators={asIndexedPairs:H,drop:ge,filter:q,flatMap:E,map:A,take:ve,compose:re},i.exports.promiseReturningOperators={every:Q,forEach:ae,reduce:ie,toArray:we,some:ee,find:fe}}),ls=be((e,i)=>{"use strict";he(),ce(),ue();var{ArrayPrototypePop:t,Promise:l}=He(),{isIterable:c,isNodeStream:n,isWebStream:r}=Et(),{pipelineImpl:s}=kn(),{finished:o}=Ct();hs();function a(...f){return new l((p,g)=>{let b,m,y=f[f.length-1];if(y&&typeof y=="object"&&!n(y)&&!c(y)&&!r(y)){let T=t(f);b=T.signal,m=T.end}s(f,(T,B)=>{T?g(T):p(B)},{signal:b,end:m})})}i.exports={finished:o,pipeline:a}}),hs=be((e,i)=>{he(),ce(),ue();var{Buffer:t}=(Ge(),xe(Qe)),{ObjectDefineProperty:l,ObjectKeys:c,ReflectApply:n}=He(),{promisify:{custom:r}}=wt(),{streamReturningOperators:s,promiseReturningOperators:o}=Ga(),{codes:{ERR_ILLEGAL_CONSTRUCTOR:a}}=Xe(),f=as(),{pipeline:p}=kn(),{destroyer:g}=Jt(),b=Ct(),m=ls(),y=Et(),T=i.exports=Sn().Stream;T.isDisturbed=y.isDisturbed,T.isErrored=y.isErrored,T.isReadable=y.isReadable,T.Readable=Br();for(let v of c(s)){let M=function(...I){if(new.target)throw a();return T.Readable.from(n($,this,I))};B=M;let $=s[v];l(M,"name",{__proto__:null,value:$.name}),l(M,"length",{__proto__:null,value:$.length}),l(T.Readable.prototype,v,{__proto__:null,value:M,enumerable:!1,configurable:!0,writable:!0})}var B;for(let v of c(o)){let M=function(...I){if(new.target)throw a();return n($,this,I)};B=M;let $=o[v];l(M,"name",{__proto__:null,value:$.name}),l(M,"length",{__proto__:null,value:$.length}),l(T.Readable.prototype,v,{__proto__:null,value:M,enumerable:!1,configurable:!0,writable:!0})}var B;T.Writable=ns(),T.Duplex=vt(),T.Transform=os(),T.PassThrough=ss(),T.pipeline=p;var{addAbortSignal:k}=Cr();T.addAbortSignal=k,T.finished=b,T.destroy=g,T.compose=f,l(T,"promises",{__proto__:null,configurable:!0,enumerable:!0,get(){return m}}),l(p,r,{__proto__:null,enumerable:!0,get(){return m.pipeline}}),l(b,r,{__proto__:null,enumerable:!0,get(){return m.finished}}),T.Stream=T,T._isUint8Array=function(v){return v instanceof Uint8Array},T._uint8ArrayToBuffer=function(v){return t.from(v.buffer,v.byteOffset,v.byteLength)}}),Kt=be((e,i)=>{"use strict";he(),ce(),ue();var t=hs(),l=ls(),c=t.Readable.destroy;i.exports=t.Readable,i.exports._uint8ArrayToBuffer=t._uint8ArrayToBuffer,i.exports._isUint8Array=t._isUint8Array,i.exports.isDisturbed=t.isDisturbed,i.exports.isErrored=t.isErrored,i.exports.isReadable=t.isReadable,i.exports.Readable=t.Readable,i.exports.Writable=t.Writable,i.exports.Duplex=t.Duplex,i.exports.Transform=t.Transform,i.exports.PassThrough=t.PassThrough,i.exports.addAbortSignal=t.addAbortSignal,i.exports.finished=t.finished,i.exports.destroy=t.destroy,i.exports.destroy=c,i.exports.pipeline=t.pipeline,i.exports.compose=t.compose,Object.defineProperty(t,"promises",{configurable:!0,enumerable:!0,get(){return l}}),i.exports.Stream=t.Stream,i.exports.default=i.exports}),Ja=be((e,i)=>{he(),ce(),ue(),typeof Object.create=="function"?i.exports=function(t,l){l&&(t.super_=l,t.prototype=Object.create(l.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}))}:i.exports=function(t,l){if(l){t.super_=l;var c=function(){};c.prototype=l.prototype,t.prototype=new c,t.prototype.constructor=t}}}),Za=be((e,i)=>{"use strict";he(),ce(),ue();var{Buffer:t}=(Ge(),xe(Qe)),l=Symbol.for("BufferList");function c(n){if(!(this instanceof c))return new c(n);c._init.call(this,n)}c._init=function(n){Object.defineProperty(this,l,{value:!0}),this._bufs=[],this.length=0,n&&this.append(n)},c.prototype._new=function(n){return new c(n)},c.prototype._offset=function(n){if(n===0)return[0,0];let r=0;for(let s=0;s<this._bufs.length;s++){let o=r+this._bufs[s].length;if(n<o||s===this._bufs.length-1)return[s,n-r];r=o}},c.prototype._reverseOffset=function(n){let r=n[0],s=n[1];for(let o=0;o<r;o++)s+=this._bufs[o].length;return s},c.prototype.get=function(n){if(n>this.length||n<0)return;let r=this._offset(n);return this._bufs[r[0]][r[1]]},c.prototype.slice=function(n,r){return typeof n=="number"&&n<0&&(n+=this.length),typeof r=="number"&&r<0&&(r+=this.length),this.copy(null,0,n,r)},c.prototype.copy=function(n,r,s,o){if((typeof s!="number"||s<0)&&(s=0),(typeof o!="number"||o>this.length)&&(o=this.length),s>=this.length||o<=0)return n||t.alloc(0);let a=!!n,f=this._offset(s),p=o-s,g=p,b=a&&r||0,m=f[1];if(s===0&&o===this.length){if(!a)return this._bufs.length===1?this._bufs[0]:t.concat(this._bufs,this.length);for(let y=0;y<this._bufs.length;y++)this._bufs[y].copy(n,b),b+=this._bufs[y].length;return n}if(g<=this._bufs[f[0]].length-m)return a?this._bufs[f[0]].copy(n,r,m,m+g):this._bufs[f[0]].slice(m,m+g);a||(n=t.allocUnsafe(p));for(let y=f[0];y<this._bufs.length;y++){let T=this._bufs[y].length-m;if(g>T)this._bufs[y].copy(n,b,m),b+=T;else{this._bufs[y].copy(n,b,m,m+g),b+=T;break}g-=T,m&&(m=0)}return n.length>b?n.slice(0,b):n},c.prototype.shallowSlice=function(n,r){if(n=n||0,r=typeof r!="number"?this.length:r,n<0&&(n+=this.length),r<0&&(r+=this.length),n===r)return this._new();let s=this._offset(n),o=this._offset(r),a=this._bufs.slice(s[0],o[0]+1);return o[1]===0?a.pop():a[a.length-1]=a[a.length-1].slice(0,o[1]),s[1]!==0&&(a[0]=a[0].slice(s[1])),this._new(a)},c.prototype.toString=function(n,r,s){return this.slice(r,s).toString(n)},c.prototype.consume=function(n){if(n=Math.trunc(n),Number.isNaN(n)||n<=0)return this;for(;this._bufs.length;)if(n>=this._bufs[0].length)n-=this._bufs[0].length,this.length-=this._bufs[0].length,this._bufs.shift();else{this._bufs[0]=this._bufs[0].slice(n),this.length-=n;break}return this},c.prototype.duplicate=function(){let n=this._new();for(let r=0;r<this._bufs.length;r++)n.append(this._bufs[r]);return n},c.prototype.append=function(n){if(n==null)return this;if(n.buffer)this._appendBuffer(t.from(n.buffer,n.byteOffset,n.byteLength));else if(Array.isArray(n))for(let r=0;r<n.length;r++)this.append(n[r]);else if(this._isBufferList(n))for(let r=0;r<n._bufs.length;r++)this.append(n._bufs[r]);else typeof n=="number"&&(n=n.toString()),this._appendBuffer(t.from(n));return this},c.prototype._appendBuffer=function(n){this._bufs.push(n),this.length+=n.length},c.prototype.indexOf=function(n,r,s){if(s===void 0&&typeof r=="string"&&(s=r,r=void 0),typeof n=="function"||Array.isArray(n))throw new TypeError('The "value" argument must be one of type string, Buffer, BufferList, or Uint8Array.');if(typeof n=="number"?n=t.from([n]):typeof n=="string"?n=t.from(n,s):this._isBufferList(n)?n=n.slice():Array.isArray(n.buffer)?n=t.from(n.buffer,n.byteOffset,n.byteLength):t.isBuffer(n)||(n=t.from(n)),r=Number(r||0),isNaN(r)&&(r=0),r<0&&(r=this.length+r),r<0&&(r=0),n.length===0)return r>this.length?this.length:r;let o=this._offset(r),a=o[0],f=o[1];for(;a<this._bufs.length;a++){let p=this._bufs[a];for(;f<p.length;)if(p.length-f>=n.length){let g=p.indexOf(n,f);if(g!==-1)return this._reverseOffset([a,g]);f=p.length-n.length+1}else{let g=this._reverseOffset([a,f]);if(this._match(g,n))return g;f++}f=0}return-1},c.prototype._match=function(n,r){if(this.length-n<r.length)return!1;for(let s=0;s<r.length;s++)if(this.get(n+s)!==r[s])return!1;return!0},(function(){let n={readDoubleBE:8,readDoubleLE:8,readFloatBE:4,readFloatLE:4,readBigInt64BE:8,readBigInt64LE:8,readBigUInt64BE:8,readBigUInt64LE:8,readInt32BE:4,readInt32LE:4,readUInt32BE:4,readUInt32LE:4,readInt16BE:2,readInt16LE:2,readUInt16BE:2,readUInt16LE:2,readInt8:1,readUInt8:1,readIntBE:null,readIntLE:null,readUIntBE:null,readUIntLE:null};for(let r in n)(function(s){n[s]===null?c.prototype[s]=function(o,a){return this.slice(o,o+a)[s](0,a)}:c.prototype[s]=function(o=0){return this.slice(o,o+n[s])[s](0)}})(r)})(),c.prototype._isBufferList=function(n){return n instanceof c||c.isBufferList(n)},c.isBufferList=function(n){return n!=null&&n[l]},i.exports=c}),Xa=be((e,i)=>{"use strict";he(),ce(),ue();var t=Kt().Duplex,l=Ja(),c=Za();function n(r){if(!(this instanceof n))return new n(r);if(typeof r=="function"){this._callback=r;let s=function(o){this._callback&&(this._callback(o),this._callback=null)}.bind(this);this.on("pipe",function(o){o.on("error",s)}),this.on("unpipe",function(o){o.removeListener("error",s)}),r=null}c._init.call(this,r),t.call(this)}l(n,t),Object.assign(n.prototype,c.prototype),n.prototype._new=function(r){return new n(r)},n.prototype._write=function(r,s,o){this._appendBuffer(r),typeof o=="function"&&o()},n.prototype._read=function(r){if(!this.length)return this.push(null);r=Math.min(r,this.length),this.push(this.slice(0,r)),this.consume(r)},n.prototype.end=function(r){t.prototype.end.call(this,r),this._callback&&(this._callback(null,this.slice()),this._callback=null)},n.prototype._destroy=function(r,s){this._bufs.length=0,this.length=0,s(r)},n.prototype._isBufferList=function(r){return r instanceof n||r instanceof c||n.isBufferList(r)},n.isBufferList=c.isBufferList,i.exports=n,i.exports.BufferListStream=n,i.exports.BufferList=c}),el=be((e,i)=>{he(),ce(),ue();var t=class{constructor(){this.cmd=null,this.retain=!1,this.qos=0,this.dup=!1,this.length=-1,this.topic=null,this.payload=null}};i.exports=t}),us=be((e,i)=>{he(),ce(),ue();var t=i.exports,{Buffer:l}=(Ge(),xe(Qe));t.types={0:"reserved",1:"connect",2:"connack",3:"publish",4:"puback",5:"pubrec",6:"pubrel",7:"pubcomp",8:"subscribe",9:"suback",10:"unsubscribe",11:"unsuback",12:"pingreq",13:"pingresp",14:"disconnect",15:"auth"},t.requiredHeaderFlags={1:0,2:0,4:0,5:0,6:2,7:0,8:2,9:0,10:2,11:0,12:0,13:0,14:0,15:0},t.requiredHeaderFlagsErrors={};for(let n in t.requiredHeaderFlags){let r=t.requiredHeaderFlags[n];t.requiredHeaderFlagsErrors[n]="Invalid header flag bits, must be 0x"+r.toString(16)+" for "+t.types[n]+" packet"}t.codes={};for(let n in t.types){let r=t.types[n];t.codes[r]=n}t.CMD_SHIFT=4,t.CMD_MASK=240,t.DUP_MASK=8,t.QOS_MASK=3,t.QOS_SHIFT=1,t.RETAIN_MASK=1,t.VARBYTEINT_MASK=127,t.VARBYTEINT_FIN_MASK=128,t.VARBYTEINT_MAX=268435455,t.SESSIONPRESENT_MASK=1,t.SESSIONPRESENT_HEADER=l.from([t.SESSIONPRESENT_MASK]),t.CONNACK_HEADER=l.from([t.codes.connack<<t.CMD_SHIFT]),t.USERNAME_MASK=128,t.PASSWORD_MASK=64,t.WILL_RETAIN_MASK=32,t.WILL_QOS_MASK=24,t.WILL_QOS_SHIFT=3,t.WILL_FLAG_MASK=4,t.CLEAN_SESSION_MASK=2,t.CONNECT_HEADER=l.from([t.codes.connect<<t.CMD_SHIFT]),t.properties={sessionExpiryInterval:17,willDelayInterval:24,receiveMaximum:33,maximumPacketSize:39,topicAliasMaximum:34,requestResponseInformation:25,requestProblemInformation:23,userProperties:38,authenticationMethod:21,authenticationData:22,payloadFormatIndicator:1,messageExpiryInterval:2,contentType:3,responseTopic:8,correlationData:9,maximumQoS:36,retainAvailable:37,assignedClientIdentifier:18,reasonString:31,wildcardSubscriptionAvailable:40,subscriptionIdentifiersAvailable:41,sharedSubscriptionAvailable:42,serverKeepAlive:19,responseInformation:26,serverReference:28,topicAlias:35,subscriptionIdentifier:11},t.propertiesCodes={};for(let n in t.properties){let r=t.properties[n];t.propertiesCodes[r]=n}t.propertiesTypes={sessionExpiryInterval:"int32",willDelayInterval:"int32",receiveMaximum:"int16",maximumPacketSize:"int32",topicAliasMaximum:"int16",requestResponseInformation:"byte",requestProblemInformation:"byte",userProperties:"pair",authenticationMethod:"string",authenticationData:"binary",payloadFormatIndicator:"byte",messageExpiryInterval:"int32",contentType:"string",responseTopic:"string",correlationData:"binary",maximumQoS:"int8",retainAvailable:"byte",assignedClientIdentifier:"string",reasonString:"string",wildcardSubscriptionAvailable:"byte",subscriptionIdentifiersAvailable:"byte",sharedSubscriptionAvailable:"byte",serverKeepAlive:"int16",responseInformation:"string",serverReference:"string",topicAlias:"int16",subscriptionIdentifier:"var"};function c(n){return[0,1,2].map(r=>[0,1].map(s=>[0,1].map(o=>{let a=l.alloc(1);return a.writeUInt8(t.codes[n]<<t.CMD_SHIFT|(s?t.DUP_MASK:0)|r<<t.QOS_SHIFT|o,0,!0),a})))}t.PUBLISH_HEADER=c("publish"),t.SUBSCRIBE_HEADER=c("subscribe"),t.SUBSCRIBE_OPTIONS_QOS_MASK=3,t.SUBSCRIBE_OPTIONS_NL_MASK=1,t.SUBSCRIBE_OPTIONS_NL_SHIFT=2,t.SUBSCRIBE_OPTIONS_RAP_MASK=1,t.SUBSCRIBE_OPTIONS_RAP_SHIFT=3,t.SUBSCRIBE_OPTIONS_RH_MASK=3,t.SUBSCRIBE_OPTIONS_RH_SHIFT=4,t.SUBSCRIBE_OPTIONS_RH=[0,16,32],t.SUBSCRIBE_OPTIONS_NL=4,t.SUBSCRIBE_OPTIONS_RAP=8,t.SUBSCRIBE_OPTIONS_QOS=[0,1,2],t.UNSUBSCRIBE_HEADER=c("unsubscribe"),t.ACKS={unsuback:c("unsuback"),puback:c("puback"),pubcomp:c("pubcomp"),pubrel:c("pubrel"),pubrec:c("pubrec")},t.SUBACK_HEADER=l.from([t.codes.suback<<t.CMD_SHIFT]),t.VERSION3=l.from([3]),t.VERSION4=l.from([4]),t.VERSION5=l.from([5]),t.VERSION131=l.from([131]),t.VERSION132=l.from([132]),t.QOS=[0,1,2].map(n=>l.from([n])),t.EMPTY={pingreq:l.from([t.codes.pingreq<<4,0]),pingresp:l.from([t.codes.pingresp<<4,0]),disconnect:l.from([t.codes.disconnect<<4,0])},t.MQTT5_PUBACK_PUBREC_CODES={0:"Success",16:"No matching subscribers",128:"Unspecified error",131:"Implementation specific error",135:"Not authorized",144:"Topic Name invalid",145:"Packet identifier in use",151:"Quota exceeded",153:"Payload format invalid"},t.MQTT5_PUBREL_PUBCOMP_CODES={0:"Success",146:"Packet Identifier not found"},t.MQTT5_SUBACK_CODES={0:"Granted QoS 0",1:"Granted QoS 1",2:"Granted QoS 2",128:"Unspecified error",131:"Implementation specific error",135:"Not authorized",143:"Topic Filter invalid",145:"Packet Identifier in use",151:"Quota exceeded",158:"Shared Subscriptions not supported",161:"Subscription Identifiers not supported",162:"Wildcard Subscriptions not supported"},t.MQTT5_UNSUBACK_CODES={0:"Success",17:"No subscription existed",128:"Unspecified error",131:"Implementation specific error",135:"Not authorized",143:"Topic Filter invalid",145:"Packet Identifier in use"},t.MQTT5_DISCONNECT_CODES={0:"Normal disconnection",4:"Disconnect with Will Message",128:"Unspecified error",129:"Malformed Packet",130:"Protocol Error",131:"Implementation specific error",135:"Not authorized",137:"Server busy",139:"Server shutting down",141:"Keep Alive timeout",142:"Session taken over",143:"Topic Filter invalid",144:"Topic Name invalid",147:"Receive Maximum exceeded",148:"Topic Alias invalid",149:"Packet too large",150:"Message rate too high",151:"Quota exceeded",152:"Administrative action",153:"Payload format invalid",154:"Retain not supported",155:"QoS not supported",156:"Use another server",157:"Server moved",158:"Shared Subscriptions not supported",159:"Connection rate exceeded",160:"Maximum connect time",161:"Subscription Identifiers not supported",162:"Wildcard Subscriptions not supported"},t.MQTT5_AUTH_CODES={0:"Success",24:"Continue authentication",25:"Re-authenticate"}}),tl=be((e,i)=>{he(),ce(),ue();var t=1e3,l=t*60,c=l*60,n=c*24,r=n*7,s=n*365.25;i.exports=function(g,b){b=b||{};var m=typeof g;if(m==="string"&&g.length>0)return o(g);if(m==="number"&&isFinite(g))return b.long?f(g):a(g);throw new Error("val is not a non-empty string or a valid number. val="+JSON.stringify(g))};function o(g){if(g=String(g),!(g.length>100)){var b=/^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(g);if(b){var m=parseFloat(b[1]),y=(b[2]||"ms").toLowerCase();switch(y){case"years":case"year":case"yrs":case"yr":case"y":return m*s;case"weeks":case"week":case"w":return m*r;case"days":case"day":case"d":return m*n;case"hours":case"hour":case"hrs":case"hr":case"h":return m*c;case"minutes":case"minute":case"mins":case"min":case"m":return m*l;case"seconds":case"second":case"secs":case"sec":case"s":return m*t;case"milliseconds":case"millisecond":case"msecs":case"msec":case"ms":return m;default:return}}}}function a(g){var b=Math.abs(g);return b>=n?Math.round(g/n)+"d":b>=c?Math.round(g/c)+"h":b>=l?Math.round(g/l)+"m":b>=t?Math.round(g/t)+"s":g+"ms"}function f(g){var b=Math.abs(g);return b>=n?p(g,b,n,"day"):b>=c?p(g,b,c,"hour"):b>=l?p(g,b,l,"minute"):b>=t?p(g,b,t,"second"):g+" ms"}function p(g,b,m,y){var T=b>=m*1.5;return Math.round(g/m)+" "+y+(T?"s":"")}}),rl=be((e,i)=>{he(),ce(),ue();function t(l){n.debug=n,n.default=n,n.coerce=p,n.disable=o,n.enable=s,n.enabled=a,n.humanize=tl(),n.destroy=g,Object.keys(l).forEach(b=>{n[b]=l[b]}),n.names=[],n.skips=[],n.formatters={};function c(b){let m=0;for(let y=0;y<b.length;y++)m=(m<<5)-m+b.charCodeAt(y),m|=0;return n.colors[Math.abs(m)%n.colors.length]}n.selectColor=c;function n(b){let m,y=null,T,B;function k(...v){if(!k.enabled)return;let M=k,$=Number(new Date),I=$-(m||$);M.diff=I,M.prev=m,M.curr=$,m=$,v[0]=n.coerce(v[0]),typeof v[0]!="string"&&v.unshift("%O");let R=0;v[0]=v[0].replace(/%([a-zA-Z%])/g,(x,V)=>{if(x==="%%")return"%";R++;let z=n.formatters[V];if(typeof z=="function"){let re=v[R];x=z.call(M,re),v.splice(R,1),R--}return x}),n.formatArgs.call(M,v),(M.log||n.log).apply(M,v)}return k.namespace=b,k.useColors=n.useColors(),k.color=n.selectColor(b),k.extend=r,k.destroy=n.destroy,Object.defineProperty(k,"enabled",{enumerable:!0,configurable:!1,get:()=>y!==null?y:(T!==n.namespaces&&(T=n.namespaces,B=n.enabled(b)),B),set:v=>{y=v}}),typeof n.init=="function"&&n.init(k),k}function r(b,m){let y=n(this.namespace+(typeof m>"u"?":":m)+b);return y.log=this.log,y}function s(b){n.save(b),n.namespaces=b,n.names=[],n.skips=[];let m,y=(typeof b=="string"?b:"").split(/[\s,]+/),T=y.length;for(m=0;m<T;m++)y[m]&&(b=y[m].replace(/\*/g,".*?"),b[0]==="-"?n.skips.push(new RegExp("^"+b.slice(1)+"$")):n.names.push(new RegExp("^"+b+"$")))}function o(){let b=[...n.names.map(f),...n.skips.map(f).map(m=>"-"+m)].join(",");return n.enable(""),b}function a(b){if(b[b.length-1]==="*")return!0;let m,y;for(m=0,y=n.skips.length;m<y;m++)if(n.skips[m].test(b))return!1;for(m=0,y=n.names.length;m<y;m++)if(n.names[m].test(b))return!0;return!1}function f(b){return b.toString().substring(2,b.toString().length-2).replace(/\.\*\?$/,"*")}function p(b){return b instanceof Error?b.stack||b.message:b}function g(){console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")}return n.enable(n.load()),n}i.exports=t}),_t=be((e,i)=>{he(),ce(),ue(),e.formatArgs=l,e.save=c,e.load=n,e.useColors=t,e.storage=r(),e.destroy=(()=>{let o=!1;return()=>{o||(o=!0,console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."))}})(),e.colors=["#0000CC","#0000FF","#0033CC","#0033FF","#0066CC","#0066FF","#0099CC","#0099FF","#00CC00","#00CC33","#00CC66","#00CC99","#00CCCC","#00CCFF","#3300CC","#3300FF","#3333CC","#3333FF","#3366CC","#3366FF","#3399CC","#3399FF","#33CC00","#33CC33","#33CC66","#33CC99","#33CCCC","#33CCFF","#6600CC","#6600FF","#6633CC","#6633FF","#66CC00","#66CC33","#9900CC","#9900FF","#9933CC","#9933FF","#99CC00","#99CC33","#CC0000","#CC0033","#CC0066","#CC0099","#CC00CC","#CC00FF","#CC3300","#CC3333","#CC3366","#CC3399","#CC33CC","#CC33FF","#CC6600","#CC6633","#CC9900","#CC9933","#CCCC00","#CCCC33","#FF0000","#FF0033","#FF0066","#FF0099","#FF00CC","#FF00FF","#FF3300","#FF3333","#FF3366","#FF3399","#FF33CC","#FF33FF","#FF6600","#FF6633","#FF9900","#FF9933","#FFCC00","#FFCC33"];function t(){return typeof window<"u"&&window.process&&(window.process.type==="renderer"||window.process.__nwjs)?!0:typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)?!1:typeof document<"u"&&document.documentElement&&document.documentElement.style&&document.documentElement.style.WebkitAppearance||typeof window<"u"&&window.console&&(window.console.firebug||window.console.exception&&window.console.table)||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)&&parseInt(RegExp.$1,10)>=31||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)}function l(o){if(o[0]=(this.useColors?"%c":"")+this.namespace+(this.useColors?" %c":" ")+o[0]+(this.useColors?"%c ":" ")+"+"+i.exports.humanize(this.diff),!this.useColors)return;let a="color: "+this.color;o.splice(1,0,a,"color: inherit");let f=0,p=0;o[0].replace(/%[a-zA-Z%]/g,g=>{g!=="%%"&&(f++,g==="%c"&&(p=f))}),o.splice(p,0,a)}e.log=console.debug||console.log||(()=>{});function c(o){try{o?e.storage.setItem("debug",o):e.storage.removeItem("debug")}catch(a){}}function n(){let o;try{o=e.storage.getItem("debug")}catch(a){}return!o&&typeof Ce<"u"&&"env"in Ce&&(o=Ce.env.DEBUG),o}function r(){try{return localStorage}catch(o){}}i.exports=rl()(e);var{formatters:s}=i.exports;s.j=function(o){try{return JSON.stringify(o)}catch(a){return"[UnexpectedJSONParseError]: "+a.message}}}),il=be((e,i)=>{he(),ce(),ue();var t=Xa(),{EventEmitter:l}=(Zt(),xe(zt)),c=el(),n=us(),r=_t()("mqtt-packet:parser"),s=class sn extends l{constructor(){super(),this.parser=this.constructor.parser}static parser(a){return this instanceof sn?(this.settings=a||{},this._states=["_parseHeader","_parseLength","_parsePayload","_newPacket"],this._resetState(),this):new sn().parser(a)}_resetState(){r("_resetState: resetting packet, error, _list, and _stateCounter"),this.packet=new c,this.error=null,this._list=t(),this._stateCounter=0}parse(a){for(this.error&&this._resetState(),this._list.append(a),r("parse: current state: %s",this._states[this._stateCounter]);(this.packet.length!==-1||this._list.length>0)&&this[this._states[this._stateCounter]]()&&!this.error;)this._stateCounter++,r("parse: state complete. _stateCounter is now: %d",this._stateCounter),r("parse: packet.length: %d, buffer list length: %d",this.packet.length,this._list.length),this._stateCounter>=this._states.length&&(this._stateCounter=0);return r("parse: exited while loop. packet: %d, buffer list length: %d",this.packet.length,this._list.length),this._list.length}_parseHeader(){let a=this._list.readUInt8(0),f=a>>n.CMD_SHIFT;this.packet.cmd=n.types[f];let p=a&15,g=n.requiredHeaderFlags[f];return g!=null&&p!==g?this._emitError(new Error(n.requiredHeaderFlagsErrors[f])):(this.packet.retain=(a&n.RETAIN_MASK)!==0,this.packet.qos=a>>n.QOS_SHIFT&n.QOS_MASK,this.packet.qos>2?this._emitError(new Error("Packet must not have both QoS bits set to 1")):(this.packet.dup=(a&n.DUP_MASK)!==0,r("_parseHeader: packet: %o",this.packet),this._list.consume(1),!0))}_parseLength(){let a=this._parseVarByteNum(!0);return a&&(this.packet.length=a.value,this._list.consume(a.bytes)),r("_parseLength %d",a.value),!!a}_parsePayload(){r("_parsePayload: payload %O",this._list);let a=!1;if(this.packet.length===0||this._list.length>=this.packet.length){switch(this._pos=0,this.packet.cmd){case"connect":this._parseConnect();break;case"connack":this._parseConnack();break;case"publish":this._parsePublish();break;case"puback":case"pubrec":case"pubrel":case"pubcomp":this._parseConfirmation();break;case"subscribe":this._parseSubscribe();break;case"suback":this._parseSuback();break;case"unsubscribe":this._parseUnsubscribe();break;case"unsuback":this._parseUnsuback();break;case"pingreq":case"pingresp":break;case"disconnect":this._parseDisconnect();break;case"auth":this._parseAuth();break;default:this._emitError(new Error("Not supported"))}a=!0}return r("_parsePayload complete result: %s",a),a}_parseConnect(){r("_parseConnect");let a,f,p,g,b={},m=this.packet,y=this._parseString();if(y===null)return this._emitError(new Error("Cannot parse protocolId"));if(y!=="MQTT"&&y!=="MQIsdp")return this._emitError(new Error("Invalid protocolId"));if(m.protocolId=y,this._pos>=this._list.length)return this._emitError(new Error("Packet too short"));if(m.protocolVersion=this._list.readUInt8(this._pos),m.protocolVersion>=128&&(m.bridgeMode=!0,m.protocolVersion=m.protocolVersion-128),m.protocolVersion!==3&&m.protocolVersion!==4&&m.protocolVersion!==5)return this._emitError(new Error("Invalid protocol version"));if(this._pos++,this._pos>=this._list.length)return this._emitError(new Error("Packet too short"));if(this._list.readUInt8(this._pos)&1)return this._emitError(new Error("Connect flag bit 0 must be 0, but got 1"));b.username=this._list.readUInt8(this._pos)&n.USERNAME_MASK,b.password=this._list.readUInt8(this._pos)&n.PASSWORD_MASK,b.will=this._list.readUInt8(this._pos)&n.WILL_FLAG_MASK;let T=!!(this._list.readUInt8(this._pos)&n.WILL_RETAIN_MASK),B=(this._list.readUInt8(this._pos)&n.WILL_QOS_MASK)>>n.WILL_QOS_SHIFT;if(b.will)m.will={},m.will.retain=T,m.will.qos=B;else{if(T)return this._emitError(new Error("Will Retain Flag must be set to zero when Will Flag is set to 0"));if(B)return this._emitError(new Error("Will QoS must be set to zero when Will Flag is set to 0"))}if(m.clean=(this._list.readUInt8(this._pos)&n.CLEAN_SESSION_MASK)!==0,this._pos++,m.keepalive=this._parseNum(),m.keepalive===-1)return this._emitError(new Error("Packet too short"));if(m.protocolVersion===5){let v=this._parseProperties();Object.getOwnPropertyNames(v).length&&(m.properties=v)}let k=this._parseString();if(k===null)return this._emitError(new Error("Packet too short"));if(m.clientId=k,r("_parseConnect: packet.clientId: %s",m.clientId),b.will){if(m.protocolVersion===5){let v=this._parseProperties();Object.getOwnPropertyNames(v).length&&(m.will.properties=v)}if(a=this._parseString(),a===null)return this._emitError(new Error("Cannot parse will topic"));if(m.will.topic=a,r("_parseConnect: packet.will.topic: %s",m.will.topic),f=this._parseBuffer(),f===null)return this._emitError(new Error("Cannot parse will payload"));m.will.payload=f,r("_parseConnect: packet.will.paylaod: %s",m.will.payload)}if(b.username){if(g=this._parseString(),g===null)return this._emitError(new Error("Cannot parse username"));m.username=g,r("_parseConnect: packet.username: %s",m.username)}if(b.password){if(p=this._parseBuffer(),p===null)return this._emitError(new Error("Cannot parse password"));m.password=p}return this.settings=m,r("_parseConnect: complete"),m}_parseConnack(){r("_parseConnack");let a=this.packet;if(this._list.length<1)return null;let f=this._list.readUInt8(this._pos++);if(f>1)return this._emitError(new Error("Invalid connack flags, bits 7-1 must be set to 0"));if(a.sessionPresent=!!(f&n.SESSIONPRESENT_MASK),this.settings.protocolVersion===5)this._list.length>=2?a.reasonCode=this._list.readUInt8(this._pos++):a.reasonCode=0;else{if(this._list.length<2)return null;a.returnCode=this._list.readUInt8(this._pos++)}if(a.returnCode===-1||a.reasonCode===-1)return this._emitError(new Error("Cannot parse return code"));if(this.settings.protocolVersion===5){let p=this._parseProperties();Object.getOwnPropertyNames(p).length&&(a.properties=p)}r("_parseConnack: complete")}_parsePublish(){r("_parsePublish");let a=this.packet;if(a.topic=this._parseString(),a.topic===null)return this._emitError(new Error("Cannot parse topic"));if(!(a.qos>0&&!this._parseMessageId())){if(this.settings.protocolVersion===5){let f=this._parseProperties();Object.getOwnPropertyNames(f).length&&(a.properties=f)}a.payload=this._list.slice(this._pos,a.length),r("_parsePublish: payload from buffer list: %o",a.payload)}}_parseSubscribe(){r("_parseSubscribe");let a=this.packet,f,p,g,b,m,y,T;if(a.subscriptions=[],!!this._parseMessageId()){if(this.settings.protocolVersion===5){let B=this._parseProperties();Object.getOwnPropertyNames(B).length&&(a.properties=B)}if(a.length<=0)return this._emitError(new Error("Malformed subscribe, no payload specified"));for(;this._pos<a.length;){if(f=this._parseString(),f===null)return this._emitError(new Error("Cannot parse topic"));if(this._pos>=a.length)return this._emitError(new Error("Malformed Subscribe Payload"));if(p=this._parseByte(),this.settings.protocolVersion===5){if(p&192)return this._emitError(new Error("Invalid subscribe topic flag bits, bits 7-6 must be 0"))}else if(p&252)return this._emitError(new Error("Invalid subscribe topic flag bits, bits 7-2 must be 0"));if(g=p&n.SUBSCRIBE_OPTIONS_QOS_MASK,g>2)return this._emitError(new Error("Invalid subscribe QoS, must be <= 2"));if(y=(p>>n.SUBSCRIBE_OPTIONS_NL_SHIFT&n.SUBSCRIBE_OPTIONS_NL_MASK)!==0,m=(p>>n.SUBSCRIBE_OPTIONS_RAP_SHIFT&n.SUBSCRIBE_OPTIONS_RAP_MASK)!==0,b=p>>n.SUBSCRIBE_OPTIONS_RH_SHIFT&n.SUBSCRIBE_OPTIONS_RH_MASK,b>2)return this._emitError(new Error("Invalid retain handling, must be <= 2"));T={topic:f,qos:g},this.settings.protocolVersion===5?(T.nl=y,T.rap=m,T.rh=b):this.settings.bridgeMode&&(T.rh=0,T.rap=!0,T.nl=!0),r("_parseSubscribe: push subscription `%s` to subscription",T),a.subscriptions.push(T)}}}_parseSuback(){r("_parseSuback");let a=this.packet;if(this.packet.granted=[],!!this._parseMessageId()){if(this.settings.protocolVersion===5){let f=this._parseProperties();Object.getOwnPropertyNames(f).length&&(a.properties=f)}if(a.length<=0)return this._emitError(new Error("Malformed suback, no payload specified"));for(;this._pos<this.packet.length;){let f=this._list.readUInt8(this._pos++);if(this.settings.protocolVersion===5){if(!n.MQTT5_SUBACK_CODES[f])return this._emitError(new Error("Invalid suback code"))}else if(f>2&&f!==128)return this._emitError(new Error("Invalid suback QoS, must be 0, 1, 2 or 128"));this.packet.granted.push(f)}}}_parseUnsubscribe(){r("_parseUnsubscribe");let a=this.packet;if(a.unsubscriptions=[],!!this._parseMessageId()){if(this.settings.protocolVersion===5){let f=this._parseProperties();Object.getOwnPropertyNames(f).length&&(a.properties=f)}if(a.length<=0)return this._emitError(new Error("Malformed unsubscribe, no payload specified"));for(;this._pos<a.length;){let f=this._parseString();if(f===null)return this._emitError(new Error("Cannot parse topic"));r("_parseUnsubscribe: push topic `%s` to unsubscriptions",f),a.unsubscriptions.push(f)}}}_parseUnsuback(){r("_parseUnsuback");let a=this.packet;if(!this._parseMessageId())return this._emitError(new Error("Cannot parse messageId"));if((this.settings.protocolVersion===3||this.settings.protocolVersion===4)&&a.length!==2)return this._emitError(new Error("Malformed unsuback, payload length must be 2"));if(a.length<=0)return this._emitError(new Error("Malformed unsuback, no payload specified"));if(this.settings.protocolVersion===5){let f=this._parseProperties();for(Object.getOwnPropertyNames(f).length&&(a.properties=f),a.granted=[];this._pos<this.packet.length;){let p=this._list.readUInt8(this._pos++);if(!n.MQTT5_UNSUBACK_CODES[p])return this._emitError(new Error("Invalid unsuback code"));this.packet.granted.push(p)}}}_parseConfirmation(){r("_parseConfirmation: packet.cmd: `%s`",this.packet.cmd);let a=this.packet;if(this._parseMessageId(),this.settings.protocolVersion===5){if(a.length>2){switch(a.reasonCode=this._parseByte(),this.packet.cmd){case"puback":case"pubrec":if(!n.MQTT5_PUBACK_PUBREC_CODES[a.reasonCode])return this._emitError(new Error("Invalid "+this.packet.cmd+" reason code"));break;case"pubrel":case"pubcomp":if(!n.MQTT5_PUBREL_PUBCOMP_CODES[a.reasonCode])return this._emitError(new Error("Invalid "+this.packet.cmd+" reason code"));break}r("_parseConfirmation: packet.reasonCode `%d`",a.reasonCode)}else a.reasonCode=0;if(a.length>3){let f=this._parseProperties();Object.getOwnPropertyNames(f).length&&(a.properties=f)}}return!0}_parseDisconnect(){let a=this.packet;if(r("_parseDisconnect"),this.settings.protocolVersion===5){this._list.length>0?(a.reasonCode=this._parseByte(),n.MQTT5_DISCONNECT_CODES[a.reasonCode]||this._emitError(new Error("Invalid disconnect reason code"))):a.reasonCode=0;let f=this._parseProperties();Object.getOwnPropertyNames(f).length&&(a.properties=f)}return r("_parseDisconnect result: true"),!0}_parseAuth(){r("_parseAuth");let a=this.packet;if(this.settings.protocolVersion!==5)return this._emitError(new Error("Not supported auth packet for this version MQTT"));if(a.reasonCode=this._parseByte(),!n.MQTT5_AUTH_CODES[a.reasonCode])return this._emitError(new Error("Invalid auth reason code"));let f=this._parseProperties();return Object.getOwnPropertyNames(f).length&&(a.properties=f),r("_parseAuth: result: true"),!0}_parseMessageId(){let a=this.packet;return a.messageId=this._parseNum(),a.messageId===null?(this._emitError(new Error("Cannot parse messageId")),!1):(r("_parseMessageId: packet.messageId %d",a.messageId),!0)}_parseString(a){let f=this._parseNum(),p=f+this._pos;if(f===-1||p>this._list.length||p>this.packet.length)return null;let g=this._list.toString("utf8",this._pos,p);return this._pos+=f,r("_parseString: result: %s",g),g}_parseStringPair(){return r("_parseStringPair"),{name:this._parseString(),value:this._parseString()}}_parseBuffer(){let a=this._parseNum(),f=a+this._pos;if(a===-1||f>this._list.length||f>this.packet.length)return null;let p=this._list.slice(this._pos,f);return this._pos+=a,r("_parseBuffer: result: %o",p),p}_parseNum(){if(this._list.length-this._pos<2)return-1;let a=this._list.readUInt16BE(this._pos);return this._pos+=2,r("_parseNum: result: %s",a),a}_parse4ByteNum(){if(this._list.length-this._pos<4)return-1;let a=this._list.readUInt32BE(this._pos);return this._pos+=4,r("_parse4ByteNum: result: %s",a),a}_parseVarByteNum(a){r("_parseVarByteNum");let f=4,p=0,g=1,b=0,m=!1,y,T=this._pos?this._pos:0;for(;p<f&&T+p<this._list.length;){if(y=this._list.readUInt8(T+p++),b+=g*(y&n.VARBYTEINT_MASK),g*=128,!(y&n.VARBYTEINT_FIN_MASK)){m=!0;break}if(this._list.length<=p)break}return!m&&p===f&&this._list.length>=p&&this._emitError(new Error("Invalid variable byte integer")),T&&(this._pos+=p),m?a?m={bytes:p,value:b}:m=b:m=!1,r("_parseVarByteNum: result: %o",m),m}_parseByte(){let a;return this._pos<this._list.length&&(a=this._list.readUInt8(this._pos),this._pos++),r("_parseByte: result: %o",a),a}_parseByType(a){switch(r("_parseByType: type: %s",a),a){case"byte":return this._parseByte()!==0;case"int8":return this._parseByte();case"int16":return this._parseNum();case"int32":return this._parse4ByteNum();case"var":return this._parseVarByteNum();case"string":return this._parseString();case"pair":return this._parseStringPair();case"binary":return this._parseBuffer()}}_parseProperties(){r("_parseProperties");let a=this._parseVarByteNum(),f=this._pos+a,p={};for(;this._pos<f;){let g=this._parseByte();if(!g)return this._emitError(new Error("Cannot parse property code type")),!1;let b=n.propertiesCodes[g];if(!b)return this._emitError(new Error("Unknown property")),!1;if(b==="userProperties"){p[b]||(p[b]=Object.create(null));let m=this._parseByType(n.propertiesTypes[b]);if(p[b][m.name])if(Array.isArray(p[b][m.name]))p[b][m.name].push(m.value);else{let y=p[b][m.name];p[b][m.name]=[y],p[b][m.name].push(m.value)}else p[b][m.name]=m.value;continue}p[b]?Array.isArray(p[b])?p[b].push(this._parseByType(n.propertiesTypes[b])):(p[b]=[p[b]],p[b].push(this._parseByType(n.propertiesTypes[b]))):p[b]=this._parseByType(n.propertiesTypes[b])}return p}_newPacket(){return r("_newPacket"),this.packet&&(this._list.consume(this.packet.length),r("_newPacket: parser emit packet: packet.cmd: %s, packet.payload: %s, packet.length: %d",this.packet.cmd,this.packet.payload,this.packet.length),this.emit("packet",this.packet)),r("_newPacket: new packet"),this.packet=new c,this._pos=0,!0}_emitError(a){r("_emitError",a),this.error=a,this.emit("error",a)}};i.exports=s}),nl=be((e,i)=>{he(),ce(),ue();var{Buffer:t}=(Ge(),xe(Qe)),l=65536,c={},n=t.isBuffer(t.from([1,2]).subarray(0,1));function r(f){let p=t.allocUnsafe(2);return p.writeUInt8(f>>8,0),p.writeUInt8(f&255,1),p}function s(){for(let f=0;f<l;f++)c[f]=r(f)}function o(f){let p=0,g=0,b=t.allocUnsafe(4);do p=f%128|0,f=f/128|0,f>0&&(p=p|128),b.writeUInt8(p,g++);while(f>0&&g<4);return f>0&&(g=0),n?b.subarray(0,g):b.slice(0,g)}function a(f){let p=t.allocUnsafe(4);return p.writeUInt32BE(f,0),p}i.exports={cache:c,generateCache:s,generateNumber:r,genBufVariableByteInt:o,generate4ByteBuffer:a}}),ol=be((e,i)=>{"use strict";he(),ce(),ue(),typeof Ce>"u"||!Ce.version||Ce.version.indexOf("v0.")===0||Ce.version.indexOf("v1.")===0&&Ce.version.indexOf("v1.8.")!==0?i.exports={nextTick:t}:i.exports=Ce;function t(l,c,n,r){if(typeof l!="function")throw new TypeError('"callback" argument must be a function');var s=arguments.length,o,a;switch(s){case 0:case 1:return Ce.nextTick(l);case 2:return Ce.nextTick(function(){l.call(null,c)});case 3:return Ce.nextTick(function(){l.call(null,c,n)});case 4:return Ce.nextTick(function(){l.call(null,c,n,r)});default:for(o=new Array(s-1),a=0;a<o.length;)o[a++]=arguments[a];return Ce.nextTick(function(){l.apply(null,o)})}}}),cs=be((e,i)=>{he(),ce(),ue();var t=us(),{Buffer:l}=(Ge(),xe(Qe)),c=l.allocUnsafe(0),n=l.from([0]),r=nl(),s=ol().nextTick,o=_t()("mqtt-packet:writeToStream"),a=r.cache,f=r.generateNumber,p=r.generateCache,g=r.genBufVariableByteInt,b=r.generate4ByteBuffer,m=ae,y=!0;function T(P,_,K){switch(o("generate called"),_.cork&&(_.cork(),s(B,_)),y&&(y=!1,p()),o("generate: packet.cmd: %s",P.cmd),P.cmd){case"connect":return k(P,_,K);case"connack":return v(P,_,K);case"publish":return M(P,_,K);case"puback":case"pubrec":case"pubrel":case"pubcomp":return $(P,_,K);case"subscribe":return I(P,_,K);case"suback":return R(P,_,K);case"unsubscribe":return x(P,_,K);case"unsuback":return V(P,_,K);case"pingreq":case"pingresp":return z(P,_,K);case"disconnect":return re(P,_,K);case"auth":return A(P,_,K);default:return _.destroy(new Error("Unknown command")),!1}}Object.defineProperty(T,"cacheNumbers",{get(){return m===ae},set(P){P?((!a||Object.keys(a).length===0)&&(y=!0),m=ae):(y=!1,m=q)}});function B(P){P.uncork()}function k(P,_,K){let ne=P||{},te=ne.protocolId||"MQTT",Z=ne.protocolVersion||4,ye=ne.will,de=ne.clean,O=ne.keepalive||0,F=ne.clientId||"",W=ne.username,se=ne.password,X=ne.properties;de===void 0&&(de=!0);let j=0;if(!te||typeof te!="string"&&!l.isBuffer(te))return _.destroy(new Error("Invalid protocolId")),!1;if(j+=te.length+2,Z!==3&&Z!==4&&Z!==5)return _.destroy(new Error("Invalid protocol version")),!1;if(j+=1,(typeof F=="string"||l.isBuffer(F))&&(F||Z>=4)&&(F||de))j+=l.byteLength(F)+2;else{if(Z<4)return _.destroy(new Error("clientId must be supplied before 3.1.1")),!1;if(de*1===0)return _.destroy(new Error("clientId must be given if cleanSession set to 0")),!1}if(typeof O!="number"||O<0||O>65535||O%1!==0)return _.destroy(new Error("Invalid keepalive")),!1;j+=2,j+=1;let J,G;if(Z===5){if(J=we(_,X),!J)return!1;j+=J.length}if(ye){if(typeof ye!="object")return _.destroy(new Error("Invalid will")),!1;if(!ye.topic||typeof ye.topic!="string")return _.destroy(new Error("Invalid will topic")),!1;if(j+=l.byteLength(ye.topic)+2,j+=2,ye.payload)if(ye.payload.length>=0)typeof ye.payload=="string"?j+=l.byteLength(ye.payload):j+=ye.payload.length;else return _.destroy(new Error("Invalid will payload")),!1;if(G={},Z===5){if(G=we(_,ye.properties),!G)return!1;j+=G.length}}let L=!1;if(W!=null)if(le(W))L=!0,j+=l.byteLength(W)+2;else return _.destroy(new Error("Invalid username")),!1;if(se!=null){if(!L)return _.destroy(new Error("Username is required to use password")),!1;if(le(se))j+=ve(se)+2;else return _.destroy(new Error("Invalid password")),!1}_.write(t.CONNECT_HEADER),ee(_,j),ie(_,te),ne.bridgeMode&&(Z+=128),_.write(Z===131?t.VERSION131:Z===132?t.VERSION132:Z===4?t.VERSION4:Z===5?t.VERSION5:t.VERSION3);let D=0;return D|=W!=null?t.USERNAME_MASK:0,D|=se!=null?t.PASSWORD_MASK:0,D|=ye&&ye.retain?t.WILL_RETAIN_MASK:0,D|=ye&&ye.qos?ye.qos<<t.WILL_QOS_SHIFT:0,D|=ye?t.WILL_FLAG_MASK:0,D|=de?t.CLEAN_SESSION_MASK:0,_.write(l.from([D])),m(_,O),Z===5&&J.write(),ie(_,F),ye&&(Z===5&&G.write(),Q(_,ye.topic),ie(_,ye.payload)),W!=null&&ie(_,W),se!=null&&ie(_,se),!0}function v(P,_,K){let ne=K?K.protocolVersion:4,te=P||{},Z=ne===5?te.reasonCode:te.returnCode,ye=te.properties,de=2;if(typeof Z!="number")return _.destroy(new Error("Invalid return code")),!1;let O=null;if(ne===5){if(O=we(_,ye),!O)return!1;de+=O.length}return _.write(t.CONNACK_HEADER),ee(_,de),_.write(te.sessionPresent?t.SESSIONPRESENT_HEADER:n),_.write(l.from([Z])),O==null||O.write(),!0}function M(P,_,K){o("publish: packet: %o",P);let ne=K?K.protocolVersion:4,te=P||{},Z=te.qos||0,ye=te.retain?t.RETAIN_MASK:0,de=te.topic,O=te.payload||c,F=te.messageId,W=te.properties,se=0;if(typeof de=="string")se+=l.byteLength(de)+2;else if(l.isBuffer(de))se+=de.length+2;else return _.destroy(new Error("Invalid topic")),!1;if(l.isBuffer(O)?se+=O.length:se+=l.byteLength(O),Z&&typeof F!="number")return _.destroy(new Error("Invalid messageId")),!1;Z&&(se+=2);let X=null;if(ne===5){if(X=we(_,W),!X)return!1;se+=X.length}return _.write(t.PUBLISH_HEADER[Z][te.dup?1:0][ye?1:0]),ee(_,se),m(_,ve(de)),_.write(de),Z>0&&m(_,F),X==null||X.write(),o("publish: payload: %o",O),_.write(O)}function $(P,_,K){let ne=K?K.protocolVersion:4,te=P||{},Z=te.cmd||"puback",ye=te.messageId,de=te.dup&&Z==="pubrel"?t.DUP_MASK:0,O=0,F=te.reasonCode,W=te.properties,se=ne===5?3:2;if(Z==="pubrel"&&(O=1),typeof ye!="number")return _.destroy(new Error("Invalid messageId")),!1;let X=null;if(ne===5&&typeof W=="object"){if(X=E(_,W,K,se),!X)return!1;se+=X.length}return _.write(t.ACKS[Z][O][de][0]),se===3&&(se+=F!==0?1:-1),ee(_,se),m(_,ye),ne===5&&se!==2&&_.write(l.from([F])),X!==null?X.write():se===4&&_.write(l.from([0])),!0}function I(P,_,K){o("subscribe: packet: ");let ne=K?K.protocolVersion:4,te=P||{},Z=te.dup?t.DUP_MASK:0,ye=te.messageId,de=te.subscriptions,O=te.properties,F=0;if(typeof ye!="number")return _.destroy(new Error("Invalid messageId")),!1;F+=2;let W=null;if(ne===5){if(W=we(_,O),!W)return!1;F+=W.length}if(typeof de=="object"&&de.length)for(let X=0;X<de.length;X+=1){let j=de[X].topic,J=de[X].qos;if(typeof j!="string")return _.destroy(new Error("Invalid subscriptions - invalid topic")),!1;if(typeof J!="number")return _.destroy(new Error("Invalid subscriptions - invalid qos")),!1;if(ne===5){if(typeof(de[X].nl||!1)!="boolean")return _.destroy(new Error("Invalid subscriptions - invalid No Local")),!1;if(typeof(de[X].rap||!1)!="boolean")return _.destroy(new Error("Invalid subscriptions - invalid Retain as Published")),!1;let G=de[X].rh||0;if(typeof G!="number"||G>2)return _.destroy(new Error("Invalid subscriptions - invalid Retain Handling")),!1}F+=l.byteLength(j)+2+1}else return _.destroy(new Error("Invalid subscriptions")),!1;o("subscribe: writing to stream: %o",t.SUBSCRIBE_HEADER),_.write(t.SUBSCRIBE_HEADER[1][Z?1:0][0]),ee(_,F),m(_,ye),W!==null&&W.write();let se=!0;for(let X of de){let j=X.topic,J=X.qos,G=+X.nl,L=+X.rap,D=X.rh,Y;Q(_,j),Y=t.SUBSCRIBE_OPTIONS_QOS[J],ne===5&&(Y|=G?t.SUBSCRIBE_OPTIONS_NL:0,Y|=L?t.SUBSCRIBE_OPTIONS_RAP:0,Y|=D?t.SUBSCRIBE_OPTIONS_RH[D]:0),se=_.write(l.from([Y]))}return se}function R(P,_,K){let ne=K?K.protocolVersion:4,te=P||{},Z=te.messageId,ye=te.granted,de=te.properties,O=0;if(typeof Z!="number")return _.destroy(new Error("Invalid messageId")),!1;if(O+=2,typeof ye=="object"&&ye.length)for(let W=0;W<ye.length;W+=1){if(typeof ye[W]!="number")return _.destroy(new Error("Invalid qos vector")),!1;O+=1}else return _.destroy(new Error("Invalid qos vector")),!1;let F=null;if(ne===5){if(F=E(_,de,K,O),!F)return!1;O+=F.length}return _.write(t.SUBACK_HEADER),ee(_,O),m(_,Z),F!==null&&F.write(),_.write(l.from(ye))}function x(P,_,K){let ne=K?K.protocolVersion:4,te=P||{},Z=te.messageId,ye=te.dup?t.DUP_MASK:0,de=te.unsubscriptions,O=te.properties,F=0;if(typeof Z!="number")return _.destroy(new Error("Invalid messageId")),!1;if(F+=2,typeof de=="object"&&de.length)for(let X=0;X<de.length;X+=1){if(typeof de[X]!="string")return _.destroy(new Error("Invalid unsubscriptions")),!1;F+=l.byteLength(de[X])+2}else return _.destroy(new Error("Invalid unsubscriptions")),!1;let W=null;if(ne===5){if(W=we(_,O),!W)return!1;F+=W.length}_.write(t.UNSUBSCRIBE_HEADER[1][ye?1:0][0]),ee(_,F),m(_,Z),W!==null&&W.write();let se=!0;for(let X=0;X<de.length;X++)se=Q(_,de[X]);return se}function V(P,_,K){let ne=K?K.protocolVersion:4,te=P||{},Z=te.messageId,ye=te.dup?t.DUP_MASK:0,de=te.granted,O=te.properties,F=te.cmd,W=0,se=2;if(typeof Z!="number")return _.destroy(new Error("Invalid messageId")),!1;if(ne===5)if(typeof de=="object"&&de.length)for(let j=0;j<de.length;j+=1){if(typeof de[j]!="number")return _.destroy(new Error("Invalid qos vector")),!1;se+=1}else return _.destroy(new Error("Invalid qos vector")),!1;let X=null;if(ne===5){if(X=E(_,O,K,se),!X)return!1;se+=X.length}return _.write(t.ACKS[F][W][ye][0]),ee(_,se),m(_,Z),X!==null&&X.write(),ne===5&&_.write(l.from(de)),!0}function z(P,_,K){return _.write(t.EMPTY[P.cmd])}function re(P,_,K){let ne=K?K.protocolVersion:4,te=P||{},Z=te.reasonCode,ye=te.properties,de=ne===5?1:0,O=null;if(ne===5){if(O=E(_,ye,K,de),!O)return!1;de+=O.length}return _.write(l.from([t.codes.disconnect<<4])),ee(_,de),ne===5&&_.write(l.from([Z])),O!==null&&O.write(),!0}function A(P,_,K){let ne=K?K.protocolVersion:4,te=P||{},Z=te.reasonCode,ye=te.properties,de=ne===5?1:0;ne!==5&&_.destroy(new Error("Invalid mqtt version for auth packet"));let O=E(_,ye,K,de);return O?(de+=O.length,_.write(l.from([t.codes.auth<<4])),ee(_,de),_.write(l.from([Z])),O!==null&&O.write(),!0):!1}var H={};function ee(P,_){if(_>t.VARBYTEINT_MAX)return P.destroy(new Error(`Invalid variable byte integer: ${_}`)),!1;let K=H[_];return K||(K=g(_),_<16384&&(H[_]=K)),o("writeVarByteInt: writing to stream: %o",K),P.write(K)}function Q(P,_){let K=l.byteLength(_);return m(P,K),o("writeString: %s",_),P.write(_,"utf8")}function fe(P,_,K){Q(P,_),Q(P,K)}function ae(P,_){return o("writeNumberCached: number: %d",_),o("writeNumberCached: %o",a[_]),P.write(a[_])}function q(P,_){let K=f(_);return o("writeNumberGenerated: %o",K),P.write(K)}function me(P,_){let K=b(_);return o("write4ByteNumber: %o",K),P.write(K)}function ie(P,_){typeof _=="string"?Q(P,_):_?(m(P,_.length),P.write(_)):m(P,0)}function we(P,_){if(typeof _!="object"||_.length!=null)return{length:1,write(){ge(P,{},0)}};let K=0;function ne(te,Z){let ye=t.propertiesTypes[te],de=0;switch(ye){case"byte":{if(typeof Z!="boolean")return P.destroy(new Error(`Invalid ${te}: ${Z}`)),!1;de+=2;break}case"int8":{if(typeof Z!="number"||Z<0||Z>255)return P.destroy(new Error(`Invalid ${te}: ${Z}`)),!1;de+=2;break}case"binary":{if(Z&&Z===null)return P.destroy(new Error(`Invalid ${te}: ${Z}`)),!1;de+=1+l.byteLength(Z)+2;break}case"int16":{if(typeof Z!="number"||Z<0||Z>65535)return P.destroy(new Error(`Invalid ${te}: ${Z}`)),!1;de+=3;break}case"int32":{if(typeof Z!="number"||Z<0||Z>4294967295)return P.destroy(new Error(`Invalid ${te}: ${Z}`)),!1;de+=5;break}case"var":{if(typeof Z!="number"||Z<0||Z>268435455)return P.destroy(new Error(`Invalid ${te}: ${Z}`)),!1;de+=1+l.byteLength(g(Z));break}case"string":{if(typeof Z!="string")return P.destroy(new Error(`Invalid ${te}: ${Z}`)),!1;de+=3+l.byteLength(Z.toString());break}case"pair":{if(typeof Z!="object")return P.destroy(new Error(`Invalid ${te}: ${Z}`)),!1;de+=Object.getOwnPropertyNames(Z).reduce((O,F)=>{let W=Z[F];return Array.isArray(W)?O+=W.reduce((se,X)=>(se+=3+l.byteLength(F.toString())+2+l.byteLength(X.toString()),se),0):O+=3+l.byteLength(F.toString())+2+l.byteLength(Z[F].toString()),O},0);break}default:return P.destroy(new Error(`Invalid property ${te}: ${Z}`)),!1}return de}if(_)for(let te in _){let Z=0,ye=0,de=_[te];if(Array.isArray(de))for(let O=0;O<de.length;O++){if(ye=ne(te,de[O]),!ye)return!1;Z+=ye}else{if(ye=ne(te,de),!ye)return!1;Z=ye}if(!Z)return!1;K+=Z}return{length:l.byteLength(g(K))+K,write(){ge(P,_,K)}}}function E(P,_,K,ne){let te=["reasonString","userProperties"],Z=K&&K.properties&&K.properties.maximumPacketSize?K.properties.maximumPacketSize:0,ye=we(P,_);if(Z)for(;ne+ye.length>Z;){let de=te.shift();if(de&&_[de])delete _[de],ye=we(P,_);else return!1}return ye}function U(P,_,K){switch(t.propertiesTypes[_]){case"byte":{P.write(l.from([t.properties[_]])),P.write(l.from([+K]));break}case"int8":{P.write(l.from([t.properties[_]])),P.write(l.from([K]));break}case"binary":{P.write(l.from([t.properties[_]])),ie(P,K);break}case"int16":{P.write(l.from([t.properties[_]])),m(P,K);break}case"int32":{P.write(l.from([t.properties[_]])),me(P,K);break}case"var":{P.write(l.from([t.properties[_]])),ee(P,K);break}case"string":{P.write(l.from([t.properties[_]])),Q(P,K);break}case"pair":{Object.getOwnPropertyNames(K).forEach(ne=>{let te=K[ne];Array.isArray(te)?te.forEach(Z=>{P.write(l.from([t.properties[_]])),fe(P,ne.toString(),Z.toString())}):(P.write(l.from([t.properties[_]])),fe(P,ne.toString(),te.toString()))});break}default:return P.destroy(new Error(`Invalid property ${_} value: ${K}`)),!1}}function ge(P,_,K){ee(P,K);for(let ne in _)if(Object.prototype.hasOwnProperty.call(_,ne)&&_[ne]!==null){let te=_[ne];if(Array.isArray(te))for(let Z=0;Z<te.length;Z++)U(P,ne,te[Z]);else U(P,ne,te)}}function ve(P){return P?P instanceof l?P.length:l.byteLength(P):0}function le(P){return typeof P=="string"||P instanceof l}i.exports=T}),sl=be((e,i)=>{he(),ce(),ue();var t=cs(),{EventEmitter:l}=(Zt(),xe(zt)),{Buffer:c}=(Ge(),xe(Qe));function n(s,o){let a=new r;return t(s,a,o),a.concat()}var r=class extends l{constructor(){super(),this._array=new Array(20),this._i=0}write(s){return this._array[this._i++]=s,!0}concat(){let s=0,o=new Array(this._array.length),a=this._array,f=0,p;for(p=0;p<a.length&&a[p]!==void 0;p++)typeof a[p]!="string"?o[p]=a[p].length:o[p]=c.byteLength(a[p]),s+=o[p];let g=c.allocUnsafe(s);for(p=0;p<a.length&&a[p]!==void 0;p++)typeof a[p]!="string"?(a[p].copy(g,f),f+=o[p]):(g.write(a[p],f),f+=o[p]);return g}destroy(s){s&&this.emit("error",s)}};i.exports=n}),al=be(e=>{he(),ce(),ue(),e.parser=il().parser,e.generate=sl(),e.writeToStream=cs()}),fs=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=class{constructor(){this.nextId=Math.max(1,Math.floor(Math.random()*65535))}allocate(){let t=this.nextId++;return this.nextId===65536&&(this.nextId=1),t}getLastAllocated(){return this.nextId===1?65535:this.nextId-1}register(t){return!0}deallocate(t){}clear(){}};e.default=i}),ll=be((e,i)=>{"use strict";he(),ce(),ue(),i.exports=l;function t(n){return n instanceof Ar?Ar.from(n):new n.constructor(n.buffer.slice(),n.byteOffset,n.length)}function l(n){if(n=n||{},n.circles)return c(n);return n.proto?o:s;function r(a,f){for(var p=Object.keys(a),g=new Array(p.length),b=0;b<p.length;b++){var m=p[b],y=a[m];typeof y!="object"||y===null?g[m]=y:y instanceof Date?g[m]=new Date(y):ArrayBuffer.isView(y)?g[m]=t(y):g[m]=f(y)}return g}function s(a){if(typeof a!="object"||a===null)return a;if(a instanceof Date)return new Date(a);if(Array.isArray(a))return r(a,s);if(a instanceof Map)return new Map(r(Array.from(a),s));if(a instanceof Set)return new Set(r(Array.from(a),s));var f={};for(var p in a)if(Object.hasOwnProperty.call(a,p)!==!1){var g=a[p];typeof g!="object"||g===null?f[p]=g:g instanceof Date?f[p]=new Date(g):g instanceof Map?f[p]=new Map(r(Array.from(g),s)):g instanceof Set?f[p]=new Set(r(Array.from(g),s)):ArrayBuffer.isView(g)?f[p]=t(g):f[p]=s(g)}return f}function o(a){if(typeof a!="object"||a===null)return a;if(a instanceof Date)return new Date(a);if(Array.isArray(a))return r(a,o);if(a instanceof Map)return new Map(r(Array.from(a),o));if(a instanceof Set)return new Set(r(Array.from(a),o));var f={};for(var p in a){var g=a[p];typeof g!="object"||g===null?f[p]=g:g instanceof Date?f[p]=new Date(g):g instanceof Map?f[p]=new Map(r(Array.from(g),o)):g instanceof Set?f[p]=new Set(r(Array.from(g),o)):ArrayBuffer.isView(g)?f[p]=t(g):f[p]=o(g)}return f}}function c(n){var r=[],s=[];return n.proto?f:a;function o(p,g){for(var b=Object.keys(p),m=new Array(b.length),y=0;y<b.length;y++){var T=b[y],B=p[T];if(typeof B!="object"||B===null)m[T]=B;else if(B instanceof Date)m[T]=new Date(B);else if(ArrayBuffer.isView(B))m[T]=t(B);else{var k=r.indexOf(B);k!==-1?m[T]=s[k]:m[T]=g(B)}}return m}function a(p){if(typeof p!="object"||p===null)return p;if(p instanceof Date)return new Date(p);if(Array.isArray(p))return o(p,a);if(p instanceof Map)return new Map(o(Array.from(p),a));if(p instanceof Set)return new Set(o(Array.from(p),a));var g={};r.push(p),s.push(g);for(var b in p)if(Object.hasOwnProperty.call(p,b)!==!1){var m=p[b];if(typeof m!="object"||m===null)g[b]=m;else if(m instanceof Date)g[b]=new Date(m);else if(m instanceof Map)g[b]=new Map(o(Array.from(m),a));else if(m instanceof Set)g[b]=new Set(o(Array.from(m),a));else if(ArrayBuffer.isView(m))g[b]=t(m);else{var y=r.indexOf(m);y!==-1?g[b]=s[y]:g[b]=a(m)}}return r.pop(),s.pop(),g}function f(p){if(typeof p!="object"||p===null)return p;if(p instanceof Date)return new Date(p);if(Array.isArray(p))return o(p,f);if(p instanceof Map)return new Map(o(Array.from(p),f));if(p instanceof Set)return new Set(o(Array.from(p),f));var g={};r.push(p),s.push(g);for(var b in p){var m=p[b];if(typeof m!="object"||m===null)g[b]=m;else if(m instanceof Date)g[b]=new Date(m);else if(m instanceof Map)g[b]=new Map(o(Array.from(m),f));else if(m instanceof Set)g[b]=new Set(o(Array.from(m),f));else if(ArrayBuffer.isView(m))g[b]=t(m);else{var y=r.indexOf(m);y!==-1?g[b]=s[y]:g[b]=f(m)}}return r.pop(),s.pop(),g}}}),hl=be((e,i)=>{"use strict";he(),ce(),ue(),i.exports=ll()()}),ul=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0}),e.validateTopics=e.validateTopic=void 0;function i(l){let c=l.split("/");for(let n=0;n<c.length;n++)if(c[n]!=="+"){if(c[n]==="#")return n===c.length-1;if(c[n].indexOf("+")!==-1||c[n].indexOf("#")!==-1)return!1}return!0}e.validateTopic=i;function t(l){if(l.length===0)return"empty_topic_list";for(let c=0;c<l.length;c++)if(!i(l[c]))return l[c];return null}e.validateTopics=t}),ds=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=Kt(),t={objectMode:!0},l={clean:!0},c=class{constructor(n){this.options=n||{},this.options=Object.assign(Object.assign({},l),n),this._inflights=new Map}put(n,r){return this._inflights.set(n.messageId,n),r&&r(),this}createStream(){let n=new i.Readable(t),r=[],s=!1,o=0;return this._inflights.forEach((a,f)=>{r.push(a)}),n._read=()=>{!s&&o<r.length?n.push(r[o++]):n.push(null)},n.destroy=a=>{if(!s)return s=!0,setTimeout(()=>{n.emit("close")},0),n},n}del(n,r){let s=this._inflights.get(n.messageId);return s?(this._inflights.delete(n.messageId),r(null,s)):r&&r(new Error("missing packet")),this}get(n,r){let s=this._inflights.get(n.messageId);return s?r(null,s):r&&r(new Error("missing packet")),this}close(n){this.options.clean&&(this._inflights=null),n&&n()}};e.default=c}),cl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=[0,16,128,131,135,144,145,151,153],t=(l,c,n)=>{l.log("handlePublish: packet %o",c),n=typeof n<"u"?n:l.noop;let r=c.topic.toString(),s=c.payload,{qos:o}=c,{messageId:a}=c,{options:f}=l;if(l.options.protocolVersion===5){let p;if(c.properties&&(p=c.properties.topicAlias),typeof p<"u")if(r.length===0)if(p>0&&p<=65535){let g=l.topicAliasRecv.getTopicByAlias(p);if(g)r=g,l.log("handlePublish :: topic complemented by alias. topic: %s - alias: %d",r,p);else{l.log("handlePublish :: unregistered topic alias. alias: %d",p),l.emit("error",new Error("Received unregistered Topic Alias"));return}}else{l.log("handlePublish :: topic alias out of range. alias: %d",p),l.emit("error",new Error("Received Topic Alias is out of range"));return}else if(l.topicAliasRecv.put(r,p))l.log("handlePublish :: registered topic: %s - alias: %d",r,p);else{l.log("handlePublish :: topic alias out of range. alias: %d",p),l.emit("error",new Error("Received Topic Alias is out of range"));return}}switch(l.log("handlePublish: qos %d",o),o){case 2:{f.customHandleAcks(r,s,c,(p,g)=>{if(typeof p=="number"&&(g=p,p=null),p)return l.emit("error",p);if(i.indexOf(g)===-1)return l.emit("error",new Error("Wrong reason code for pubrec"));g?l._sendPacket({cmd:"pubrec",messageId:a,reasonCode:g},n):l.incomingStore.put(c,()=>{l._sendPacket({cmd:"pubrec",messageId:a},n)})});break}case 1:{f.customHandleAcks(r,s,c,(p,g)=>{if(typeof p=="number"&&(g=p,p=null),p)return l.emit("error",p);if(i.indexOf(g)===-1)return l.emit("error",new Error("Wrong reason code for puback"));g||l.emit("message",r,s,c),l.handleMessage(c,b=>{if(b)return n&&n(b);l._sendPacket({cmd:"puback",messageId:a,reasonCode:g},n)})});break}case 0:l.emit("message",r,s,c),l.handleMessage(c,n);break;default:l.log("handlePublish: unknown QoS. Doing nothing.");break}};e.default=t}),fl=be((e,i)=>{i.exports={version:"5.10.1"}}),Xt=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0}),e.MQTTJS_VERSION=e.nextTick=e.applyMixin=e.ErrorWithReasonCode=void 0;var i=class ps extends Error{constructor(c,n){super(c),this.code=n,Object.setPrototypeOf(this,ps.prototype),Object.getPrototypeOf(this).name="ErrorWithReasonCode"}};e.ErrorWithReasonCode=i;function t(l,c,n=!1){var r;let s=[c];for(;;){let o=s[0],a=Object.getPrototypeOf(o);if(a!=null&&a.prototype)s.unshift(a);else break}for(let o of s)for(let a of Object.getOwnPropertyNames(o.prototype))(n||a!=="constructor")&&Object.defineProperty(l.prototype,a,(r=Object.getOwnPropertyDescriptor(o.prototype,a))!==null&&r!==void 0?r:Object.create(null))}e.applyMixin=t,e.nextTick=typeof(Ce==null?void 0:Ce.nextTick)=="function"?Ce.nextTick:l=>{setTimeout(l,0)},e.MQTTJS_VERSION=fl().version}),xr=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0}),e.ReasonCodes=void 0;var i=Xt();e.ReasonCodes={0:"",1:"Unacceptable protocol version",2:"Identifier rejected",3:"Server unavailable",4:"Bad username or password",5:"Not authorized",16:"No matching subscribers",17:"No subscription existed",128:"Unspecified error",129:"Malformed Packet",130:"Protocol Error",131:"Implementation specific error",132:"Unsupported Protocol Version",133:"Client Identifier not valid",134:"Bad User Name or Password",135:"Not authorized",136:"Server unavailable",137:"Server busy",138:"Banned",139:"Server shutting down",140:"Bad authentication method",141:"Keep Alive timeout",142:"Session taken over",143:"Topic Filter invalid",144:"Topic Name invalid",145:"Packet identifier in use",146:"Packet Identifier not found",147:"Receive Maximum exceeded",148:"Topic Alias invalid",149:"Packet too large",150:"Message rate too high",151:"Quota exceeded",152:"Administrative action",153:"Payload format invalid",154:"Retain not supported",155:"QoS not supported",156:"Use another server",157:"Server moved",158:"Shared Subscriptions not supported",159:"Connection rate exceeded",160:"Maximum connect time",161:"Subscription Identifiers not supported",162:"Wildcard Subscriptions not supported"};var t=(l,c)=>{let{messageId:n}=c,r=c.cmd,s=null,o=l.outgoing[n]?l.outgoing[n].cb:null,a=null;if(!o){l.log("_handleAck :: Server sent an ack in error. Ignoring.");return}switch(l.log("_handleAck :: packet type",r),r){case"pubcomp":case"puback":{let f=c.reasonCode;f&&f>0&&f!==16?(a=new i.ErrorWithReasonCode(`Publish error: ${e.ReasonCodes[f]}`,f),l._removeOutgoingAndStoreMessage(n,()=>{o(a,c)})):l._removeOutgoingAndStoreMessage(n,o);break}case"pubrec":{s={cmd:"pubrel",qos:2,messageId:n};let f=c.reasonCode;f&&f>0&&f!==16?(a=new i.ErrorWithReasonCode(`Publish error: ${e.ReasonCodes[f]}`,f),l._removeOutgoingAndStoreMessage(n,()=>{o(a,c)})):l._sendPacket(s);break}case"suback":{delete l.outgoing[n],l.messageIdProvider.deallocate(n);let f=c.granted;for(let p=0;p<f.length;p++){let g=f[p];if(g&128){a=new Error(`Subscribe error: ${e.ReasonCodes[g]}`),a.code=g;let b=l.messageIdToTopic[n];b&&b.forEach(m=>{delete l._resubscribeTopics[m]})}}delete l.messageIdToTopic[n],l._invokeStoreProcessingQueue(),o(a,c);break}case"unsuback":{delete l.outgoing[n],l.messageIdProvider.deallocate(n),l._invokeStoreProcessingQueue(),o(null,c);break}default:l.emit("error",new Error("unrecognized packet type"))}l.disconnecting&&Object.keys(l.outgoing).length===0&&l.emit("outgoingEmpty")};e.default=t}),dl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=Xt(),t=xr(),l=(c,n)=>{let{options:r}=c,s=r.protocolVersion,o=s===5?n.reasonCode:n.returnCode;if(s!==5){let a=new i.ErrorWithReasonCode(`Protocol error: Auth packets are only supported in MQTT 5. Your version:${s}`,o);c.emit("error",a);return}c.handleAuth(n,(a,f)=>{if(a){c.emit("error",a);return}if(o===24)c.reconnecting=!1,c._sendPacket(f);else{let p=new i.ErrorWithReasonCode(`Connection refused: ${t.ReasonCodes[o]}`,o);c.emit("error",p)}})};e.default=l}),pl=be(e=>{"use strict";var m,y,T,B,k,v,M,$,I,R,x,V,z,re,A,H,ee,Q,fe,ae,q,me,ie,we,E,U,an,ve,le,P,_,gs,ne,te,Z,kt,Rt,ln,wr,vr,Ue,hn,sr,J;he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0}),e.LRUCache=void 0;var i=typeof performance=="object"&&performance&&typeof performance.now=="function"?performance:Date,t=new Set,l=typeof Ce=="object"&&Ce?Ce:{},c=(G,L,D,Y)=>{typeof l.emitWarning=="function"?l.emitWarning(G,L,D,Y):console.error(`[${D}] ${L}: ${G}`)},n=globalThis.AbortController,r=globalThis.AbortSignal;if(typeof n>"u"){r=class{constructor(){De(this,"onabort");De(this,"_onabort",[]);De(this,"reason");De(this,"aborted",!1)}addEventListener(D,Y){this._onabort.push(Y)}},n=class{constructor(){De(this,"signal",new r);L()}abort(D){var Y,u;if(!this.signal.aborted){this.signal.reason=D,this.signal.aborted=!0;for(let h of this.signal._onabort)h(D);(u=(Y=this.signal).onabort)==null||u.call(Y,D)}}};let G=((m=l.env)==null?void 0:m.LRU_CACHE_IGNORE_AC_WARNING)!=="1",L=()=>{G&&(G=!1,c("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.","NO_ABORT_CONTROLLER","ENOTSUP",L))}}var s=G=>!t.has(G),o=Symbol("type"),a=G=>G&&G===Math.floor(G)&&G>0&&isFinite(G),f=G=>a(G)?G<=Math.pow(2,8)?Uint8Array:G<=Math.pow(2,16)?Uint16Array:G<=Math.pow(2,32)?Uint32Array:G<=Number.MAX_SAFE_INTEGER?p:null:null,p=class extends Array{constructor(G){super(G),this.fill(0)}},g=(y=class{constructor(L,D){De(this,"heap");De(this,"length");if(!C(y,T))throw new TypeError("instantiate Stack using Stack.create(n)");this.heap=new D(L),this.length=0}static create(L){let D=f(L);if(!D)return[];Se(y,T,!0);let Y=new y(L,D);return Se(y,T,!1),Y}push(L){this.heap[this.length++]=L}pop(){return this.heap[--this.length]}},T=new WeakMap,Oe(y,T,!1),y),b=(J=class{constructor(L){Oe(this,U);Oe(this,B);Oe(this,k);Oe(this,v);Oe(this,M);Oe(this,$);De(this,"ttl");De(this,"ttlResolution");De(this,"ttlAutopurge");De(this,"updateAgeOnGet");De(this,"updateAgeOnHas");De(this,"allowStale");De(this,"noDisposeOnSet");De(this,"noUpdateTTL");De(this,"maxEntrySize");De(this,"sizeCalculation");De(this,"noDeleteOnFetchRejection");De(this,"noDeleteOnStaleGet");De(this,"allowStaleOnFetchAbort");De(this,"allowStaleOnFetchRejection");De(this,"ignoreFetchAbort");Oe(this,I);Oe(this,R);Oe(this,x);Oe(this,V);Oe(this,z);Oe(this,re);Oe(this,A);Oe(this,H);Oe(this,ee);Oe(this,Q);Oe(this,fe);Oe(this,ae);Oe(this,q);Oe(this,me);Oe(this,ie);Oe(this,we);Oe(this,E);Oe(this,ve,()=>{});Oe(this,le,()=>{});Oe(this,P,()=>{});Oe(this,_,()=>!1);Oe(this,ne,L=>{});Oe(this,te,(L,D,Y)=>{});Oe(this,Z,(L,D,Y,u)=>{if(Y||u)throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");return 0});let{max:D=0,ttl:Y,ttlResolution:u=1,ttlAutopurge:h,updateAgeOnGet:d,updateAgeOnHas:w,allowStale:S,dispose:N,disposeAfter:oe,noDisposeOnSet:_e,noUpdateTTL:Re,maxSize:Te=0,maxEntrySize:ke=0,sizeCalculation:Ie,fetchMethod:$e,noDeleteOnFetchRejection:Ae,noDeleteOnStaleGet:Me,allowStaleOnFetchRejection:Ve,allowStaleOnFetchAbort:je,ignoreFetchAbort:qe}=L;if(D!==0&&!a(D))throw new TypeError("max option must be a nonnegative integer");let Ke=D?f(D):Array;if(!Ke)throw new Error("invalid max value: "+D);if(Se(this,B,D),Se(this,k,Te),this.maxEntrySize=ke||C(this,k),this.sizeCalculation=Ie,this.sizeCalculation){if(!C(this,k)&&!this.maxEntrySize)throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");if(typeof this.sizeCalculation!="function")throw new TypeError("sizeCalculation set to non-function")}if($e!==void 0&&typeof $e!="function")throw new TypeError("fetchMethod must be a function if specified");if(Se(this,$,$e),Se(this,we,!!$e),Se(this,x,new Map),Se(this,V,new Array(D).fill(void 0)),Se(this,z,new Array(D).fill(void 0)),Se(this,re,new Ke(D)),Se(this,A,new Ke(D)),Se(this,H,0),Se(this,ee,0),Se(this,Q,g.create(D)),Se(this,I,0),Se(this,R,0),typeof N=="function"&&Se(this,v,N),typeof oe=="function"?(Se(this,M,oe),Se(this,fe,[])):(Se(this,M,void 0),Se(this,fe,void 0)),Se(this,ie,!!C(this,v)),Se(this,E,!!C(this,M)),this.noDisposeOnSet=!!_e,this.noUpdateTTL=!!Re,this.noDeleteOnFetchRejection=!!Ae,this.allowStaleOnFetchRejection=!!Ve,this.allowStaleOnFetchAbort=!!je,this.ignoreFetchAbort=!!qe,this.maxEntrySize!==0){if(C(this,k)!==0&&!a(C(this,k)))throw new TypeError("maxSize must be a positive integer if specified");if(!a(this.maxEntrySize))throw new TypeError("maxEntrySize must be a positive integer if specified");Ee(this,U,gs).call(this)}if(this.allowStale=!!S,this.noDeleteOnStaleGet=!!Me,this.updateAgeOnGet=!!d,this.updateAgeOnHas=!!w,this.ttlResolution=a(u)||u===0?u:1,this.ttlAutopurge=!!h,this.ttl=Y||0,this.ttl){if(!a(this.ttl))throw new TypeError("ttl must be a positive integer if specified");Ee(this,U,an).call(this)}if(C(this,B)===0&&this.ttl===0&&C(this,k)===0)throw new TypeError("At least one of max, maxSize, or ttl is required");if(!this.ttlAutopurge&&!C(this,B)&&!C(this,k)){let It="LRU_CACHE_UNBOUNDED";s(It)&&(t.add(It),c("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.","UnboundedCacheWarning",It,J))}}static unsafeExposeInternals(L){return{starts:C(L,q),ttls:C(L,me),sizes:C(L,ae),keyMap:C(L,x),keyList:C(L,V),valList:C(L,z),next:C(L,re),prev:C(L,A),get head(){return C(L,H)},get tail(){return C(L,ee)},free:C(L,Q),isBackgroundFetch:D=>{var Y;return Ee(Y=L,U,Ue).call(Y,D)},backgroundFetch:(D,Y,u,h)=>{var d;return Ee(d=L,U,vr).call(d,D,Y,u,h)},moveToTail:D=>{var Y;return Ee(Y=L,U,sr).call(Y,D)},indexes:D=>{var Y;return Ee(Y=L,U,kt).call(Y,D)},rindexes:D=>{var Y;return Ee(Y=L,U,Rt).call(Y,D)},isStale:D=>{var Y;return C(Y=L,_).call(Y,D)}}}get max(){return C(this,B)}get maxSize(){return C(this,k)}get calculatedSize(){return C(this,R)}get size(){return C(this,I)}get fetchMethod(){return C(this,$)}get dispose(){return C(this,v)}get disposeAfter(){return C(this,M)}getRemainingTTL(L){return C(this,x).has(L)?1/0:0}*entries(){for(let L of Ee(this,U,kt).call(this))C(this,z)[L]!==void 0&&C(this,V)[L]!==void 0&&!Ee(this,U,Ue).call(this,C(this,z)[L])&&(yield[C(this,V)[L],C(this,z)[L]])}*rentries(){for(let L of Ee(this,U,Rt).call(this))C(this,z)[L]!==void 0&&C(this,V)[L]!==void 0&&!Ee(this,U,Ue).call(this,C(this,z)[L])&&(yield[C(this,V)[L],C(this,z)[L]])}*keys(){for(let L of Ee(this,U,kt).call(this)){let D=C(this,V)[L];D!==void 0&&!Ee(this,U,Ue).call(this,C(this,z)[L])&&(yield D)}}*rkeys(){for(let L of Ee(this,U,Rt).call(this)){let D=C(this,V)[L];D!==void 0&&!Ee(this,U,Ue).call(this,C(this,z)[L])&&(yield D)}}*values(){for(let L of Ee(this,U,kt).call(this))C(this,z)[L]!==void 0&&!Ee(this,U,Ue).call(this,C(this,z)[L])&&(yield C(this,z)[L])}*rvalues(){for(let L of Ee(this,U,Rt).call(this))C(this,z)[L]!==void 0&&!Ee(this,U,Ue).call(this,C(this,z)[L])&&(yield C(this,z)[L])}[Symbol.iterator](){return this.entries()}find(L,D={}){for(let Y of Ee(this,U,kt).call(this)){let u=C(this,z)[Y],h=Ee(this,U,Ue).call(this,u)?u.__staleWhileFetching:u;if(h!==void 0&&L(h,C(this,V)[Y],this))return this.get(C(this,V)[Y],D)}}forEach(L,D=this){for(let Y of Ee(this,U,kt).call(this)){let u=C(this,z)[Y],h=Ee(this,U,Ue).call(this,u)?u.__staleWhileFetching:u;h!==void 0&&L.call(D,h,C(this,V)[Y],this)}}rforEach(L,D=this){for(let Y of Ee(this,U,Rt).call(this)){let u=C(this,z)[Y],h=Ee(this,U,Ue).call(this,u)?u.__staleWhileFetching:u;h!==void 0&&L.call(D,h,C(this,V)[Y],this)}}purgeStale(){let L=!1;for(let D of Ee(this,U,Rt).call(this,{allowStale:!0}))C(this,_).call(this,D)&&(this.delete(C(this,V)[D]),L=!0);return L}dump(){let L=[];for(let D of Ee(this,U,kt).call(this,{allowStale:!0})){let Y=C(this,V)[D],u=C(this,z)[D],h=Ee(this,U,Ue).call(this,u)?u.__staleWhileFetching:u;if(h===void 0||Y===void 0)continue;let d={value:h};if(C(this,me)&&C(this,q)){d.ttl=C(this,me)[D];let w=i.now()-C(this,q)[D];d.start=Math.floor(Date.now()-w)}C(this,ae)&&(d.size=C(this,ae)[D]),L.unshift([Y,d])}return L}load(L){this.clear();for(let[D,Y]of L){if(Y.start){let u=Date.now()-Y.start;Y.start=i.now()-u}this.set(D,Y.value,Y)}}set(L,D,Y={}){var Re,Te,ke,Ie,$e;if(D===void 0)return this.delete(L),this;let{ttl:u=this.ttl,start:h,noDisposeOnSet:d=this.noDisposeOnSet,sizeCalculation:w=this.sizeCalculation,status:S}=Y,{noUpdateTTL:N=this.noUpdateTTL}=Y,oe=C(this,Z).call(this,L,D,Y.size||0,w);if(this.maxEntrySize&&oe>this.maxEntrySize)return S&&(S.set="miss",S.maxEntrySizeExceeded=!0),this.delete(L),this;let _e=C(this,I)===0?void 0:C(this,x).get(L);if(_e===void 0)_e=C(this,I)===0?C(this,ee):C(this,Q).length!==0?C(this,Q).pop():C(this,I)===C(this,B)?Ee(this,U,wr).call(this,!1):C(this,I),C(this,V)[_e]=L,C(this,z)[_e]=D,C(this,x).set(L,_e),C(this,re)[C(this,ee)]=_e,C(this,A)[_e]=C(this,ee),Se(this,ee,_e),hr(this,I)._++,C(this,te).call(this,_e,oe,S),S&&(S.set="add"),N=!1;else{Ee(this,U,sr).call(this,_e);let Ae=C(this,z)[_e];if(D!==Ae){if(C(this,we)&&Ee(this,U,Ue).call(this,Ae)){Ae.__abortController.abort(new Error("replaced"));let{__staleWhileFetching:Me}=Ae;Me!==void 0&&!d&&(C(this,ie)&&((Re=C(this,v))==null||Re.call(this,Me,L,"set")),C(this,E)&&((Te=C(this,fe))==null||Te.push([Me,L,"set"])))}else d||(C(this,ie)&&((ke=C(this,v))==null||ke.call(this,Ae,L,"set")),C(this,E)&&((Ie=C(this,fe))==null||Ie.push([Ae,L,"set"])));if(C(this,ne).call(this,_e),C(this,te).call(this,_e,oe,S),C(this,z)[_e]=D,S){S.set="replace";let Me=Ae&&Ee(this,U,Ue).call(this,Ae)?Ae.__staleWhileFetching:Ae;Me!==void 0&&(S.oldValue=Me)}}else S&&(S.set="update")}if(u!==0&&!C(this,me)&&Ee(this,U,an).call(this),C(this,me)&&(N||C(this,P).call(this,_e,u,h),S&&C(this,le).call(this,S,_e)),!d&&C(this,E)&&C(this,fe)){let Ae=C(this,fe),Me;for(;Me=Ae==null?void 0:Ae.shift();)($e=C(this,M))==null||$e.call(this,...Me)}return this}pop(){var L;try{for(;C(this,I);){let D=C(this,z)[C(this,H)];if(Ee(this,U,wr).call(this,!0),Ee(this,U,Ue).call(this,D)){if(D.__staleWhileFetching)return D.__staleWhileFetching}else if(D!==void 0)return D}}finally{if(C(this,E)&&C(this,fe)){let D=C(this,fe),Y;for(;Y=D==null?void 0:D.shift();)(L=C(this,M))==null||L.call(this,...Y)}}}has(L,D={}){let{updateAgeOnHas:Y=this.updateAgeOnHas,status:u}=D,h=C(this,x).get(L);if(h!==void 0){let d=C(this,z)[h];if(Ee(this,U,Ue).call(this,d)&&d.__staleWhileFetching===void 0)return!1;if(C(this,_).call(this,h))u&&(u.has="stale",C(this,le).call(this,u,h));else return Y&&C(this,ve).call(this,h),u&&(u.has="hit",C(this,le).call(this,u,h)),!0}else u&&(u.has="miss");return!1}peek(L,D={}){let{allowStale:Y=this.allowStale}=D,u=C(this,x).get(L);if(u!==void 0&&(Y||!C(this,_).call(this,u))){let h=C(this,z)[u];return Ee(this,U,Ue).call(this,h)?h.__staleWhileFetching:h}}async fetch(L,D={}){let{allowStale:Y=this.allowStale,updateAgeOnGet:u=this.updateAgeOnGet,noDeleteOnStaleGet:h=this.noDeleteOnStaleGet,ttl:d=this.ttl,noDisposeOnSet:w=this.noDisposeOnSet,size:S=0,sizeCalculation:N=this.sizeCalculation,noUpdateTTL:oe=this.noUpdateTTL,noDeleteOnFetchRejection:_e=this.noDeleteOnFetchRejection,allowStaleOnFetchRejection:Re=this.allowStaleOnFetchRejection,ignoreFetchAbort:Te=this.ignoreFetchAbort,allowStaleOnFetchAbort:ke=this.allowStaleOnFetchAbort,context:Ie,forceRefresh:$e=!1,status:Ae,signal:Me}=D;if(!C(this,we))return Ae&&(Ae.fetch="get"),this.get(L,{allowStale:Y,updateAgeOnGet:u,noDeleteOnStaleGet:h,status:Ae});let Ve={allowStale:Y,updateAgeOnGet:u,noDeleteOnStaleGet:h,ttl:d,noDisposeOnSet:w,size:S,sizeCalculation:N,noUpdateTTL:oe,noDeleteOnFetchRejection:_e,allowStaleOnFetchRejection:Re,allowStaleOnFetchAbort:ke,ignoreFetchAbort:Te,status:Ae,signal:Me},je=C(this,x).get(L);if(je===void 0){Ae&&(Ae.fetch="miss");let qe=Ee(this,U,vr).call(this,L,je,Ve,Ie);return qe.__returned=qe}else{let qe=C(this,z)[je];if(Ee(this,U,Ue).call(this,qe)){let Mn=Y&&qe.__staleWhileFetching!==void 0;return Ae&&(Ae.fetch="inflight",Mn&&(Ae.returnedStale=!0)),Mn?qe.__staleWhileFetching:qe.__returned=qe}let Ke=C(this,_).call(this,je);if(!$e&&!Ke)return Ae&&(Ae.fetch="hit"),Ee(this,U,sr).call(this,je),u&&C(this,ve).call(this,je),Ae&&C(this,le).call(this,Ae,je),qe;let It=Ee(this,U,vr).call(this,L,je,Ve,Ie),xn=It.__staleWhileFetching!==void 0&&Y;return Ae&&(Ae.fetch=Ke?"stale":"refresh",xn&&Ke&&(Ae.returnedStale=!0)),xn?It.__staleWhileFetching:It.__returned=It}}get(L,D={}){let{allowStale:Y=this.allowStale,updateAgeOnGet:u=this.updateAgeOnGet,noDeleteOnStaleGet:h=this.noDeleteOnStaleGet,status:d}=D,w=C(this,x).get(L);if(w!==void 0){let S=C(this,z)[w],N=Ee(this,U,Ue).call(this,S);return d&&C(this,le).call(this,d,w),C(this,_).call(this,w)?(d&&(d.get="stale"),N?(d&&Y&&S.__staleWhileFetching!==void 0&&(d.returnedStale=!0),Y?S.__staleWhileFetching:void 0):(h||this.delete(L),d&&Y&&(d.returnedStale=!0),Y?S:void 0)):(d&&(d.get="hit"),N?S.__staleWhileFetching:(Ee(this,U,sr).call(this,w),u&&C(this,ve).call(this,w),S))}else d&&(d.get="miss")}delete(L){var Y,u,h,d;let D=!1;if(C(this,I)!==0){let w=C(this,x).get(L);if(w!==void 0)if(D=!0,C(this,I)===1)this.clear();else{C(this,ne).call(this,w);let S=C(this,z)[w];Ee(this,U,Ue).call(this,S)?S.__abortController.abort(new Error("deleted")):(C(this,ie)||C(this,E))&&(C(this,ie)&&((Y=C(this,v))==null||Y.call(this,S,L,"delete")),C(this,E)&&((u=C(this,fe))==null||u.push([S,L,"delete"]))),C(this,x).delete(L),C(this,V)[w]=void 0,C(this,z)[w]=void 0,w===C(this,ee)?Se(this,ee,C(this,A)[w]):w===C(this,H)?Se(this,H,C(this,re)[w]):(C(this,re)[C(this,A)[w]]=C(this,re)[w],C(this,A)[C(this,re)[w]]=C(this,A)[w]),hr(this,I)._--,C(this,Q).push(w)}}if(C(this,E)&&((h=C(this,fe))!=null&&h.length)){let w=C(this,fe),S;for(;S=w==null?void 0:w.shift();)(d=C(this,M))==null||d.call(this,...S)}return D}clear(){var L,D,Y;for(let u of Ee(this,U,Rt).call(this,{allowStale:!0})){let h=C(this,z)[u];if(Ee(this,U,Ue).call(this,h))h.__abortController.abort(new Error("deleted"));else{let d=C(this,V)[u];C(this,ie)&&((L=C(this,v))==null||L.call(this,h,d,"delete")),C(this,E)&&((D=C(this,fe))==null||D.push([h,d,"delete"]))}}if(C(this,x).clear(),C(this,z).fill(void 0),C(this,V).fill(void 0),C(this,me)&&C(this,q)&&(C(this,me).fill(0),C(this,q).fill(0)),C(this,ae)&&C(this,ae).fill(0),Se(this,H,0),Se(this,ee,0),C(this,Q).length=0,Se(this,R,0),Se(this,I,0),C(this,E)&&C(this,fe)){let u=C(this,fe),h;for(;h=u==null?void 0:u.shift();)(Y=C(this,M))==null||Y.call(this,...h)}}},B=new WeakMap,k=new WeakMap,v=new WeakMap,M=new WeakMap,$=new WeakMap,I=new WeakMap,R=new WeakMap,x=new WeakMap,V=new WeakMap,z=new WeakMap,re=new WeakMap,A=new WeakMap,H=new WeakMap,ee=new WeakMap,Q=new WeakMap,fe=new WeakMap,ae=new WeakMap,q=new WeakMap,me=new WeakMap,ie=new WeakMap,we=new WeakMap,E=new WeakMap,U=new WeakSet,an=function(){let L=new p(C(this,B)),D=new p(C(this,B));Se(this,me,L),Se(this,q,D),Se(this,P,(h,d,w=i.now())=>{if(D[h]=d!==0?w:0,L[h]=d,d!==0&&this.ttlAutopurge){let S=setTimeout(()=>{C(this,_).call(this,h)&&this.delete(C(this,V)[h])},d+1);S.unref&&S.unref()}}),Se(this,ve,h=>{D[h]=L[h]!==0?i.now():0}),Se(this,le,(h,d)=>{if(L[d]){let w=L[d],S=D[d];h.ttl=w,h.start=S,h.now=Y||u();let N=h.now-S;h.remainingTTL=w-N}});let Y=0,u=()=>{let h=i.now();if(this.ttlResolution>0){Y=h;let d=setTimeout(()=>Y=0,this.ttlResolution);d.unref&&d.unref()}return h};this.getRemainingTTL=h=>{let d=C(this,x).get(h);if(d===void 0)return 0;let w=L[d],S=D[d];if(w===0||S===0)return 1/0;let N=(Y||u())-S;return w-N},Se(this,_,h=>L[h]!==0&&D[h]!==0&&(Y||u())-D[h]>L[h])},ve=new WeakMap,le=new WeakMap,P=new WeakMap,_=new WeakMap,gs=function(){let L=new p(C(this,B));Se(this,R,0),Se(this,ae,L),Se(this,ne,D=>{Se(this,R,C(this,R)-L[D]),L[D]=0}),Se(this,Z,(D,Y,u,h)=>{if(Ee(this,U,Ue).call(this,Y))return 0;if(!a(u))if(h){if(typeof h!="function")throw new TypeError("sizeCalculation must be a function");if(u=h(Y,D),!a(u))throw new TypeError("sizeCalculation return invalid (expect positive integer)")}else throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");return u}),Se(this,te,(D,Y,u)=>{if(L[D]=Y,C(this,k)){let h=C(this,k)-L[D];for(;C(this,R)>h;)Ee(this,U,wr).call(this,!0)}Se(this,R,C(this,R)+L[D]),u&&(u.entrySize=Y,u.totalCalculatedSize=C(this,R))})},ne=new WeakMap,te=new WeakMap,Z=new WeakMap,kt=function*({allowStale:L=this.allowStale}={}){if(C(this,I))for(let D=C(this,ee);!(!Ee(this,U,ln).call(this,D)||((L||!C(this,_).call(this,D))&&(yield D),D===C(this,H)));)D=C(this,A)[D]},Rt=function*({allowStale:L=this.allowStale}={}){if(C(this,I))for(let D=C(this,H);!(!Ee(this,U,ln).call(this,D)||((L||!C(this,_).call(this,D))&&(yield D),D===C(this,ee)));)D=C(this,re)[D]},ln=function(L){return L!==void 0&&C(this,x).get(C(this,V)[L])===L},wr=function(L){var h,d;let D=C(this,H),Y=C(this,V)[D],u=C(this,z)[D];return C(this,we)&&Ee(this,U,Ue).call(this,u)?u.__abortController.abort(new Error("evicted")):(C(this,ie)||C(this,E))&&(C(this,ie)&&((h=C(this,v))==null||h.call(this,u,Y,"evict")),C(this,E)&&((d=C(this,fe))==null||d.push([u,Y,"evict"]))),C(this,ne).call(this,D),L&&(C(this,V)[D]=void 0,C(this,z)[D]=void 0,C(this,Q).push(D)),C(this,I)===1?(Se(this,H,Se(this,ee,0)),C(this,Q).length=0):Se(this,H,C(this,re)[D]),C(this,x).delete(Y),hr(this,I)._--,D},vr=function(L,D,Y,u){let h=D===void 0?void 0:C(this,z)[D];if(Ee(this,U,Ue).call(this,h))return h;let d=new n,{signal:w}=Y;w==null||w.addEventListener("abort",()=>d.abort(w.reason),{signal:d.signal});let S={signal:d.signal,options:Y,context:u},N=(Ie,$e=!1)=>{let{aborted:Ae}=d.signal,Me=Y.ignoreFetchAbort&&Ie!==void 0;if(Y.status&&(Ae&&!$e?(Y.status.fetchAborted=!0,Y.status.fetchError=d.signal.reason,Me&&(Y.status.fetchAbortIgnored=!0)):Y.status.fetchResolved=!0),Ae&&!Me&&!$e)return _e(d.signal.reason);let Ve=Te;return C(this,z)[D]===Te&&(Ie===void 0?Ve.__staleWhileFetching?C(this,z)[D]=Ve.__staleWhileFetching:this.delete(L):(Y.status&&(Y.status.fetchUpdated=!0),this.set(L,Ie,S.options))),Ie},oe=Ie=>(Y.status&&(Y.status.fetchRejected=!0,Y.status.fetchError=Ie),_e(Ie)),_e=Ie=>{let{aborted:$e}=d.signal,Ae=$e&&Y.allowStaleOnFetchAbort,Me=Ae||Y.allowStaleOnFetchRejection,Ve=Me||Y.noDeleteOnFetchRejection,je=Te;if(C(this,z)[D]===Te&&(!Ve||je.__staleWhileFetching===void 0?this.delete(L):Ae||(C(this,z)[D]=je.__staleWhileFetching)),Me)return Y.status&&je.__staleWhileFetching!==void 0&&(Y.status.returnedStale=!0),je.__staleWhileFetching;if(je.__returned===je)throw Ie},Re=(Ie,$e)=>{var Me;let Ae=(Me=C(this,$))==null?void 0:Me.call(this,L,h,S);Ae&&Ae instanceof Promise&&Ae.then(Ve=>Ie(Ve===void 0?void 0:Ve),$e),d.signal.addEventListener("abort",()=>{(!Y.ignoreFetchAbort||Y.allowStaleOnFetchAbort)&&(Ie(void 0),Y.allowStaleOnFetchAbort&&(Ie=Ve=>N(Ve,!0)))})};Y.status&&(Y.status.fetchDispatched=!0);let Te=new Promise(Re).then(N,oe),ke=Object.assign(Te,{__abortController:d,__staleWhileFetching:h,__returned:void 0});return D===void 0?(this.set(L,ke,{...S.options,status:void 0}),D=C(this,x).get(L)):C(this,z)[D]=ke,ke},Ue=function(L){if(!C(this,we))return!1;let D=L;return!!D&&D instanceof Promise&&D.hasOwnProperty("__staleWhileFetching")&&D.__abortController instanceof n},hn=function(L,D){C(this,A)[D]=L,C(this,re)[L]=D},sr=function(L){L!==C(this,ee)&&(L===C(this,H)?Se(this,H,C(this,re)[L]):Ee(this,U,hn).call(this,C(this,A)[L],C(this,re)[L]),Ee(this,U,hn).call(this,C(this,ee),L),Se(this,ee,L))},J);e.LRUCache=b}),St=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.ContainerIterator=e.Container=e.Base=void 0;var i=class{constructor(c=0){this.iteratorType=c}equals(c){return this.o===c.o}};e.ContainerIterator=i;var t=class{constructor(){this.i=0}get length(){return this.i}size(){return this.i}empty(){return this.i===0}};e.Base=t;var l=class extends t{};e.Container=l}),gl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=St(),t=class extends i.Base{constructor(c=[]){super(),this.S=[];let n=this;c.forEach(function(r){n.push(r)})}clear(){this.i=0,this.S=[]}push(c){return this.S.push(c),this.i+=1,this.i}pop(){if(this.i!==0)return this.i-=1,this.S.pop()}top(){return this.S[this.i-1]}},l=t;e.default=l}),bl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=St(),t=class extends i.Base{constructor(c=[]){super(),this.j=0,this.q=[];let n=this;c.forEach(function(r){n.push(r)})}clear(){this.q=[],this.i=this.j=0}push(c){let n=this.q.length;if(this.j/n>.5&&this.j+this.i>=n&&n>4096){let r=this.i;for(let s=0;s<r;++s)this.q[s]=this.q[this.j+s];this.j=0,this.q[this.i]=c}else this.q[this.j+this.i]=c;return++this.i}pop(){if(this.i===0)return;let c=this.q[this.j++];return this.i-=1,c}front(){if(this.i!==0)return this.q[this.j]}},l=t;e.default=l}),ml=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=St(),t=class extends i.Base{constructor(c=[],n=function(s,o){return s>o?-1:s<o?1:0},r=!0){if(super(),this.v=n,Array.isArray(c))this.C=r?[...c]:c;else{this.C=[];let o=this;c.forEach(function(a){o.C.push(a)})}this.i=this.C.length;let s=this.i>>1;for(let o=this.i-1>>1;o>=0;--o)this.k(o,s)}m(c){let n=this.C[c];for(;c>0;){let r=c-1>>1,s=this.C[r];if(this.v(s,n)<=0)break;this.C[c]=s,c=r}this.C[c]=n}k(c,n){let r=this.C[c];for(;c<n;){let s=c<<1|1,o=s+1,a=this.C[s];if(o<this.i&&this.v(a,this.C[o])>0&&(s=o,a=this.C[o]),this.v(a,r)>=0)break;this.C[c]=a,c=s}this.C[c]=r}clear(){this.i=0,this.C.length=0}push(c){this.C.push(c),this.m(this.i),this.i+=1}pop(){if(this.i===0)return;let c=this.C[0],n=this.C.pop();return this.i-=1,this.i&&(this.C[0]=n,this.k(0,this.i>>1)),c}top(){return this.C[0]}find(c){return this.C.indexOf(c)>=0}remove(c){let n=this.C.indexOf(c);return n<0?!1:(n===0?this.pop():n===this.i-1?(this.C.pop(),this.i-=1):(this.C.splice(n,1,this.C.pop()),this.i-=1,this.m(n),this.k(n,this.i>>1)),!0)}updateItem(c){let n=this.C.indexOf(c);return n<0?!1:(this.m(n),this.k(n,this.i>>1),!0)}toArray(){return[...this.C]}},l=t;e.default=l}),Rn=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=St(),t=class extends i.Container{},l=t;e.default=l}),At=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.throwIteratorAccessError=i;function i(){throw new RangeError("Iterator access denied!")}}),bs=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.RandomIterator=void 0;var i=St(),t=At(),l=class extends i.ContainerIterator{constructor(c,n){super(n),this.o=c,this.iteratorType===0?(this.pre=function(){return this.o===0&&(0,t.throwIteratorAccessError)(),this.o-=1,this},this.next=function(){return this.o===this.container.size()&&(0,t.throwIteratorAccessError)(),this.o+=1,this}):(this.pre=function(){return this.o===this.container.size()-1&&(0,t.throwIteratorAccessError)(),this.o+=1,this},this.next=function(){return this.o===-1&&(0,t.throwIteratorAccessError)(),this.o-=1,this})}get pointer(){return this.container.getElementByPos(this.o)}set pointer(c){this.container.setElementByPos(this.o,c)}};e.RandomIterator=l}),yl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=l(Rn()),t=bs();function l(s){return s&&s.t?s:{default:s}}var c=class ms extends t.RandomIterator{constructor(o,a,f){super(o,f),this.container=a}copy(){return new ms(this.o,this.container,this.iteratorType)}},n=class extends i.default{constructor(s=[],o=!0){if(super(),Array.isArray(s))this.J=o?[...s]:s,this.i=s.length;else{this.J=[];let a=this;s.forEach(function(f){a.pushBack(f)})}}clear(){this.i=0,this.J.length=0}begin(){return new c(0,this)}end(){return new c(this.i,this)}rBegin(){return new c(this.i-1,this,1)}rEnd(){return new c(-1,this,1)}front(){return this.J[0]}back(){return this.J[this.i-1]}getElementByPos(s){if(s<0||s>this.i-1)throw new RangeError;return this.J[s]}eraseElementByPos(s){if(s<0||s>this.i-1)throw new RangeError;return this.J.splice(s,1),this.i-=1,this.i}eraseElementByValue(s){let o=0;for(let a=0;a<this.i;++a)this.J[a]!==s&&(this.J[o++]=this.J[a]);return this.i=this.J.length=o,this.i}eraseElementByIterator(s){let o=s.o;return s=s.next(),this.eraseElementByPos(o),s}pushBack(s){return this.J.push(s),this.i+=1,this.i}popBack(){if(this.i!==0)return this.i-=1,this.J.pop()}setElementByPos(s,o){if(s<0||s>this.i-1)throw new RangeError;this.J[s]=o}insert(s,o,a=1){if(s<0||s>this.i)throw new RangeError;return this.J.splice(s,0,...new Array(a).fill(o)),this.i+=a,this.i}find(s){for(let o=0;o<this.i;++o)if(this.J[o]===s)return new c(o,this);return this.end()}reverse(){this.J.reverse()}unique(){let s=1;for(let o=1;o<this.i;++o)this.J[o]!==this.J[o-1]&&(this.J[s++]=this.J[o]);return this.i=this.J.length=s,this.i}sort(s){this.J.sort(s)}forEach(s){for(let o=0;o<this.i;++o)s(this.J[o],o,this)}[Symbol.iterator](){return function*(){yield*this.J}.bind(this)()}},r=n;e.default=r}),wl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=c(Rn()),t=St(),l=At();function c(o){return o&&o.t?o:{default:o}}var n=class ys extends t.ContainerIterator{constructor(a,f,p,g){super(g),this.o=a,this.h=f,this.container=p,this.iteratorType===0?(this.pre=function(){return this.o.L===this.h&&(0,l.throwIteratorAccessError)(),this.o=this.o.L,this},this.next=function(){return this.o===this.h&&(0,l.throwIteratorAccessError)(),this.o=this.o.B,this}):(this.pre=function(){return this.o.B===this.h&&(0,l.throwIteratorAccessError)(),this.o=this.o.B,this},this.next=function(){return this.o===this.h&&(0,l.throwIteratorAccessError)(),this.o=this.o.L,this})}get pointer(){return this.o===this.h&&(0,l.throwIteratorAccessError)(),this.o.l}set pointer(a){this.o===this.h&&(0,l.throwIteratorAccessError)(),this.o.l=a}copy(){return new ys(this.o,this.h,this.container,this.iteratorType)}},r=class extends i.default{constructor(o=[]){super(),this.h={},this.p=this._=this.h.L=this.h.B=this.h;let a=this;o.forEach(function(f){a.pushBack(f)})}V(o){let{L:a,B:f}=o;a.B=f,f.L=a,o===this.p&&(this.p=f),o===this._&&(this._=a),this.i-=1}G(o,a){let f=a.B,p={l:o,L:a,B:f};a.B=p,f.L=p,a===this.h&&(this.p=p),f===this.h&&(this._=p),this.i+=1}clear(){this.i=0,this.p=this._=this.h.L=this.h.B=this.h}begin(){return new n(this.p,this.h,this)}end(){return new n(this.h,this.h,this)}rBegin(){return new n(this._,this.h,this,1)}rEnd(){return new n(this.h,this.h,this,1)}front(){return this.p.l}back(){return this._.l}getElementByPos(o){if(o<0||o>this.i-1)throw new RangeError;let a=this.p;for(;o--;)a=a.B;return a.l}eraseElementByPos(o){if(o<0||o>this.i-1)throw new RangeError;let a=this.p;for(;o--;)a=a.B;return this.V(a),this.i}eraseElementByValue(o){let a=this.p;for(;a!==this.h;)a.l===o&&this.V(a),a=a.B;return this.i}eraseElementByIterator(o){let a=o.o;return a===this.h&&(0,l.throwIteratorAccessError)(),o=o.next(),this.V(a),o}pushBack(o){return this.G(o,this._),this.i}popBack(){if(this.i===0)return;let o=this._.l;return this.V(this._),o}pushFront(o){return this.G(o,this.h),this.i}popFront(){if(this.i===0)return;let o=this.p.l;return this.V(this.p),o}setElementByPos(o,a){if(o<0||o>this.i-1)throw new RangeError;let f=this.p;for(;o--;)f=f.B;f.l=a}insert(o,a,f=1){if(o<0||o>this.i)throw new RangeError;if(f<=0)return this.i;if(o===0)for(;f--;)this.pushFront(a);else if(o===this.i)for(;f--;)this.pushBack(a);else{let p=this.p;for(let b=1;b<o;++b)p=p.B;let g=p.B;for(this.i+=f;f--;)p.B={l:a,L:p},p.B.L=p,p=p.B;p.B=g,g.L=p}return this.i}find(o){let a=this.p;for(;a!==this.h;){if(a.l===o)return new n(a,this.h,this);a=a.B}return this.end()}reverse(){if(this.i<=1)return;let o=this.p,a=this._,f=0;for(;f<<1<this.i;){let p=o.l;o.l=a.l,a.l=p,o=o.B,a=a.L,f+=1}}unique(){if(this.i<=1)return this.i;let o=this.p;for(;o!==this.h;){let a=o;for(;a.B!==this.h&&a.l===a.B.l;)a=a.B,this.i-=1;o.B=a.B,o.B.L=o,o=o.B}return this.i}sort(o){if(this.i<=1)return;let a=[];this.forEach(function(p){a.push(p)}),a.sort(o);let f=this.p;a.forEach(function(p){f.l=p,f=f.B})}merge(o){let a=this;if(this.i===0)o.forEach(function(f){a.pushBack(f)});else{let f=this.p;o.forEach(function(p){for(;f!==a.h&&f.l<=p;)f=f.B;a.G(p,f.L)})}return this.i}forEach(o){let a=this.p,f=0;for(;a!==this.h;)o(a.l,f++,this),a=a.B}[Symbol.iterator](){return function*(){if(this.i===0)return;let o=this.p;for(;o!==this.h;)yield o.l,o=o.B}.bind(this)()}},s=r;e.default=s}),vl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=l(Rn()),t=bs();function l(s){return s&&s.t?s:{default:s}}var c=class ws extends t.RandomIterator{constructor(o,a,f){super(o,f),this.container=a}copy(){return new ws(this.o,this.container,this.iteratorType)}},n=class extends i.default{constructor(s=[],o=4096){super(),this.j=0,this.D=0,this.R=0,this.N=0,this.P=0,this.A=[];let a=(()=>{if(typeof s.length=="number")return s.length;if(typeof s.size=="number")return s.size;if(typeof s.size=="function")return s.size();throw new TypeError("Cannot get the length or size of the container")})();this.F=o,this.P=Math.max(Math.ceil(a/this.F),1);for(let g=0;g<this.P;++g)this.A.push(new Array(this.F));let f=Math.ceil(a/this.F);this.j=this.R=(this.P>>1)-(f>>1),this.D=this.N=this.F-a%this.F>>1;let p=this;s.forEach(function(g){p.pushBack(g)})}T(){let s=[],o=Math.max(this.P>>1,1);for(let a=0;a<o;++a)s[a]=new Array(this.F);for(let a=this.j;a<this.P;++a)s[s.length]=this.A[a];for(let a=0;a<this.R;++a)s[s.length]=this.A[a];s[s.length]=[...this.A[this.R]],this.j=o,this.R=s.length-1;for(let a=0;a<o;++a)s[s.length]=new Array(this.F);this.A=s,this.P=s.length}O(s){let o=this.D+s+1,a=o%this.F,f=a-1,p=this.j+(o-a)/this.F;return a===0&&(p-=1),p%=this.P,f<0&&(f+=this.F),{curNodeBucketIndex:p,curNodePointerIndex:f}}clear(){this.A=[new Array(this.F)],this.P=1,this.j=this.R=this.i=0,this.D=this.N=this.F>>1}begin(){return new c(0,this)}end(){return new c(this.i,this)}rBegin(){return new c(this.i-1,this,1)}rEnd(){return new c(-1,this,1)}front(){if(this.i!==0)return this.A[this.j][this.D]}back(){if(this.i!==0)return this.A[this.R][this.N]}pushBack(s){return this.i&&(this.N<this.F-1?this.N+=1:this.R<this.P-1?(this.R+=1,this.N=0):(this.R=0,this.N=0),this.R===this.j&&this.N===this.D&&this.T()),this.i+=1,this.A[this.R][this.N]=s,this.i}popBack(){if(this.i===0)return;let s=this.A[this.R][this.N];return this.i!==1&&(this.N>0?this.N-=1:this.R>0?(this.R-=1,this.N=this.F-1):(this.R=this.P-1,this.N=this.F-1)),this.i-=1,s}pushFront(s){return this.i&&(this.D>0?this.D-=1:this.j>0?(this.j-=1,this.D=this.F-1):(this.j=this.P-1,this.D=this.F-1),this.j===this.R&&this.D===this.N&&this.T()),this.i+=1,this.A[this.j][this.D]=s,this.i}popFront(){if(this.i===0)return;let s=this.A[this.j][this.D];return this.i!==1&&(this.D<this.F-1?this.D+=1:this.j<this.P-1?(this.j+=1,this.D=0):(this.j=0,this.D=0)),this.i-=1,s}getElementByPos(s){if(s<0||s>this.i-1)throw new RangeError;let{curNodeBucketIndex:o,curNodePointerIndex:a}=this.O(s);return this.A[o][a]}setElementByPos(s,o){if(s<0||s>this.i-1)throw new RangeError;let{curNodeBucketIndex:a,curNodePointerIndex:f}=this.O(s);this.A[a][f]=o}insert(s,o,a=1){if(s<0||s>this.i)throw new RangeError;if(s===0)for(;a--;)this.pushFront(o);else if(s===this.i)for(;a--;)this.pushBack(o);else{let f=[];for(let p=s;p<this.i;++p)f.push(this.getElementByPos(p));this.cut(s-1);for(let p=0;p<a;++p)this.pushBack(o);for(let p=0;p<f.length;++p)this.pushBack(f[p])}return this.i}cut(s){if(s<0)return this.clear(),0;let{curNodeBucketIndex:o,curNodePointerIndex:a}=this.O(s);return this.R=o,this.N=a,this.i=s+1,this.i}eraseElementByPos(s){if(s<0||s>this.i-1)throw new RangeError;if(s===0)this.popFront();else if(s===this.i-1)this.popBack();else{let o=[];for(let f=s+1;f<this.i;++f)o.push(this.getElementByPos(f));this.cut(s),this.popBack();let a=this;o.forEach(function(f){a.pushBack(f)})}return this.i}eraseElementByValue(s){if(this.i===0)return 0;let o=[];for(let f=0;f<this.i;++f){let p=this.getElementByPos(f);p!==s&&o.push(p)}let a=o.length;for(let f=0;f<a;++f)this.setElementByPos(f,o[f]);return this.cut(a-1)}eraseElementByIterator(s){let o=s.o;return this.eraseElementByPos(o),s=s.next(),s}find(s){for(let o=0;o<this.i;++o)if(this.getElementByPos(o)===s)return new c(o,this);return this.end()}reverse(){let s=0,o=this.i-1;for(;s<o;){let a=this.getElementByPos(s);this.setElementByPos(s,this.getElementByPos(o)),this.setElementByPos(o,a),s+=1,o-=1}}unique(){if(this.i<=1)return this.i;let s=1,o=this.getElementByPos(0);for(let a=1;a<this.i;++a){let f=this.getElementByPos(a);f!==o&&(o=f,this.setElementByPos(s++,f))}for(;this.i>s;)this.popBack();return this.i}sort(s){let o=[];for(let a=0;a<this.i;++a)o.push(this.getElementByPos(a));o.sort(s);for(let a=0;a<this.i;++a)this.setElementByPos(a,o[a])}shrinkToFit(){if(this.i===0)return;let s=[];this.forEach(function(o){s.push(o)}),this.P=Math.max(Math.ceil(this.i/this.F),1),this.i=this.j=this.R=this.D=this.N=0,this.A=[];for(let o=0;o<this.P;++o)this.A.push(new Array(this.F));for(let o=0;o<s.length;++o)this.pushBack(s[o])}forEach(s){for(let o=0;o<this.i;++o)s(this.getElementByPos(o),o,this)}[Symbol.iterator](){return function*(){for(let s=0;s<this.i;++s)yield this.getElementByPos(s)}.bind(this)()}},r=n;e.default=r}),_l=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.TreeNodeEnableIndex=e.TreeNode=void 0;var i=class{constructor(l,c){this.ee=1,this.u=void 0,this.l=void 0,this.U=void 0,this.W=void 0,this.tt=void 0,this.u=l,this.l=c}L(){let l=this;if(l.ee===1&&l.tt.tt===l)l=l.W;else if(l.U)for(l=l.U;l.W;)l=l.W;else{let c=l.tt;for(;c.U===l;)l=c,c=l.tt;l=c}return l}B(){let l=this;if(l.W){for(l=l.W;l.U;)l=l.U;return l}else{let c=l.tt;for(;c.W===l;)l=c,c=l.tt;return l.W!==c?c:l}}te(){let l=this.tt,c=this.W,n=c.U;return l.tt===this?l.tt=c:l.U===this?l.U=c:l.W=c,c.tt=l,c.U=this,this.tt=c,this.W=n,n&&(n.tt=this),c}se(){let l=this.tt,c=this.U,n=c.W;return l.tt===this?l.tt=c:l.U===this?l.U=c:l.W=c,c.tt=l,c.W=this,this.tt=c,this.U=n,n&&(n.tt=this),c}};e.TreeNode=i;var t=class extends i{constructor(){super(...arguments),this.rt=1}te(){let l=super.te();return this.ie(),l.ie(),l}se(){let l=super.se();return this.ie(),l.ie(),l}ie(){this.rt=1,this.U&&(this.rt+=this.U.rt),this.W&&(this.rt+=this.W.rt)}};e.TreeNodeEnableIndex=t}),vs=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=_l(),t=St(),l=At(),c=class extends t.Container{constructor(r=function(o,a){return o<a?-1:o>a?1:0},s=!1){super(),this.Y=void 0,this.v=r,s?(this.re=i.TreeNodeEnableIndex,this.M=function(o,a,f){let p=this.ne(o,a,f);if(p){let g=p.tt;for(;g!==this.h;)g.rt+=1,g=g.tt;let b=this.he(p);if(b){let{parentNode:m,grandParent:y,curNode:T}=b;m.ie(),y.ie(),T.ie()}}return this.i},this.V=function(o){let a=this.fe(o);for(;a!==this.h;)a.rt-=1,a=a.tt}):(this.re=i.TreeNode,this.M=function(o,a,f){let p=this.ne(o,a,f);return p&&this.he(p),this.i},this.V=this.fe),this.h=new this.re}X(r,s){let o=this.h;for(;r;){let a=this.v(r.u,s);if(a<0)r=r.W;else if(a>0)o=r,r=r.U;else return r}return o}Z(r,s){let o=this.h;for(;r;)this.v(r.u,s)<=0?r=r.W:(o=r,r=r.U);return o}$(r,s){let o=this.h;for(;r;){let a=this.v(r.u,s);if(a<0)o=r,r=r.W;else if(a>0)r=r.U;else return r}return o}rr(r,s){let o=this.h;for(;r;)this.v(r.u,s)<0?(o=r,r=r.W):r=r.U;return o}ue(r){for(;;){let s=r.tt;if(s===this.h)return;if(r.ee===1){r.ee=0;return}if(r===s.U){let o=s.W;if(o.ee===1)o.ee=0,s.ee=1,s===this.Y?this.Y=s.te():s.te();else if(o.W&&o.W.ee===1){o.ee=s.ee,s.ee=0,o.W.ee=0,s===this.Y?this.Y=s.te():s.te();return}else o.U&&o.U.ee===1?(o.ee=1,o.U.ee=0,o.se()):(o.ee=1,r=s)}else{let o=s.U;if(o.ee===1)o.ee=0,s.ee=1,s===this.Y?this.Y=s.se():s.se();else if(o.U&&o.U.ee===1){o.ee=s.ee,s.ee=0,o.U.ee=0,s===this.Y?this.Y=s.se():s.se();return}else o.W&&o.W.ee===1?(o.ee=1,o.W.ee=0,o.te()):(o.ee=1,r=s)}}}fe(r){if(this.i===1)return this.clear(),this.h;let s=r;for(;s.U||s.W;){if(s.W)for(s=s.W;s.U;)s=s.U;else s=s.U;[r.u,s.u]=[s.u,r.u],[r.l,s.l]=[s.l,r.l],r=s}this.h.U===s?this.h.U=s.tt:this.h.W===s&&(this.h.W=s.tt),this.ue(s);let o=s.tt;return s===o.U?o.U=void 0:o.W=void 0,this.i-=1,this.Y.ee=0,o}oe(r,s){return r===void 0?!1:this.oe(r.U,s)||s(r)?!0:this.oe(r.W,s)}he(r){for(;;){let s=r.tt;if(s.ee===0)return;let o=s.tt;if(s===o.U){let a=o.W;if(a&&a.ee===1){if(a.ee=s.ee=0,o===this.Y)return;o.ee=1,r=o;continue}else if(r===s.W){if(r.ee=0,r.U&&(r.U.tt=s),r.W&&(r.W.tt=o),s.W=r.U,o.U=r.W,r.U=s,r.W=o,o===this.Y)this.Y=r,this.h.tt=r;else{let f=o.tt;f.U===o?f.U=r:f.W=r}return r.tt=o.tt,s.tt=r,o.tt=r,o.ee=1,{parentNode:s,grandParent:o,curNode:r}}else s.ee=0,o===this.Y?this.Y=o.se():o.se(),o.ee=1}else{let a=o.U;if(a&&a.ee===1){if(a.ee=s.ee=0,o===this.Y)return;o.ee=1,r=o;continue}else if(r===s.U){if(r.ee=0,r.U&&(r.U.tt=o),r.W&&(r.W.tt=s),o.W=r.U,s.U=r.W,r.U=o,r.W=s,o===this.Y)this.Y=r,this.h.tt=r;else{let f=o.tt;f.U===o?f.U=r:f.W=r}return r.tt=o.tt,s.tt=r,o.tt=r,o.ee=1,{parentNode:s,grandParent:o,curNode:r}}else s.ee=0,o===this.Y?this.Y=o.te():o.te(),o.ee=1}return}}ne(r,s,o){if(this.Y===void 0){this.i+=1,this.Y=new this.re(r,s),this.Y.ee=0,this.Y.tt=this.h,this.h.tt=this.Y,this.h.U=this.Y,this.h.W=this.Y;return}let a,f=this.h.U,p=this.v(f.u,r);if(p===0){f.l=s;return}else if(p>0)f.U=new this.re(r,s),f.U.tt=f,a=f.U,this.h.U=a;else{let g=this.h.W,b=this.v(g.u,r);if(b===0){g.l=s;return}else if(b<0)g.W=new this.re(r,s),g.W.tt=g,a=g.W,this.h.W=a;else{if(o!==void 0){let m=o.o;if(m!==this.h){let y=this.v(m.u,r);if(y===0){m.l=s;return}else if(y>0){let T=m.L(),B=this.v(T.u,r);if(B===0){T.l=s;return}else B<0&&(a=new this.re(r,s),T.W===void 0?(T.W=a,a.tt=T):(m.U=a,a.tt=m))}}}if(a===void 0)for(a=this.Y;;){let m=this.v(a.u,r);if(m>0){if(a.U===void 0){a.U=new this.re(r,s),a.U.tt=a,a=a.U;break}a=a.U}else if(m<0){if(a.W===void 0){a.W=new this.re(r,s),a.W.tt=a,a=a.W;break}a=a.W}else{a.l=s;return}}}}return this.i+=1,a}I(r,s){for(;r;){let o=this.v(r.u,s);if(o<0)r=r.W;else if(o>0)r=r.U;else return r}return r||this.h}clear(){this.i=0,this.Y=void 0,this.h.tt=void 0,this.h.U=this.h.W=void 0}updateKeyByIterator(r,s){let o=r.o;if(o===this.h&&(0,l.throwIteratorAccessError)(),this.i===1)return o.u=s,!0;if(o===this.h.U)return this.v(o.B().u,s)>0?(o.u=s,!0):!1;if(o===this.h.W)return this.v(o.L().u,s)<0?(o.u=s,!0):!1;let a=o.L().u;if(this.v(a,s)>=0)return!1;let f=o.B().u;return this.v(f,s)<=0?!1:(o.u=s,!0)}eraseElementByPos(r){if(r<0||r>this.i-1)throw new RangeError;let s=0,o=this;return this.oe(this.Y,function(a){return r===s?(o.V(a),!0):(s+=1,!1)}),this.i}eraseElementByKey(r){if(this.i===0)return!1;let s=this.I(this.Y,r);return s===this.h?!1:(this.V(s),!0)}eraseElementByIterator(r){let s=r.o;s===this.h&&(0,l.throwIteratorAccessError)();let o=s.W===void 0;return r.iteratorType===0?o&&r.next():(!o||s.U===void 0)&&r.next(),this.V(s),r}forEach(r){let s=0;for(let o of this)r(o,s++,this)}getElementByPos(r){if(r<0||r>this.i-1)throw new RangeError;let s,o=0;for(let a of this){if(o===r){s=a;break}o+=1}return s}getHeight(){if(this.i===0)return 0;let r=function(s){return s?Math.max(r(s.U),r(s.W))+1:0};return r(this.Y)}},n=c;e.default=n}),_s=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=St(),t=At(),l=class extends i.ContainerIterator{constructor(n,r,s){super(s),this.o=n,this.h=r,this.iteratorType===0?(this.pre=function(){return this.o===this.h.U&&(0,t.throwIteratorAccessError)(),this.o=this.o.L(),this},this.next=function(){return this.o===this.h&&(0,t.throwIteratorAccessError)(),this.o=this.o.B(),this}):(this.pre=function(){return this.o===this.h.W&&(0,t.throwIteratorAccessError)(),this.o=this.o.B(),this},this.next=function(){return this.o===this.h&&(0,t.throwIteratorAccessError)(),this.o=this.o.L(),this})}get index(){let n=this.o,r=this.h.tt;if(n===this.h)return r?r.rt-1:0;let s=0;for(n.U&&(s+=n.U.rt);n!==r;){let o=n.tt;n===o.W&&(s+=1,o.U&&(s+=o.U.rt)),n=o}return s}},c=l;e.default=c}),El=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=c(vs()),t=c(_s()),l=At();function c(o){return o&&o.t?o:{default:o}}var n=class Es extends t.default{constructor(a,f,p,g){super(a,f,g),this.container=p}get pointer(){return this.o===this.h&&(0,l.throwIteratorAccessError)(),this.o.u}copy(){return new Es(this.o,this.h,this.container,this.iteratorType)}},r=class extends i.default{constructor(o=[],a,f){super(a,f);let p=this;o.forEach(function(g){p.insert(g)})}*K(o){o!==void 0&&(yield*this.K(o.U),yield o.u,yield*this.K(o.W))}begin(){return new n(this.h.U||this.h,this.h,this)}end(){return new n(this.h,this.h,this)}rBegin(){return new n(this.h.W||this.h,this.h,this,1)}rEnd(){return new n(this.h,this.h,this,1)}front(){return this.h.U?this.h.U.u:void 0}back(){return this.h.W?this.h.W.u:void 0}insert(o,a){return this.M(o,void 0,a)}find(o){let a=this.I(this.Y,o);return new n(a,this.h,this)}lowerBound(o){let a=this.X(this.Y,o);return new n(a,this.h,this)}upperBound(o){let a=this.Z(this.Y,o);return new n(a,this.h,this)}reverseLowerBound(o){let a=this.$(this.Y,o);return new n(a,this.h,this)}reverseUpperBound(o){let a=this.rr(this.Y,o);return new n(a,this.h,this)}union(o){let a=this;return o.forEach(function(f){a.insert(f)}),this.i}[Symbol.iterator](){return this.K(this.Y)}},s=r;e.default=s}),Sl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=c(vs()),t=c(_s()),l=At();function c(o){return o&&o.t?o:{default:o}}var n=class Ss extends t.default{constructor(a,f,p,g){super(a,f,g),this.container=p}get pointer(){this.o===this.h&&(0,l.throwIteratorAccessError)();let a=this;return new Proxy([],{get(f,p){if(p==="0")return a.o.u;if(p==="1")return a.o.l},set(f,p,g){if(p!=="1")throw new TypeError("props must be 1");return a.o.l=g,!0}})}copy(){return new Ss(this.o,this.h,this.container,this.iteratorType)}},r=class extends i.default{constructor(o=[],a,f){super(a,f);let p=this;o.forEach(function(g){p.setElement(g[0],g[1])})}*K(o){o!==void 0&&(yield*this.K(o.U),yield[o.u,o.l],yield*this.K(o.W))}begin(){return new n(this.h.U||this.h,this.h,this)}end(){return new n(this.h,this.h,this)}rBegin(){return new n(this.h.W||this.h,this.h,this,1)}rEnd(){return new n(this.h,this.h,this,1)}front(){if(this.i===0)return;let o=this.h.U;return[o.u,o.l]}back(){if(this.i===0)return;let o=this.h.W;return[o.u,o.l]}lowerBound(o){let a=this.X(this.Y,o);return new n(a,this.h,this)}upperBound(o){let a=this.Z(this.Y,o);return new n(a,this.h,this)}reverseLowerBound(o){let a=this.$(this.Y,o);return new n(a,this.h,this)}reverseUpperBound(o){let a=this.rr(this.Y,o);return new n(a,this.h,this)}setElement(o,a,f){return this.M(o,a,f)}find(o){let a=this.I(this.Y,o);return new n(a,this.h,this)}getElementByKey(o){return this.I(this.Y,o).l}union(o){let a=this;return o.forEach(function(f){a.setElement(f[0],f[1])}),this.i}[Symbol.iterator](){return this.K(this.Y)}},s=r;e.default=s}),As=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=i;function i(t){let l=typeof t;return l==="object"&&t!==null||l==="function"}}),Is=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.HashContainerIterator=e.HashContainer=void 0;var i=St(),t=c(As()),l=At();function c(s){return s&&s.t?s:{default:s}}var n=class extends i.ContainerIterator{constructor(s,o,a){super(a),this.o=s,this.h=o,this.iteratorType===0?(this.pre=function(){return this.o.L===this.h&&(0,l.throwIteratorAccessError)(),this.o=this.o.L,this},this.next=function(){return this.o===this.h&&(0,l.throwIteratorAccessError)(),this.o=this.o.B,this}):(this.pre=function(){return this.o.B===this.h&&(0,l.throwIteratorAccessError)(),this.o=this.o.B,this},this.next=function(){return this.o===this.h&&(0,l.throwIteratorAccessError)(),this.o=this.o.L,this})}};e.HashContainerIterator=n;var r=class extends i.Container{constructor(){super(),this.H=[],this.g={},this.HASH_TAG=Symbol("@@HASH_TAG"),Object.setPrototypeOf(this.g,null),this.h={},this.h.L=this.h.B=this.p=this._=this.h}V(s){let{L:o,B:a}=s;o.B=a,a.L=o,s===this.p&&(this.p=a),s===this._&&(this._=o),this.i-=1}M(s,o,a){a===void 0&&(a=(0,t.default)(s));let f;if(a){let p=s[this.HASH_TAG];if(p!==void 0)return this.H[p].l=o,this.i;Object.defineProperty(s,this.HASH_TAG,{value:this.H.length,configurable:!0}),f={u:s,l:o,L:this._,B:this.h},this.H.push(f)}else{let p=this.g[s];if(p)return p.l=o,this.i;f={u:s,l:o,L:this._,B:this.h},this.g[s]=f}return this.i===0?(this.p=f,this.h.B=f):this._.B=f,this._=f,this.h.L=f,++this.i}I(s,o){if(o===void 0&&(o=(0,t.default)(s)),o){let a=s[this.HASH_TAG];return a===void 0?this.h:this.H[a]}else return this.g[s]||this.h}clear(){let s=this.HASH_TAG;this.H.forEach(function(o){delete o.u[s]}),this.H=[],this.g={},Object.setPrototypeOf(this.g,null),this.i=0,this.p=this._=this.h.L=this.h.B=this.h}eraseElementByKey(s,o){let a;if(o===void 0&&(o=(0,t.default)(s)),o){let f=s[this.HASH_TAG];if(f===void 0)return!1;delete s[this.HASH_TAG],a=this.H[f],delete this.H[f]}else{if(a=this.g[s],a===void 0)return!1;delete this.g[s]}return this.V(a),!0}eraseElementByIterator(s){let o=s.o;return o===this.h&&(0,l.throwIteratorAccessError)(),this.V(o),s.next()}eraseElementByPos(s){if(s<0||s>this.i-1)throw new RangeError;let o=this.p;for(;s--;)o=o.B;return this.V(o),this.i}};e.HashContainer=r}),Al=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=Is(),t=At(),l=class Ts extends i.HashContainerIterator{constructor(s,o,a,f){super(s,o,f),this.container=a}get pointer(){return this.o===this.h&&(0,t.throwIteratorAccessError)(),this.o.u}copy(){return new Ts(this.o,this.h,this.container,this.iteratorType)}},c=class extends i.HashContainer{constructor(r=[]){super();let s=this;r.forEach(function(o){s.insert(o)})}begin(){return new l(this.p,this.h,this)}end(){return new l(this.h,this.h,this)}rBegin(){return new l(this._,this.h,this,1)}rEnd(){return new l(this.h,this.h,this,1)}front(){return this.p.u}back(){return this._.u}insert(r,s){return this.M(r,void 0,s)}getElementByPos(r){if(r<0||r>this.i-1)throw new RangeError;let s=this.p;for(;r--;)s=s.B;return s.u}find(r,s){let o=this.I(r,s);return new l(o,this.h,this)}forEach(r){let s=0,o=this.p;for(;o!==this.h;)r(o.u,s++,this),o=o.B}[Symbol.iterator](){return function*(){let r=this.p;for(;r!==this.h;)yield r.u,r=r.B}.bind(this)()}},n=c;e.default=n}),Il=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),e.default=void 0;var i=Is(),t=c(As()),l=At();function c(o){return o&&o.t?o:{default:o}}var n=class ks extends i.HashContainerIterator{constructor(a,f,p,g){super(a,f,g),this.container=p}get pointer(){this.o===this.h&&(0,l.throwIteratorAccessError)();let a=this;return new Proxy([],{get(f,p){if(p==="0")return a.o.u;if(p==="1")return a.o.l},set(f,p,g){if(p!=="1")throw new TypeError("props must be 1");return a.o.l=g,!0}})}copy(){return new ks(this.o,this.h,this.container,this.iteratorType)}},r=class extends i.HashContainer{constructor(o=[]){super();let a=this;o.forEach(function(f){a.setElement(f[0],f[1])})}begin(){return new n(this.p,this.h,this)}end(){return new n(this.h,this.h,this)}rBegin(){return new n(this._,this.h,this,1)}rEnd(){return new n(this.h,this.h,this,1)}front(){if(this.i!==0)return[this.p.u,this.p.l]}back(){if(this.i!==0)return[this._.u,this._.l]}setElement(o,a,f){return this.M(o,a,f)}getElementByKey(o,a){if(a===void 0&&(a=(0,t.default)(o)),a){let p=o[this.HASH_TAG];return p!==void 0?this.H[p].l:void 0}let f=this.g[o];return f?f.l:void 0}getElementByPos(o){if(o<0||o>this.i-1)throw new RangeError;let a=this.p;for(;o--;)a=a.B;return[a.u,a.l]}find(o,a){let f=this.I(o,a);return new n(f,this.h,this)}forEach(o){let a=0,f=this.p;for(;f!==this.h;)o([f.u,f.l],a++,this),f=f.B}[Symbol.iterator](){return function*(){let o=this.p;for(;o!==this.h;)yield[o.u,o.l],o=o.B}.bind(this)()}},s=r;e.default=s}),Tl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"t",{value:!0}),Object.defineProperty(e,"Deque",{enumerable:!0,get:function(){return r.default}}),Object.defineProperty(e,"HashMap",{enumerable:!0,get:function(){return f.default}}),Object.defineProperty(e,"HashSet",{enumerable:!0,get:function(){return a.default}}),Object.defineProperty(e,"LinkList",{enumerable:!0,get:function(){return n.default}}),Object.defineProperty(e,"OrderedMap",{enumerable:!0,get:function(){return o.default}}),Object.defineProperty(e,"OrderedSet",{enumerable:!0,get:function(){return s.default}}),Object.defineProperty(e,"PriorityQueue",{enumerable:!0,get:function(){return l.default}}),Object.defineProperty(e,"Queue",{enumerable:!0,get:function(){return t.default}}),Object.defineProperty(e,"Stack",{enumerable:!0,get:function(){return i.default}}),Object.defineProperty(e,"Vector",{enumerable:!0,get:function(){return c.default}});var i=p(gl()),t=p(bl()),l=p(ml()),c=p(yl()),n=p(wl()),r=p(vl()),s=p(El()),o=p(Sl()),a=p(Al()),f=p(Il());function p(g){return g&&g.t?g:{default:g}}}),kl=be((e,i)=>{"use strict";he(),ce(),ue();var t=Tl().OrderedSet,l=_t()("number-allocator:trace"),c=_t()("number-allocator:error");function n(s,o){this.low=s,this.high=o}n.prototype.equals=function(s){return this.low===s.low&&this.high===s.high},n.prototype.compare=function(s){return this.low<s.low&&this.high<s.low?-1:s.low<this.low&&s.high<this.low?1:0};function r(s,o){if(!(this instanceof r))return new r(s,o);this.min=s,this.max=o,this.ss=new t([],(a,f)=>a.compare(f)),l("Create"),this.clear()}r.prototype.firstVacant=function(){return this.ss.size()===0?null:this.ss.front().low},r.prototype.alloc=function(){if(this.ss.size()===0)return l("alloc():empty"),null;let s=this.ss.begin(),o=s.pointer.low,a=s.pointer.high,f=o;return f+1<=a?this.ss.updateKeyByIterator(s,new n(o+1,a)):this.ss.eraseElementByPos(0),l("alloc():"+f),f},r.prototype.use=function(s){let o=new n(s,s),a=this.ss.lowerBound(o);if(!a.equals(this.ss.end())){let f=a.pointer.low,p=a.pointer.high;return a.pointer.equals(o)?(this.ss.eraseElementByIterator(a),l("use():"+s),!0):f>s?!1:f===s?(this.ss.updateKeyByIterator(a,new n(f+1,p)),l("use():"+s),!0):p===s?(this.ss.updateKeyByIterator(a,new n(f,p-1)),l("use():"+s),!0):(this.ss.updateKeyByIterator(a,new n(s+1,p)),this.ss.insert(new n(f,s-1)),l("use():"+s),!0)}return l("use():failed"),!1},r.prototype.free=function(s){if(s<this.min||s>this.max){c("free():"+s+" is out of range");return}let o=new n(s,s),a=this.ss.upperBound(o);if(a.equals(this.ss.end())){if(a.equals(this.ss.begin())){this.ss.insert(o);return}a.pre();let f=a.pointer.high;a.pointer.high+1===s?this.ss.updateKeyByIterator(a,new n(f,s)):this.ss.insert(o)}else if(a.equals(this.ss.begin()))if(s+1===a.pointer.low){let f=a.pointer.high;this.ss.updateKeyByIterator(a,new n(s,f))}else this.ss.insert(o);else{let f=a.pointer.low,p=a.pointer.high;a.pre();let g=a.pointer.low;a.pointer.high+1===s?s+1===f?(this.ss.eraseElementByIterator(a),this.ss.updateKeyByIterator(a,new n(g,p))):this.ss.updateKeyByIterator(a,new n(g,s)):s+1===f?(this.ss.eraseElementByIterator(a.next()),this.ss.insert(new n(s,p))):this.ss.insert(o)}l("free():"+s)},r.prototype.clear=function(){l("clear()"),this.ss.clear(),this.ss.insert(new n(this.min,this.max))},r.prototype.intervalCount=function(){return this.ss.size()},r.prototype.dump=function(){console.log("length:"+this.ss.size());for(let s of this.ss)console.log(s)},i.exports=r}),Rs=be((e,i)=>{he(),ce(),ue();var t=kl();i.exports.NumberAllocator=t}),Rl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=pl(),t=Rs(),l=class{constructor(c){c>0&&(this.aliasToTopic=new i.LRUCache({max:c}),this.topicToAlias={},this.numberAllocator=new t.NumberAllocator(1,c),this.max=c,this.length=0)}put(c,n){if(n===0||n>this.max)return!1;let r=this.aliasToTopic.get(n);return r&&delete this.topicToAlias[r],this.aliasToTopic.set(n,c),this.topicToAlias[c]=n,this.numberAllocator.use(n),this.length=this.aliasToTopic.size,!0}getTopicByAlias(c){return this.aliasToTopic.get(c)}getAliasByTopic(c){let n=this.topicToAlias[c];return typeof n<"u"&&this.aliasToTopic.get(n),n}clear(){this.aliasToTopic.clear(),this.topicToAlias={},this.numberAllocator.clear(),this.length=0}getLruAlias(){return this.numberAllocator.firstVacant()||[...this.aliasToTopic.keys()][this.aliasToTopic.size-1]}};e.default=l}),Ol=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(e,"__esModule",{value:!0});var t=xr(),l=i(Rl()),c=Xt(),n=(r,s)=>{r.log("_handleConnack");let{options:o}=r,a=o.protocolVersion===5?s.reasonCode:s.returnCode;if(clearTimeout(r.connackTimer),delete r.topicAliasSend,s.properties){if(s.properties.topicAliasMaximum){if(s.properties.topicAliasMaximum>65535){r.emit("error",new Error("topicAliasMaximum from broker is out of range"));return}s.properties.topicAliasMaximum>0&&(r.topicAliasSend=new l.default(s.properties.topicAliasMaximum))}s.properties.serverKeepAlive&&o.keepalive&&(o.keepalive=s.properties.serverKeepAlive),s.properties.maximumPacketSize&&(o.properties||(o.properties={}),o.properties.maximumPacketSize=s.properties.maximumPacketSize)}if(a===0)r.reconnecting=!1,r._onConnect(s);else if(a>0){let f=new c.ErrorWithReasonCode(`Connection refused: ${t.ReasonCodes[a]}`,a);r.emit("error",f)}};e.default=n}),Cl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=(t,l,c)=>{t.log("handling pubrel packet");let n=typeof c<"u"?c:t.noop,{messageId:r}=l,s={cmd:"pubcomp",messageId:r};t.incomingStore.get(l,(o,a)=>{o?t._sendPacket(s,n):(t.emit("message",a.topic,a.payload,a),t.handleMessage(a,f=>{if(f)return n(f);t.incomingStore.del(a,t.noop),t._sendPacket(s,n)}))})};e.default=i}),Pl=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(e,"__esModule",{value:!0});var t=i(cl()),l=i(dl()),c=i(Ol()),n=i(xr()),r=i(Cl()),s=(o,a,f)=>{let{options:p}=o;if(p.protocolVersion===5&&p.properties&&p.properties.maximumPacketSize&&p.properties.maximumPacketSize<a.length)return o.emit("error",new Error(`exceeding packets size ${a.cmd}`)),o.end({reasonCode:149,properties:{reasonString:"Maximum packet size was exceeded"}}),o;switch(o.log("_handlePacket :: emitting packetreceive"),o.emit("packetreceive",a),a.cmd){case"publish":(0,t.default)(o,a,f);break;case"puback":case"pubrec":case"pubcomp":case"suback":case"unsuback":o.reschedulePing(),(0,n.default)(o,a),f();break;case"pubrel":o.reschedulePing(),(0,r.default)(o,a,f);break;case"connack":(0,c.default)(o,a),f();break;case"auth":o.reschedulePing(),(0,l.default)(o,a),f();break;case"pingresp":o.log("_handlePacket :: received pingresp"),o.reschedulePing(!0),f();break;case"disconnect":o.emit("disconnect",a),f();break;default:o.log("_handlePacket :: unknown command"),f();break}};e.default=s}),Bl=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__importDefault||function(n){return n&&n.__esModule?n:{default:n}};Object.defineProperty(e,"__esModule",{value:!0}),e.TypedEventEmitter=void 0;var t=i((Zt(),xe(zt))),l=Xt(),c=class{};e.TypedEventEmitter=c,(0,l.applyMixin)(c,t.default)}),Mr=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0}),e.isReactNativeBrowser=e.isWebWorker=void 0;var i=()=>{var n;return typeof window<"u"?typeof navigator<"u"&&((n=navigator.userAgent)===null||n===void 0?void 0:n.toLowerCase().indexOf(" electron/"))>-1&&Ce!=null&&Ce.versions?!Object.prototype.hasOwnProperty.call(Ce.versions,"electron"):typeof window.document<"u":!1},t=()=>{var n,r;return!!(typeof self=="object"&&!((r=(n=self==null?void 0:self.constructor)===null||n===void 0?void 0:n.name)===null||r===void 0)&&r.includes("WorkerGlobalScope"))},l=()=>typeof navigator<"u"&&navigator.product==="ReactNative",c=i()||t()||l();e.isWebWorker=t(),e.isReactNativeBrowser=l(),e.default=c}),xl=be((e,i)=>{he(),ce(),ue(),(function(t,l){typeof e=="object"&&typeof i<"u"?l(e):typeof define=="function"&&define.amd?define(["exports"],l):(t=typeof globalThis<"u"?globalThis:t||self,l(t.fastUniqueNumbers={}))})(e,function(t){"use strict";var l=function(b){return function(m){var y=b(m);return m.add(y),y}},c=function(b){return function(m,y){return b.set(m,y),y}},n=Number.MAX_SAFE_INTEGER===void 0?9007199254740991:Number.MAX_SAFE_INTEGER,r=536870912,s=r*2,o=function(b,m){return function(y){var T=m.get(y),B=T===void 0?y.size:T<s?T+1:0;if(!y.has(B))return b(y,B);if(y.size<r){for(;y.has(B);)B=Math.floor(Math.random()*s);return b(y,B)}if(y.size>n)throw new Error("Congratulations, you created a collection of unique numbers which uses all available integers!");for(;y.has(B);)B=Math.floor(Math.random()*n);return b(y,B)}},a=new WeakMap,f=c(a),p=o(f,a),g=l(p);t.addUniqueNumber=g,t.generateUniqueNumber=p})}),Ml=be((e,i)=>{he(),ce(),ue(),(function(t,l){typeof e=="object"&&typeof i<"u"?l(e,xl()):typeof define=="function"&&define.amd?define(["exports","fast-unique-numbers"],l):(t=typeof globalThis<"u"?globalThis:t||self,l(t.workerTimersBroker={},t.fastUniqueNumbers))})(e,function(t,l){"use strict";var c=function(s){return s.method!==void 0&&s.method==="call"},n=function(s){return s.error===null&&typeof s.id=="number"},r=function(s){var o=new Map([[0,function(){}]]),a=new Map([[0,function(){}]]),f=new Map,p=new Worker(s);p.addEventListener("message",function(T){var B=T.data;if(c(B)){var k=B.params,v=k.timerId,M=k.timerType;if(M==="interval"){var $=o.get(v);if(typeof $=="number"){var I=f.get($);if(I===void 0||I.timerId!==v||I.timerType!==M)throw new Error("The timer is in an undefined state.")}else if(typeof $<"u")$();else throw new Error("The timer is in an undefined state.")}else if(M==="timeout"){var R=a.get(v);if(typeof R=="number"){var x=f.get(R);if(x===void 0||x.timerId!==v||x.timerType!==M)throw new Error("The timer is in an undefined state.")}else if(typeof R<"u")R(),a.delete(v);else throw new Error("The timer is in an undefined state.")}}else if(n(B)){var V=B.id,z=f.get(V);if(z===void 0)throw new Error("The timer is in an undefined state.");var re=z.timerId,A=z.timerType;f.delete(V),A==="interval"?o.delete(re):a.delete(re)}else{var H=B.error.message;throw new Error(H)}});var g=function(T){var B=l.generateUniqueNumber(f);f.set(B,{timerId:T,timerType:"interval"}),o.set(T,B),p.postMessage({id:B,method:"clear",params:{timerId:T,timerType:"interval"}})},b=function(T){var B=l.generateUniqueNumber(f);f.set(B,{timerId:T,timerType:"timeout"}),a.set(T,B),p.postMessage({id:B,method:"clear",params:{timerId:T,timerType:"timeout"}})},m=function(T){var B=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,k=l.generateUniqueNumber(o);return o.set(k,function(){T(),typeof o.get(k)=="function"&&p.postMessage({id:null,method:"set",params:{delay:B,now:performance.now(),timerId:k,timerType:"interval"}})}),p.postMessage({id:null,method:"set",params:{delay:B,now:performance.now(),timerId:k,timerType:"interval"}}),k},y=function(T){var B=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,k=l.generateUniqueNumber(a);return a.set(k,T),p.postMessage({id:null,method:"set",params:{delay:B,now:performance.now(),timerId:k,timerType:"timeout"}}),k};return{clearInterval:g,clearTimeout:b,setInterval:m,setTimeout:y}};t.load=r})}),Ul=be((e,i)=>{he(),ce(),ue(),(function(t,l){typeof e=="object"&&typeof i<"u"?l(e,Ml()):typeof define=="function"&&define.amd?define(["exports","worker-timers-broker"],l):(t=typeof globalThis<"u"?globalThis:t||self,l(t.workerTimers={},t.workerTimersBroker))})(e,function(t,l){"use strict";var c=function(p,g){var b=null;return function(){if(b!==null)return b;var m=new Blob([g],{type:"application/javascript; charset=utf-8"}),y=URL.createObjectURL(m);return b=p(y),setTimeout(function(){return URL.revokeObjectURL(y)}),b}},n=`(()=>{var e={472:(e,t,r)=>{var o,i;void 0===(i="function"==typeof(o=function(){"use strict";var e=new Map,t=new Map,r=function(t){var r=e.get(t);if(void 0===r)throw new Error('There is no interval scheduled with the given id "'.concat(t,'".'));clearTimeout(r),e.delete(t)},o=function(e){var r=t.get(e);if(void 0===r)throw new Error('There is no timeout scheduled with the given id "'.concat(e,'".'));clearTimeout(r),t.delete(e)},i=function(e,t){var r,o=performance.now();return{expected:o+(r=e-Math.max(0,o-t)),remainingDelay:r}},n=function e(t,r,o,i){var n=performance.now();n>o?postMessage({id:null,method:"call",params:{timerId:r,timerType:i}}):t.set(r,setTimeout(e,o-n,t,r,o,i))},a=function(t,r,o){var a=i(t,o),s=a.expected,d=a.remainingDelay;e.set(r,setTimeout(n,d,e,r,s,"interval"))},s=function(e,r,o){var a=i(e,o),s=a.expected,d=a.remainingDelay;t.set(r,setTimeout(n,d,t,r,s,"timeout"))};addEventListener("message",(function(e){var t=e.data;try{if("clear"===t.method){var i=t.id,n=t.params,d=n.timerId,c=n.timerType;if("interval"===c)r(d),postMessage({error:null,id:i});else{if("timeout"!==c)throw new Error('The given type "'.concat(c,'" is not supported'));o(d),postMessage({error:null,id:i})}}else{if("set"!==t.method)throw new Error('The given method "'.concat(t.method,'" is not supported'));var u=t.params,l=u.delay,p=u.now,m=u.timerId,v=u.timerType;if("interval"===v)a(l,m,p);else{if("timeout"!==v)throw new Error('The given type "'.concat(v,'" is not supported'));s(l,m,p)}}}catch(e){postMessage({error:{message:e.message},id:t.id,result:null})}}))})?o.call(t,r,t,e):o)||(e.exports=i)}},t={};function r(o){var i=t[o];if(void 0!==i)return i.exports;var n=t[o]={exports:{}};return e[o](n,n.exports,r),n.exports}r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},r.d=(e,t)=>{for(var o in t)r.o(t,o)&&!r.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),(()=>{"use strict";r(472)})()})();`,r=c(l.load,n),s=function(p){return r().clearInterval(p)},o=function(p){return r().clearTimeout(p)},a=function(){var p;return(p=r()).setInterval.apply(p,arguments)},f=function(){var p;return(p=r()).setTimeout.apply(p,arguments)};t.clearInterval=s,t.clearTimeout=o,t.setInterval=a,t.setTimeout=f})}),Ll=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__createBinding||(Object.create?function(a,f,p,g){g===void 0&&(g=p);var b=Object.getOwnPropertyDescriptor(f,p);(!b||("get"in b?!f.__esModule:b.writable||b.configurable))&&(b={enumerable:!0,get:function(){return f[p]}}),Object.defineProperty(a,g,b)}:function(a,f,p,g){g===void 0&&(g=p),a[g]=f[p]}),t=e&&e.__setModuleDefault||(Object.create?function(a,f){Object.defineProperty(a,"default",{enumerable:!0,value:f})}:function(a,f){a.default=f}),l=e&&e.__importStar||function(a){if(a&&a.__esModule)return a;var f={};if(a!=null)for(var p in a)p!=="default"&&Object.prototype.hasOwnProperty.call(a,p)&&i(f,a,p);return t(f,a),f};Object.defineProperty(e,"__esModule",{value:!0});var c=l(Mr()),n=Ul(),r={set:n.setInterval,clear:n.clearInterval},s={set:(a,f)=>setInterval(a,f),clear:a=>clearInterval(a)},o=a=>{switch(a){case"native":return s;case"worker":return r;default:return c.default&&!c.isWebWorker&&!c.isReactNativeBrowser?r:s}};e.default=o}),Os=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__importDefault||function(c){return c&&c.__esModule?c:{default:c}};Object.defineProperty(e,"__esModule",{value:!0});var t=i(Ll()),l=class{get keepaliveTimeoutTimestamp(){return this._keepaliveTimeoutTimestamp}get intervalEvery(){return this._intervalEvery}get keepalive(){return this._keepalive}constructor(c,n){this.destroyed=!1,this.client=c,this.timer=typeof n=="object"&&"set"in n&&"clear"in n?n:(0,t.default)(n),this.setKeepalive(c.options.keepalive)}clear(){this.timerId&&(this.timer.clear(this.timerId),this.timerId=null)}setKeepalive(c){if(c*=1e3,isNaN(c)||c<=0||c>2147483647)throw new Error(`Keepalive value must be an integer between 0 and 2147483647. Provided value is ${c}`);this._keepalive=c,this.reschedule(),this.client.log(`KeepaliveManager: set keepalive to ${c}ms`)}destroy(){this.clear(),this.destroyed=!0}reschedule(){if(this.destroyed)return;this.clear(),this.counter=0;let c=Math.ceil(this._keepalive*1.5);this._keepaliveTimeoutTimestamp=Date.now()+c,this._intervalEvery=Math.ceil(this._keepalive/2),this.timerId=this.timer.set(()=>{this.destroyed||(this.counter+=1,this.counter===2?this.client.sendPing():this.counter>2&&this.client.onKeepaliveTimeout())},this._intervalEvery)}};e.default=l}),un=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__createBinding||(Object.create?function($,I,R,x){x===void 0&&(x=R);var V=Object.getOwnPropertyDescriptor(I,R);(!V||("get"in V?!I.__esModule:V.writable||V.configurable))&&(V={enumerable:!0,get:function(){return I[R]}}),Object.defineProperty($,x,V)}:function($,I,R,x){x===void 0&&(x=R),$[x]=I[R]}),t=e&&e.__setModuleDefault||(Object.create?function($,I){Object.defineProperty($,"default",{enumerable:!0,value:I})}:function($,I){$.default=I}),l=e&&e.__importStar||function($){if($&&$.__esModule)return $;var I={};if($!=null)for(var R in $)R!=="default"&&Object.prototype.hasOwnProperty.call($,R)&&i(I,$,R);return t(I,$),I},c=e&&e.__importDefault||function($){return $&&$.__esModule?$:{default:$}};Object.defineProperty(e,"__esModule",{value:!0});var n=c(Ia()),r=c(al()),s=c(fs()),o=Kt(),a=c(hl()),f=l(ul()),p=c(_t()),g=c(ds()),b=c(Pl()),m=Xt(),y=Bl(),T=c(Os()),B=l(Mr()),k=globalThis.setImmediate||((...$)=>{let I=$.shift();(0,m.nextTick)(()=>{I(...$)})}),v={keepalive:60,reschedulePings:!0,protocolId:"MQTT",protocolVersion:4,reconnectPeriod:1e3,connectTimeout:30*1e3,clean:!0,resubscribe:!0,writeCache:!0,timerVariant:"auto"},M=class cn extends y.TypedEventEmitter{static defaultId(){return`mqttjs_${Math.random().toString(16).substr(2,8)}`}constructor(I,R){super(),this.options=R||{};for(let x in v)typeof this.options[x]>"u"?this.options[x]=v[x]:this.options[x]=R[x];this.log=this.options.log||(0,p.default)("mqttjs:client"),this.noop=this._noop.bind(this),this.log("MqttClient :: version:",cn.VERSION),B.isWebWorker?this.log("MqttClient :: environment","webworker"):this.log("MqttClient :: environment",B.default?"browser":"node"),this.log("MqttClient :: options.protocol",R.protocol),this.log("MqttClient :: options.protocolVersion",R.protocolVersion),this.log("MqttClient :: options.username",R.username),this.log("MqttClient :: options.keepalive",R.keepalive),this.log("MqttClient :: options.reconnectPeriod",R.reconnectPeriod),this.log("MqttClient :: options.rejectUnauthorized",R.rejectUnauthorized),this.log("MqttClient :: options.properties.topicAliasMaximum",R.properties?R.properties.topicAliasMaximum:void 0),this.options.clientId=typeof R.clientId=="string"?R.clientId:cn.defaultId(),this.log("MqttClient :: clientId",this.options.clientId),this.options.customHandleAcks=R.protocolVersion===5&&R.customHandleAcks?R.customHandleAcks:(...x)=>{x[3](null,0)},this.options.writeCache||(r.default.writeToStream.cacheNumbers=!1),this.streamBuilder=I,this.messageIdProvider=typeof this.options.messageIdProvider>"u"?new s.default:this.options.messageIdProvider,this.outgoingStore=R.outgoingStore||new g.default,this.incomingStore=R.incomingStore||new g.default,this.queueQoSZero=R.queueQoSZero===void 0?!0:R.queueQoSZero,this._resubscribeTopics={},this.messageIdToTopic={},this.keepaliveManager=null,this.connected=!1,this.disconnecting=!1,this.reconnecting=!1,this.queue=[],this.connackTimer=null,this.reconnectTimer=null,this._storeProcessing=!1,this._packetIdsDuringStoreProcessing={},this._storeProcessingQueue=[],this.outgoing={},this._firstConnection=!0,R.properties&&R.properties.topicAliasMaximum>0&&(R.properties.topicAliasMaximum>65535?this.log("MqttClient :: options.properties.topicAliasMaximum is out of range"):this.topicAliasRecv=new n.default(R.properties.topicAliasMaximum)),this.on("connect",()=>{let{queue:x}=this,V=()=>{let z=x.shift();this.log("deliver :: entry %o",z);let re=null;if(!z){this._resubscribe();return}re=z.packet,this.log("deliver :: call _sendPacket for %o",re);let A=!0;re.messageId&&re.messageId!==0&&(this.messageIdProvider.register(re.messageId)||(A=!1)),A?this._sendPacket(re,H=>{z.cb&&z.cb(H),V()}):(this.log("messageId: %d has already used. The message is skipped and removed.",re.messageId),V())};this.log("connect :: sending queued packets"),V()}),this.on("close",()=>{this.log("close :: connected set to `false`"),this.connected=!1,this.log("close :: clearing connackTimer"),clearTimeout(this.connackTimer),this._destroyKeepaliveManager(),this.topicAliasRecv&&this.topicAliasRecv.clear(),this.log("close :: calling _setupReconnect"),this._setupReconnect()}),this.options.manualConnect||(this.log("MqttClient :: setting up stream"),this.connect())}handleAuth(I,R){R()}handleMessage(I,R){R()}_nextId(){return this.messageIdProvider.allocate()}getLastMessageId(){return this.messageIdProvider.getLastAllocated()}connect(){var I;let R=new o.Writable,x=r.default.parser(this.options),V=null,z=[];this.log("connect :: calling method to clear reconnect"),this._clearReconnect(),this.disconnected&&!this.reconnecting&&(this.incomingStore=this.options.incomingStore||new g.default,this.outgoingStore=this.options.outgoingStore||new g.default,this.disconnecting=!1,this.disconnected=!1),this.log("connect :: using streamBuilder provided to client to create stream"),this.stream=this.streamBuilder(this),x.on("packet",Q=>{this.log("parser :: on packet push to packets array."),z.push(Q)});let re=()=>{this.log("work :: getting next packet in queue");let Q=z.shift();if(Q)this.log("work :: packet pulled from queue"),(0,b.default)(this,Q,A);else{this.log("work :: no packets in queue");let fe=V;V=null,this.log("work :: done flag is %s",!!fe),fe&&fe()}},A=()=>{if(z.length)(0,m.nextTick)(re);else{let Q=V;V=null,Q()}};R._write=(Q,fe,ae)=>{V=ae,this.log("writable stream :: parsing buffer"),x.parse(Q),re()};let H=Q=>{this.log("streamErrorHandler :: error",Q.message),Q.code?(this.log("streamErrorHandler :: emitting error"),this.emit("error",Q)):this.noop(Q)};this.log("connect :: pipe stream to writable stream"),this.stream.pipe(R),this.stream.on("error",H),this.stream.on("close",()=>{this.log("(%s)stream :: on close",this.options.clientId),this._flushVolatile(),this.log("stream: emit close to MqttClient"),this.emit("close")}),this.log("connect: sending packet `connect`");let ee={cmd:"connect",protocolId:this.options.protocolId,protocolVersion:this.options.protocolVersion,clean:this.options.clean,clientId:this.options.clientId,keepalive:this.options.keepalive,username:this.options.username,password:this.options.password,properties:this.options.properties};if(this.options.will&&(ee.will=Object.assign(Object.assign({},this.options.will),{payload:(I=this.options.will)===null||I===void 0?void 0:I.payload})),this.topicAliasRecv&&(ee.properties||(ee.properties={}),this.topicAliasRecv&&(ee.properties.topicAliasMaximum=this.topicAliasRecv.max)),this._writePacket(ee),x.on("error",this.emit.bind(this,"error")),this.options.properties){if(!this.options.properties.authenticationMethod&&this.options.properties.authenticationData)return this.end(()=>this.emit("error",new Error("Packet has no Authentication Method"))),this;if(this.options.properties.authenticationMethod&&this.options.authPacket&&typeof this.options.authPacket=="object"){let Q=Object.assign({cmd:"auth",reasonCode:0},this.options.authPacket);this._writePacket(Q)}}return this.stream.setMaxListeners(1e3),clearTimeout(this.connackTimer),this.connackTimer=setTimeout(()=>{this.log("!!connectTimeout hit!! Calling _cleanUp with force `true`"),this.emit("error",new Error("connack timeout")),this._cleanUp(!0)},this.options.connectTimeout),this}publish(I,R,x,V){this.log("publish :: message `%s` to topic `%s`",R,I);let{options:z}=this;typeof x=="function"&&(V=x,x=null),x=x||{},x=Object.assign(Object.assign({},{qos:0,retain:!1,dup:!1}),x);let{qos:re,retain:A,dup:H,properties:ee,cbStorePut:Q}=x;if(this._checkDisconnecting(V))return this;let fe=()=>{let ae=0;if((re===1||re===2)&&(ae=this._nextId(),ae===null))return this.log("No messageId left"),!1;let q={cmd:"publish",topic:I,payload:R,qos:re,retain:A,messageId:ae,dup:H};switch(z.protocolVersion===5&&(q.properties=ee),this.log("publish :: qos",re),re){case 1:case 2:this.outgoing[q.messageId]={volatile:!1,cb:V||this.noop},this.log("MqttClient:publish: packet cmd: %s",q.cmd),this._sendPacket(q,void 0,Q);break;default:this.log("MqttClient:publish: packet cmd: %s",q.cmd),this._sendPacket(q,V,Q);break}return!0};return(this._storeProcessing||this._storeProcessingQueue.length>0||!fe())&&this._storeProcessingQueue.push({invoke:fe,cbStorePut:x.cbStorePut,callback:V}),this}publishAsync(I,R,x){return new Promise((V,z)=>{this.publish(I,R,x,(re,A)=>{re?z(re):V(A)})})}subscribe(I,R,x){let V=this.options.protocolVersion;typeof R=="function"&&(x=R),x=x||this.noop;let z=!1,re=[];typeof I=="string"?(I=[I],re=I):Array.isArray(I)?re=I:typeof I=="object"&&(z=I.resubscribe,delete I.resubscribe,re=Object.keys(I));let A=f.validateTopics(re);if(A!==null)return k(x,new Error(`Invalid topic ${A}`)),this;if(this._checkDisconnecting(x))return this.log("subscribe: discconecting true"),this;let H={qos:0};V===5&&(H.nl=!1,H.rap=!1,H.rh=0),R=Object.assign(Object.assign({},H),R);let ee=R.properties,Q=[],fe=(q,me)=>{if(me=me||R,!Object.prototype.hasOwnProperty.call(this._resubscribeTopics,q)||this._resubscribeTopics[q].qos<me.qos||z){let ie={topic:q,qos:me.qos};V===5&&(ie.nl=me.nl,ie.rap=me.rap,ie.rh=me.rh,ie.properties=ee),this.log("subscribe: pushing topic `%s` and qos `%s` to subs list",ie.topic,ie.qos),Q.push(ie)}};if(Array.isArray(I)?I.forEach(q=>{this.log("subscribe: array topic %s",q),fe(q)}):Object.keys(I).forEach(q=>{this.log("subscribe: object topic %s, %o",q,I[q]),fe(q,I[q])}),!Q.length)return x(null,[]),this;let ae=()=>{let q=this._nextId();if(q===null)return this.log("No messageId left"),!1;let me={cmd:"subscribe",subscriptions:Q,messageId:q};if(ee&&(me.properties=ee),this.options.resubscribe){this.log("subscribe :: resubscribe true");let ie=[];Q.forEach(we=>{if(this.options.reconnectPeriod>0){let E={qos:we.qos};V===5&&(E.nl=we.nl||!1,E.rap=we.rap||!1,E.rh=we.rh||0,E.properties=we.properties),this._resubscribeTopics[we.topic]=E,ie.push(we.topic)}}),this.messageIdToTopic[me.messageId]=ie}return this.outgoing[me.messageId]={volatile:!0,cb(ie,we){if(!ie){let{granted:E}=we;for(let U=0;U<E.length;U+=1)Q[U].qos=E[U]}x(ie,Q,we)}},this.log("subscribe :: call _sendPacket"),this._sendPacket(me),!0};return(this._storeProcessing||this._storeProcessingQueue.length>0||!ae())&&this._storeProcessingQueue.push({invoke:ae,callback:x}),this}subscribeAsync(I,R){return new Promise((x,V)=>{this.subscribe(I,R,(z,re)=>{z?V(z):x(re)})})}unsubscribe(I,R,x){typeof I=="string"&&(I=[I]),typeof R=="function"&&(x=R),x=x||this.noop;let V=f.validateTopics(I);if(V!==null)return k(x,new Error(`Invalid topic ${V}`)),this;if(this._checkDisconnecting(x))return this;let z=()=>{let re=this._nextId();if(re===null)return this.log("No messageId left"),!1;let A={cmd:"unsubscribe",messageId:re,unsubscriptions:[]};return typeof I=="string"?A.unsubscriptions=[I]:Array.isArray(I)&&(A.unsubscriptions=I),this.options.resubscribe&&A.unsubscriptions.forEach(H=>{delete this._resubscribeTopics[H]}),typeof R=="object"&&R.properties&&(A.properties=R.properties),this.outgoing[A.messageId]={volatile:!0,cb:x},this.log("unsubscribe: call _sendPacket"),this._sendPacket(A),!0};return(this._storeProcessing||this._storeProcessingQueue.length>0||!z())&&this._storeProcessingQueue.push({invoke:z,callback:x}),this}unsubscribeAsync(I,R){return new Promise((x,V)=>{this.unsubscribe(I,R,(z,re)=>{z?V(z):x(re)})})}end(I,R,x){this.log("end :: (%s)",this.options.clientId),(I==null||typeof I!="boolean")&&(x=x||R,R=I,I=!1),typeof R!="object"&&(x=x||R,R=null),this.log("end :: cb? %s",!!x),(!x||typeof x!="function")&&(x=this.noop);let V=()=>{this.log("end :: closeStores: closing incoming and outgoing stores"),this.disconnected=!0,this.incomingStore.close(re=>{this.outgoingStore.close(A=>{if(this.log("end :: closeStores: emitting end"),this.emit("end"),x){let H=re||A;this.log("end :: closeStores: invoking callback with args"),x(H)}})}),this._deferredReconnect?this._deferredReconnect():(this.options.reconnectPeriod===0||this.options.manualConnect)&&(this.disconnecting=!1)},z=()=>{this.log("end :: (%s) :: finish :: calling _cleanUp with force %s",this.options.clientId,I),this._cleanUp(I,()=>{this.log("end :: finish :: calling process.nextTick on closeStores"),(0,m.nextTick)(V)},R)};return this.disconnecting?(x(),this):(this._clearReconnect(),this.disconnecting=!0,!I&&Object.keys(this.outgoing).length>0?(this.log("end :: (%s) :: calling finish in 10ms once outgoing is empty",this.options.clientId),this.once("outgoingEmpty",setTimeout.bind(null,z,10))):(this.log("end :: (%s) :: immediately calling finish",this.options.clientId),z()),this)}endAsync(I,R){return new Promise((x,V)=>{this.end(I,R,z=>{z?V(z):x()})})}removeOutgoingMessage(I){if(this.outgoing[I]){let{cb:R}=this.outgoing[I];this._removeOutgoingAndStoreMessage(I,()=>{R(new Error("Message removed"))})}return this}reconnect(I){this.log("client reconnect");let R=()=>{I?(this.options.incomingStore=I.incomingStore,this.options.outgoingStore=I.outgoingStore):(this.options.incomingStore=null,this.options.outgoingStore=null),this.incomingStore=this.options.incomingStore||new g.default,this.outgoingStore=this.options.outgoingStore||new g.default,this.disconnecting=!1,this.disconnected=!1,this._deferredReconnect=null,this._reconnect()};return this.disconnecting&&!this.disconnected?this._deferredReconnect=R:R(),this}_flushVolatile(){this.outgoing&&(this.log("_flushVolatile :: deleting volatile messages from the queue and setting their callbacks as error function"),Object.keys(this.outgoing).forEach(I=>{this.outgoing[I].volatile&&typeof this.outgoing[I].cb=="function"&&(this.outgoing[I].cb(new Error("Connection closed")),delete this.outgoing[I])}))}_flush(){this.outgoing&&(this.log("_flush: queue exists? %b",!!this.outgoing),Object.keys(this.outgoing).forEach(I=>{typeof this.outgoing[I].cb=="function"&&(this.outgoing[I].cb(new Error("Connection closed")),delete this.outgoing[I])}))}_removeTopicAliasAndRecoverTopicName(I){let R;I.properties&&(R=I.properties.topicAlias);let x=I.topic.toString();if(this.log("_removeTopicAliasAndRecoverTopicName :: alias %d, topic %o",R,x),x.length===0){if(typeof R>"u")return new Error("Unregistered Topic Alias");if(x=this.topicAliasSend.getTopicByAlias(R),typeof x>"u")return new Error("Unregistered Topic Alias");I.topic=x}R&&delete I.properties.topicAlias}_checkDisconnecting(I){return this.disconnecting&&(I&&I!==this.noop?I(new Error("client disconnecting")):this.emit("error",new Error("client disconnecting"))),this.disconnecting}_reconnect(){this.log("_reconnect: emitting reconnect to client"),this.emit("reconnect"),this.connected?(this.end(()=>{this.connect()}),this.log("client already connected. disconnecting first.")):(this.log("_reconnect: calling connect"),this.connect())}_setupReconnect(){!this.disconnecting&&!this.reconnectTimer&&this.options.reconnectPeriod>0?(this.reconnecting||(this.log("_setupReconnect :: emit `offline` state"),this.emit("offline"),this.log("_setupReconnect :: set `reconnecting` to `true`"),this.reconnecting=!0),this.log("_setupReconnect :: setting reconnectTimer for %d ms",this.options.reconnectPeriod),this.reconnectTimer=setInterval(()=>{this.log("reconnectTimer :: reconnect triggered!"),this._reconnect()},this.options.reconnectPeriod)):this.log("_setupReconnect :: doing nothing...")}_clearReconnect(){this.log("_clearReconnect : clearing reconnect timer"),this.reconnectTimer&&(clearInterval(this.reconnectTimer),this.reconnectTimer=null)}_cleanUp(I,R,x={}){if(R&&(this.log("_cleanUp :: done callback provided for on stream close"),this.stream.on("close",R)),this.log("_cleanUp :: forced? %s",I),I)this.options.reconnectPeriod===0&&this.options.clean&&this._flush(),this.log("_cleanUp :: (%s) :: destroying stream",this.options.clientId),this.stream.destroy();else{let V=Object.assign({cmd:"disconnect"},x);this.log("_cleanUp :: (%s) :: call _sendPacket with disconnect packet",this.options.clientId),this._sendPacket(V,()=>{this.log("_cleanUp :: (%s) :: destroying stream",this.options.clientId),k(()=>{this.stream.end(()=>{this.log("_cleanUp :: (%s) :: stream destroyed",this.options.clientId)})})})}!this.disconnecting&&!this.reconnecting&&(this.log("_cleanUp :: client not disconnecting/reconnecting. Clearing and resetting reconnect."),this._clearReconnect(),this._setupReconnect()),this._destroyKeepaliveManager(),R&&!this.connected&&(this.log("_cleanUp :: (%s) :: removing stream `done` callback `close` listener",this.options.clientId),this.stream.removeListener("close",R),R())}_storeAndSend(I,R,x){this.log("storeAndSend :: store packet with cmd %s to outgoingStore",I.cmd);let V=I,z;if(V.cmd==="publish"&&(V=(0,a.default)(I),z=this._removeTopicAliasAndRecoverTopicName(V),z))return R&&R(z);this.outgoingStore.put(V,re=>{if(re)return R&&R(re);x(),this._writePacket(I,R)})}_applyTopicAlias(I){if(this.options.protocolVersion===5&&I.cmd==="publish"){let R;I.properties&&(R=I.properties.topicAlias);let x=I.topic.toString();if(this.topicAliasSend)if(R){if(x.length!==0&&(this.log("applyTopicAlias :: register topic: %s - alias: %d",x,R),!this.topicAliasSend.put(x,R)))return this.log("applyTopicAlias :: error out of range. topic: %s - alias: %d",x,R),new Error("Sending Topic Alias out of range")}else x.length!==0&&(this.options.autoAssignTopicAlias?(R=this.topicAliasSend.getAliasByTopic(x),R?(I.topic="",I.properties=Object.assign(Object.assign({},I.properties),{topicAlias:R}),this.log("applyTopicAlias :: auto assign(use) topic: %s - alias: %d",x,R)):(R=this.topicAliasSend.getLruAlias(),this.topicAliasSend.put(x,R),I.properties=Object.assign(Object.assign({},I.properties),{topicAlias:R}),this.log("applyTopicAlias :: auto assign topic: %s - alias: %d",x,R))):this.options.autoUseTopicAlias&&(R=this.topicAliasSend.getAliasByTopic(x),R&&(I.topic="",I.properties=Object.assign(Object.assign({},I.properties),{topicAlias:R}),this.log("applyTopicAlias :: auto use topic: %s - alias: %d",x,R))));else if(R)return this.log("applyTopicAlias :: error out of range. topic: %s - alias: %d",x,R),new Error("Sending Topic Alias out of range")}}_noop(I){this.log("noop ::",I)}_writePacket(I,R){this.log("_writePacket :: packet: %O",I),this.log("_writePacket :: emitting `packetsend`"),this.emit("packetsend",I),this.log("_writePacket :: writing to stream");let x=r.default.writeToStream(I,this.stream,this.options);this.log("_writePacket :: writeToStream result %s",x),!x&&R&&R!==this.noop?(this.log("_writePacket :: handle events on `drain` once through callback."),this.stream.once("drain",R)):R&&(this.log("_writePacket :: invoking cb"),R())}_sendPacket(I,R,x,V){this.log("_sendPacket :: (%s) ::  start",this.options.clientId),x=x||this.noop,R=R||this.noop;let z=this._applyTopicAlias(I);if(z){R(z);return}if(!this.connected){if(I.cmd==="auth"){this._writePacket(I,R);return}this.log("_sendPacket :: client not connected. Storing packet offline."),this._storePacket(I,R,x);return}if(V){this._writePacket(I,R);return}switch(I.cmd){case"publish":break;case"pubrel":this._storeAndSend(I,R,x);return;default:this._writePacket(I,R);return}switch(I.qos){case 2:case 1:this._storeAndSend(I,R,x);break;default:this._writePacket(I,R);break}this.log("_sendPacket :: (%s) ::  end",this.options.clientId)}_storePacket(I,R,x){this.log("_storePacket :: packet: %o",I),this.log("_storePacket :: cb? %s",!!R),x=x||this.noop;let V=I;if(V.cmd==="publish"){V=(0,a.default)(I);let re=this._removeTopicAliasAndRecoverTopicName(V);if(re)return R&&R(re)}let z=V.qos||0;z===0&&this.queueQoSZero||V.cmd!=="publish"?this.queue.push({packet:V,cb:R}):z>0?(R=this.outgoing[V.messageId]?this.outgoing[V.messageId].cb:null,this.outgoingStore.put(V,re=>{if(re)return R&&R(re);x()})):R&&R(new Error("No connection to broker"))}_setupKeepaliveManager(){this.log("_setupKeepaliveManager :: keepalive %d (seconds)",this.options.keepalive),!this.keepaliveManager&&this.options.keepalive&&(this.keepaliveManager=new T.default(this,this.options.timerVariant))}_destroyKeepaliveManager(){this.keepaliveManager&&(this.log("_destroyKeepaliveManager :: destroying keepalive manager"),this.keepaliveManager.destroy(),this.keepaliveManager=null)}reschedulePing(I=!1){this.keepaliveManager&&this.options.keepalive&&(I||this.options.reschedulePings)&&this._reschedulePing()}_reschedulePing(){this.log("_reschedulePing :: rescheduling ping"),this.keepaliveManager.reschedule()}sendPing(){this.log("_sendPing :: sending pingreq"),this._sendPacket({cmd:"pingreq"})}onKeepaliveTimeout(){this.emit("error",new Error("Keepalive timeout")),this.log("onKeepaliveTimeout :: calling _cleanUp with force true"),this._cleanUp(!0)}_resubscribe(){this.log("_resubscribe");let I=Object.keys(this._resubscribeTopics);if(!this._firstConnection&&(this.options.clean||this.options.protocolVersion>=4&&!this.connackPacket.sessionPresent)&&I.length>0)if(this.options.resubscribe)if(this.options.protocolVersion===5){this.log("_resubscribe: protocolVersion 5");for(let R=0;R<I.length;R++){let x={};x[I[R]]=this._resubscribeTopics[I[R]],x.resubscribe=!0,this.subscribe(x,{properties:x[I[R]].properties})}}else this._resubscribeTopics.resubscribe=!0,this.subscribe(this._resubscribeTopics);else this._resubscribeTopics={};this._firstConnection=!1}_onConnect(I){if(this.disconnected){this.emit("connect",I);return}this.connackPacket=I,this.messageIdProvider.clear(),this._setupKeepaliveManager(),this.connected=!0;let R=()=>{let x=this.outgoingStore.createStream(),V=()=>{x.destroy(),x=null,this._flushStoreProcessingQueue(),z()},z=()=>{this._storeProcessing=!1,this._packetIdsDuringStoreProcessing={}};this.once("close",V),x.on("error",A=>{z(),this._flushStoreProcessingQueue(),this.removeListener("close",V),this.emit("error",A)});let re=()=>{if(!x)return;let A=x.read(1),H;if(!A){x.once("readable",re);return}if(this._storeProcessing=!0,this._packetIdsDuringStoreProcessing[A.messageId]){re();return}!this.disconnecting&&!this.reconnectTimer?(H=this.outgoing[A.messageId]?this.outgoing[A.messageId].cb:null,this.outgoing[A.messageId]={volatile:!1,cb(ee,Q){H&&H(ee,Q),re()}},this._packetIdsDuringStoreProcessing[A.messageId]=!0,this.messageIdProvider.register(A.messageId)?this._sendPacket(A,void 0,void 0,!0):this.log("messageId: %d has already used.",A.messageId)):x.destroy&&x.destroy()};x.on("end",()=>{let A=!0;for(let H in this._packetIdsDuringStoreProcessing)if(!this._packetIdsDuringStoreProcessing[H]){A=!1;break}this.removeListener("close",V),A?(z(),this._invokeAllStoreProcessingQueue(),this.emit("connect",I)):R()}),re()};R()}_invokeStoreProcessingQueue(){if(!this._storeProcessing&&this._storeProcessingQueue.length>0){let I=this._storeProcessingQueue[0];if(I&&I.invoke())return this._storeProcessingQueue.shift(),!0}return!1}_invokeAllStoreProcessingQueue(){for(;this._invokeStoreProcessingQueue(););}_flushStoreProcessingQueue(){for(let I of this._storeProcessingQueue)I.cbStorePut&&I.cbStorePut(new Error("Connection closed")),I.callback&&I.callback(new Error("Connection closed"));this._storeProcessingQueue.splice(0)}_removeOutgoingAndStoreMessage(I,R){delete this.outgoing[I],this.outgoingStore.del({messageId:I},(x,V)=>{R(x,V),this.messageIdProvider.deallocate(I),this._invokeStoreProcessingQueue()})}};M.VERSION=m.MQTTJS_VERSION,e.default=M}),Nl=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=Rs(),t=class{constructor(){this.numberAllocator=new i.NumberAllocator(1,65535)}allocate(){return this.lastId=this.numberAllocator.alloc(),this.lastId}getLastAllocated(){return this.lastId}register(l){return this.numberAllocator.use(l)}deallocate(l){this.numberAllocator.free(l)}clear(){this.numberAllocator.clear()}};e.default=t});function Ut(e){throw new RangeError(Ps[e])}function ro(e,i){let t=e.split("@"),l="";t.length>1&&(l=t[0]+"@",e=t[1]);let c=(function(n,r){let s=[],o=n.length;for(;o--;)s[o]=r(n[o]);return s})((e=e.replace(Cs,".")).split("."),i).join(".");return l+c}function io(e){let i=[],t=0,l=e.length;for(;t<l;){let c=e.charCodeAt(t++);if(c>=55296&&c<=56319&&t<l){let n=e.charCodeAt(t++);(64512&n)==56320?i.push(((1023&c)<<10)+(1023&n)+65536):(i.push(c),t--)}else i.push(c)}return i}var no,oo,Cs,Ps,it,cr,qr,Hr,Vr,zr,Ot,jl=Ye(()=>{he(),ce(),ue(),no=/^xn--/,oo=/[^\0-\x7E]/,Cs=/[\x2E\u3002\uFF0E\uFF61]/g,Ps={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},it=Math.floor,cr=String.fromCharCode,qr=function(e,i){return e+22+75*(e<26)-((i!=0)<<5)},Hr=function(e,i,t){let l=0;for(e=t?it(e/700):e>>1,e+=it(e/i);e>455;l+=36)e=it(e/35);return it(l+36*e/(e+38))},Vr=function(e){let i=[],t=e.length,l=0,c=128,n=72,r=e.lastIndexOf("-");r<0&&(r=0);for(let o=0;o<r;++o)e.charCodeAt(o)>=128&&Ut("not-basic"),i.push(e.charCodeAt(o));for(let o=r>0?r+1:0;o<t;){let a=l;for(let p=1,g=36;;g+=36){o>=t&&Ut("invalid-input");let b=(s=e.charCodeAt(o++))-48<10?s-22:s-65<26?s-65:s-97<26?s-97:36;(b>=36||b>it((2147483647-l)/p))&&Ut("overflow"),l+=b*p;let m=g<=n?1:g>=n+26?26:g-n;if(b<m)break;let y=36-m;p>it(2147483647/y)&&Ut("overflow"),p*=y}let f=i.length+1;n=Hr(l-a,f,a==0),it(l/f)>2147483647-c&&Ut("overflow"),c+=it(l/f),l%=f,i.splice(l++,0,c)}var s;return String.fromCodePoint(...i)},zr=function(e){let i=[],t=(e=io(e)).length,l=128,c=0,n=72;for(let o of e)o<128&&i.push(cr(o));let r=i.length,s=r;for(r&&i.push("-");s<t;){let o=2147483647;for(let f of e)f>=l&&f<o&&(o=f);let a=s+1;o-l>it((2147483647-c)/a)&&Ut("overflow"),c+=(o-l)*a,l=o;for(let f of e)if(f<l&&++c>2147483647&&Ut("overflow"),f==l){let p=c;for(let g=36;;g+=36){let b=g<=n?1:g>=n+26?26:g-n;if(p<b)break;let m=p-b,y=36-b;i.push(cr(qr(b+m%y,0))),p=it(m/y)}i.push(cr(qr(p,0))),n=Hr(c,a,s==r),c=0,++s}++c,++l}return i.join("")},Ot={version:"2.1.0",ucs2:{decode:io,encode:e=>String.fromCodePoint(...e)},decode:Vr,encode:zr,toASCII:function(e){return ro(e,function(i){return oo.test(i)?"xn--"+zr(i):i})},toUnicode:function(e){return ro(e,function(i){return no.test(i)?Vr(i.slice(4).toLowerCase()):i})}},Ot.decode,Ot.encode,Ot.toASCII,Ot.toUnicode,Ot.ucs2,Ot.version});function Dl(e,i){return Object.prototype.hasOwnProperty.call(e,i)}var so,Yt,ao,lt,Fl=Ye(()=>{he(),ce(),ue(),so=function(e,i,t,l){i=i||"&",t=t||"=";var c={};if(typeof e!="string"||e.length===0)return c;var n=/\+/g;e=e.split(i);var r=1e3;l&&typeof l.maxKeys=="number"&&(r=l.maxKeys);var s=e.length;r>0&&s>r&&(s=r);for(var o=0;o<s;++o){var a,f,p,g,b=e[o].replace(n,"%20"),m=b.indexOf(t);m>=0?(a=b.substr(0,m),f=b.substr(m+1)):(a=b,f=""),p=decodeURIComponent(a),g=decodeURIComponent(f),Dl(c,p)?Array.isArray(c[p])?c[p].push(g):c[p]=[c[p],g]:c[p]=g}return c},Yt=function(e){switch(typeof e){case"string":return e;case"boolean":return e?"true":"false";case"number":return isFinite(e)?e:"";default:return""}},ao=function(e,i,t,l){return i=i||"&",t=t||"=",e===null&&(e=void 0),typeof e=="object"?Object.keys(e).map(function(c){var n=encodeURIComponent(Yt(c))+t;return Array.isArray(e[c])?e[c].map(function(r){return n+encodeURIComponent(Yt(r))}).join(i):n+encodeURIComponent(Yt(e[c]))}).join(i):l?encodeURIComponent(Yt(l))+t+encodeURIComponent(Yt(e)):""},lt={},lt.decode=lt.parse=so,lt.encode=lt.stringify=ao,lt.decode,lt.encode,lt.parse,lt.stringify});function fn(){throw new Error("setTimeout has not been defined")}function dn(){throw new Error("clearTimeout has not been defined")}function Bs(e){if(pt===setTimeout)return setTimeout(e,0);if((pt===fn||!pt)&&setTimeout)return pt=setTimeout,setTimeout(e,0);try{return pt(e,0)}catch(i){try{return pt.call(null,e,0)}catch(t){return pt.call(this||$t,e,0)}}}function Wl(){qt&&Ft&&(qt=!1,Ft.length?ut=Ft.concat(ut):lr=-1,ut.length&&xs())}function xs(){if(!qt){var e=Bs(Wl);qt=!0;for(var i=ut.length;i;){for(Ft=ut,ut=[];++lr<i;)Ft&&Ft[lr].run();lr=-1,i=ut.length}Ft=null,qt=!1,(function(t){if(gt===clearTimeout)return clearTimeout(t);if((gt===dn||!gt)&&clearTimeout)return gt=clearTimeout,clearTimeout(t);try{gt(t)}catch(l){try{return gt.call(null,t)}catch(c){return gt.call(this||$t,t)}}})(e)}}function lo(e,i){(this||$t).fun=e,(this||$t).array=i}function ct(){}var ho,pt,gt,$t,We,Ft,ut,qt,lr,Fe,$l=Ye(()=>{he(),ce(),ue(),$t=typeof globalThis<"u"?globalThis:typeof self<"u"?self:global,We=ho={},(function(){try{pt=typeof setTimeout=="function"?setTimeout:fn}catch(e){pt=fn}try{gt=typeof clearTimeout=="function"?clearTimeout:dn}catch(e){gt=dn}})(),ut=[],qt=!1,lr=-1,We.nextTick=function(e){var i=new Array(arguments.length-1);if(arguments.length>1)for(var t=1;t<arguments.length;t++)i[t-1]=arguments[t];ut.push(new lo(e,i)),ut.length!==1||qt||Bs(xs)},lo.prototype.run=function(){(this||$t).fun.apply(null,(this||$t).array)},We.title="browser",We.browser=!0,We.env={},We.argv=[],We.version="",We.versions={},We.on=ct,We.addListener=ct,We.once=ct,We.off=ct,We.removeListener=ct,We.removeAllListeners=ct,We.emit=ct,We.prependListener=ct,We.prependOnceListener=ct,We.listeners=function(e){return[]},We.binding=function(e){throw new Error("process.binding is not supported")},We.cwd=function(){return"/"},We.chdir=function(e){throw new Error("process.chdir is not supported")},We.umask=function(){return 0},Fe=ho,Fe.addListener,Fe.argv,Fe.binding,Fe.browser,Fe.chdir,Fe.cwd,Fe.emit,Fe.env,Fe.listeners,Fe.nextTick,Fe.off,Fe.on,Fe.once,Fe.prependListener,Fe.prependOnceListener,Fe.removeAllListeners,Fe.removeListener,Fe.title,Fe.umask,Fe.version,Fe.versions});function ql(){if(pn)return _r;pn=!0;var e=_r={},i,t;function l(){throw new Error("setTimeout has not been defined")}function c(){throw new Error("clearTimeout has not been defined")}(function(){try{typeof setTimeout=="function"?i=setTimeout:i=l}catch(y){i=l}try{typeof clearTimeout=="function"?t=clearTimeout:t=c}catch(y){t=c}})();function n(y){if(i===setTimeout)return setTimeout(y,0);if((i===l||!i)&&setTimeout)return i=setTimeout,setTimeout(y,0);try{return i(y,0)}catch(T){try{return i.call(null,y,0)}catch(B){return i.call(this||Nt,y,0)}}}function r(y){if(t===clearTimeout)return clearTimeout(y);if((t===c||!t)&&clearTimeout)return t=clearTimeout,clearTimeout(y);try{return t(y)}catch(T){try{return t.call(null,y)}catch(B){return t.call(this||Nt,y)}}}var s=[],o=!1,a,f=-1;function p(){!o||!a||(o=!1,a.length?s=a.concat(s):f=-1,s.length&&g())}function g(){if(!o){var y=n(p);o=!0;for(var T=s.length;T;){for(a=s,s=[];++f<T;)a&&a[f].run();f=-1,T=s.length}a=null,o=!1,r(y)}}e.nextTick=function(y){var T=new Array(arguments.length-1);if(arguments.length>1)for(var B=1;B<arguments.length;B++)T[B-1]=arguments[B];s.push(new b(y,T)),s.length===1&&!o&&n(g)};function b(y,T){(this||Nt).fun=y,(this||Nt).array=T}b.prototype.run=function(){(this||Nt).fun.apply(null,(this||Nt).array)},e.title="browser",e.browser=!0,e.env={},e.argv=[],e.version="",e.versions={};function m(){}return e.on=m,e.addListener=m,e.once=m,e.off=m,e.removeListener=m,e.removeAllListeners=m,e.emit=m,e.prependListener=m,e.prependOnceListener=m,e.listeners=function(y){return[]},e.binding=function(y){throw new Error("process.binding is not supported")},e.cwd=function(){return"/"},e.chdir=function(y){throw new Error("process.chdir is not supported")},e.umask=function(){return 0},_r}var _r,pn,Nt,Le,Ms=Ye(()=>{he(),ce(),ue(),_r={},pn=!1,Nt=typeof globalThis<"u"?globalThis:typeof self<"u"?self:global,Le=ql(),Le.platform="browser",Le.addListener,Le.argv,Le.binding,Le.browser,Le.chdir,Le.cwd,Le.emit,Le.env,Le.listeners,Le.nextTick,Le.off,Le.on,Le.once,Le.prependListener,Le.prependOnceListener,Le.removeAllListeners,Le.removeListener,Le.title,Le.umask,Le.version,Le.versions});function Hl(){if(gn)return Er;gn=!0;var e=Le;function i(n){if(typeof n!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(n))}function t(n,r){for(var s="",o=0,a=-1,f=0,p,g=0;g<=n.length;++g){if(g<n.length)p=n.charCodeAt(g);else{if(p===47)break;p=47}if(p===47){if(!(a===g-1||f===1))if(a!==g-1&&f===2){if(s.length<2||o!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var b=s.lastIndexOf("/");if(b!==s.length-1){b===-1?(s="",o=0):(s=s.slice(0,b),o=s.length-1-s.lastIndexOf("/")),a=g,f=0;continue}}else if(s.length===2||s.length===1){s="",o=0,a=g,f=0;continue}}r&&(s.length>0?s+="/..":s="..",o=2)}else s.length>0?s+="/"+n.slice(a+1,g):s=n.slice(a+1,g),o=g-a-1;a=g,f=0}else p===46&&f!==-1?++f:f=-1}return s}function l(n,r){var s=r.dir||r.root,o=r.base||(r.name||"")+(r.ext||"");return s?s===r.root?s+o:s+n+o:o}var c={resolve:function(){for(var n="",r=!1,s,o=arguments.length-1;o>=-1&&!r;o--){var a;o>=0?a=arguments[o]:(s===void 0&&(s=e.cwd()),a=s),i(a),a.length!==0&&(n=a+"/"+n,r=a.charCodeAt(0)===47)}return n=t(n,!r),r?n.length>0?"/"+n:"/":n.length>0?n:"."},normalize:function(n){if(i(n),n.length===0)return".";var r=n.charCodeAt(0)===47,s=n.charCodeAt(n.length-1)===47;return n=t(n,!r),n.length===0&&!r&&(n="."),n.length>0&&s&&(n+="/"),r?"/"+n:n},isAbsolute:function(n){return i(n),n.length>0&&n.charCodeAt(0)===47},join:function(){if(arguments.length===0)return".";for(var n,r=0;r<arguments.length;++r){var s=arguments[r];i(s),s.length>0&&(n===void 0?n=s:n+="/"+s)}return n===void 0?".":c.normalize(n)},relative:function(n,r){if(i(n),i(r),n===r||(n=c.resolve(n),r=c.resolve(r),n===r))return"";for(var s=1;s<n.length&&n.charCodeAt(s)===47;++s);for(var o=n.length,a=o-s,f=1;f<r.length&&r.charCodeAt(f)===47;++f);for(var p=r.length,g=p-f,b=a<g?a:g,m=-1,y=0;y<=b;++y){if(y===b){if(g>b){if(r.charCodeAt(f+y)===47)return r.slice(f+y+1);if(y===0)return r.slice(f+y)}else a>b&&(n.charCodeAt(s+y)===47?m=y:y===0&&(m=0));break}var T=n.charCodeAt(s+y),B=r.charCodeAt(f+y);if(T!==B)break;T===47&&(m=y)}var k="";for(y=s+m+1;y<=o;++y)(y===o||n.charCodeAt(y)===47)&&(k.length===0?k+="..":k+="/..");return k.length>0?k+r.slice(f+m):(f+=m,r.charCodeAt(f)===47&&++f,r.slice(f))},_makeLong:function(n){return n},dirname:function(n){if(i(n),n.length===0)return".";for(var r=n.charCodeAt(0),s=r===47,o=-1,a=!0,f=n.length-1;f>=1;--f)if(r=n.charCodeAt(f),r===47){if(!a){o=f;break}}else a=!1;return o===-1?s?"/":".":s&&o===1?"//":n.slice(0,o)},basename:function(n,r){if(r!==void 0&&typeof r!="string")throw new TypeError('"ext" argument must be a string');i(n);var s=0,o=-1,a=!0,f;if(r!==void 0&&r.length>0&&r.length<=n.length){if(r.length===n.length&&r===n)return"";var p=r.length-1,g=-1;for(f=n.length-1;f>=0;--f){var b=n.charCodeAt(f);if(b===47){if(!a){s=f+1;break}}else g===-1&&(a=!1,g=f+1),p>=0&&(b===r.charCodeAt(p)?--p===-1&&(o=f):(p=-1,o=g))}return s===o?o=g:o===-1&&(o=n.length),n.slice(s,o)}else{for(f=n.length-1;f>=0;--f)if(n.charCodeAt(f)===47){if(!a){s=f+1;break}}else o===-1&&(a=!1,o=f+1);return o===-1?"":n.slice(s,o)}},extname:function(n){i(n);for(var r=-1,s=0,o=-1,a=!0,f=0,p=n.length-1;p>=0;--p){var g=n.charCodeAt(p);if(g===47){if(!a){s=p+1;break}continue}o===-1&&(a=!1,o=p+1),g===46?r===-1?r=p:f!==1&&(f=1):r!==-1&&(f=-1)}return r===-1||o===-1||f===0||f===1&&r===o-1&&r===s+1?"":n.slice(r,o)},format:function(n){if(n===null||typeof n!="object")throw new TypeError('The "pathObject" argument must be of type Object. Received type '+typeof n);return l("/",n)},parse:function(n){i(n);var r={root:"",dir:"",base:"",ext:"",name:""};if(n.length===0)return r;var s=n.charCodeAt(0),o=s===47,a;o?(r.root="/",a=1):a=0;for(var f=-1,p=0,g=-1,b=!0,m=n.length-1,y=0;m>=a;--m){if(s=n.charCodeAt(m),s===47){if(!b){p=m+1;break}continue}g===-1&&(b=!1,g=m+1),s===46?f===-1?f=m:y!==1&&(y=1):f!==-1&&(y=-1)}return f===-1||g===-1||y===0||y===1&&f===g-1&&f===p+1?g!==-1&&(p===0&&o?r.base=r.name=n.slice(1,g):r.base=r.name=n.slice(p,g)):(p===0&&o?(r.name=n.slice(1,f),r.base=n.slice(1,g)):(r.name=n.slice(p,f),r.base=n.slice(p,g)),r.ext=n.slice(f,g)),p>0?r.dir=n.slice(0,p-1):o&&(r.dir="/"),r},sep:"/",delimiter:":",win32:null,posix:null};return c.posix=c,Er=c,Er}var Er,gn,bn,Vl=Ye(()=>{he(),ce(),ue(),Ms(),Er={},gn=!1,bn=Hl()}),Us={};Ht(Us,{URL:()=>Xs,Url:()=>Ys,default:()=>Pe,fileURLToPath:()=>Ls,format:()=>Qs,parse:()=>Zs,pathToFileURL:()=>Ns,resolve:()=>Gs,resolveObject:()=>Js});function rt(){this.protocol=null,this.slashes=null,this.auth=null,this.host=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.query=null,this.pathname=null,this.path=null,this.href=null}function ir(e,i,t){if(e&&ot.isObject(e)&&e instanceof rt)return e;var l=new rt;return l.parse(e,i,t),l}function zl(){if(mn)return Sr;mn=!0;var e=Fe;function i(n){if(typeof n!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(n))}function t(n,r){for(var s="",o=0,a=-1,f=0,p,g=0;g<=n.length;++g){if(g<n.length)p=n.charCodeAt(g);else{if(p===47)break;p=47}if(p===47){if(!(a===g-1||f===1))if(a!==g-1&&f===2){if(s.length<2||o!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var b=s.lastIndexOf("/");if(b!==s.length-1){b===-1?(s="",o=0):(s=s.slice(0,b),o=s.length-1-s.lastIndexOf("/")),a=g,f=0;continue}}else if(s.length===2||s.length===1){s="",o=0,a=g,f=0;continue}}r&&(s.length>0?s+="/..":s="..",o=2)}else s.length>0?s+="/"+n.slice(a+1,g):s=n.slice(a+1,g),o=g-a-1;a=g,f=0}else p===46&&f!==-1?++f:f=-1}return s}function l(n,r){var s=r.dir||r.root,o=r.base||(r.name||"")+(r.ext||"");return s?s===r.root?s+o:s+n+o:o}var c={resolve:function(){for(var n="",r=!1,s,o=arguments.length-1;o>=-1&&!r;o--){var a;o>=0?a=arguments[o]:(s===void 0&&(s=e.cwd()),a=s),i(a),a.length!==0&&(n=a+"/"+n,r=a.charCodeAt(0)===47)}return n=t(n,!r),r?n.length>0?"/"+n:"/":n.length>0?n:"."},normalize:function(n){if(i(n),n.length===0)return".";var r=n.charCodeAt(0)===47,s=n.charCodeAt(n.length-1)===47;return n=t(n,!r),n.length===0&&!r&&(n="."),n.length>0&&s&&(n+="/"),r?"/"+n:n},isAbsolute:function(n){return i(n),n.length>0&&n.charCodeAt(0)===47},join:function(){if(arguments.length===0)return".";for(var n,r=0;r<arguments.length;++r){var s=arguments[r];i(s),s.length>0&&(n===void 0?n=s:n+="/"+s)}return n===void 0?".":c.normalize(n)},relative:function(n,r){if(i(n),i(r),n===r||(n=c.resolve(n),r=c.resolve(r),n===r))return"";for(var s=1;s<n.length&&n.charCodeAt(s)===47;++s);for(var o=n.length,a=o-s,f=1;f<r.length&&r.charCodeAt(f)===47;++f);for(var p=r.length,g=p-f,b=a<g?a:g,m=-1,y=0;y<=b;++y){if(y===b){if(g>b){if(r.charCodeAt(f+y)===47)return r.slice(f+y+1);if(y===0)return r.slice(f+y)}else a>b&&(n.charCodeAt(s+y)===47?m=y:y===0&&(m=0));break}var T=n.charCodeAt(s+y),B=r.charCodeAt(f+y);if(T!==B)break;T===47&&(m=y)}var k="";for(y=s+m+1;y<=o;++y)(y===o||n.charCodeAt(y)===47)&&(k.length===0?k+="..":k+="/..");return k.length>0?k+r.slice(f+m):(f+=m,r.charCodeAt(f)===47&&++f,r.slice(f))},_makeLong:function(n){return n},dirname:function(n){if(i(n),n.length===0)return".";for(var r=n.charCodeAt(0),s=r===47,o=-1,a=!0,f=n.length-1;f>=1;--f)if(r=n.charCodeAt(f),r===47){if(!a){o=f;break}}else a=!1;return o===-1?s?"/":".":s&&o===1?"//":n.slice(0,o)},basename:function(n,r){if(r!==void 0&&typeof r!="string")throw new TypeError('"ext" argument must be a string');i(n);var s=0,o=-1,a=!0,f;if(r!==void 0&&r.length>0&&r.length<=n.length){if(r.length===n.length&&r===n)return"";var p=r.length-1,g=-1;for(f=n.length-1;f>=0;--f){var b=n.charCodeAt(f);if(b===47){if(!a){s=f+1;break}}else g===-1&&(a=!1,g=f+1),p>=0&&(b===r.charCodeAt(p)?--p===-1&&(o=f):(p=-1,o=g))}return s===o?o=g:o===-1&&(o=n.length),n.slice(s,o)}else{for(f=n.length-1;f>=0;--f)if(n.charCodeAt(f)===47){if(!a){s=f+1;break}}else o===-1&&(a=!1,o=f+1);return o===-1?"":n.slice(s,o)}},extname:function(n){i(n);for(var r=-1,s=0,o=-1,a=!0,f=0,p=n.length-1;p>=0;--p){var g=n.charCodeAt(p);if(g===47){if(!a){s=p+1;break}continue}o===-1&&(a=!1,o=p+1),g===46?r===-1?r=p:f!==1&&(f=1):r!==-1&&(f=-1)}return r===-1||o===-1||f===0||f===1&&r===o-1&&r===s+1?"":n.slice(r,o)},format:function(n){if(n===null||typeof n!="object")throw new TypeError('The "pathObject" argument must be of type Object. Received type '+typeof n);return l("/",n)},parse:function(n){i(n);var r={root:"",dir:"",base:"",ext:"",name:""};if(n.length===0)return r;var s=n.charCodeAt(0),o=s===47,a;o?(r.root="/",a=1):a=0;for(var f=-1,p=0,g=-1,b=!0,m=n.length-1,y=0;m>=a;--m){if(s=n.charCodeAt(m),s===47){if(!b){p=m+1;break}continue}g===-1&&(b=!1,g=m+1),s===46?f===-1?f=m:y!==1&&(y=1):f!==-1&&(y=-1)}return f===-1||g===-1||y===0||y===1&&f===g-1&&f===p+1?g!==-1&&(p===0&&o?r.base=r.name=n.slice(1,g):r.base=r.name=n.slice(p,g)):(p===0&&o?(r.name=n.slice(1,f),r.base=n.slice(1,g)):(r.name=n.slice(p,f),r.base=n.slice(p,g)),r.ext=n.slice(f,g)),p>0?r.dir=n.slice(0,p-1):o&&(r.dir="/"),r},sep:"/",delimiter:":",win32:null,posix:null};return c.posix=c,Sr=c,Sr}function Kl(e){if(typeof e=="string")e=new URL(e);else if(!(e instanceof URL))throw new Deno.errors.InvalidData("invalid argument path , must be a string or URL");if(e.protocol!=="file:")throw new Deno.errors.InvalidData("invalid url scheme");return kr?Yl(e):Ql(e)}function Yl(e){let i=e.hostname,t=e.pathname;for(let l=0;l<t.length;l++)if(t[l]==="%"){let c=t.codePointAt(l+2)||32;if(t[l+1]==="2"&&c===102||t[l+1]==="5"&&c===99)throw new Deno.errors.InvalidData("must not include encoded \\ or / characters")}if(t=t.replace($s,"\\"),t=decodeURIComponent(t),i!=="")return`\\\\${i}${t}`;{let l=t.codePointAt(1)|32,c=t[2];if(l<Fs||l>Ws||c!==":")throw new Deno.errors.InvalidData("file url path must be absolute");return t.slice(1)}}function Ql(e){if(e.hostname!=="")throw new Deno.errors.InvalidData("invalid file url hostname");let i=e.pathname;for(let t=0;t<i.length;t++)if(i[t]==="%"){let l=i.codePointAt(t+2)||32;if(i[t+1]==="2"&&l===102)throw new Deno.errors.InvalidData("must not include encoded / characters")}return decodeURIComponent(i)}function Gl(e){let i=yn.resolve(e),t=e.charCodeAt(e.length-1);(t===Ds||kr&&t===js)&&i[i.length-1]!==yn.sep&&(i+="/");let l=new URL("file://");return i.includes("%")&&(i=i.replace(qs,"%25")),!kr&&i.includes("\\")&&(i=i.replace(Hs,"%5C")),i.includes(`
`)&&(i=i.replace(Vs,"%0A")),i.includes("\r")&&(i=i.replace(zs,"%0D")),i.includes("	")&&(i=i.replace(Ks,"%09")),l.pathname=i,l}function Ls(e){if(typeof e=="string")e=new URL(e);else if(!(e instanceof URL))throw new Deno.errors.InvalidData("invalid argument path , must be a string or URL");if(e.protocol!=="file:")throw new Deno.errors.InvalidData("invalid url scheme");return Rr?Jl(e):Zl(e)}function Jl(e){let i=e.hostname,t=e.pathname;for(let l=0;l<t.length;l++)if(t[l]==="%"){let c=t.codePointAt(l+2)||32;if(t[l+1]==="2"&&c===102||t[l+1]==="5"&&c===99)throw new Deno.errors.InvalidData("must not include encoded \\ or / characters")}if(t=t.replace(na,"\\"),t=decodeURIComponent(t),i!=="")return`\\\\${i}${t}`;{let l=t.codePointAt(1)|32,c=t[2];if(l<ra||l>ia||c!==":")throw new Deno.errors.InvalidData("file url path must be absolute");return t.slice(1)}}function Zl(e){if(e.hostname!=="")throw new Deno.errors.InvalidData("invalid file url hostname");let i=e.pathname;for(let t=0;t<i.length;t++)if(i[t]==="%"){let l=i.codePointAt(t+2)||32;if(i[t+1]==="2"&&l===102)throw new Deno.errors.InvalidData("must not include encoded / characters")}return decodeURIComponent(i)}function Ns(e){let i=bn.resolve(e),t=e.charCodeAt(e.length-1);(t===ta||Rr&&t===ea)&&i[i.length-1]!==bn.sep&&(i+="/");let l=new URL("file://");return i.includes("%")&&(i=i.replace(oa,"%25")),!Rr&&i.includes("\\")&&(i=i.replace(sa,"%5C")),i.includes(`
`)&&(i=i.replace(aa,"%0A")),i.includes("\r")&&(i=i.replace(la,"%0D")),i.includes("	")&&(i=i.replace(ha,"%09")),l.pathname=i,l}var Pe,uo,ot,co,fo,po,go,fr,Kr,Yr,Qr,bo,mo,dr,Lt,pr,Sr,mn,yn,yo,js,Ds,Fs,Ws,kr,$s,qs,Hs,Vs,zs,Ks,wo,Ys,Qs,Gs,Js,Zs,Xs,ea,ta,ra,ia,Rr,na,oa,sa,aa,la,ha,Xl=Ye(()=>{he(),ce(),ue(),jl(),Fl(),$l(),Vl(),Ms(),Pe={},uo=Ot,ot={isString:function(e){return typeof e=="string"},isObject:function(e){return typeof e=="object"&&e!==null},isNull:function(e){return e===null},isNullOrUndefined:function(e){return e==null}},Pe.parse=ir,Pe.resolve=function(e,i){return ir(e,!1,!0).resolve(i)},Pe.resolveObject=function(e,i){return e?ir(e,!1,!0).resolveObject(i):i},Pe.format=function(e){return ot.isString(e)&&(e=ir(e)),e instanceof rt?e.format():rt.prototype.format.call(e)},Pe.Url=rt,co=/^([a-z0-9.+-]+:)/i,fo=/:[0-9]*$/,po=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,go=["{","}","|","\\","^","`"].concat(["<",">",'"',"`"," ","\r",`
`,"	"]),fr=["'"].concat(go),Kr=["%","/","?",";","#"].concat(fr),Yr=["/","?","#"],Qr=/^[+a-z0-9A-Z_-]{0,63}$/,bo=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,mo={javascript:!0,"javascript:":!0},dr={javascript:!0,"javascript:":!0},Lt={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0},pr=lt,rt.prototype.parse=function(e,i,t){if(!ot.isString(e))throw new TypeError("Parameter 'url' must be a string, not "+typeof e);var l=e.indexOf("?"),c=l!==-1&&l<e.indexOf("#")?"?":"#",n=e.split(c);n[0]=n[0].replace(/\\/g,"/");var r=e=n.join(c);if(r=r.trim(),!t&&e.split("#").length===1){var s=po.exec(r);if(s)return this.path=r,this.href=r,this.pathname=s[1],s[2]?(this.search=s[2],this.query=i?pr.parse(this.search.substr(1)):this.search.substr(1)):i&&(this.search="",this.query={}),this}var o=co.exec(r);if(o){var a=(o=o[0]).toLowerCase();this.protocol=a,r=r.substr(o.length)}if(t||o||r.match(/^\/\/[^@\/]+@[^@\/]+/)){var f=r.substr(0,2)==="//";!f||o&&dr[o]||(r=r.substr(2),this.slashes=!0)}if(!dr[o]&&(f||o&&!Lt[o])){for(var p,g,b=-1,m=0;m<Yr.length;m++)(y=r.indexOf(Yr[m]))!==-1&&(b===-1||y<b)&&(b=y);for((g=b===-1?r.lastIndexOf("@"):r.lastIndexOf("@",b))!==-1&&(p=r.slice(0,g),r=r.slice(g+1),this.auth=decodeURIComponent(p)),b=-1,m=0;m<Kr.length;m++){var y;(y=r.indexOf(Kr[m]))!==-1&&(b===-1||y<b)&&(b=y)}b===-1&&(b=r.length),this.host=r.slice(0,b),r=r.slice(b),this.parseHost(),this.hostname=this.hostname||"";var T=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!T)for(var B=this.hostname.split(/\./),k=(m=0,B.length);m<k;m++){var v=B[m];if(v&&!v.match(Qr)){for(var M="",$=0,I=v.length;$<I;$++)v.charCodeAt($)>127?M+="x":M+=v[$];if(!M.match(Qr)){var R=B.slice(0,m),x=B.slice(m+1),V=v.match(bo);V&&(R.push(V[1]),x.unshift(V[2])),x.length&&(r="/"+x.join(".")+r),this.hostname=R.join(".");break}}}this.hostname.length>255?this.hostname="":this.hostname=this.hostname.toLowerCase(),T||(this.hostname=uo.toASCII(this.hostname));var z=this.port?":"+this.port:"",re=this.hostname||"";this.host=re+z,this.href+=this.host,T&&(this.hostname=this.hostname.substr(1,this.hostname.length-2),r[0]!=="/"&&(r="/"+r))}if(!mo[a])for(m=0,k=fr.length;m<k;m++){var A=fr[m];if(r.indexOf(A)!==-1){var H=encodeURIComponent(A);H===A&&(H=escape(A)),r=r.split(A).join(H)}}var ee=r.indexOf("#");ee!==-1&&(this.hash=r.substr(ee),r=r.slice(0,ee));var Q=r.indexOf("?");if(Q!==-1?(this.search=r.substr(Q),this.query=r.substr(Q+1),i&&(this.query=pr.parse(this.query)),r=r.slice(0,Q)):i&&(this.search="",this.query={}),r&&(this.pathname=r),Lt[a]&&this.hostname&&!this.pathname&&(this.pathname="/"),this.pathname||this.search){z=this.pathname||"";var fe=this.search||"";this.path=z+fe}return this.href=this.format(),this},rt.prototype.format=function(){var e=this.auth||"";e&&(e=(e=encodeURIComponent(e)).replace(/%3A/i,":"),e+="@");var i=this.protocol||"",t=this.pathname||"",l=this.hash||"",c=!1,n="";this.host?c=e+this.host:this.hostname&&(c=e+(this.hostname.indexOf(":")===-1?this.hostname:"["+this.hostname+"]"),this.port&&(c+=":"+this.port)),this.query&&ot.isObject(this.query)&&Object.keys(this.query).length&&(n=pr.stringify(this.query));var r=this.search||n&&"?"+n||"";return i&&i.substr(-1)!==":"&&(i+=":"),this.slashes||(!i||Lt[i])&&c!==!1?(c="//"+(c||""),t&&t.charAt(0)!=="/"&&(t="/"+t)):c||(c=""),l&&l.charAt(0)!=="#"&&(l="#"+l),r&&r.charAt(0)!=="?"&&(r="?"+r),i+c+(t=t.replace(/[?#]/g,function(s){return encodeURIComponent(s)}))+(r=r.replace("#","%23"))+l},rt.prototype.resolve=function(e){return this.resolveObject(ir(e,!1,!0)).format()},rt.prototype.resolveObject=function(e){if(ot.isString(e)){var i=new rt;i.parse(e,!1,!0),e=i}for(var t=new rt,l=Object.keys(this),c=0;c<l.length;c++){var n=l[c];t[n]=this[n]}if(t.hash=e.hash,e.href==="")return t.href=t.format(),t;if(e.slashes&&!e.protocol){for(var r=Object.keys(e),s=0;s<r.length;s++){var o=r[s];o!=="protocol"&&(t[o]=e[o])}return Lt[t.protocol]&&t.hostname&&!t.pathname&&(t.path=t.pathname="/"),t.href=t.format(),t}if(e.protocol&&e.protocol!==t.protocol){if(!Lt[e.protocol]){for(var a=Object.keys(e),f=0;f<a.length;f++){var p=a[f];t[p]=e[p]}return t.href=t.format(),t}if(t.protocol=e.protocol,e.host||dr[e.protocol])t.pathname=e.pathname;else{for(var g=(e.pathname||"").split("/");g.length&&!(e.host=g.shift()););e.host||(e.host=""),e.hostname||(e.hostname=""),g[0]!==""&&g.unshift(""),g.length<2&&g.unshift(""),t.pathname=g.join("/")}if(t.search=e.search,t.query=e.query,t.host=e.host||"",t.auth=e.auth,t.hostname=e.hostname||e.host,t.port=e.port,t.pathname||t.search){var b=t.pathname||"",m=t.search||"";t.path=b+m}return t.slashes=t.slashes||e.slashes,t.href=t.format(),t}var y=t.pathname&&t.pathname.charAt(0)==="/",T=e.host||e.pathname&&e.pathname.charAt(0)==="/",B=T||y||t.host&&e.pathname,k=B,v=t.pathname&&t.pathname.split("/")||[],M=(g=e.pathname&&e.pathname.split("/")||[],t.protocol&&!Lt[t.protocol]);if(M&&(t.hostname="",t.port=null,t.host&&(v[0]===""?v[0]=t.host:v.unshift(t.host)),t.host="",e.protocol&&(e.hostname=null,e.port=null,e.host&&(g[0]===""?g[0]=e.host:g.unshift(e.host)),e.host=null),B=B&&(g[0]===""||v[0]==="")),T)t.host=e.host||e.host===""?e.host:t.host,t.hostname=e.hostname||e.hostname===""?e.hostname:t.hostname,t.search=e.search,t.query=e.query,v=g;else if(g.length)v||(v=[]),v.pop(),v=v.concat(g),t.search=e.search,t.query=e.query;else if(!ot.isNullOrUndefined(e.search))return M&&(t.hostname=t.host=v.shift(),(V=!!(t.host&&t.host.indexOf("@")>0)&&t.host.split("@"))&&(t.auth=V.shift(),t.host=t.hostname=V.shift())),t.search=e.search,t.query=e.query,ot.isNull(t.pathname)&&ot.isNull(t.search)||(t.path=(t.pathname?t.pathname:"")+(t.search?t.search:"")),t.href=t.format(),t;if(!v.length)return t.pathname=null,t.search?t.path="/"+t.search:t.path=null,t.href=t.format(),t;for(var $=v.slice(-1)[0],I=(t.host||e.host||v.length>1)&&($==="."||$==="..")||$==="",R=0,x=v.length;x>=0;x--)($=v[x])==="."?v.splice(x,1):$===".."?(v.splice(x,1),R++):R&&(v.splice(x,1),R--);if(!B&&!k)for(;R--;R)v.unshift("..");!B||v[0]===""||v[0]&&v[0].charAt(0)==="/"||v.unshift(""),I&&v.join("/").substr(-1)!=="/"&&v.push("");var V,z=v[0]===""||v[0]&&v[0].charAt(0)==="/";return M&&(t.hostname=t.host=z?"":v.length?v.shift():"",(V=!!(t.host&&t.host.indexOf("@")>0)&&t.host.split("@"))&&(t.auth=V.shift(),t.host=t.hostname=V.shift())),(B=B||t.host&&v.length)&&!z&&v.unshift(""),v.length?t.pathname=v.join("/"):(t.pathname=null,t.path=null),ot.isNull(t.pathname)&&ot.isNull(t.search)||(t.path=(t.pathname?t.pathname:"")+(t.search?t.search:"")),t.auth=e.auth||t.auth,t.slashes=t.slashes||e.slashes,t.href=t.format(),t},rt.prototype.parseHost=function(){var e=this.host,i=fo.exec(e);i&&((i=i[0])!==":"&&(this.port=i.substr(1)),e=e.substr(0,e.length-i.length)),e&&(this.hostname=e)},Pe.Url,Pe.format,Pe.resolve,Pe.resolveObject,Sr={},mn=!1,yn=zl(),yo=typeof Deno<"u"?Deno.build.os==="windows"?"win32":Deno.build.os:void 0,Pe.URL=typeof URL<"u"?URL:null,Pe.pathToFileURL=Gl,Pe.fileURLToPath=Kl,Pe.Url,Pe.format,Pe.resolve,Pe.resolveObject,Pe.URL,js=92,Ds=47,Fs=97,Ws=122,kr=yo==="win32",$s=/\//g,qs=/%/g,Hs=/\\/g,Vs=/\n/g,zs=/\r/g,Ks=/\t/g,wo=typeof Deno<"u"?Deno.build.os==="windows"?"win32":Deno.build.os:void 0,Pe.URL=typeof URL<"u"?URL:null,Pe.pathToFileURL=Ns,Pe.fileURLToPath=Ls,Ys=Pe.Url,Qs=Pe.format,Gs=Pe.resolve,Js=Pe.resolveObject,Zs=Pe.parse,Xs=Pe.URL,ea=92,ta=47,ra=97,ia=122,Rr=wo==="win32",na=/\//g,oa=/%/g,sa=/\\/g,aa=/\n/g,la=/\r/g,ha=/\t/g}),eh=be((e,i)=>{"use strict";he(),ce(),ue(),i.exports=function(){throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")}}),On=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0}),e.BufferedDuplex=e.writev=void 0;var i=Kt(),t=(Ge(),xe(Qe));function l(n,r){let s=new Array(n.length);for(let o=0;o<n.length;o++)typeof n[o].chunk=="string"?s[o]=t.Buffer.from(n[o].chunk,"utf8"):s[o]=n[o].chunk;this._write(t.Buffer.concat(s),"binary",r)}e.writev=l;var c=class extends i.Duplex{constructor(n,r,s){super({objectMode:!0}),this.proxy=r,this.socket=s,this.writeQueue=[],n.objectMode||(this._writev=l.bind(this)),this.isSocketOpen=!1,this.proxy.on("data",o=>{this.destroyed||this.push(o)})}_read(n){this.proxy.read(n)}_write(n,r,s){this.isSocketOpen?this.writeToProxy(n,r,s):this.writeQueue.push({chunk:n,encoding:r,cb:s})}_final(n){this.writeQueue=[],this.proxy.end(n)}_destroy(n,r){this.writeQueue=[],this.proxy.destroy(),r(n)}socketReady(){this.emit("connect"),this.isSocketOpen=!0,this.processWriteQueue()}writeToProxy(n,r,s){this.proxy.write(n,r)===!1?this.proxy.once("drain",s):s()}processWriteQueue(){for(;this.writeQueue.length>0;){let{chunk:n,encoding:r,cb:s}=this.writeQueue.shift();this.writeToProxy(n,r,s)}}};e.BufferedDuplex=c}),gr=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__importDefault||function(B){return B&&B.__esModule?B:{default:B}};Object.defineProperty(e,"__esModule",{value:!0}),e.streamBuilder=e.browserStreamBuilder=void 0;var t=(Ge(),xe(Qe)),l=i(eh()),c=i(_t()),n=Kt(),r=i(Mr()),s=On(),o=(0,c.default)("mqttjs:ws"),a=["rejectUnauthorized","ca","cert","key","pfx","passphrase"];function f(B,k){let v=`${B.protocol}://${B.hostname}:${B.port}${B.path}`;return typeof B.transformWsUrl=="function"&&(v=B.transformWsUrl(v,B,k)),v}function p(B){let k=B;return B.port||(B.protocol==="wss"?k.port=443:k.port=80),B.path||(k.path="/"),B.wsOptions||(k.wsOptions={}),!r.default&&!B.forceNativeWebSocket&&B.protocol==="wss"&&a.forEach(v=>{Object.prototype.hasOwnProperty.call(B,v)&&!Object.prototype.hasOwnProperty.call(B.wsOptions,v)&&(k.wsOptions[v]=B[v])}),k}function g(B){let k=p(B);if(k.hostname||(k.hostname=k.host),!k.hostname){if(typeof document>"u")throw new Error("Could not determine host. Specify host manually.");let v=new URL(document.URL);k.hostname=v.hostname,k.port||(k.port=Number(v.port))}return k.objectMode===void 0&&(k.objectMode=!(k.binary===!0||k.binary===void 0)),k}function b(B,k,v){o("createWebSocket"),o(`protocol: ${v.protocolId} ${v.protocolVersion}`);let M=v.protocolId==="MQIsdp"&&v.protocolVersion===3?"mqttv3.1":"mqtt";o(`creating new Websocket for url: ${k} and protocol: ${M}`);let $;return v.createWebsocket?$=v.createWebsocket(k,[M],v):$=new l.default(k,[M],v.wsOptions),$}function m(B,k){let v=k.protocolId==="MQIsdp"&&k.protocolVersion===3?"mqttv3.1":"mqtt",M=f(k,B),$;return k.createWebsocket?$=k.createWebsocket(M,[v],k):$=new WebSocket(M,[v]),$.binaryType="arraybuffer",$}var y=(B,k)=>{o("streamBuilder");let v=p(k);v.hostname=v.hostname||v.host||"localhost";let M=f(v,B),$=b(B,M,v),I=l.default.createWebSocketStream($,v.wsOptions);return I.url=M,$.on("close",()=>{I.destroy()}),I};e.streamBuilder=y;var T=(B,k)=>{o("browserStreamBuilder");let v,M=g(k).browserBufferSize||1024*512,$=k.browserBufferTimeout||1e3,I=!k.objectMode,R=m(B,k),x=z(k,Q,fe);k.objectMode||(x._writev=s.writev.bind(x)),x.on("close",()=>{R.close()});let V=typeof R.addEventListener<"u";R.readyState===R.OPEN?(v=x,v.socket=R):(v=new s.BufferedDuplex(k,x,R),V?R.addEventListener("open",re):R.onopen=re),V?(R.addEventListener("close",A),R.addEventListener("error",H),R.addEventListener("message",ee)):(R.onclose=A,R.onerror=H,R.onmessage=ee);function z(ae,q,me){let ie=new n.Transform({objectMode:ae.objectMode});return ie._write=q,ie._flush=me,ie}function re(){o("WebSocket onOpen"),v instanceof s.BufferedDuplex&&v.socketReady()}function A(ae){o("WebSocket onClose",ae),v.end(),v.destroy()}function H(ae){o("WebSocket onError",ae);let q=new Error("WebSocket error");q.event=ae,v.destroy(q)}async function ee(ae){let{data:q}=ae;q instanceof ArrayBuffer?q=t.Buffer.from(q):q instanceof Blob?q=t.Buffer.from(await new Response(q).arrayBuffer()):q=t.Buffer.from(q,"utf8"),x&&!x.destroyed&&x.push(q)}function Q(ae,q,me){if(R.bufferedAmount>M){setTimeout(Q,$,ae,q,me);return}I&&typeof ae=="string"&&(ae=t.Buffer.from(ae,"utf8"));try{R.send(ae)}catch(ie){return me(ie)}me()}function fe(ae){R.close(),ae()}return v};e.browserStreamBuilder=T}),Cn={};Ht(Cn,{Server:()=>Ne,Socket:()=>Ne,Stream:()=>Ne,_createServerHandle:()=>Ne,_normalizeArgs:()=>Ne,_setSimultaneousAccepts:()=>Ne,connect:()=>Ne,createConnection:()=>Ne,createServer:()=>Ne,default:()=>ua,isIP:()=>Ne,isIPv4:()=>Ne,isIPv6:()=>Ne});function Ne(){throw new Error("Node.js net module is not supported by JSPM core outside of Node.js")}var ua,ca=Ye(()=>{he(),ce(),ue(),ua={_createServerHandle:Ne,_normalizeArgs:Ne,_setSimultaneousAccepts:Ne,connect:Ne,createConnection:Ne,createServer:Ne,isIP:Ne,isIPv4:Ne,isIPv6:Ne,Server:Ne,Socket:Ne,Stream:Ne}}),vo=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(e,"__esModule",{value:!0});var t=i((ca(),xe(Cn))),l=i(_t()),c=(0,l.default)("mqttjs:tcp"),n=(r,s)=>{s.port=s.port||1883,s.hostname=s.hostname||s.host||"localhost";let{port:o,path:a}=s,f=s.hostname;return c("port %d and host %s",o,f),t.default.createConnection({port:o,host:f,path:a})};e.default=n}),fa={};Ht(fa,{default:()=>da});var da,th=Ye(()=>{he(),ce(),ue(),da={}}),_o=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(e,"__esModule",{value:!0});var t=i((th(),xe(fa))),l=i((ca(),xe(Cn))),c=i(_t()),n=(0,c.default)("mqttjs:tls"),r=(s,o)=>{o.port=o.port||8883,o.host=o.hostname||o.host||"localhost",l.default.isIP(o.host)===0&&(o.servername=o.host),o.rejectUnauthorized=o.rejectUnauthorized!==!1,delete o.path,n("port %d host %s rejectUnauthorized %b",o.port,o.host,o.rejectUnauthorized);let a=t.default.connect(o);a.on("secureConnect",()=>{o.rejectUnauthorized&&!a.authorized?a.emit("error",new Error("TLS not authorized")):a.removeListener("error",f)});function f(p){o.rejectUnauthorized&&s.emit("error",p),a.end()}return a.on("error",f),a};e.default=r}),Eo=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=(Ge(),xe(Qe)),t=Kt(),l=On(),c,n,r;function s(){let g=new t.Transform;return g._write=(b,m,y)=>{c.send({data:b.buffer,success(){y()},fail(T){y(new Error(T))}})},g._flush=b=>{c.close({success(){b()}})},g}function o(g){g.hostname||(g.hostname="localhost"),g.path||(g.path="/"),g.wsOptions||(g.wsOptions={})}function a(g,b){let m=g.protocol==="wxs"?"wss":"ws",y=`${m}://${g.hostname}${g.path}`;return g.port&&g.port!==80&&g.port!==443&&(y=`${m}://${g.hostname}:${g.port}${g.path}`),typeof g.transformWsUrl=="function"&&(y=g.transformWsUrl(y,g,b)),y}function f(){c.onOpen(()=>{r.socketReady()}),c.onMessage(g=>{let{data:b}=g;b instanceof ArrayBuffer?b=i.Buffer.from(b):b=i.Buffer.from(b,"utf8"),n.push(b)}),c.onClose(()=>{r.emit("close"),r.end(),r.destroy()}),c.onError(g=>{let b=new Error(g.errMsg);r.destroy(b)})}var p=(g,b)=>{if(b.hostname=b.hostname||b.host,!b.hostname)throw new Error("Could not determine host. Specify host manually.");let m=b.protocolId==="MQIsdp"&&b.protocolVersion===3?"mqttv3.1":"mqtt";o(b);let y=a(b,g);c=wx.connectSocket({url:y,protocols:[m]}),n=s(),r=new l.BufferedDuplex(b,n,c),r._destroy=(B,k)=>{c.close({success(){k&&k(B)}})};let T=r.destroy;return r.destroy=(B,k)=>(r.destroy=T,setTimeout(()=>{c.close({fail(){r._destroy(B,k)}})},0),r),f(),r};e.default=p}),So=be(e=>{"use strict";he(),ce(),ue(),Object.defineProperty(e,"__esModule",{value:!0});var i=(Ge(),xe(Qe)),t=Kt(),l=On(),c,n,r,s=!1;function o(){let b=new t.Transform;return b._write=(m,y,T)=>{c.sendSocketMessage({data:m.buffer,success(){T()},fail(){T(new Error)}})},b._flush=m=>{c.closeSocket({success(){m()}})},b}function a(b){b.hostname||(b.hostname="localhost"),b.path||(b.path="/"),b.wsOptions||(b.wsOptions={})}function f(b,m){let y=b.protocol==="alis"?"wss":"ws",T=`${y}://${b.hostname}${b.path}`;return b.port&&b.port!==80&&b.port!==443&&(T=`${y}://${b.hostname}:${b.port}${b.path}`),typeof b.transformWsUrl=="function"&&(T=b.transformWsUrl(T,b,m)),T}function p(){s||(s=!0,c.onSocketOpen(()=>{r.socketReady()}),c.onSocketMessage(b=>{if(typeof b.data=="string"){let m=i.Buffer.from(b.data,"base64");n.push(m)}else{let m=new FileReader;m.addEventListener("load",()=>{let y=m.result;y instanceof ArrayBuffer?y=i.Buffer.from(y):y=i.Buffer.from(y,"utf8"),n.push(y)}),m.readAsArrayBuffer(b.data)}}),c.onSocketClose(()=>{r.end(),r.destroy()}),c.onSocketError(b=>{r.destroy(b)}))}var g=(b,m)=>{if(m.hostname=m.hostname||m.host,!m.hostname)throw new Error("Could not determine host. Specify host manually.");let y=m.protocolId==="MQIsdp"&&m.protocolVersion===3?"mqttv3.1":"mqtt";a(m);let T=f(m,b);return c=m.my,c.connectSocket({url:T,protocols:y}),n=o(),r=new l.BufferedDuplex(m,n,c),p(),r};e.default=g}),rh=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__importDefault||function(p){return p&&p.__esModule?p:{default:p}};Object.defineProperty(e,"__esModule",{value:!0}),e.connectAsync=void 0;var t=i(_t()),l=i((Xl(),xe(Us))),c=i(un()),n=i(Mr());typeof(Ce==null?void 0:Ce.nextTick)!="function"&&(Ce.nextTick=setImmediate);var r=(0,t.default)("mqttjs"),s=null;function o(p){let g;p.auth&&(g=p.auth.match(/^(.+):(.+)$/),g?(p.username=g[1],p.password=g[2]):p.username=p.auth)}function a(p,g){var b,m,y,T;if(r("connecting to an MQTT broker..."),typeof p=="object"&&!g&&(g=p,p=""),g=g||{},p&&typeof p=="string"){let v=l.default.parse(p,!0),M={};if(v.port!=null&&(M.port=Number(v.port)),M.host=v.hostname,M.query=v.query,M.auth=v.auth,M.protocol=v.protocol,M.path=v.path,M.protocol=(b=M.protocol)===null||b===void 0?void 0:b.replace(/:$/,""),g=Object.assign(Object.assign({},M),g),!g.protocol)throw new Error("Missing protocol")}if(g.unixSocket=g.unixSocket||((m=g.protocol)===null||m===void 0?void 0:m.includes("+unix")),g.unixSocket?g.protocol=g.protocol.replace("+unix",""):!(!((y=g.protocol)===null||y===void 0)&&y.startsWith("ws"))&&!(!((T=g.protocol)===null||T===void 0)&&T.startsWith("wx"))&&delete g.path,o(g),g.query&&typeof g.query.clientId=="string"&&(g.clientId=g.query.clientId),g.cert&&g.key)if(g.protocol){if(["mqtts","wss","wxs","alis"].indexOf(g.protocol)===-1)switch(g.protocol){case"mqtt":g.protocol="mqtts";break;case"ws":g.protocol="wss";break;case"wx":g.protocol="wxs";break;case"ali":g.protocol="alis";break;default:throw new Error(`Unknown protocol for secure connection: "${g.protocol}"!`)}}else throw new Error("Missing secure protocol key");if(s||(s={},!n.default&&!g.forceNativeWebSocket?(s.ws=gr().streamBuilder,s.wss=gr().streamBuilder,s.mqtt=vo().default,s.tcp=vo().default,s.ssl=_o().default,s.tls=s.ssl,s.mqtts=_o().default):(s.ws=gr().browserStreamBuilder,s.wss=gr().browserStreamBuilder,s.wx=Eo().default,s.wxs=Eo().default,s.ali=So().default,s.alis=So().default)),!s[g.protocol]){let v=["mqtts","wss"].indexOf(g.protocol)!==-1;g.protocol=["mqtt","mqtts","ws","wss","wx","wxs","ali","alis"].filter((M,$)=>v&&$%2===0?!1:typeof s[M]=="function")[0]}if(g.clean===!1&&!g.clientId)throw new Error("Missing clientId for unclean clients");g.protocol&&(g.defaultProtocol=g.protocol);function B(v){return g.servers&&((!v._reconnectCount||v._reconnectCount===g.servers.length)&&(v._reconnectCount=0),g.host=g.servers[v._reconnectCount].host,g.port=g.servers[v._reconnectCount].port,g.protocol=g.servers[v._reconnectCount].protocol?g.servers[v._reconnectCount].protocol:g.defaultProtocol,g.hostname=g.host,v._reconnectCount++),r("calling streambuilder for",g.protocol),s[g.protocol](v,g)}let k=new c.default(B,g);return k.on("error",()=>{}),k}function f(p,g,b=!0){return new Promise((m,y)=>{let T=a(p,g),B={connect:v=>{k(),m(T)},end:()=>{k(),m(T)},error:v=>{k(),T.end(),y(v)}};b===!1&&(B.close=()=>{B.error(new Error("Couldn't connect to server"))});function k(){Object.keys(B).forEach(v=>{T.off(v,B[v])})}Object.keys(B).forEach(v=>{T.on(v,B[v])})})}e.connectAsync=f,e.default=a}),Ao=be(e=>{"use strict";he(),ce(),ue();var i=e&&e.__createBinding||(Object.create?function(b,m,y,T){T===void 0&&(T=y);var B=Object.getOwnPropertyDescriptor(m,y);(!B||("get"in B?!m.__esModule:B.writable||B.configurable))&&(B={enumerable:!0,get:function(){return m[y]}}),Object.defineProperty(b,T,B)}:function(b,m,y,T){T===void 0&&(T=y),b[T]=m[y]}),t=e&&e.__setModuleDefault||(Object.create?function(b,m){Object.defineProperty(b,"default",{enumerable:!0,value:m})}:function(b,m){b.default=m}),l=e&&e.__importStar||function(b){if(b&&b.__esModule)return b;var m={};if(b!=null)for(var y in b)y!=="default"&&Object.prototype.hasOwnProperty.call(b,y)&&i(m,b,y);return t(m,b),m},c=e&&e.__exportStar||function(b,m){for(var y in b)y!=="default"&&!Object.prototype.hasOwnProperty.call(m,y)&&i(m,b,y)},n=e&&e.__importDefault||function(b){return b&&b.__esModule?b:{default:b}};Object.defineProperty(e,"__esModule",{value:!0}),e.ReasonCodes=e.KeepaliveManager=e.UniqueMessageIdProvider=e.DefaultMessageIdProvider=e.Store=e.MqttClient=e.connectAsync=e.connect=e.Client=void 0;var r=n(un());e.MqttClient=r.default;var s=n(fs());e.DefaultMessageIdProvider=s.default;var o=n(Nl());e.UniqueMessageIdProvider=o.default;var a=n(ds());e.Store=a.default;var f=l(rh());e.connect=f.default,Object.defineProperty(e,"connectAsync",{enumerable:!0,get:function(){return f.connectAsync}});var p=n(Os());e.KeepaliveManager=p.default,e.Client=r.default,c(un(),e),c(Xt(),e);var g=xr();Object.defineProperty(e,"ReasonCodes",{enumerable:!0,get:function(){return g.ReasonCodes}})}),ih=be(e=>{he(),ce(),ue();var i=e&&e.__createBinding||(Object.create?function(r,s,o,a){a===void 0&&(a=o);var f=Object.getOwnPropertyDescriptor(s,o);(!f||("get"in f?!s.__esModule:f.writable||f.configurable))&&(f={enumerable:!0,get:function(){return s[o]}}),Object.defineProperty(r,a,f)}:function(r,s,o,a){a===void 0&&(a=o),r[a]=s[o]}),t=e&&e.__setModuleDefault||(Object.create?function(r,s){Object.defineProperty(r,"default",{enumerable:!0,value:s})}:function(r,s){r.default=s}),l=e&&e.__importStar||function(r){if(r&&r.__esModule)return r;var s={};if(r!=null)for(var o in r)o!=="default"&&Object.prototype.hasOwnProperty.call(r,o)&&i(s,r,o);return t(s,r),s},c=e&&e.__exportStar||function(r,s){for(var o in r)o!=="default"&&!Object.prototype.hasOwnProperty.call(s,o)&&i(s,r,o)};Object.defineProperty(e,"__esModule",{value:!0});var n=l(Ao());e.default=n,c(Ao(),e)}),Pn=ih();/*! Bundled license information:

@jspm/core/nodelibs/browser/buffer.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)
*/window.mqtt=Pn||Bn;})();
(()=>{var q=Object.defineProperty;var z=(w,x)=>{for(var g in x)q(w,g,{get:x[g],enumerable:!0})};var S={};z(S,{default:()=>F,qrcode:()=>U,stringToBytes:()=>ct});var U=function(w,x){let s=w,l=j[x],e=null,t=0,u=null,p=[],y={},h=function(r,c){t=s*4+17,e=(function(n){let f=new Array(n);for(let i=0;i<n;i+=1){f[i]=new Array(n);for(let d=0;d<n;d+=1)f[i][d]=null}return f})(t),a(0,0),a(t-7,0),a(0,t-7),D(),P(),I(r,c),s>=7&&E(r),u==null&&(u=W(s,l,p)),m(u,c)},a=function(r,c){for(let n=-1;n<=7;n+=1)if(!(r+n<=-1||t<=r+n))for(let f=-1;f<=7;f+=1)c+f<=-1||t<=c+f||(0<=n&&n<=6&&(f==0||f==6)||0<=f&&f<=6&&(n==0||n==6)||2<=n&&n<=4&&2<=f&&f<=4?e[r+n][c+f]=!0:e[r+n][c+f]=!1)},_=function(){let r=0,c=0;for(let n=0;n<8;n+=1){h(!0,n);let f=O.getLostPoint(y);(n==0||r>f)&&(r=f,c=n)}return c},P=function(){for(let r=8;r<t-8;r+=1)e[r][6]==null&&(e[r][6]=r%2==0);for(let r=8;r<t-8;r+=1)e[6][r]==null&&(e[6][r]=r%2==0)},D=function(){let r=O.getPatternPosition(s);for(let c=0;c<r.length;c+=1)for(let n=0;n<r.length;n+=1){let f=r[c],i=r[n];if(e[f][i]==null)for(let d=-2;d<=2;d+=1)for(let A=-2;A<=2;A+=1)d==-2||d==2||A==-2||A==2||d==0&&A==0?e[f+d][i+A]=!0:e[f+d][i+A]=!1}},E=function(r){let c=O.getBCHTypeNumber(s);for(let n=0;n<18;n+=1){let f=!r&&(c>>n&1)==1;e[Math.floor(n/3)][n%3+t-8-3]=f}for(let n=0;n<18;n+=1){let f=!r&&(c>>n&1)==1;e[n%3+t-8-3][Math.floor(n/3)]=f}},I=function(r,c){let n=l<<3|c,f=O.getBCHTypeInfo(n);for(let i=0;i<15;i+=1){let d=!r&&(f>>i&1)==1;i<6?e[i][8]=d:i<8?e[i+1][8]=d:e[t-15+i][8]=d}for(let i=0;i<15;i+=1){let d=!r&&(f>>i&1)==1;i<8?e[8][t-i-1]=d:i<9?e[8][15-i-1+1]=d:e[8][15-i-1]=d}e[t-8][8]=!r},m=function(r,c){let n=-1,f=t-1,i=7,d=0,A=O.getMaskFunction(c);for(let B=t-1;B>0;B-=2)for(B==6&&(B-=1);;){for(let M=0;M<2;M+=1)if(e[f][B-M]==null){let T=!1;d<r.length&&(T=(r[d]>>>i&1)==1),A(f,B-M)&&(T=!T),e[f][B-M]=T,i-=1,i==-1&&(d+=1,i=7)}if(f+=n,f<0||t<=f){f-=n,n=-n;break}}},$=function(r,c){let n=0,f=0,i=0,d=new Array(c.length),A=new Array(c.length);for(let b=0;b<c.length;b+=1){let C=c[b].dataCount,L=c[b].totalCount-C;f=Math.max(f,C),i=Math.max(i,L),d[b]=new Array(C);for(let R=0;R<d[b].length;R+=1)d[b][R]=255&r.getBuffer()[R+n];n+=C;let Q=O.getErrorCorrectPolynomial(L),Y=K(d[b],Q.getLength()-1).mod(Q);A[b]=new Array(Q.getLength()-1);for(let R=0;R<A[b].length;R+=1){let G=R+Y.getLength()-A[b].length;A[b][R]=G>=0?Y.getAt(G):0}}let B=0;for(let b=0;b<c.length;b+=1)B+=c[b].totalCount;let M=new Array(B),T=0;for(let b=0;b<f;b+=1)for(let C=0;C<c.length;C+=1)b<d[C].length&&(M[T]=d[C][b],T+=1);for(let b=0;b<i;b+=1)for(let C=0;C<c.length;C+=1)b<A[C].length&&(M[T]=A[C][b],T+=1);return M},W=function(r,c,n){let f=J.getRSBlocks(r,c),i=X();for(let A=0;A<n.length;A+=1){let B=n[A];i.put(B.getMode(),4),i.put(B.getLength(),O.getLengthInBits(B.getMode(),r)),B.write(i)}let d=0;for(let A=0;A<f.length;A+=1)d+=f[A].dataCount;if(i.getLengthInBits()>d*8)throw"code length overflow. ("+i.getLengthInBits()+">"+d*8+")";for(i.getLengthInBits()+4<=d*8&&i.put(0,4);i.getLengthInBits()%8!=0;)i.putBit(!1);for(;!(i.getLengthInBits()>=d*8||(i.put(236,8),i.getLengthInBits()>=d*8));)i.put(17,8);return $(i,f)};y.addData=function(r,c){c=c||"Byte";let n=null;switch(c){case"Numeric":n=tt(r);break;case"Alphanumeric":n=et(r);break;case"Byte":n=nt(r);break;case"Kanji":n=rt(r);break;default:throw"mode:"+c}p.push(n),u=null},y.isDark=function(r,c){if(r<0||t<=r||c<0||t<=c)throw r+","+c;return e[r][c]},y.getModuleCount=function(){return t},y.make=function(){if(s<1){let r=1;for(;r<40;r++){let c=J.getRSBlocks(r,l),n=X();for(let i=0;i<p.length;i++){let d=p[i];n.put(d.getMode(),4),n.put(d.getLength(),O.getLengthInBits(d.getMode(),r)),d.write(n)}let f=0;for(let i=0;i<c.length;i++)f+=c[i].dataCount;if(n.getLengthInBits()<=f*8)break}s=r}h(!1,_())},y.createTableTag=function(r,c){r=r||2,c=typeof c>"u"?r*4:c;let n="";n+='<table style="',n+=" border-width: 0px; border-style: none;",n+=" border-collapse: collapse;",n+=" padding: 0px; margin: "+c+"px;",n+='">',n+="<tbody>";for(let f=0;f<y.getModuleCount();f+=1){n+="<tr>";for(let i=0;i<y.getModuleCount();i+=1)n+='<td style="',n+=" border-width: 0px; border-style: none;",n+=" border-collapse: collapse;",n+=" padding: 0px; margin: 0px;",n+=" width: "+r+"px;",n+=" height: "+r+"px;",n+=" background-color: ",n+=y.isDark(f,i)?"#000000":"#ffffff",n+=";",n+='"/>';n+="</tr>"}return n+="</tbody>",n+="</table>",n},y.createSvgTag=function(r,c,n,f){let i={};typeof arguments[0]=="object"&&(i=arguments[0],r=i.cellSize,c=i.margin,n=i.alt,f=i.title),r=r||2,c=typeof c>"u"?r*4:c,n=typeof n=="string"?{text:n}:n||{},n.text=n.text||null,n.id=n.text?n.id||"qrcode-description":null,f=typeof f=="string"?{text:f}:f||{},f.text=f.text||null,f.id=f.text?f.id||"qrcode-title":null;let d=y.getModuleCount()*r+c*2,A,B,M,T,b="",C;for(C="l"+r+",0 0,"+r+" -"+r+",0 0,-"+r+"z ",b+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',b+=i.scalable?"":' width="'+d+'px" height="'+d+'px"',b+=' viewBox="0 0 '+d+" "+d+'" ',b+=' preserveAspectRatio="xMinYMin meet"',b+=f.text||n.text?' role="img" aria-labelledby="'+v([f.id,n.id].join(" ").trim())+'"':"",b+=">",b+=f.text?'<title id="'+v(f.id)+'">'+v(f.text)+"</title>":"",b+=n.text?'<description id="'+v(n.id)+'">'+v(n.text)+"</description>":"",b+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',b+='<path d="',M=0;M<y.getModuleCount();M+=1)for(T=M*r+c,A=0;A<y.getModuleCount();A+=1)y.isDark(M,A)&&(B=A*r+c,b+="M"+B+","+T+C);return b+='" stroke="transparent" fill="black"/>',b+="</svg>",b},y.createDataURL=function(r,c){r=r||2,c=typeof c>"u"?r*4:c;let n=y.getModuleCount()*r+c*2,f=c,i=n-c;return ft(n,n,function(d,A){if(f<=d&&d<i&&f<=A&&A<i){let B=Math.floor((d-f)/r),M=Math.floor((A-f)/r);return y.isDark(M,B)?0:1}else return 1})},y.createImgTag=function(r,c,n){r=r||2,c=typeof c>"u"?r*4:c;let f=y.getModuleCount()*r+c*2,i="";return i+="<img",i+=' src="',i+=y.createDataURL(r,c),i+='"',i+=' width="',i+=f,i+='"',i+=' height="',i+=f,i+='"',n&&(i+=' alt="',i+=v(n),i+='"'),i+="/>",i};let v=function(r){let c="";for(let n=0;n<r.length;n+=1){let f=r.charAt(n);switch(f){case"<":c+="&lt;";break;case">":c+="&gt;";break;case"&":c+="&amp;";break;case'"':c+="&quot;";break;default:c+=f;break}}return c},V=function(r){r=typeof r>"u"?2:r;let n=y.getModuleCount()*1+r*2,f=r,i=n-r,d,A,B,M,T,b={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},C={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},L="";for(d=0;d<n;d+=2){for(B=Math.floor((d-f)/1),M=Math.floor((d+1-f)/1),A=0;A<n;A+=1)T="\u2588",f<=A&&A<i&&f<=d&&d<i&&y.isDark(B,Math.floor((A-f)/1))&&(T=" "),f<=A&&A<i&&f<=d+1&&d+1<i&&y.isDark(M,Math.floor((A-f)/1))?T+=" ":T+="\u2588",L+=r<1&&d+1>=i?C[T]:b[T];L+=`
`}return n%2&&r>0?L.substring(0,L.length-n-1)+Array(n+1).join("\u2580"):L.substring(0,L.length-1)};return y.createASCII=function(r,c){if(r=r||1,r<2)return V(c);r-=1,c=typeof c>"u"?r*2:c;let n=y.getModuleCount()*r+c*2,f=c,i=n-c,d,A,B,M,T=Array(r+1).join("\u2588\u2588"),b=Array(r+1).join("  "),C="",L="";for(d=0;d<n;d+=1){for(B=Math.floor((d-f)/r),L="",A=0;A<n;A+=1)M=1,f<=A&&A<i&&f<=d&&d<i&&y.isDark(B,Math.floor((A-f)/r))&&(M=0),L+=M?T:b;for(B=0;B<r;B+=1)C+=L+`
`}return C.substring(0,C.length-1)},y.renderTo2dContext=function(r,c){c=c||2;let n=y.getModuleCount();for(let f=0;f<n;f++)for(let i=0;i<n;i++)r.fillStyle=y.isDark(f,i)?"black":"white",r.fillRect(i*c,f*c,c,c)},y};U.stringToBytes=function(w){let x=[];for(let g=0;g<w.length;g+=1){let o=w.charCodeAt(g);x.push(o&255)}return x};U.createStringToBytes=function(w,x){let g=(function(){let s=it(w),l=function(){let u=s.read();if(u==-1)throw"eof";return u},e=0,t={};for(;;){let u=s.read();if(u==-1)break;let p=l(),y=l(),h=l(),a=String.fromCharCode(u<<8|p),_=y<<8|h;t[a]=_,e+=1}if(e!=x)throw e+" != "+x;return t})(),o=63;return function(s){let l=[];for(let e=0;e<s.length;e+=1){let t=s.charCodeAt(e);if(t<128)l.push(t);else{let u=g[s.charAt(e)];typeof u=="number"?(u&255)==u?l.push(u):(l.push(u>>>8),l.push(u&255)):l.push(o)}}return l}};var k={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},j={L:1,M:0,Q:3,H:2},N={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},O=(function(){let w=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],x=1335,g=7973,o=21522,s={},l=function(e){let t=0;for(;e!=0;)t+=1,e>>>=1;return t};return s.getBCHTypeInfo=function(e){let t=e<<10;for(;l(t)-l(x)>=0;)t^=x<<l(t)-l(x);return(e<<10|t)^o},s.getBCHTypeNumber=function(e){let t=e<<12;for(;l(t)-l(g)>=0;)t^=g<<l(t)-l(g);return e<<12|t},s.getPatternPosition=function(e){return w[e-1]},s.getMaskFunction=function(e){switch(e){case N.PATTERN000:return function(t,u){return(t+u)%2==0};case N.PATTERN001:return function(t,u){return t%2==0};case N.PATTERN010:return function(t,u){return u%3==0};case N.PATTERN011:return function(t,u){return(t+u)%3==0};case N.PATTERN100:return function(t,u){return(Math.floor(t/2)+Math.floor(u/3))%2==0};case N.PATTERN101:return function(t,u){return t*u%2+t*u%3==0};case N.PATTERN110:return function(t,u){return(t*u%2+t*u%3)%2==0};case N.PATTERN111:return function(t,u){return(t*u%3+(t+u)%2)%2==0};default:throw"bad maskPattern:"+e}},s.getErrorCorrectPolynomial=function(e){let t=K([1],0);for(let u=0;u<e;u+=1)t=t.multiply(K([1,H.gexp(u)],0));return t},s.getLengthInBits=function(e,t){if(1<=t&&t<10)switch(e){case k.MODE_NUMBER:return 10;case k.MODE_ALPHA_NUM:return 9;case k.MODE_8BIT_BYTE:return 8;case k.MODE_KANJI:return 8;default:throw"mode:"+e}else if(t<27)switch(e){case k.MODE_NUMBER:return 12;case k.MODE_ALPHA_NUM:return 11;case k.MODE_8BIT_BYTE:return 16;case k.MODE_KANJI:return 10;default:throw"mode:"+e}else if(t<41)switch(e){case k.MODE_NUMBER:return 14;case k.MODE_ALPHA_NUM:return 13;case k.MODE_8BIT_BYTE:return 16;case k.MODE_KANJI:return 12;default:throw"mode:"+e}else throw"type:"+t},s.getLostPoint=function(e){let t=e.getModuleCount(),u=0;for(let h=0;h<t;h+=1)for(let a=0;a<t;a+=1){let _=0,P=e.isDark(h,a);for(let D=-1;D<=1;D+=1)if(!(h+D<0||t<=h+D))for(let E=-1;E<=1;E+=1)a+E<0||t<=a+E||D==0&&E==0||P==e.isDark(h+D,a+E)&&(_+=1);_>5&&(u+=3+_-5)}for(let h=0;h<t-1;h+=1)for(let a=0;a<t-1;a+=1){let _=0;e.isDark(h,a)&&(_+=1),e.isDark(h+1,a)&&(_+=1),e.isDark(h,a+1)&&(_+=1),e.isDark(h+1,a+1)&&(_+=1),(_==0||_==4)&&(u+=3)}for(let h=0;h<t;h+=1)for(let a=0;a<t-6;a+=1)e.isDark(h,a)&&!e.isDark(h,a+1)&&e.isDark(h,a+2)&&e.isDark(h,a+3)&&e.isDark(h,a+4)&&!e.isDark(h,a+5)&&e.isDark(h,a+6)&&(u+=40);for(let h=0;h<t;h+=1)for(let a=0;a<t-6;a+=1)e.isDark(a,h)&&!e.isDark(a+1,h)&&e.isDark(a+2,h)&&e.isDark(a+3,h)&&e.isDark(a+4,h)&&!e.isDark(a+5,h)&&e.isDark(a+6,h)&&(u+=40);let p=0;for(let h=0;h<t;h+=1)for(let a=0;a<t;a+=1)e.isDark(a,h)&&(p+=1);let y=Math.abs(100*p/t/t-50)/5;return u+=y*10,u},s})(),H=(function(){let w=new Array(256),x=new Array(256);for(let o=0;o<8;o+=1)w[o]=1<<o;for(let o=8;o<256;o+=1)w[o]=w[o-4]^w[o-5]^w[o-6]^w[o-8];for(let o=0;o<255;o+=1)x[w[o]]=o;let g={};return g.glog=function(o){if(o<1)throw"glog("+o+")";return x[o]},g.gexp=function(o){for(;o<0;)o+=255;for(;o>=256;)o-=255;return w[o]},g})(),K=function(w,x){if(typeof w.length>"u")throw w.length+"/"+x;let g=(function(){let s=0;for(;s<w.length&&w[s]==0;)s+=1;let l=new Array(w.length-s+x);for(let e=0;e<w.length-s;e+=1)l[e]=w[e+s];return l})(),o={};return o.getAt=function(s){return g[s]},o.getLength=function(){return g.length},o.multiply=function(s){let l=new Array(o.getLength()+s.getLength()-1);for(let e=0;e<o.getLength();e+=1)for(let t=0;t<s.getLength();t+=1)l[e+t]^=H.gexp(H.glog(o.getAt(e))+H.glog(s.getAt(t)));return K(l,0)},o.mod=function(s){if(o.getLength()-s.getLength()<0)return o;let l=H.glog(o.getAt(0))-H.glog(s.getAt(0)),e=new Array(o.getLength());for(let t=0;t<o.getLength();t+=1)e[t]=o.getAt(t);for(let t=0;t<s.getLength();t+=1)e[t]^=H.gexp(H.glog(s.getAt(t))+l);return K(e,0).mod(s)},o},J=(function(){let w=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],x=function(s,l){let e={};return e.totalCount=s,e.dataCount=l,e},g={},o=function(s,l){switch(l){case j.L:return w[(s-1)*4+0];case j.M:return w[(s-1)*4+1];case j.Q:return w[(s-1)*4+2];case j.H:return w[(s-1)*4+3];default:return}};return g.getRSBlocks=function(s,l){let e=o(s,l);if(typeof e>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+l;let t=e.length/3,u=[];for(let p=0;p<t;p+=1){let y=e[p*3+0],h=e[p*3+1],a=e[p*3+2];for(let _=0;_<y;_+=1)u.push(x(h,a))}return u},g})(),X=function(){let w=[],x=0,g={};return g.getBuffer=function(){return w},g.getAt=function(o){let s=Math.floor(o/8);return(w[s]>>>7-o%8&1)==1},g.put=function(o,s){for(let l=0;l<s;l+=1)g.putBit((o>>>s-l-1&1)==1)},g.getLengthInBits=function(){return x},g.putBit=function(o){let s=Math.floor(x/8);w.length<=s&&w.push(0),o&&(w[s]|=128>>>x%8),x+=1},g},tt=function(w){let x=k.MODE_NUMBER,g=w,o={};o.getMode=function(){return x},o.getLength=function(e){return g.length},o.write=function(e){let t=g,u=0;for(;u+2<t.length;)e.put(s(t.substring(u,u+3)),10),u+=3;u<t.length&&(t.length-u==1?e.put(s(t.substring(u,u+1)),4):t.length-u==2&&e.put(s(t.substring(u,u+2)),7))};let s=function(e){let t=0;for(let u=0;u<e.length;u+=1)t=t*10+l(e.charAt(u));return t},l=function(e){if("0"<=e&&e<="9")return e.charCodeAt(0)-48;throw"illegal char :"+e};return o},et=function(w){let x=k.MODE_ALPHA_NUM,g=w,o={};o.getMode=function(){return x},o.getLength=function(l){return g.length},o.write=function(l){let e=g,t=0;for(;t+1<e.length;)l.put(s(e.charAt(t))*45+s(e.charAt(t+1)),11),t+=2;t<e.length&&l.put(s(e.charAt(t)),6)};let s=function(l){if("0"<=l&&l<="9")return l.charCodeAt(0)-48;if("A"<=l&&l<="Z")return l.charCodeAt(0)-65+10;switch(l){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+l}};return o},nt=function(w){let x=k.MODE_8BIT_BYTE,g=w,o=U.stringToBytes(w),s={};return s.getMode=function(){return x},s.getLength=function(l){return o.length},s.write=function(l){for(let e=0;e<o.length;e+=1)l.put(o[e],8)},s},rt=function(w){let x=k.MODE_KANJI,g=w,o=U.stringToBytes;(function(e,t){let u=o(e);if(u.length!=2||(u[0]<<8|u[1])!=t)throw"sjis not supported."})("\u53CB",38726);let s=o(w),l={};return l.getMode=function(){return x},l.getLength=function(e){return~~(s.length/2)},l.write=function(e){let t=s,u=0;for(;u+1<t.length;){let p=(255&t[u])<<8|255&t[u+1];if(33088<=p&&p<=40956)p-=33088;else if(57408<=p&&p<=60351)p-=49472;else throw"illegal char at "+(u+1)+"/"+p;p=(p>>>8&255)*192+(p&255),e.put(p,13),u+=2}if(u<t.length)throw"illegal char at "+(u+1)},l},Z=function(){let w=[],x={};return x.writeByte=function(g){w.push(g&255)},x.writeShort=function(g){x.writeByte(g),x.writeByte(g>>>8)},x.writeBytes=function(g,o,s){o=o||0,s=s||g.length;for(let l=0;l<s;l+=1)x.writeByte(g[l+o])},x.writeString=function(g){for(let o=0;o<g.length;o+=1)x.writeByte(g.charCodeAt(o))},x.toByteArray=function(){return w},x.toString=function(){let g="";g+="[";for(let o=0;o<w.length;o+=1)o>0&&(g+=","),g+=w[o];return g+="]",g},x},ot=function(){let w=0,x=0,g=0,o="",s={},l=function(t){o+=String.fromCharCode(e(t&63))},e=function(t){if(t<0)throw"n:"+t;if(t<26)return 65+t;if(t<52)return 97+(t-26);if(t<62)return 48+(t-52);if(t==62)return 43;if(t==63)return 47;throw"n:"+t};return s.writeByte=function(t){for(w=w<<8|t&255,x+=8,g+=1;x>=6;)l(w>>>x-6),x-=6},s.flush=function(){if(x>0&&(l(w<<6-x),w=0,x=0),g%3!=0){let t=3-g%3;for(let u=0;u<t;u+=1)o+="="}},s.toString=function(){return o},s},it=function(w){let x=w,g=0,o=0,s=0,l={};l.read=function(){for(;s<8;){if(g>=x.length){if(s==0)return-1;throw"unexpected end of file./"+s}let u=x.charAt(g);if(g+=1,u=="=")return s=0,-1;if(u.match(/^\s$/))continue;o=o<<6|e(u.charCodeAt(0)),s+=6}let t=o>>>s-8&255;return s-=8,t};let e=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(t==43)return 62;if(t==47)return 63;throw"c:"+t};return l},st=function(w,x){let g=w,o=x,s=new Array(w*x),l={};l.setPixel=function(p,y,h){s[y*g+p]=h},l.write=function(p){p.writeString("GIF87a"),p.writeShort(g),p.writeShort(o),p.writeByte(128),p.writeByte(0),p.writeByte(0),p.writeByte(0),p.writeByte(0),p.writeByte(0),p.writeByte(255),p.writeByte(255),p.writeByte(255),p.writeString(","),p.writeShort(0),p.writeShort(0),p.writeShort(g),p.writeShort(o),p.writeByte(0);let y=2,h=t(y);p.writeByte(y);let a=0;for(;h.length-a>255;)p.writeByte(255),p.writeBytes(h,a,255),a+=255;p.writeByte(h.length-a),p.writeBytes(h,a,h.length-a),p.writeByte(0),p.writeString(";")};let e=function(p){let y=p,h=0,a=0,_={};return _.write=function(P,D){if(P>>>D)throw"length over";for(;h+D>=8;)y.writeByte(255&(P<<h|a)),D-=8-h,P>>>=8-h,a=0,h=0;a=P<<h|a,h=h+D},_.flush=function(){h>0&&y.writeByte(a)},_},t=function(p){let y=1<<p,h=(1<<p)+1,a=p+1,_=u();for(let m=0;m<y;m+=1)_.add(String.fromCharCode(m));_.add(String.fromCharCode(y)),_.add(String.fromCharCode(h));let P=Z(),D=e(P);D.write(y,a);let E=0,I=String.fromCharCode(s[E]);for(E+=1;E<s.length;){let m=String.fromCharCode(s[E]);E+=1,_.contains(I+m)?I=I+m:(D.write(_.indexOf(I),a),_.size()<4095&&(_.size()==1<<a&&(a+=1),_.add(I+m)),I=m)}return D.write(_.indexOf(I),a),D.write(h,a),D.flush(),P.toByteArray()},u=function(){let p={},y=0,h={};return h.add=function(a){if(h.contains(a))throw"dup key:"+a;p[a]=y,y+=1},h.size=function(){return y},h.indexOf=function(a){return p[a]},h.contains=function(a){return typeof p[a]<"u"},h};return l},ft=function(w,x,g){let o=st(w,x);for(let t=0;t<x;t+=1)for(let u=0;u<w;u+=1)o.setPixel(u,t,g(u,t));let s=Z();o.write(s);let l=ot(),e=s.toByteArray();for(let t=0;t<e.length;t+=1)l.writeByte(e[t]);return l.flush(),"data:image/gif;base64,"+l},F=U,ct=U.stringToBytes;window.qrcode=F||S;})();
const APP={S:{},render(){},status(t){APP.S.status=t,APP.render()},ns:"veillee-v1"},QS=new URLSearchParams(location.search),lien=(page,q={})=>{const p=new URLSearchParams(q);LOCAL&&p.set("local","1");const t=p.toString();return page+(t?"?"+t:"")},$=s=>document.querySelector(s),esc=s=>String(s!=null?s:"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]),shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},fmt=t=>(t=Math.max(0,Math.ceil(t)),Math.floor(t/60)+":"+String(t%60).padStart(2,"0")),LOCAL=/[?&]local/.test(location.search),ST=(()=>{try{return LOCAL?sessionStorage:localStorage}catch(e){return null}})(),ld=k=>{try{return JSON.parse(ST.getItem(k)||"null")}catch(e){return null}},sv=(k,v)=>{try{v==null?ST.removeItem(k):ST.setItem(k,JSON.stringify(v))}catch(e){}},rid=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>"abcdefghjkmnpqrstuvwxyz23456789"[b%31]).join(""),AVN={s:6,e:5,f:4,h:9,c:8,o:6,k:8,a:9,g:8,m:12,q:8},SK=["#f9dcc4","#efc39f","#d9a278","#b67a52","#8a5636","#5e3a24"],HC=["#1f1712","#4a2c1a","#7a4a26","#b27a3e","#e3c27a","#c9c4bd","#a2342a","#3b4b7a"],OC=["#7a2e3a","#2e5a7a","#4f6e2e","#8a6a2e","#4a2e7a","#2e7a6a","#3a3a44","#c9b48a"],BGC=[["#4a3566","#1d1429"],["#6a3858","#2a1322"],["#2c5260","#0f2026"],["#5c4824","#22190b"],["#3a5c3a","#132213"],["#5c2434","#220b12"],["#34416a","#11172a"],["#6a5844","#2a2018"]],AVOPT={e:["Doux","Rieur","Sévère","Mi-clos","Grands yeux"],f:["Rasé","Moustache","Barbe courte","Grande barbe"],h:["Courts","Longs","Chignon","Hérissés","Chauve","Frange","Tresses","Bouclés","Queue de cheval"],o:["Tunique","Cape","Tablier","Manteau","Armure","Robe lacée"],a:["Aucun","Chapeau","Capuche","Lunettes","Foulard","Fleur","Bonnet","Couronne de feuilles","Boucles d’oreilles"]},TITLES=["le meunier","la forgeronne","le boulanger","la tisserande","le berger","la guérisseuse","le tavernier","la bûcheronne","le colporteur","la sonneuse de cloches","le pêcheur","la fermière"],ri=n=>Math.floor(Math.random()*n),randAv=()=>{const o={};for(const k in AVN)o[k]=ri(AVN[k]);return Math.random()<.6&&(o.f=0),Math.random()<.4&&(o.a=0),o.m=ri(11),o};function cleanAv(a){a=a||{};const o={};for(const k in AVN){const n=Math.floor(+a[k]);o[k]=n>=0&&n<AVN[k]?n:0}return a.g==null&&a.b!=null&&(o.g=(+a.b||0)%8,o.k=(+a.b||0)%8),o}function shade(hex,p){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=x=>Math.max(0,Math.min(255,Math.round(x+(p>0?(255-x)*p:x*p))));return"#"+[f(r),f(g),f(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}let AVID=0;function avatar(a,sz=28){a=cleanAv(a);const id="a"+ ++AVID,sk=SK[a.s],skd=shade(sk,-.18),hc=HC[a.c],hcd=shade(hc,-.25),oc=OC[a.k],ocd=shade(oc,-.3),ocl=shade(oc,.25),[g1,g2]=BGC[a.g],back={1:`<path d="M27 46q0-26 23-26t23 26l3 36q-7 5-14 0l-3-32H41l-3 32q-7 5-14 0z" fill="${hc}"/>`,6:`<g fill="${hc}">${[0,1,2,3,4].map(i=>`<ellipse cx="29" cy="${56+i*8}" rx="4.6" ry="5"/><ellipse cx="71" cy="${56+i*8}" rx="4.6" ry="5"/>`).join("")}</g>`,7:`<g fill="${hc}">${[[28,52],[72,52],[26,62],[74,62],[30,70],[70,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g>`,8:`<path d="M66 30q16 6 12 30q-2 14-8 22q-4-14-4-26q0-14-6-20z" fill="${hc}"/>`}[a.h]||"",outfit=[`<path d="M41 72l9 13 9-13" fill="${sk}"/><path d="M41 72l9 13 9-13" fill="none" stroke="${ocd}" stroke-width="2"/><path d="M50 85v15" stroke="${ocd}" stroke-width="1.5"/>`,`<path d="M10 100c2-22 18-30 40-30s38 8 40 30H78c-2-14-12-20-28-20s-26 6-28 20z" fill="${ocd}"/><path d="M42 73l8 10 8-10" fill="${sk}"/><circle cx="50" cy="82" r="3.4" fill="#e3c27a" stroke="#8a6a2e"/>`,`<path d="M42 73l8 9 8-9" fill="${sk}"/><path d="M37 82h26l3 18H34z" fill="#efe6d4"/><path d="M40 82l-4-9M60 82l4-9" stroke="#efe6d4" stroke-width="2.5"/><path d="M42 90h16" stroke="#cfc3ab" stroke-width="1.2"/>`,`<path d="M35 71l15 16 15-16 3 7-18 16-18-16z" fill="${ocl}"/><g fill="#e3c27a">${[90,96].map(y=>`<circle cx="50" cy="${y}" r="1.6"/>`).join("")}</g>`,`<path d="M14 100c0-18 14-26 26-27h20c12 1 26 9 26 27z" fill="#8a8f99"/><path d="M22 86q28-12 56 0M18 96q32-12 64 0" stroke="#5b606b" stroke-width="2" fill="none"/><path d="M42 72l8 8 8-8" fill="${sk}"/><g fill="#d6d9df">${[[28,84],[72,84],[24,94],[76,94]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>`,`<path d="M42 72l8 10 8-10" fill="${sk}"/><path d="M46 84l8 5m0-5l-8 5m0 1l8 5m0-5l-8 5" stroke="${ocl}" stroke-width="1.4"/>`][a.o],eyeN=(x,big)=>`<ellipse cx="${x}" cy="47" rx="${big?4.2:3.3}" ry="${big?3.4:2.5}" fill="#fff"/><circle cx="${x}" cy="47.3" r="${big?2.3:1.8}" fill="${big?"#3e6a8a":"#2a1d14"}"/><circle cx="${x+.7}" cy="46.4" r=".7" fill="#fff"/>`,eyes=[eyeN(42)+eyeN(58),'<path d="M38.5 48q3.5-3.6 7 0M54.5 48q3.5-3.6 7 0" stroke="#2a1d14" stroke-width="1.8" fill="none" stroke-linecap="round"/>',eyeN(42)+eyeN(58),'<path d="M38.5 47h7M54.5 47h7" stroke="#2a1d14" stroke-width="1.6" stroke-linecap="round"/><path d="M39.5 47.5q3 2.2 5 0M55.5 47.5q3 2.2 5 0" fill="#2a1d14"/>',eyeN(42,1)+eyeN(58,1)][a.e],brows=a.e===2?`<path d="M37 42l9 2.4M63 42l-9 2.4" stroke="${hcd}" stroke-width="2.4" stroke-linecap="round"/>`:`<path d="M37.5 41.5q4.5-2.4 9 0M53.5 41.5q4.5-2.4 9 0" stroke="${a.h===4?skd:hcd}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`,must=`<path d="M41.5 57.5q4.2-3.4 8.5-.6q4.3-2.8 8.5.6q-4 2.8-8.5 1q-4.5 1.8-8.5-1z" fill="${hc}"/>`,beard=["",must,`<path d="M29.5 48q1 24 20.5 26q19.5-2 20.5-26q-2 13-8 17t-12.5 4q-6.5 0-12.5-4t-8-17z" fill="${hc}"/>`+must,`<path d="M29 47q0 26 10 34q5 5 11 6q6-1 11-6q10-8 10-34q-3 15-9 19t-12 4q-6 0-12-4t-9-19z" fill="${hc}"/>`+must][a.f],front=[`<path d="M29 45q0-22 21-22.5Q71 23 71 45q-4-10-10-12q-6 4-14 3q-8-1-12-3q-5 3-6 12z" fill="${hc}"/>`,`<path d="M29 47q0-24 21-24.5Q71 23 71 47q-6-12-16-14q-8 8-26 14z" fill="${hc}"/>`,`<circle cx="50" cy="19" r="8" fill="${hc}"/><path d="M29 45q0-22 21-22.5Q71 23 71 45q-3-9-9-12q-12 3-24 0q-6 3-9 12z" fill="${hc}"/>`,`<path d="M28 43l3-17 5 8 4-15 5 11 5-13 5 12 4-10 5 13 5-3-2 14q-10-8-21-8t-21 8z" fill="${hc}"/>`,'<ellipse cx="44" cy="30" rx="6" ry="3" fill="#fff" opacity=".18"/>',`<path d="M29 46q0-23 21-23.5Q71 23 71 46h-3q-1-6-3-8l-2 7-3-8-3 8-3-8-3 8-3-8-3 8-3-8-2 7q-2 2-3 8z" fill="${hc}"/>`,`<path d="M29 45q0-22 21-22.5Q71 23 71 45q-4-12-19-14q-1 0-2 2q-1-2-2-2q-15 2-19 14z" fill="${hc}"/>`,`<g fill="${hc}">${[200,222,244,266,288,310,332].map(d=>{const r=d*Math.PI/180;return`<circle cx="${(50+21*Math.cos(r)).toFixed(1)}" cy="${(44+21*Math.sin(r)).toFixed(1)}" r="7.4"/>`}).join("")}</g>`,`<path d="M28 46q-1-24 22-25q20 0 22 18q-14-10-30-2q-6 3-8 12z" fill="${hc}"/><path d="M68 32q6 0 7 4" stroke="${hcd}" stroke-width="3" stroke-linecap="round"/>`][a.h],acc=["",`<ellipse cx="50" cy="27" rx="31" ry="6.5" fill="#2a1a12"/><path d="M34 27q0-17 16-17t16 17z" fill="#3a2418"/><path d="M34.5 23.5h31v3h-31z" fill="${oc}"/>`,`<path d="M21 64q-5-46 29-48t29 48q-5 9-11 13l-3-22q-2-17-15-19q-13 2-15 19l-3 22q-6-4-11-13z" fill="${ocd}"/><path d="M33 56q-1-26 17-28q18 2 17 28" fill="none" stroke="${shade(ocd,-.3)}" stroke-width="1.5"/>`,'<g fill="none" stroke="#1d1420" stroke-width="1.7"><circle cx="42" cy="47" r="5.4"/><circle cx="58" cy="47" r="5.4"/><path d="M47.4 46.5h5.2M36.6 46l-6-2M63.4 46l6-2"/></g><circle cx="42" cy="47" r="5" fill="#fff" opacity=".12"/><circle cx="58" cy="47" r="5" fill="#fff" opacity=".12"/>','<path d="M33 69q17 9 34 0l2 7q-19 10-38 0z" fill="#c43b4a"/><path d="M58 74l6 14-6-2-2 6-3-16z" fill="#a82f3d"/>',`<g transform="translate(67 29)">${[0,72,144,216,288].map(d=>`<ellipse rx="2.6" ry="4.2" transform="rotate(${d}) translate(0 -3.6)" fill="#f2b8c6"/>`).join("")}<circle r="2.2" fill="#f4c76b"/></g>`,'<path d="M28.5 40q0-24 21.5-24t21.5 24z" fill="#3a6a8a"/><path d="M27.5 37.5h45v5h-45z" fill="#e8e0d0" rx="2"/><circle cx="50" cy="14" r="3.4" fill="#e8e0d0"/>',`<g>${[200,225,250,275,300,325,350].map((d,i)=>{const r=d*Math.PI/180,x=50+23*Math.cos(r),y=40+23*Math.sin(r);return`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="4.6" ry="2.4" transform="rotate(${d+90} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${i%2?"#5a8a3a":"#7aa84a"}"/>`}).join("")}<circle cx="50" cy="17" r="2.4" fill="#d2453a"/></g>`,'<circle cx="29.5" cy="56" r="2.4" fill="#e3c27a" stroke="#8a6a2e" stroke-width=".8"/><circle cx="70.5" cy="56" r="2.4" fill="#e3c27a" stroke="#8a6a2e" stroke-width=".8"/>'][a.a];return`<svg class="av" width="${sz}" height="${sz}" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${id}b" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${g1}"/><stop offset="1" stop-color="${g2}"/></radialGradient><radialGradient id="${id}f" cx=".4" cy=".35" r=".75"><stop offset=".6" stop-color="${sk}" stop-opacity="0"/><stop offset="1" stop-color="${skd}" stop-opacity=".55"/></radialGradient><clipPath id="${id}c"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#${id}c)"><rect width="100" height="100" fill="url(#${id}b)"/><circle cx="22" cy="20" r="9" fill="#f4e2b0" opacity=".14"/>${back}<path d="M14 100c0-20 16-28 36-28s36 8 36 28z" fill="${oc}"/>${outfit}<rect x="43" y="58" width="14" height="16" rx="5" fill="${sk}"/><ellipse cx="50" cy="69" rx="8" ry="3" fill="${skd}" opacity=".5"/><ellipse cx="30" cy="49" rx="4" ry="6" fill="${sk}"/><ellipse cx="70" cy="49" rx="4" ry="6" fill="${sk}"/><ellipse cx="50" cy="46" rx="20" ry="23" fill="${sk}"/><ellipse cx="50" cy="46" rx="20" ry="23" fill="url(#${id}f)"/><circle cx="39" cy="55" r="4" fill="#e8767a" opacity=".22"/><circle cx="61" cy="55" r="4" fill="#e8767a" opacity=".22"/>${eyes}${brows}<path d="M50 48q-2.4 6.5-.4 8.6q2 .6 3.6-.8" stroke="${skd}" stroke-width="1.5" fill="none" stroke-linecap="round"/>${a.f,""}<path d="M44.5 61q5.5 ${a.e===1?4.5:a.e===2?.6:2.8} 11 0" stroke="#8a3e3e" stroke-width="1.8" fill="none" stroke-linecap="round"/>${beard}${front}${acc}</g></svg>`}const okPhoto=x=>typeof x=="string"&&x.length<32e3&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x),ME=ld("bv-me")||{id:rid(10),name:""};ME.av||(ME.av=randAv()),ME.av.m==null&&(ME.av.m=ri(11),ME.av.q=ri(8)),ME.title==null&&(ME.title=""),sv("bv-me",ME);const MUSIC=(()=>{const TR={village:"musique/village.mp3",nuit:"musique/nuit.mp3",jour:"musique/jour.mp3",vote:"musique/vote.mp3",victoire:"musique/victoire.mp3",loups:"musique/loups.mp3"},VOL={village:.85,nuit:.8,jour:.6,vote:.62,victoire:.55,loups:.7};let ctx=null,master,fx,on=!1,mode="village",cur=null,duck=1,pref=!1,held=!1;try{pref=localStorage.getItem("bv-music")==="1"}catch(e){}function init(){ctx=new(window.AudioContext||window.webkitAudioContext),master=ctx.createGain(),master.gain.value=0,master.connect(ctx.destination),fx=ctx.createGain(),fx.gain.value=.9,fx.connect(master)}const ramp=(g,v,s)=>{const t=ctx.currentTime;g.gain.cancelScheduledValues(t),g.gain.setValueAtTime(g.gain.value,t),g.gain.linearRampToValueAtTime(v,t+s)};function voice(k,fadeIn){const a=new Audio(TR[k]);a.preload="auto";const src=ctx.createMediaElementSource(a),g=ctx.createGain();g.gain.value=0,src.connect(g),g.connect(master);const v={k,a,g,dead:!1};return a.addEventListener("timeupdate",()=>{if(!v.dead&&on&&cur===v&&!held&&a.duration&&a.currentTime>a.duration-5){const n=voice(k,4);stopV(v,5),cur=n}}),a.addEventListener("ended",()=>{cur===v&&on&&!held&&(cur=voice(k,1.5),stopV(v,.1))}),a.play().then(()=>{v.dead||ramp(g,VOL[k]*duck,fadeIn)}).catch(()=>{}),v}function stopV(v,s){!v||v.dead||(v.dead=!0,ramp(v.g,0,s),setTimeout(()=>{try{v.a.pause(),v.a.removeAttribute("src"),v.a.load()}catch(e){}v.g.disconnect()},s*1e3+200))}function play(){held||cur&&cur.k===mode&&!cur.dead||(stopV(cur,2.5),cur=voice(mode,3))}function start(){ctx||init(),ctx.resume(),on=!0,ramp(master,1,1),play()}function stop(){on=!1,ctx&&ramp(master,0,.8),stopV(cur,.8),cur=null}function save(){try{localStorage.setItem("bv-music",pref?"1":"0")}catch(e){}}pref&&document.addEventListener("pointerdown",function once(){if(document.removeEventListener("pointerdown",once,!0),pref&&!on)try{start()}catch(e){}},!0);function tone(m,t,dur,vol){const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine",o.frequency.value=440*Math.pow(2,(m-69)/12),g.gain.setValueAtTime(0,t),g.gain.linearRampToValueAtTime(vol,t+.015),g.gain.exponentialRampToValueAtTime(1e-4,t+dur),o.connect(g),g.connect(fx),o.start(t),o.stop(t+dur+.1)}function bell(m,t,vol){[[1,1],[2.76,.4],[5.4,.18],[.5,.5]].forEach(([r,a])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=440*Math.pow(2,(m-69)/12)*r,g.gain.setValueAtTime(0,t),g.gain.linearRampToValueAtTime(vol*a,t+.01),g.gain.exponentialRampToValueAtTime(1e-4,t+4.5/r+.5),o.connect(g),g.connect(fx),o.start(t),o.stop(t+6)})}return{get on(){return on||pref&&!ctx},toggle(){try{on||pref&&!ctx?(pref=!1,stop()):(pref=!0,start()),save()}catch(e){}},lancer(){if(pref=!0,!on)try{start()}catch(e){}},hold(b){b!==held&&(held=b,on&&(b?(stopV(cur,.6),cur=null):play()))},setMode(m){!TR[m]||m===mode||(mode=m,on&&play())},duck(d){duck=d?.3:1,on&&cur&&!cur.dead&&ramp(cur.g,VOL[cur.k]*duck,d?.4:1.8)},sting(k){if(!on)return;const t=ctx.currentTime+.05;k==="death"?(bell(45,t,.16),bell(45,t+2.4,.1)):k==="wolves"?bell(41,t,.14):k==="join"?(tone(76,t,.5,.05),tone(83,t+.1,.8,.05)):k==="leave"?(tone(76,t,.5,.04),tone(69,t+.1,.8,.04)):k==="village"&&(bell(69,t,.07),bell(74,t+.2,.06))}}})(),PID=c=>APP.ns+"-"+c,TOP=c=>APP.ns+"/"+c;function mkConn(send,close){const h={data:[],close:[]};return{send,close,on:(e,f)=>h[e].push(f),_fire:(e,x)=>h[e].forEach(f=>f(x))}}const BROKERS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];function loadLib(url,test){return new Promise(r=>{if(test())return r(!0);const e=document.createElement("script");e.src=url,e.onload=()=>r(test()),e.onerror=()=>r(!1),document.head.appendChild(e)})}const libMqtt=()=>loadLib("https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js",()=>!!window.mqtt).then(ok=>ok||loadLib("https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js",()=>!!window.mqtt)),libPeer=()=>loadLib("https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js",()=>!!window.Peer).then(ok=>ok||loadLib("https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js",()=>!!window.Peer)),NETST={relay:0,direct:0},CHIF=(()=>{const te=new TextEncoder,td=new TextDecoder,P256={name:"ECDH",namedCurve:"P-256"},salles={},b64=u=>btoa(String.fromCharCode(...u)),deb64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),joint=(...l)=>{const o=new Uint8Array(l.reduce((n,x)=>n+x.length,0));let i=0;for(const x of l)o.set(x,i),i+=x.length;return o};async function calcul(code){const k=await crypto.subtle.importKey("raw",te.encode(code),"PBKDF2",!1,["deriveBits"]),u=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:te.encode(APP.ns+"/salle"),iterations:6e5},k,512));return{nom:Array.from(u.slice(0,16),x=>x.toString(16).padStart(2,"0")).join(""),sel:u.slice(32)}}async function paire(){const k=await crypto.subtle.generateKey(P256,!1,["deriveBits"]);return{k,pub:new Uint8Array(await crypto.subtle.exportKey("raw",k.publicKey))}}async function canal(moi2,autre,sel,hote2,sortie){const bits=await crypto.subtle.deriveBits({name:"ECDH",public:await crypto.subtle.importKey("raw",autre,P256,!1,[])},moi2.k.privateKey,256),base=await crypto.subtle.importKey("raw",bits,"HKDF",!1,["deriveKey"]),pubs=hote2?[moi2.pub,autre]:[autre,moi2.pub],cle=(sens,usage)=>crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:sel,info:joint(te.encode(sens),...pubs)},base,{name:"AES-GCM",length:256},!1,[usage]),kE=await cle(hote2?"hote":"joueur","encrypt"),kR=await cle(hote2?"joueur":"hote","decrypt");let nE=0,nR=0,file=Promise.resolve();const iv=n=>{const u=new Uint8Array(12);return new DataView(u.buffer).setUint32(8,n),u},scelle=async t=>{const v=iv(++nE);return joint(v.slice(8),new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:v},kE,t)))};return{scelle:o=>scelle(te.encode(JSON.stringify(o))),envoie(o){const t=te.encode(JSON.stringify(o));file=file.then(()=>scelle(t)).then(sortie).catch(e=>console.error(e))},apres(f){file=file.then(f).catch(()=>{})},async ouvre(u){try{const n=new DataView(u.buffer,u.byteOffset).getUint32(0);if(n<=nR)return;const o=JSON.parse(td.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:iv(n)},kR,u.subarray(4))));return nR=n,o}catch(e){}}}}return{joint,te,td,b64,deb64,paire,canal,dispo:()=>!!(window.crypto&&crypto.subtle),salle:code=>salles[code]||(salles[code]=calcul(code)),async accueille(pub,sel,sortie){const moi2=await paire(),x=await canal(moi2,deb64(pub),sel,!0,sortie);return{x,ok:{k:"ok",p:b64(moi2.pub),c:b64(await x.scelle("ok"))}}},async verifie(moi2,m,sel,sortie){try{const x=await canal(moi2,deb64(m.p),sel,!1,sortie);return await x.ouvre(deb64(m.c))==="ok"?x:null}catch(e){return null}},file(f){let q=Promise.resolve();return x=>{q=q.then(()=>f(x)).catch(e=>console.error(e))}}}})(),NET={host(code,onConn,onReady,onErr){if(LOCAL){const bc=new BroadcastChannel(PID(code)),cs={};bc.onmessage=e=>{const m=e.data;if(m.to==="host")if(m.k==="open"){const c=mkConn(d=>bc.postMessage({to:m.cid,k:"msg",d}),()=>bc.postMessage({to:m.cid,k:"close"}));cs[m.cid]=c,bc.postMessage({to:m.cid,k:"ok"}),onConn(c)}else m.k==="msg"&&cs[m.cid]?cs[m.cid]._fire("data",m.d):m.k==="close"&&cs[m.cid]&&(cs[m.cid]._fire("close"),delete cs[m.cid])},NETST.relay=1,bc.postMessage({to:"tous",k:"close"}),setTimeout(onReady,0);return}let ready=!1;const ok=()=>{ready?APP.render():(ready=!0,onReady())};if(!CHIF.dispo())return onErr("none");setTimeout(()=>{ready||onErr("none")},12e3),CHIF.salle(code).then(({nom,sel})=>{libMqtt().then(has=>{has&&BROKERS.forEach(url=>{const cs={};let cl;try{cl=mqtt.connect(url,{clientId:"bvh-"+rid(10),clean:!0,connectTimeout:6e3,reconnectPeriod:3e3,keepalive:20})}catch(e){return}const pub=(cid,o)=>cl.publish(TOP(nom)+"/c/"+cid,o instanceof Uint8Array?o:JSON.stringify(o));cl.on("connect",()=>cl.subscribe(TOP(nom)+"/h",err=>{err||(NETST.relay++,cl.publish(TOP(nom)+"/tous",JSON.stringify({k:"close"})),ok())})),cl.on("offline",()=>{NETST.relay=Math.max(0,NETST.relay-1),APP.render()});const recu=CHIF.file(async b=>{if(b[0]!==123){const s2=cs[CHIF.td.decode(b.subarray(0,12))],d=s2&&await s2.x.ouvre(b.subarray(12));d!==void 0&&s2.c._fire("data",d);return}let m;try{m=JSON.parse(CHIF.td.decode(b))}catch(e){return}if(!m||!m.cid)return;const cid=String(m.cid),s=cs[cid];if(m.k==="open"){if(s)return pub(cid,s.ok);if(!/^[a-z0-9]{12}$/.test(cid))return;let r;try{r=await CHIF.accueille(m.p,sel,u=>pub(cid,u))}catch(e){return}const c=mkConn(r.x.envoie,()=>r.x.apres(()=>pub(cid,{k:"close"})));cs[cid]={c,x:r.x,ok:r.ok},pub(cid,r.ok),onConn(c)}else m.k==="close"&&s&&(delete cs[cid],s.c._fire("close"))});cl.on("message",(t,b)=>recu(b))})}),libPeer().then(has=>{if(!has)return;const open=n=>{const p=new Peer(PID(nom));p.on("open",()=>{NETST.direct=1,ok()}),p.on("error",e=>{e.type==="unavailable-id"&&(NETST.direct=0,p.destroy(),n<10&&setTimeout(()=>open(n+1),4e3))}),p.on("connection",c=>{let w,x;const envoi=d=>{try{c.send(d)}catch(e){}};c.on("data",CHIF.file(async m=>{if(w){const d=await x.ouvre(new Uint8Array(m));d!==void 0&&w._fire("data",d);return}if(!m||m.k!=="open")return;let r;try{r=await CHIF.accueille(m.p,sel,envoi)}catch(e){return}x=r.x,w=mkConn(x.envoie,()=>x.apres(()=>c.close())),envoi(r.ok),onConn(w)})),c.on("close",()=>w&&w._fire("close")),c.on("error",()=>w&&w._fire("close"))}),p.on("disconnected",()=>{if(NETST.direct=0,!p.destroyed)try{p.reconnect()}catch(e){}})};open(0)})}).catch(()=>onErr("none"))},join(code,onOpen,onData,onClose,onErr){if(LOCAL){const bc=new BroadcastChannel(PID(code)),cid=rid(8);let ok=!1;bc.onmessage=e=>{const m=e.data;m.to!==cid&&!(m.to==="tous"&&ok)||(m.k==="ok"?(ok=!0,onOpen(d=>bc.postMessage({to:"host",k:"msg",cid,d}))):m.k==="msg"?onData(m.d):m.k==="close"&&(bc.close(),onClose()))},addEventListener("beforeunload",()=>bc.postMessage({to:"host",k:"close",cid})),bc.postMessage({to:"host",k:"open",cid}),setTimeout(()=>{ok||(bc.close(),onErr("peer-unavailable"))},2500);return}if(!CHIF.dispo())return onErr("lib");CHIF.salle(code).then(({nom,sel})=>{const direct=()=>{APP.status("Recherche de la partie "+code+" (connexion directe)…"),libPeer().then(has=>{if(!has)return onErr("lib");const p=new Peer;let opened=!1;const to=setTimeout(()=>{opened||(p.destroy(),onErr("peer-unavailable"))},9e3);p.on("error",e=>{clearTimeout(to),opened||onErr(e.type)}),p.on("open",async()=>{const moi2=await CHIF.paire(),c=p.connect(PID(nom),{reliable:!0}),envoi=d=>{try{c.send(d)}catch(e){}};let x;c.on("open",()=>envoi({k:"open",p:CHIF.b64(moi2.pub)})),c.on("data",CHIF.file(async m=>{if(x){const d=await x.ouvre(new Uint8Array(m));d!==void 0&&onData(d);return}!m||m.k!=="ok"||(x=await CHIF.verifie(moi2,m,sel,envoi),x&&!p.destroyed&&(opened=!0,clearTimeout(to),onOpen(x.envoie)))})),c.on("close",()=>{p.destroy(),opened&&onClose()})})})};libMqtt().then(has=>{if(!has)return direct();let i=0;const tryB=async()=>{if(i>=BROKERS.length)return direct();const moi2=await CHIF.paire(),url=BROKERS[i++],cid=rid(12);let opened=!1,dead=!1,cl,x;APP.status("Recherche de la partie "+code+" (relais "+i+"/"+BROKERS.length+")…");try{cl=mqtt.connect(url,{clientId:"bvc-"+cid,clean:!0,connectTimeout:5e3,reconnectPeriod:0,keepalive:15,will:{topic:TOP(nom)+"/h",payload:JSON.stringify({cid,k:"close"}),qos:0,retain:!1}})}catch(e){return tryB()}const fail=()=>{if(!dead){dead=!0,clearTimeout(to);try{cl.end(!0)}catch(e){}opened?onClose():tryB()}},to=setTimeout(()=>{opened||fail()},9e3),send=o=>cl.publish(TOP(nom)+"/h",JSON.stringify(Object.assign({cid},o))),envoi=u=>cl.publish(TOP(nom)+"/h",CHIF.joint(CHIF.te.encode(cid),u));cl.on("connect",()=>cl.subscribe([TOP(nom)+"/c/"+cid,TOP(nom)+"/tous"],()=>{const ask=()=>{opened||dead||(send({k:"open",p:CHIF.b64(moi2.pub)}),setTimeout(ask,1500))};ask()}));const recu=CHIF.file(async([t,b])=>{if(dead)return;if(b[0]!==123){const d=x&&await x.ouvre(b);d!==void 0&&!dead&&onData(d);return}let m;try{m=JSON.parse(CHIF.td.decode(b))}catch(e){return}if(m.k==="ok"&&!opened){const y=await CHIF.verifie(moi2,m,sel,envoi);y&&!dead&&(x=y,opened=!0,clearTimeout(to),onOpen(x.envoie))}else m.k==="close"&&(opened||!t.endsWith("/tous"))&&fail()});cl.on("message",(t,b)=>recu([t,b])),cl.on("error",fail),cl.on("close",()=>{(opened||dead)&&fail()}),addEventListener("beforeunload",()=>{try{send({k:"close"})}catch(e){}})};tryB()})}).catch(()=>onErr("lib"))}},rnd=a=>a[Math.floor(Math.random()*a.length)],BOTS=["Albane","Basile","Céleste","Dorian","Elsa","Firmin","Gaspard","Hortense","Isidore","Jeanne","Léon","Margot","Noé","Octavie","Pia","Quentin","Rose"],lag=d=>`animation-delay:-${(performance.now()/1e3%d).toFixed(2)}s`;function pine(x,b,h){const w=h*.42;let d="";for(let i=0;i<4;i++){const t=b-h+i*h*.2,bw=w*(.38+i*.2),by=t+h*.34;d+=`M${x} ${t.toFixed(1)}L${(x+bw*.5).toFixed(1)} ${by.toFixed(1)}L${(x+bw*.18).toFixed(1)} ${(by-1.5).toFixed(1)}L${(x+bw*.62).toFixed(1)} ${(by+h*.06).toFixed(1)}L${(x-bw*.62).toFixed(1)} ${(by+h*.06).toFixed(1)}L${(x-bw*.18).toFixed(1)} ${(by-1.5).toFixed(1)}L${(x-bw*.5).toFixed(1)} ${by.toFixed(1)}Z`}return d+`M${x-1.4} ${b-h*.12}h2.8V${b}h-2.8Z`}function ridge(y0,amp,seed,step=18){let d=`M0 260V${y0}`;for(let x=0;x<=1e3;x+=step){const y=y0-amp*(Math.sin(x*.006+seed)*.55+Math.sin(x*.017+seed*2.3)*.3+Math.sin(x*.041+seed*5.1)*.15);d+=`L${x} ${y.toFixed(1)}`}return d+"V260Z"}function scene(day,sm,tall){const id=(tall?"t":sm?"s":"b")+(day?"d":"n"),B=236,Y0=tall?-150:0;let stars="";if(!day)for(let i=0;i<(tall?260:110);i++){const x=(i*389+i*i*13)%1e3,y=Y0+(i*i*7+i*31)%(150-Y0),r=i%7?.6:1.2;stars+=`<circle cx="${x}" cy="${y}" r="${r}"${i%9===0?` class="tw" style="animation-delay:-${i%4}s"`:""}/>`}const mx=day?300:635,my=tall?-20:sm?day?150:120:day?118:78,mr=day?44:sm?20:30,P=day?{s0:"#b5d6dc",s1:"#f6d27e",s2:"#f3b32a",far:"#f2b49c",mid:"#e4472b",vil:"#1d4e89",fg:"#1c1b22",win:"#f3b32a"}:{s0:"#1d4e89",s1:"#1d4e89",s2:"#3f78b0",far:"#173f70",mid:"#1f7a5c",vil:"#e4472b",fg:"#1c1b22",win:"#f3b32a"},trees=[];for(let x=-10;x<1010;x+=11){const h=16+x*7919%13;trees.push(pine(x+x*31%5,B-38+Math.sin(x*.012)*6,h))}const fg=[[18,150],[66,112],[112,138],[150,96],[862,104],[902,146],[948,118],[990,156]].map(([x,h])=>pine(x,B+18,h)).join(""),house=(x,w,h,r,o={})=>{const b=B-24;let s=`<path d="M${x} ${b}V${b-h}L${x+w/2} ${b-h-r}L${x+w} ${b-h}V${b}Z"/>`;return o.ch&&(s+=`<rect x="${x+w*.68}" y="${b-h-r*.8}" width="5" height="${r*.7}"/>`),o.win&&(s+=`<rect class="win" style="${lag(5)}" x="${x+w*.3}" y="${b-h*.66}" width="${w*.18}" height="${h*.3}" fill="${P.win}"/>`+(o.win>1?`<rect x="${x+w*.58}" y="${b-h*.66}" width="${w*.18}" height="${h*.3}" fill="${P.win}" opacity=".8"/>`:"")),o.ch&&!day&&(s+=`<circle class="smoke" filter="url(#bl${id})" style="${lag(7)}" cx="${x+w*.68+2.5}" cy="${b-h-r*.85}" r="5" fill="#9aa6ad"/><circle class="smoke" filter="url(#bl${id})" style="animation-delay:-${((performance.now()/1e3+3.5)%7).toFixed(2)}s" cx="${x+w*.68+3}" cy="${b-h-r*.85}" r="4" fill="#9aa6ad"/>`),s},vb=B-24,church=`<path d="M470 ${vb}V${vb-40}h34V${vb}Z M478 ${vb-40}V${vb-62}l9-12 9 12V${vb-40}Z M486 ${vb-74}V${vb-96}h2V${vb-74}Z"/><rect x="483" y="${vb-90}" width="8" height="2"/><circle cx="487" cy="${vb-54}" r="3.4" fill="${P.win}" opacity=".9"/>`;return`<svg class="scene" viewBox="0 ${Y0} 1000 ${260-Y0}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.s0}"/><stop offset=".6" stop-color="${P.s1}"/><stop offset="1" stop-color="${P.s2}"/></linearGradient>
  <filter id="bl${id}" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="2.6"/></filter><linearGradient id="fade${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1b22" stop-opacity="0"/><stop offset="1" stop-color="#1c1b22"/></linearGradient></defs>
  <rect y="${Y0}" width="1000" height="${260-Y0}" fill="url(#sky${id})"/>
  ${day?"":`<g fill="#ece4d3" opacity=".75">${stars}</g>`}
  <circle cx="${mx}" cy="${my}" r="${mr}" fill="${day?"#e4472b":"#f3b32a"}" />
  ${day?"":`<g fill="#e4902a"><circle cx="${mx-mr*.3}" cy="${my-mr*.2}" r="${mr*.18}"/><circle cx="${mx+mr*.28}" cy="${my+mr*.3}" r="${mr*.12}"/><circle cx="${mx+mr*.18}" cy="${my-mr*.38}" r="${mr*.08}"/></g>`}
  <path d="${ridge(150,46,1.3,14)}" fill="${P.far}"/>
  <path d="${ridge(188,22,4.1)}" fill="${P.mid}"/>
  <path fill="${P.mid}" d="${trees.join("")}"/>
  <path d="M230 ${B}Q290 ${vb+4} 330 ${vb}Q420 ${vb-26} 520 ${vb-20}T715 ${vb}Q765 ${vb+6} 810 ${B}Z" fill="${P.vil}"/>
  <g fill="${P.vil}">${house(330,36,26,20,{win:1,ch:1})}${house(372,28,20,16)}${house(404,44,32,24,{win:2,ch:1})}${house(452,16,18,12)}${church}${house(512,30,24,18,{win:1})}${house(548,40,30,22,{ch:1,win:1})}${house(594,28,22,16,{win:1})}${house(628,34,24,18,{ch:1})}${house(668,24,18,14,{win:1})}</g>
  <path d="M0 ${B}Q250 ${B-14} 500 ${B-6}T1000 ${B-4}V260H0Z" fill="${P.fg}"/>
  <path fill="${P.fg}" d="${fg}"/>
  ${day?"":`<g class="eyes" style="${lag(7)}" fill="#e2563c"><ellipse cx="128" cy="${B-6}" rx="2.4" ry="1.4"/><ellipse cx="138" cy="${B-6}" rx="2.4" ry="1.4"/></g>`}
  <rect y="200" width="1000" height="60" fill="url(#fade${id})"/></svg>`}const ICO={music:'<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',voice:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',card:'<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 8l2.5 4L12 16l-2.5-4z"/></svg>',book:'<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/></svg>'},TABS=[["visage","Visage"],["cheveux","Cheveux"],["tenue","Tenue"],["acc","Accessoire"],["fond","Fond"],["photo","Photo"]];function meFace(sz){return ME.usePhoto&&okPhoto(ME.photo)?`<img class="av" src="${ME.photo}" width="${sz}" height="${sz}" alt="Ta photo">`:avatar(ME.av,sz)}function tiles(k){const a=cleanAv(ME.av);return`<div class="tiles">${AVOPT[k].map((l,i)=>`<button class="tile ${a[k]===i?"on":""}" data-a="avset" data-v="${k}:${i}" aria-pressed="${a[k]===i}">${avatar(Object.assign({},a,{[k]:i}),64)}<span>${l}</span></button>`).join("")}</div>`}function sw(k,cols){const a=cleanAv(ME.av);return`<div class="swatches">${cols.map((c,i)=>`<button class="sw ${a[k]===i?"on":""}" data-a="avset" data-v="${k}:${i}" style="background:${Array.isArray(c)?`radial-gradient(circle at 35% 30%,${c[0]},${c[1]})`:c}" aria-label="Couleur ${i+1}" aria-pressed="${a[k]===i}"></button>`).join("")}</div>`}function atelier(){const t=APP.S.atab||"visage";let body="";return t==="visage"?body=`<h4>Teint</h4>${sw("s",SK)}<h4>Regard</h4>${tiles("e")}<h4>Barbe</h4>${tiles("f")}`:t==="cheveux"?body=`<h4>Couleur</h4>${sw("c",HC)}<h4>Coiffure</h4>${tiles("h")}`:t==="tenue"?body=`<h4>Couleur</h4>${sw("k",OC)}<h4>Vêtement</h4>${tiles("o")}`:t==="acc"?body=`<h4>Accessoire</h4>${tiles("a")}`:t==="fond"?body=`<h4>Ciel derrière toi</h4>${sw("g",BGC)}`:body=`<h4>Ta photo</h4><p class="note">Choisis une image sur ton ordinateur ou ton téléphone, puis cadre ton visage. Elle reste sur ton appareil et n’est envoyée qu’aux joueurs de ta partie, en petite taille.</p>
    <label class="btn filebtn"><input type="file" id="photoin" accept="image/*" hidden>Choisir une photo</label>
    ${APP.S.crop?`<div class="cropwrap"><canvas id="cropc" width="480" height="480" aria-label="Recadrage : fais glisser pour déplacer"></canvas><label class="row" style="margin-top:10px"><span>Zoom</span><input type="range" id="cropz" min="1" max="4" step="0.01" value="${APP.S.crop.z}" style="flex:1"></label><p class="note">Fais glisser l’image pour placer ton visage dans le cercle.</p><div class="row"><button class="btn" data-a="cropok">Utiliser cette photo</button><button class="ghost" data-a="cropno">Annuler</button></div></div>`:""}
    ${ME.photo&&!APP.S.crop?`<div class="row" style="margin-top:12px">${`<img class="av" src="${ME.photo}" width="64" height="64" alt="">`}<label class="tg"><input type="checkbox" id="usephoto" ${ME.usePhoto?"checked":""}> Utiliser ma photo comme portrait</label><button class="ghost small" data-a="photodel">Supprimer la photo</button></div>`:""}`,`<section class="card atelier"><div class="atl"><div class="avstage">${meFace(176)}</div><div class="avname"><b>${esc(ME.name||"Ton prénom")}</b><span class="mut">${esc(ME.title||"")}</span></div>
   <label for="nm">Prénom</label><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Prénom" autocomplete="off">
   <label for="ttl">Titre (facultatif)</label><input id="ttl" maxlength="24" value="${esc(ME.title||"")}" placeholder="ex : la boulangère" autocomplete="off">
   <button class="ghost" data-a="avrnd" style="margin-top:10px">Portrait au hasard</button></div>
   <div class="atr"><h3>Ton personnage</h3><div class="tabs" role="tablist">${TABS.map(([k,l])=>`<button role="tab" class="tab ${t===k?"on":""}" aria-selected="${t===k}" data-a="atab" data-v="${k}">${l}</button>`).join("")}</div><div class="tabbody">${body}</div></div></section>`}function drawCrop(){const c=$("#cropc");if(!c||!APP.S.crop)return;const x=c.getContext("2d"),C=APP.S.crop,W=c.width,sc=Math.max(W/C.img.width,W/C.img.height)*C.z;x.fillStyle="#0c0f12",x.fillRect(0,0,W,W),x.drawImage(C.img,W/2-C.img.width*sc/2+C.ox,W/2-C.img.height*sc/2+C.oy,C.img.width*sc,C.img.height*sc),x.save(),x.fillStyle="rgba(10,6,14,.62)",x.beginPath(),x.rect(0,0,W,W),x.arc(W/2,W/2,W*.42,0,Math.PI*2,!0),x.fill("evenodd"),x.restore(),x.strokeStyle="#c9a45e",x.lineWidth=3,x.beginPath(),x.arc(W/2,W/2,W*.42,0,Math.PI*2),x.stroke()}function exportCrop(){const C=APP.S.crop,W=480,R=W*.42,o=document.createElement("canvas");o.width=o.height=144;const x=o.getContext("2d"),f=144/(2*R),sc=Math.max(W/C.img.width,W/C.img.height)*C.z;x.fillStyle="#0c0f12",x.fillRect(0,0,144,144),x.setTransform(f,0,0,f,-(W/2-R)*f,-(W/2-R)*f),x.drawImage(C.img,W/2-C.img.width*sc/2+C.ox,W/2-C.img.height*sc/2+C.oy,C.img.width*sc,C.img.height*sc);let q=.85,d=o.toDataURL("image/jpeg",q);for(;d.length>3e4&&q>.3;)q-=.15,d=o.toDataURL("image/jpeg",q);return d}document.addEventListener("change",e=>{if(e.target.id!=="photoin")return;const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader;r.onload=()=>{const im=new Image;im.onload=()=>{APP.S.crop={img:im,z:1,ox:0,oy:0},APP.render()},im.onerror=()=>{APP.S.err="Cette image ne peut pas être lue. Essaie une photo JPEG ou PNG.",APP.render()},im.src=r.result},r.readAsDataURL(f)}),document.addEventListener("input",e=>{e.target.id==="cropz"&&APP.S.crop&&(APP.S.crop.z=+e.target.value,drawCrop())}),document.addEventListener("pointerdown",e=>{if(e.target.id!=="cropc"||!APP.S.crop)return;const c=e.target,k=c.width/c.getBoundingClientRect().width;let lx=e.clientX,ly=e.clientY;c.setPointerCapture(e.pointerId);const mv=ev=>{APP.S.crop.ox+=(ev.clientX-lx)*k,APP.S.crop.oy+=(ev.clientY-ly)*k,lx=ev.clientX,ly=ev.clientY,drawCrop()},up=()=>{c.removeEventListener("pointermove",mv),c.removeEventListener("pointerup",up)};c.addEventListener("pointermove",mv),c.addEventListener("pointerup",up)});const CREDIT='<p class="credit">Musique : <a href="https://tannerhelland.com/music.html" target="_blank" rel="noopener">Tanner Helland</a>, licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener">CC BY 4.0</a> (« Surreptitious », « The Haunting », « Hidden Tears », « Halls of Despair », « Daybreak », « Nevermore »).</p>';function saveName(){const el=$("#nm");return el&&(ME.name=el.value.trim().slice(0,18),sv("bv-me",ME)),ME.name}const ATUI={avrnd:()=>{const{m,q}=ME.av;ME.av={...randAv(),m,q},ME.usePhoto=!1,sv("bv-me",ME),APP.render()},avset:v=>{const[k,i]=v.split(":"),a=cleanAv(ME.av);k in AVN&&(a[k]=+i,ME.av=cleanAv(a),ME.usePhoto=!1,sv("bv-me",ME),APP.render())},atab:v=>{APP.S.atab=v,APP.render()},cropok:()=>{ME.photo=exportCrop(),ME.usePhoto=!0,ME.av=cleanAv({...ME.av,m:11}),APP.S.crop=null,sv("bv-me",ME),APP.render()},cropno:()=>{APP.S.crop=null,APP.render()},photodel:()=>{ME.photo=null,ME.usePhoto=!1,sv("bv-me",ME),APP.render()}};document.addEventListener("input",e=>{if(e.target.id==="ttl"){ME.title=e.target.value.slice(0,24),sv("bv-me",ME);const t=$(".avname span");t&&(t.textContent=ME.title)}if(e.target.id==="nm"){const t=$(".avname b");t&&(t.textContent=e.target.value.trim()||"Ton prénom")}}),document.addEventListener("change",e=>{e.target.id==="nm"?saveName():e.target.id==="usephoto"&&(ME.usePhoto=e.target.checked&&okPhoto(ME.photo),sv("bv-me",ME),APP.render())});const SFX=(()=>{let c=null,bus=null,lit=null,parole=null,on=ld("sfx")!==!1,voix=ld("voix")!==!1,fondS=null,fondG=null,enVoix=null;const NOMS=["intro","fin","annonce","question","valide","tic","tac","roulement","elimine","bon1","bon2","bon3","rate1","rate2","rate3","neutre","arrive","rideau","rires","bravos","blague","reflexion"],VAR={bon:3,rate:3},FORCE={intro:.6,fin:.62,annonce:.62,question:.3,valide:.6,tic:.3,tac:.3,roulement:.6,elimine:.45,bon:.55,rate:.42,neutre:.4,arrive:.32,rideau:.35,rires:.5,bravos:.5,blague:.45},B={},tour={},charger=u=>B[u]=B[u]||fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,non)=>c.decodeAudioData(b,ok,non))).catch(()=>(delete B[u],null)),piste=n=>charger("sons/"+n+".mp3?v=24"),init=()=>{if(!c){c=new(window.AudioContext||window.webkitAudioContext);const k=c.createDynamicsCompressor();k.threshold.value=-14,k.connect(c.destination),bus=c.createGain(),bus.connect(k),lit=c.createGain(),lit.connect(k),parole=c.createGain(),parole.gain.value=1.15,parole.connect(k),on&&NOMS.forEach(piste)}c.state==="suspended"&&c.resume()};document.addEventListener("pointerdown",()=>{if(on||voix)try{init()}catch(e){}},{capture:!0}),document.addEventListener("keydown",()=>{if(window.TELE&&(on||voix)||c&&c.state==="suspended")try{init()}catch(e){}},{capture:!0});const pret=()=>c&&c.state==="running",sourdine=x=>{if(c)for(const g of[bus,lit])g.gain.setTargetAtTime(x?.38:1,c.currentTime,x?.05:.25)};return{muet:!1,get on(){return on},get voix(){return voix},jouer(k,dans=0){var _a;if(!on||this.muet||!pret()||!FORCE[k])return;const n=VAR[k]?k+(1+(tour[k]=(((_a=tour[k])!=null?_a:-1)+1)%VAR[k])):k,t0=c.currentTime;piste(n).then(b=>{const t=t0+dans;if(!b||c.currentTime-t>.6)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b,(k==="valide"||k==="elimine")&&(s.playbackRate.value=.94+Math.random()*.12),g.gain.value=FORCE[k],s.connect(g),g.connect(bus),s.start(Math.max(t,c.currentTime))})},fond(x){if(x&&(!on||this.muet||!pret())&&(x=!1),!!x==!!fondG)return;if(!x){const s=fondS,g2=fondG;fondS=fondG=null,g2.gain.cancelScheduledValues(c.currentTime),g2.gain.setTargetAtTime(0,c.currentTime,.12),s&&s.stop(c.currentTime+.8);return}const g=fondG=c.createGain();g.gain.value=0,g.gain.setTargetAtTime(.26,c.currentTime+.2,.5),g.connect(lit),piste("reflexion").then(b=>{if(!b||fondG!==g)return;const s=fondS=c.createBufferSource();s.buffer=b,s.loop=!0,s.loopEnd=Math.min(b.duration,3840/116),s.connect(g),s.start()})},async parler(id){if(this.taire(),!voix||this.muet||!pret())return 0;const jeton=enVoix={},b=await charger("voix/"+id+".mp3");if(!b||enVoix!==jeton)return 0;const s=c.createBufferSource();return s.buffer=b,s.connect(parole),jeton.s=s,sourdine(!0),s.onended=()=>{enVoix===jeton&&(enVoix=null,sourdine(!1))},s.start(),b.duration*1e3},taire(){const j=enVoix;if(enVoix=null,j&&j.s)try{j.s.stop()}catch(e){}sourdine(!1)},prevoir(id){voix&&c&&charger("voix/"+id+".mp3")},basculer(){if(on=!on,sv("sfx",on),on)try{init(),NOMS.forEach(piste),this.jouer("valide")}catch(e){}else this.fond(!1)},basculerVoix(){if(voix=!voix,sv("voix",voix),voix)try{init()}catch(e){}else this.taire()}}})(),affiche=(k,large)=>{const P="#f2e6cd",R="#e4472b",B="#1d4e89",J="#f3b32a",N="#1c1b22",V="#1f7a5c",O="#f2b49c",C="#b5d6dc",M='style="mix-blend-mode:multiply"',fond=c=>`<rect x="-200" y="-10" width="700" height="420" fill="${c}"/>`,profil=(c,x,f,nez="L236 150 ")=>`<path transform="translate(${x} 40) scale(${f?-1.25:1.25} 1.25)" fill="${c}" d="M12 400V292Q18 242 84 236V204Q22 182 22 104 22 16 112 16T202 104${nez}203 153Q204 214 154 217V236Q212 242 218 292V400Z"/>`,loup=(c,o)=>`<path fill="${c}" d="M-88-120L-34-84Q0-96 34-84L88-120C92-40 70 40 0 96-70 40-92-40-88-120Z"/><path class="a-yeux" fill="${o}" d="M-52-26L-14-4Q-38 12-52-26ZM52-26L14-4Q38 12 52-26Z"/>`;return`<svg class="affiche" viewBox="${large?"-160 0 620 400":"0 0 300 400"}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${{quiz:()=>fond(B)+`<circle class="a-flotte" cx="330" cy="70" r="150" fill="#3f78b0"/><circle class="a-flotte b" cx="-60" cy="250" r="120" fill="#3f78b0"/><g transform="translate(18 6) scale(.88)"><path d="M72 142A78 78 0 1 1 188 210Q150 232 150 268" fill="none" stroke="${J}" stroke-width="56"/><circle class="a-rebond" cx="150" cy="322" r="34" fill="${R}"/></g>`,blindtest:()=>fond(J)+`<circle cx="128" cy="140" r="168" fill="${N}"/><g fill="none" stroke="#4a4a55" stroke-width="3"><circle cx="128" cy="140" r="150"/><circle cx="128" cy="140" r="124"/><circle cx="128" cy="140" r="98"/></g><g class="a-disque"><circle cx="128" cy="140" r="64" fill="${R}"/><path d="M128 76A64 64 0 0 1 192 140H128Z" fill="${O}"/><path d="M128 14V-10M128 290V266" stroke="#4a4a55" stroke-width="7"/></g><circle cx="128" cy="140" r="10" fill="${J}"/><circle cx="300" cy="60" r="104" fill="${O}" ${M}/><path class="a-bras" d="M282 40V160L206 210" fill="none" stroke="${P}" stroke-width="15"/><circle cx="282" cy="40" r="23" fill="${P}"/>`,croquis:()=>fond(V)+`<path class="a-trait" pathLength="100" d="M-200 250C-100 60 -40 330 40 220S150 60 108 150 220 250 176 246" fill="none" stroke="${P}" stroke-width="17" stroke-linecap="round"/><g class="a-crayon"><g transform="rotate(-52)"><path d="M0 0L62-34V34Z" fill="${P}"/><path d="M0 0L24-13V13Z" fill="${N}"/><path d="M62-34H330V34H62Z" fill="${J}"/><path d="M62 6H330V34H62Z" fill="${R}"/></g></g>`,intrus:()=>{let o="";for(let y=0;y<4;y++)for(let x=-3;x<7;x++){const X=x*82+27+(y%2?41:0),Y=y*80+40;x===2&&y===2||(o+=`<circle cx="${X}" cy="${Y}" r="34" fill="${B}"/><g class="a-regard" style="--k:${(x*7+y*3+40)%5}" fill="${P}"><circle cx="${X+9}" cy="${Y-4}" r="5"/><circle cx="${X-9}" cy="${Y-4}" r="5"/></g>`)}return fond(C)+o+`<g class="a-guette"><g transform="translate(191 204) scale(.52)">${loup(R,P)}</g></g>`},menteurs:()=>fond(R)+`<circle cx="236" cy="96" r="94" fill="${J}"/>${profil(N,-96,0)}<path class="a-nez" d="M150 176L600 184V226L150 232Z" fill="${N}"/><circle cx="106" cy="178" r="12" fill="${P}"/><path d="M100 262h46" stroke="${P}" stroke-width="10"/>`,connais:()=>fond(O)+`<g class="a-vers b">${profil("#3f78b0",428,1)}<path d="M196 180q18-19 36 0" fill="none" stroke="${N}" stroke-width="9"/></g><g class="a-vers" ${M}>${profil("#ea5a3c",-128,0)}</g><g class="a-vers"><circle cx="80" cy="180" r="11" fill="${P}"/></g>`,quidenous:()=>{const b=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle r="40"/><path d="M-62 300V110Q-62 54 0 54T62 110V300Z"/></g>`;return fond("#bcd9c0")+[-160,-60,40,140,240,340,440].map(x=>b(x,120,V)).join("")+[-110,-10,310,410].map(x=>b(x,190,N)).join("")+b(150,196,R,1.35)+`<path class="a-couronne" d="M108 156L98 88 128 114 150 74 172 114 202 88 192 156Z" fill="${J}"/>`},loupgarou:()=>fond(N)+`<circle cx="150" cy="150" r="136" fill="${J}"/><circle class="a-flotte" cx="210" cy="112" r="120" fill="${O}" ${M}/><path d="M-200 330L-150 210-100 330-60 190-10 330 M310 330L356 200 404 330 446 220 500 330" fill="${V}"/><g transform="translate(150 196) scale(1.36)">${loup(B,R)}</g>`,mot:()=>{const t=(x,y,r,c,f,l)=>`<g class="a-carton" style="--k:${l==="M"?0:l==="O"?1:2}"><g transform="translate(${x} ${y}) rotate(${r})"><path d="M-62-62H62V62H-62Z" fill="${f}"/><text y="38" text-anchor="middle" font-family="Anybody,Arial Black,sans-serif" font-weight="900" font-size="108" fill="${c}">${l}</text></g></g>`;return fond("#f6d27e")+t(92,78,-7,P,B,"M")+t(208,152,6,P,R,"O")+t(98,250,-3,P,V,"T")},frise:()=>fond(B)+`<circle cx="150" cy="170" r="150" fill="#3f78b0"/><g class="a-sablier"><path d="M52 24H248L150 178Z" fill="${J}"/><path d="M52 320H248L150 166Z" fill="${R}"/><path d="M95 92H205L150 178Z" fill="${P}"/><path d="M36 4H264V28H36ZM36 316H264V340H36Z" fill="${N}"/></g>`}[k]()}</svg>`},JEUX={},ACTIONS={},S={role:null,view:null,photos:{},status:"",send:null,code:"",err:"",inst:null,wl:null,toasts:[],page:"accueil",atelier:!1,patience:0,copie:!1};APP.S=S,APP.render=()=>render(),APP.ns="veillee-v1";let U={},uKey="",H=null,botT=null;const conns={},VUS=(()=>{const M={},dernier={},emp=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h.toString(36)},lire=k=>ld("vus-"+k)||M[k]||[];return{noter(k,...T){const C=T.map(emp),j=C.join();dernier[k]!==j&&(dernier[k]=j,sv("vus-"+k,M[k]=lire(k).filter(x=>!C.includes(x)).concat(C).slice(-2e3)))},trier(k,L,texte=x=>x){const R=new Map(lire(k).map((x,i)=>[x,i])),A=L.map(x=>{var _a;return[(_a=R.get(emp(texte(x))))!=null?_a:-1,x]}),vieux=A.filter(a=>a[0]>=0).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),r=shuffle(A.filter(a=>a[0]<0).map(a=>a[1]));for(;vieux.length;)r.push(...shuffle(vieux.splice(0,25)));return r}}})(),hj=id=>H.players.find(p=>p.id===id),isBot=id=>String(id).startsWith("bot-"),GARDE=window.TELE?"tl-host":"sl-host",chef=()=>{if(!H.tele)return H.hostId;const p=H.players.find(q=>conns[q.id]);return p&&p.id},online=id=>id===H.hostId||isBot(id)||!!conns[id],okC=c=>/^[A-Z0-9]{4}$/.test(c),moi=()=>({id:ME.id,name:ME.name,av:cleanAv(ME.av),title:ME.title||"",score:0}),mesPhotos=()=>ME.usePhoto&&okPhoto(ME.photo)?{[ME.id]:ME.photo}:{};function ouvrirSalon(jeu,seul){H={code:seul?"":rid(4).toUpperCase(),seul:!!seul,hostId:ME.id,photos:mesPhotos(),phase:"lobby",jeu:JEUX[jeu]?jeu:"quiz",opts:{},players:[moi()],g:null},S.role="host",S.err="",S.photos=H.photos,seul?(S.status="",push()):(S.status="Ouverture du salon…",render(),ecouter())}function ouvrirTele(){H={code:rid(4).toUpperCase(),tele:!0,hostId:"ecran",photos:{},phase:"lobby",jeu:"quiz",opts:{},players:[],g:null},S.role="host",S.err="",S.photos=H.photos,S.status="Ouverture du salon…",render(),ecouter()}function reprendreSalon(){H=ld(GARDE),H.photos=Object.assign(H.photos||{},H.tele?{}:mesPhotos()),S.role="host",S.photos=H.photos,S.status="Réouverture du salon…",render(),ecouter()}function ecouter(){NET.host(H.code,c=>{let pid=null;c.on("data",m=>{if(!(!m||typeof m!="object"))if(m.t==="hello"){const id=String(m.id||"").slice(0,20),name=String(m.name||"").trim().slice(0,18),photo=okPhoto(m.photo)?m.photo:null;if(!id||!name)return c.send({t:"err",msg:"Prénom manquant."});if(id===H.hostId||isBot(id))return c.send({t:"err",msg:"Cet appareil a déjà ouvert le salon."});let p=hj(id);if(p)online(id)||notify(`${name} est de retour`);else{const same=H.players.find(q=>q.name.toLowerCase()===name.toLowerCase());if(same&&online(same.id))return c.send({t:"err",msg:"Ce prénom est déjà pris dans le salon."});if(H.players.length>=18)return c.send({t:"err",msg:"Le salon est complet."});p={id,name,score:0},H.players.push(p),notify(`${name} a rejoint le salon`)}p.name=name,p.av=cleanAv(m.av);for(let i=0;i<8&&H.players.some(q=>q!==p&&q.av&&q.av.m===p.av.m&&q.av.q===p.av.q);i++)p.av.q=(p.av.q+1)%8;p.title=String(m.title||"").trim().slice(0,24),photo?H.photos[id]=photo:delete H.photos[id],pid=id;const old=conns[pid];if(conns[pid]=c,old&&old!==c)try{old.close()}catch(e){}for(const k in conns)conns[k].send({t:"photos",p:H.photos});push()}else m.t==="act"&&pid&&conns[pid]===c&&hj(pid)&&act(pid,m.a||{})}),c.on("close",()=>{if(pid&&conns[pid]===c){delete conns[pid];const q=hj(pid);q&&notify(`${q.name} s’est déconnecté`,!0),push()}})},()=>{S.status="",push()},()=>{S.status="Impossible de joindre les serveurs de connexion. Vérifie ta connexion internet, puis recharge la page.",render()})}function notify(t,out,cle){const n={t,out,cle,ts:Date.now()};S.toasts=S.toasts.concat(n).slice(-4),MUSIC.sting(out?"leave":"join"),setTimeout(()=>{S.toasts=S.toasts.filter(x=>x!==n),render()},4500)}const joueurs=(h=H)=>h.players.filter(p=>online(p.id)&&(JEUX[h.jeu].robots!==!1||!isBot(p.id)));function vue(pid){const j=JEUX[H.jeu],g=H.phase==="jeu"?H.g:null,sans=g&&j.robots===!1;return{code:H.code,seul:H.seul,host:pid===chef(),tele:!!H.tele,ecran:!!H.tele&&pid===H.hostId,chef:chef(),moi:pid,phase:H.phase,jeu:H.jeu,opts:optsDe(H.jeu),players:H.players.filter(q=>!sans||!isBot(q.id)).map(q=>({id:q.id,name:q.name,av:q.av,title:q.title||"",ph:!!H.photos[q.id],score:q.score,partie:q.partie||0,on:online(q.id),bot:isBot(q.id)})),g:g?Object.assign({ph:g.ph,dur:g.dur,left:g.end?Math.max(0,g.end-Date.now()):null},g.ph==="intro"?{}:j.view(H,pid)):null}}const optsDe=j=>Object.assign({},JEUX[j].opts,H.opts[j]);function push(){if(H){for(const id in conns)hj(id)?conns[id].send({t:"view",v:vue(id)}):(conns[id].send({t:"err",msg:"Tu as été retiré du salon."}),delete conns[id]);recevoir(vue(H.hostId)),H.seul||sv(GARDE,H),H.phase==="jeu"&&!botT&&H.players.some(q=>isBot(q.id))&&(botT=setTimeout(()=>{botT=null;const j=JEUX[H.jeu];if(H.phase!=="jeu"||H.g.ph==="intro"||!j.bot)return;const b=shuffle(H.players.filter(q=>isBot(q.id))).find(q=>!j.pret(H,q.id));if(b){const a=j.bot(H,b);a&&act(b.id,a)}},350+Math.random()*1e3))}}function recevoir(v){S.view=v;{const j=JEUX[v.jeu],g=v.g;if(g&&j.vu&&g.ph!=="intro"&&g.ph!=="fin")for(const x of j.vu(g))VUS.noter(...x)}S.status="",S.fin=v.g&&v.g.left!=null?Date.now()+v.g.left:null,S.duree=v.g&&v.g.dur||0,render()}function lancer(){const j=JEUX[H.jeu];j.lien||joueurs().length<j.min&&!(H.seul&&j.solo)||(H.players.forEach(p=>p.partie=0),H.phase="jeu",H.g={},phase("intro",7600))}function suite(){const j=JEUX[H.jeu];H.g.ph==="intro"?(H.g={},j.start(H,optsDe(H.jeu))):j.next(H)}const points=(p,n)=>{p&&(p.partie=(p.partie||0)+n,p.score+=n)};function phase(ph,ms){H.g.ph=ph,H.g.dur=ms||0,H.g.end=ms?Date.now()+ms:0}function act(pid,a){const tv=H.tele&&pid===H.hostId,p=hj(pid)||(tv?{id:pid}:null);if(p){if(tv||pid===chef())switch(a.t){case"jeu":return H.phase==="lobby"&&JEUX[a.v]&&!(H.tele&&JEUX[a.v].lien)&&(H.jeu=a.v),push();case"opt":{const o=JEUX[H.jeu].opts;return H.phase==="lobby"&&a.k in o&&(H.opts[H.jeu]=Object.assign({},H.opts[H.jeu],{[a.k]:typeof o[a.k]=="number"?+a.v:a.v})),push()}case"bot":{if(H.players.length>=18)return;const u=H.players.map(q=>q.name);return H.players.push({id:"bot-"+rid(4),name:rnd(BOTS.filter(b=>!u.includes(b))),av:randAv(),title:"robot",score:0}),push()}case"kick":return a.v!==chef()&&(H.players=H.players.filter(q=>q.id!==a.v)),push();case"zero":return H.players.forEach(q=>q.score=0),push();case"start":case"again":return(H.phase==="lobby"||H.g.ph==="fin")&&lancer(),push();case"lobby":return H.phase="lobby",H.g=null,push();case"loup":if(H.seul||H.tele)return;for(const id in conns)conns[id].send({t:"loup"});sv("sl-host",H),setTimeout(()=>location.replace(lien("loup-garou.html",{ouvrir:H.code})),700);return;case"next":return H.phase==="jeu"&&H.g.ph!=="fin"&&suite(),push()}tv&&a.t!=="tout"||H.phase==="jeu"&&H.g.ph!=="intro"&&JEUX[H.jeu].act(H,p,a)!==!1&&push()}}setInterval(()=>{if(!H||H.phase!=="jeu")return;const j=JEUX[H.jeu],g=H.g;(g.end&&Date.now()>=g.end||j.tous&&g.ph===j.tous&&joueurs().length&&joueurs().every(p=>j.pret(H,p.id)))&&(g.end=0,suite(),push())},250);function envoyer(a){S.role==="host"?act(H.hostId,a):S.send&&S.send({t:"act",a})}const bonjour=()=>({t:"hello",id:ME.id,name:ME.name,av:ME.av,title:ME.title,photo:mesPhotos()[ME.id]||null});function rejoindre(code){S.role="client",S.code=code,S.status="Connexion au salon "+code+"…",S.err="",render(),sv("sl-join",{code});const encore=t=>{S.status=t,render(),setTimeout(()=>{S.role==="client"&&rejoindre(S.code)},2500)},arret=t=>{S.role=null,S.view=null,S.send=null,S.err=t,S.status="",sv("sl-join",null),render()};NET.join(code,send=>{S.send=send,S.status="",S.patience=0,send(bonjour())},m=>{if(m.t==="photos"){const o={};for(const k in m.p||{})okPhoto(m.p[k])&&(o[k]=m.p[k]);S.photos=o,render()}else m.t==="view"&&m.v&&JEUX[m.v.jeu]?recevoir(m.v):m.t==="dessin"?CROQ.recu(m):m.t==="loup"?(S.role=null,sv("sl-join",null),location.replace(lien("loup-garou.html",{rejoindre:code}))):m.t==="err"?arret(m.msg):m.t==="ferme"&&arret("L’hôte a fermé le salon.")},()=>{S.role==="client"&&(S.send=null,encore("Connexion perdue. Nouvelle tentative…"))},e=>{S.role==="client"&&(e==="peer-unavailable"?S.view||Date.now()<S.patience?encore("En attente de l’hôte…"):arret("Salon "+code+" introuvable. Vérifie le code, et que l’hôte a gardé sa page ouverte."):e==="lib"&&!window.mqtt?arret("Impossible de charger le module réseau. Vérifie ta connexion internet."):encore("Problème réseau. Nouvelle tentative…"))})}const jp=id=>S.view.players.find(p=>p.id===id)||{id,name:"?",av:{}},pav=(p,sz=28)=>tete(p,sz),de=n=>/^[aeiouyhàâéèêëîïôùûœ]/i.test(n)?`d’${n}`:`de ${n}`,pl=(n,m)=>`${n} ${m}${n>1?"s":""}`,hote=(a,l,c="btn")=>S.view.host?`<button class="${c}" data-a="${a}">${l}</button>`:"",eclipse=g=>{const t=g.left!=null&&g.ph!=="reveal";return`<div class="ciel" ${t?'id="tps" role="timer" aria-label="Temps restant"':""} style="--r:${t?S.duree?g.left/S.duree:0:1.18}"><i class="soleil">${visage("M")}</i><i class="lune">${visage("N")}</i></div>`};function pupitres(v,o={}){const L=v.players.filter(p=>p.on||p.partie),n=L.length,place=c=>Math.min(457/c,257/Math.ceil(n/c),240),co=window.TELE?[1,2,3,4,5,6,7].reduce((a,c)=>place(c)>place(a)?c:a):n<3?n:n<5?2:n<10?3:n<13?4:5;return`<div class="pupitres" id="pup" style="--co:${co};--ra:${Math.ceil(n/co)};--nb:${n}${window.TELE?`;--w:${Math.round(place(co))}px`:""}">${L.map(p=>{const g=o.gain&&o.gain[p.id];return buste(p,`<b>${esc(p.name)}</b><span ${g?`data-de="${p.partie-g}"`:""}>${p.partie}</span>${g?`<em>+${g}</em>`:""}`,`pup ${o.ok&&o.ok.includes(p.id)?"ok":""} ${o.actif===p.id?"actif":""} ${g?"gagne":o.gain&&!o.actif?"perdu":""} ${p.on?"":"off"}`)}).join("")}</div>`}function plateau(titre,corps,o={}){const v=S.view,g=v.g;return`<div class="plateau ${o.cl||""}"><div class="cote"><div class="fixe">${eclipse(g)}${pupitres(v,o)}</div></div><div class="avance">${g.n>1&&g.i?`<strong>${Math.min(g.i,g.n)}/${g.n}</strong>`:""}<b>${titre}</b>${g.n>1?`<span class="pts" aria-label="${g.i} sur ${g.n}">${Array.from({length:Math.min(g.n,30)},(_,i)=>`<i class="${i+1<g.i?"fait":i+1===g.i?"la":""}"></i>`).join("")}</span>`:""}</div><div class="jeuz">${corps}${v.ecran?TV.compte(v):""}</div></div>`}const verdict=(t,n,suivant="")=>S.view.ecran?`<div class="bilan"><p class="verdict">${TV.verdict(t)}</p></div>`:`<div class="bilan"><p class="verdict ${n?"bon":""}">${n?`<b>+${n}</b> `:""}${t}</p>${suivant}</div>`;function generique(v){const j=JEUX[v.jeu];return`<div class="generique"><div class="gaff">${affiche(v.jeu,!0)}</div><div><h1>${j.n}</h1><p>${j.regles}</p>${hote("next","C’est parti")}</div>${duo()}</div>`}function finPartie(v,extra=""){const t=v.g.scores,L=v.players.slice().sort((a,b)=>t[b.id]-t[a.id]),best=t[L[0].id],win=L.filter(p=>t[p.id]===best&&best>0),un=L.length===1,titre=un?`${t[L[0].id]} points`:win.length===1?win[0].id===v.moi?"Tu gagnes la partie !":`${esc(win[0].name)} gagne la partie !`:win.length?"Égalité au sommet !":"Personne n’a marqué",rg=p=>1+L.filter(q=>t[q.id]>t[p.id]).length,soir=v.players.some(p=>p.score!==t[p.id]),tete1=(win.length?win:L).slice(0,3);return`<div class="plateau final ${un?"seul":""}"><div class="cote"><div class="fixe"><i class="soleil"></i><div class="pupitres" style="--co:${tete1.length};--ra:1;--nb:${tete1.length}${window.TELE?`;--w:${Math.round(Math.min(452/tete1.length,460))}px`:""}">${tete1.map(p=>buste(p,`<b>${esc(p.name)}</b>`,"pup")).join("")}</div></div></div><div class="jeuz"><h1>${titre}</h1>${un?"":`<ol class="rangs">${L.map(p=>`<li style="--c:${encre(p).p};--l:${best>0?Math.max(0,t[p.id])/best:0};--i:${rg(p)}"><strong>${rg(p)}</strong>${pav(p,58)}<div><b>${esc(p.name)}</b><i></i></div><span data-de="0">${t[p.id]}</span></li>`).join("")}</ol>`}
   <div class="row fin">${hote("again","Rejouer")}${hote("lobby","Choisir un autre jeu","btn b2")}${v.host?"":`<p>${v.tele&&v.chef?esc(jp(v.chef).name):"L’hôte"} choisit la suite${v.ecran?" sur son téléphone":""}.</p>`}</div>
   ${extra||!un&&soir?`<div class="bas">${extra}${!un&&soir?`<section class="pan"><h3>Toute la soirée</h3><ol class="suite">${v.players.slice().sort((a,b)=>b.score-a.score).map(p=>`<li>${pav(p,32)}<span>${esc(p.name)}</span><strong>${p.score}</strong></li>`).join("")}</ol></section>`:""}</div>`:""}</div></div>`}const ORDRE=["quiz","blindtest","croquis","intrus","menteurs","connais","quidenous","loupgarou"];function vSalon(){const v=S.view,j=JEUX[v.jeu],P=v.players.filter(p=>p.on&&(j.robots!==!1||!p.bot)),manque=j.lien?0:Math.max(0,(v.seul&&j.solo?1:j.min)-P.length),ids=ORDRE.filter(k=>!(v.seul&&!JEUX[k].solo)&&!(v.tele&&JEUX[k].lien));return`<div class="salon">
  <div class="stete"><div class="invit">${v.tele?"<h1>À toi de jouer</h1><p>C’est toi qui commandes la télé.</p>":v.seul?"<h1>En solo</h1><p>Seul, ou contre des robots.</p>":`<div class="tableau"><span>Code du salon</span><strong>${esc(v.code)}</strong></div><div class="inv"><p>Tes amis ouvrent le site et tapent ce code.</p><button class="btn" data-a="inviter">${S.copie?"Lien copié !":"Envoyer le lien"}</button></div>`}</div>
   <div class="table"><ul style="--nb:${v.players.length}">${v.players.map(p=>`<li class="${(U.vus=U.vus||{})[p.id]?"":(U.vus[p.id]=1,"nouveau")}">${buste(p,`<b>${esc(p.name)}</b><span>${p.score||(p.on?p.id===v.moi?"toi":p.bot?"robot":p.title?esc(p.title):"prêt":"parti")}</span>`,p.on?"":"off")}${v.host&&p.id!==v.moi?`<button class="rond" data-a="kick" data-v="${esc(p.id)}" aria-label="Retirer ${esc(p.name)}">✕</button>`:""}</li>`).join("")}</ul></div>
   ${v.host?`<div class="row outilsal"><button class="lienb" data-a="bot">Ajouter un robot</button>${v.players.some(p=>p.score)?'<button class="lienb" data-a="zero">Remettre les scores à zéro</button>':""}</div>`:""}</div>
  <section class="programme"><h2>${v.host?"À quoi on joue ?":"L’hôte choisit le jeu"}</h2><div class="minis" role="radiogroup" aria-label="Jeu">${ids.map(k=>`<button role="radio" aria-checked="${v.jeu===k}" class="mini ${v.jeu===k?"on":""}" ${v.host?`data-a="jeu" data-v="${k}"`:"disabled"}>${affiche(k)}<b>${insec(JEUX[k].n)}</b></button>`).join("")}</div></section>
  <section class="pan choisi"><h2>${j.n}</h2><p class="qui">${j.qui}</p><p>${j.regles}</p>
   ${v.host?`${manque?`<p class="manque">Il manque ${pl(manque,"joueur")}. ${j.robots===!1?"Ce jeu se joue sans robots.":"Attends tes amis ou ajoute un robot."}</p>`:""}<button class="btn grand" data-a="${j.lien?"loup":"start"}" ${manque?"disabled":""}>${j.lien?"Tout le monde à Brumeval":"Lancer la partie"}</button>`:'<p class="manque">La partie démarre dès que l’hôte la lance.</p>'}${j.champs?`<div class="champs">${j.champs(v.opts,v.host)}</div>`:""}</section></div>`}const champ=(k,l,val,opts,host)=>`<label><span>${l}</span>${host?`<select id="o-${k}" data-opt="${k}">${opts.map(([v,t])=>`<option value="${v}" ${String(val)===String(v)?"selected":""}>${t}</option>`).join("")}</select>`:`<b>${(opts.find(o=>String(o[0])===String(val))||["",""])[1]}</b>`}</label>`;let ticS=0;setInterval(()=>{const b=$("#tps");if(!b||!S.fin||!S.duree)return;const r=Math.ceil((S.fin-Date.now())/1e3);if(r!==ticS){ticS=r;const v=S.view;b.classList.toggle("vite",r<=5),r>0&&r<=5&&v&&v.g&&v.g.ph!=="reveal"&&v.g.ph!=="intro"&&v.jeu!=="blindtest"&&v.g.ph!=="pret"&&(SFX.jouer(r%2?"tic":"tac"),r===5&&v.g.i%3===1&&DUO.presse(v))}b.style.setProperty("--r",Math.max(0,Math.min(1,(S.fin-Date.now())/S.duree)))},100);const TEN=["Coupe courte","Chignon","Melon","Barbe et lunettes","Boucles","Carré","Casquette","Afro","Béret","Natte","Crâne lisse","Ta photo"],TEC=[{p:"#e4472b",c:"#1c1b22",a:"#f3b32a",t:"#f2e6cd"},{p:"#f3b32a",c:"#1d4e89",a:"#e4472b",t:"#1c1b22"},{p:"#1f7a5c",c:"#1c1b22",a:"#e4472b",t:"#f2e6cd"},{p:"#1d4e89",c:"#1c1b22",a:"#f3b32a",t:"#f2e6cd"},{p:"#f08a6b",c:"#f3b32a",a:"#1d4e89",t:"#1c1b22"},{p:"#1c1b22",c:"#e4472b",a:"#f3b32a",t:"#f2e6cd"},{p:"#c4834f",c:"#1c1b22",a:"#1f7a5c",t:"#1c1b22"},{p:"#7a3558",c:"#f3b32a",a:"#e4472b",t:"#f2e6cd"}],encre=p=>TEC[cleanAv(p.av).q],TE=(()=>{const nez=["L228 144 ","L220 150 ","L234 148 ","Q236 122 222 150L"],tronc=f=>`<path fill="${f}" d="M12 760V292Q18 242 84 236H154Q212 242 218 292V760Z"/>`,face=(k,f)=>`<path fill="${f}" d="M84 262V204Q22 182 22 104 22 16 112 16T202 104${nez[k]}203 153Q204 214 154 217V262Z"/>`,oeil=(k,x,y,t)=>[`<circle cx="${x}" cy="${y}" r="9.500" fill="${t}"/>`,`<path d="M${x-14} ${y+3}q14-15 28 0" stroke="${t}" stroke-width="7" fill="none"/>`,`<path d="M${x-14} ${y}h28" stroke="${t}" stroke-width="7"/>`][k],bouche=(k,t)=>`<path d="${["M160 174q18 14 38 1","M166 178h34","M160 180q20-3 36-14"][k]}" stroke="${t}" stroke-width="7" fill="none"/>`,oreille=o=>`<path d="M76 122a19 19 0 1 1 6 34z" fill="${o.t}" opacity=".28"/>`,A=[o=>[0,0,1,"",`<path d="M20 124Q4-2 112-2 200-2 208 76 126 80 106 130 86 102 68 130 78 160 42 180 20 154 20 124Z" fill="${o.c}"/>`],o=>[1,1,0,`<circle cx="50" cy="8" r="47" fill="${o.c}"/>`,`<path d="M12 142Q0 6 112 6 192 6 206 78 134 68 98 100 94 192 42 204 16 184 12 142Z" fill="${o.c}"/><circle cx="82" cy="184" r="15" fill="${o.a}"/>`],o=>[2,0,0,"",`<path d="M24 96Q30 140 58 158 66 120 62 76H24Z" fill="${o.c}"/><path d="M-8 78H240L198 58Q192-36 112-36T30 58Z" fill="${o.a}"/><path d="M31 40H195V60H29Z" fill="${o.a==="#1c1b22"?o.t:"#1c1b22"}"/>`],o=>[1,-1,-1,"",`<path d="M62 126Q58 250 146 264 216 254 208 162 172 150 150 172 102 172 98 120Z" fill="${o.c}"/><path d="M22 96Q26 0 112 0T202 80Q110 58 22 96Z" fill="${o.c}"/><g fill="none" stroke="${o.t}" stroke-width="7"><circle cx="166" cy="112" r="21"/><path d="M145 110H86"/></g><circle class="oeil" cx="168" cy="112" r="7" fill="${o.t}"/>`],o=>[2,0,2,"",`<path d="M24 122Q-16 72 26 34 34-14 86-10 126-38 164 0 212 8 202 68 174 82 150 60 114 82 98 62 92 104 62 106 62 156 36 152 24 142 24 122Z" fill="${o.c}"/>`],o=>[3,1,0,`<path d="M6 226Q-24 2 112-2 212-4 210 90L150 120 104 226Z" fill="${o.c}"/>`,`<path d="M6 226Q-24 2 112-2 212-4 210 90 150 60 122 88 128 160 104 226Z" fill="${o.c}"/>`],o=>[0,0,2,"",`<path d="M24 92Q26 140 54 162 70 126 66 88Z" fill="${o.c}"/><path d="M18 92Q18-6 112-6T206 66L268 78Q270 96 244 96Z" fill="${o.a}"/><circle cx="112" cy="-6" r="10" fill="${o.a}"/>`],o=>[3,0,0,`<circle cx="92" cy="62" r="116" fill="${o.c}"/>`,`<path d="M20 130Q8 4 112 0 208 2 206 74 156 66 124 88 104 104 100 146 62 176 28 168Z" fill="${o.c}"/><path d="M84 164v26" stroke="${o.a}" stroke-width="13"/>`],o=>[2,2,-1,"",`<path d="M24 92Q26 144 56 164 70 126 64 76Z" fill="${o.c}"/><path d="M0 66Q0-32 116-32 220-30 222 38 190 58 108 56 42 60 20 96 0 90 0 66Z" fill="${o.a}"/><path d="M106-32l6-20" stroke="${o.a}" stroke-width="11"/><path d="M152 172Q176 146 222 162 204 188 152 184Z" fill="${o.c}"/>`],o=>[1,1,0,"",`<path d="M18 112Q12-2 112-2 200 0 206 78 124 70 94 122 74 148 52 152L46 232 58 330Q30 372 4 330L10 232Z" fill="${o.c}"/><path d="M8 306H56V326H6Z" fill="${o.a}"/>`],o=>[2,0,2,"",`${oreille(o)}<path d="M76 206H160V252Q120 272 70 252Z" fill="${o.a}"/><path d="M78 178a11 11 0 1 0 .1 0z" fill="${o.a}"/>`]];return(m,q)=>{const o=TEC[q],[n,e,b,ar,av]=A[m](o);return`${tronc(o.p)}<g class="tt">${ar}${face(n,o.p)}${av}${e<0?"":`<g class="oeil">${oeil(e,162,112,o.t)}</g>`}${b<0?"":bouche(b,o.t)}</g>`}})(),tephoto=(p,o)=>{const ph=p.photo||p.ph&&S.photos[p.id];return`<path fill="${o.p}" d="M12 760V292Q18 242 84 236V190H154V236Q212 242 218 292V760Z"/><circle cx="116" cy="104" r="116" fill="${o.a}"/>${okPhoto(ph)?`<image href="${ph}" x="12" y="0" width="208" height="208" style="clip-path:circle(50%)" preserveAspectRatio="xMidYMid slice"/>`:avatar(p.av,100).replace(/^<svg class="av" width="100" height="100"/,'<svg x="12" y="0" width="208" height="208"')}`},dessin=p=>{const a=cleanAv(p.av);return a.m===11?tephoto(p,TEC[a.q]):TE(a.m,a.q)},tete=(p,sz=64)=>`<svg class="te" width="${sz}" height="${sz}" viewBox="-22 -58 290 290" aria-hidden="true">${dessin(p)}</svg>`,buste=(p,t="",cl="")=>{const o=encre(p),a=cleanAv(p.av),d=[...String(p.id||a.m+"."+a.q)].reduce((s,c)=>s*31+c.charCodeAt(0)&65535,7)%97/8;return`<div class="bu ${cl}" style="--p:${o.p};--t:${o.t};--t0:-${(performance.now()/1e3+d).toFixed(2)}s"><svg viewBox="-24 -62 296 440" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${dessin(p)}</svg><div class="nom">${t}</div></div>`},maTete=sz=>tete({av:ME.av,photo:ME.usePhoto?ME.photo:null},sz),choixCouleurs=()=>{const q=cleanAv(ME.av).q;return`<div class="coult">${TEC.map((c,i)=>`<button data-a="teset" data-v="q:${i}" class="${q===i?"on":""}" style="background:linear-gradient(135deg,${c.c} 50%,${c.p} 0)" aria-label="Couleurs ${i+1}" aria-pressed="${q===i}"></button>`).join("")}</div>`},choixTete=()=>{const a=cleanAv(ME.av),ph=ME.usePhoto?ME.photo:null;return`<div class="tast">${TEN.map((n,i)=>`<button data-a="teset" data-v="m:${i}" class="${a.m===i?"on":""}" aria-pressed="${a.m===i}">${tete({av:{...a,m:i},photo:ph},72)}<span>${n}</span></button>`).join("")}</div>
  ${a.m===11?'<button class="lienb" data-a="portrait">Choisir ma photo ou dessiner mon portrait</button>':""}`};function vTete(){return`<div class="choixt"><div class="scenet">${buste({av:ME.av,photo:ME.usePhoto?ME.photo:null},`<b>${esc(ME.name||"Toi")}</b>`)}</div><div><label for="nm">Ton prénom</label><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Prénom" autocomplete="off">
  <h3>Tes couleurs</h3>${choixCouleurs()}</div></div>
  <h3>Ta tête</h3>${choixTete()}`}Object.assign(ATUI,{teset:v=>{const[k,i]=v.split(":");ME.av=cleanAv({...ME.av,[k]:+i}),sv("bv-me",ME),typeof SFX<"u"&&SFX.jouer("valide"),APP.render()},portrait:()=>{APP.S.portrait=!APP.S.portrait,APP.render()}});const REPLIQUES={bienvenue:[[["M","Bonsoir ! Moi, c’est Midi."],["N","Et moi, Minuit. Il fallait bien équilibrer."]],[["M","Le salon est ouvert ! Entrez, entrez !"],["N","Essuyez vos pieds, tout de même."]],[["N","Bonsoir. Je vois que vous avez du temps à perdre."],["M","Il veut dire : bienvenue !"]]],arrivee:[[["M","Quelqu’un arrive ! On se serre !"]],[["N","Tiens. Une nouvelle victime."]],[["M","Et un de plus ! J’adore quand il y a du monde."]],[["N","Encore du monde. Je vais chercher une chaise."]]],quiz:[[["M","Le grand quiz ! Les plus rapides marquent plus de points."],["N","Les autres auront au moins appris quelque chose."]],[["M","C’est l’heure du grand quiz ! Doigts prêts ?"],["N","Le cerveau aussi, si possible."]]],blindtest:[[["M","Blind test ! Montez le son, ça va chanter !"],["N","Pas trop fort. Je me lève tout juste."]],[["N","Blind test. Midi, interdiction de fredonner."],["M","Je ne promets rien !"]]],croquis:[[["M","Croquis ! Un dessine, les autres devinent."],["N","Le talent est facultatif. Je dirais même absent."]],[["N","Sortez les crayons. Et les excuses."],["M","Moi, je suis sûr que ce sera magnifique !"]]],intrus:[[["N","Parmi vous se cache un intrus. Et il ne le sait même pas."],["M","Oh, j’en ai des frissons !"]],[["M","Un mot pour tout le monde, sauf un ! Ouvrez l’œil."],["N","Et méfiez-vous des gens trop sûrs d’eux."]]],menteurs:[[["M","Le dico des menteurs ! Inventez, brodez, trompez vos amis !"],["N","Enfin un jeu honnête."]],[["N","Ce soir, le mensonge rapporte des points."],["M","Mais seulement ce soir !"]]],connais:[[["M","Tu me connais ? On va voir qui sont les vrais amis !"],["N","Préparez les mouchoirs."]],[["N","On croit connaître les gens. Et puis on joue à ça."],["M","Allez, un peu de confiance !"]]],quidenous:[[["M","Qui de nous ? On vote, et on assume !"],["N","Je prépare les réconciliations."]],[["N","Le jeu où l’on apprend ce que pensent les autres."],["M","Rien que des compliments, j’en suis sûr !"]]],choix:[[["M","Quatre réponses, une seule est bonne !"]],[["N","Quatre réponses. Trois vont vous décevoir."]]],eclair:[[["M","Vrai ou faux, et que ça saute !"]],[["N","Vrai ou faux. Une chance sur deux, ne gâchez rien."]]],estime:[[["M","Au plus près ! Visez juste !"]],[["N","Au plus près. Le pifomètre est autorisé."]]],ordre:[[["M","Remettez-moi tout ça dans l’ordre !"]],[["N","Du plus ancien au plus récent. Je me souviens de tout, moi."]]],finale:[[["M","Dernière question, et elle compte double !"],["N","Tout peut basculer. C’est cruel. J’adore."]],[["N","Dernière question. Les points sont doublés."],["M","Respirez un grand coup !"]]],presse:[[["M","Vite, vite, vite !"]],[["N","Je vais bientôt tout recouvrir."]],[["M","Plus que quelques secondes !"]],[["N","Le temps passe. C’est mon passe-temps."]],[["M","Allez, on se décide !"]]],tous:[[["M","Tout le monde a trouvé ! Mais vous êtes brillants !"]],[["N","Carton plein. C’était donc trop facile."]],[["M","C’est un sans faute !"],["N","Je vais demander des questions plus dures."]],[["M","Cent pour cent de réussite, je rayonne !"]]],personne:[[["N","Personne. Absolument personne."],["M","Ce n’est rien, on se reprend !"]],[["M","Oh non, personne n’a trouvé !"]],[["N","Un silence d’éclipse."]],[["N","Je note : zéro. C’est rond, c’est joli."]],[["M","Aïe, elle était coriace, celle-là !"]]],seulbon:[[["M","Exact ! Continuez comme ça !"]],[["N","C’est correct. Je m’incline."]],[["M","Et voilà, bien joué !"]],[["N","Bonne réponse. Je suis presque ému."]]],seulrate:[[["N","Raté. Mais avec élégance."]],[["M","Oh, pas cette fois !"]],[["N","Ce n’était pas ça. Du tout."]],[["M","Aïe ! La prochaine sera la bonne !"]]],un:[[["M","Une seule bonne réponse ! Chapeau !"]],[["N","Un seul cerveau allumé. On progresse."]],[["M","Seul contre tous, et ça passe !"]],[["N","Quelqu’un révise la nuit. J’ai des noms."]]],partage:[[["M","Joli ! Ça se resserre au score !"]],[["N","Pas mal. J’ai vu pire. J’ai vu mieux aussi."]],[["M","Bravo à ceux qui ont trouvé !"],["N","Et courage aux familles des autres."]],[["N","Certains savent. D’autres espèrent."]],[["M","Quel match, mais quel match !"]],[["N","Intéressant."],["M","Il est très enthousiaste, là."]],[["M","On ne lâche rien, tout est encore possible !"]]],oreille:[[["M","Tendez l’oreille…"]],[["N","Silence. On écoute."]],[["M","Celle-là, je l’adore !"]],[["N","Celle-ci, vous la connaissez."]],[["M","Attention, ça part !"]]],crayon:[[["M","Un nouvel artiste entre en scène !"]],[["N","À qui le crayon ? Bon courage à tous."]],[["M","On choisit son mot, et on se lance !"]]],chefdoeuvre:[[["M","Magnifique ! À encadrer !"]],[["N","C’était donc ça. Si vous le dites."]],[["N","L’art contemporain, sans doute."]],[["M","Quel coup de crayon !"]]],soupcon:[[["N","C’est l’heure de voter. Regardez-vous bien dans les yeux."]],[["M","Alors, qui est l’intrus ? Votez !"]]],demasque:[[["M","Démasqué ! Bien joué !"]],[["N","L’intrus est pris. Belle enquête."]]],echappe:[[["N","L’intrus vous a bien eus."]],[["M","Raté ! L’intrus court toujours !"]]],plume:[[["N","Un mot rare. Mentez bien."]],[["M","À vos plumes ! Soyez crédibles !"]],[["N","Je connais la réponse. Je ne dirai rien."]]],mensonge:[[["M","Laquelle est la vraie ? Méfiance !"]],[["N","Une seule dit vrai. Les autres sont de vos amis."]]],debat:[[["N","Voilà. C’est dit."]],[["M","Oh là là, ça va discuter !"]],[["N","Assumez, maintenant."]],[["M","La majorité a parlé !"]]],complices:[[["M","Comme vous vous connaissez bien !"]],[["N","Voilà une amitié solide."]]],mystere:[[["N","Il faudrait vous parler, parfois."]],[["M","Quel mystère, celui-là !"]]],victoire:[[["M","Et voilà notre grand gagnant ! Quel talent !"],["N","La gloire dure une nuit. Profitez-en."]],[["M","C’est la victoire ! Un tonnerre d’applaudissements !"],["N","Les autres, vous avez bien participé."]],[["N","Le verdict est tombé."],["M","Bravo, bravo, bravo ! On en refait une ?"]]],egalite:[[["M","Égalité au sommet ! Incroyable !"],["N","Tant d’efforts pour un match nul."]]],bredouille:[[["N","Aucun point. C’est une performance."],["M","On va dire que c’était un échauffement !"]]],seul:[[["M","Partie terminée ! Beau score !"],["N","Vous étiez seul en lice, mais tout de même."]],[["N","C’est fini. Vous pouvez faire mieux."],["M","Moi, je suis déjà fier de vous !"]]]},VISAGE={M:'<g class="yeuxh"><circle cx="68" cy="84" r="9"/><circle cx="126" cy="84" r="9"/></g><path class="sourcil" d="M50 62q16-14 32-4M112 58q18-10 32 4" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><g class="bouche"><path class="ferme" d="M64 118q33 34 66 0" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path class="ouvre" d="M62 114H132Q130 158 97 158T62 114Z"/></g>',N:'<g class="yeuxh"><path d="M52 86H90A19 19 0 0 1 52 86ZM112 86H150A19 19 0 0 1 112 86Z"/></g><path class="sourcil" d="M50 66l38 4M114 70l36-12" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><circle cx="131" cy="90" r="29" fill="none" stroke="#f3b32a" stroke-width="7"/><path d="M158 102q12 30 4 62" fill="none" stroke="#f3b32a" stroke-width="4"/><g class="bouche"><path class="ferme" d="M78 138h42l8-7" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path class="ouvre" d="M78 132H124Q122 156 100 156T78 132Z"/></g>'},visage=q=>`<svg class="vis ${q==="M"?"midi":"minuit"}" viewBox="0 0 200 200" aria-hidden="true">${VISAGE[q]}</svg>`,enPied=(()=>{const F={M:`<g class="corps"><path d="M62 620V352Q66 282 132 274H188Q254 282 258 352V620Z" fill="#e4472b"/><path d="M130 274H190L160 372Z" fill="#fffaf0"/><path d="M160 292L122 272V316ZM160 292L198 272V316Z" fill="#1c1b22"/><path d="M130 274L160 372 112 344 104 290ZM190 274L160 372 208 344 216 290Z" fill="#b93620"/><circle cx="160" cy="420" r="8" fill="#f3b32a"/><circle cx="160" cy="466" r="8" fill="#f3b32a"/></g>
      <g class="bras g"><path d="M84 334Q30 400 34 480" fill="none" stroke="#e4472b" stroke-width="48" stroke-linecap="round"/><circle cx="34" cy="496" r="26" fill="#f3b32a"/></g>
      <g class="bras d"><path d="M236 334Q306 380 276 330 L250 296" fill="none" stroke="#e4472b" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><path d="M244 300L228 236" stroke="#1c1b22" stroke-width="18"/><circle cx="224" cy="218" r="25" fill="#5a5964"/><circle cx="246" cy="288" r="26" fill="#f3b32a"/></g>
      <g class="chef"><g class="rayons">${Array.from({length:12},(_,i)=>`<path d="M146 34L160-8 174 34Z" transform="rotate(${i*30} 160 150)" fill="#e4472b"/>`).join("")}</g><circle cx="160" cy="150" r="108" fill="#f3b32a"/><g transform="translate(62 50)" class="vis midi" color="#1c1b22" fill="#1c1b22">${VISAGE.M}</g></g>`,N:`<g class="corps"><path d="M58 620V356Q62 284 132 276H188Q258 284 262 356V620Z" fill="#1c1b22"/><path d="M128 276H192L160 392Z" fill="#fffaf0"/><path d="M160 296L124 278V318ZM160 296L196 278V318Z" fill="#1d4e89"/><path d="M128 276L160 392 106 350 100 294ZM192 276L160 392 214 350 220 294Z" fill="#3b3a47"/><path d="M196 398h36l-6 16h-28z" fill="#e4472b"/></g>
      <g class="bras g"><path d="M84 344Q24 420 96 458" fill="none" stroke="#1c1b22" stroke-width="48" stroke-linecap="round"/><g transform="rotate(-14 130 440)"><path d="M96 402h84v56H96z" fill="#f3b32a"/><path d="M96 402h84v14H96z" fill="#e4472b"/></g><circle cx="112" cy="462" r="25" fill="#b5d6dc"/></g>
      <g class="bras d"><path d="M238 344Q290 410 282 490" fill="none" stroke="#1c1b22" stroke-width="48" stroke-linecap="round"/><circle cx="282" cy="506" r="26" fill="#b5d6dc"/></g>
      <g class="chef"><circle cx="160" cy="156" r="108" fill="#b5d6dc"/><path d="M190 52A108 108 0 1 1 82 231 122 122 0 0 0 190 52Z" fill="#5c93c4"/><g transform="translate(58 62)" class="vis minuit" color="#1c1b22" fill="#1c1b22">${VISAGE.N}</g><path d="M56 78H264V96H56Z" fill="#1c1b22"/><path d="M92 80L84-46H236L228 80Z" fill="#1c1b22"/><path d="M90 46H230L228 80H92Z" fill="#e4472b"/></g>`};return q=>`<svg class="pied-${q} ${q==="M"?"midi":"minuit"} hote" viewBox="-20 -80 370 640" aria-hidden="true"><g class="ct">${F[q]}</g>${F[q]}</svg>`})(),duo=(cl="")=>`<div class="duo2 ${cl}" aria-hidden="true">${enPied("M")}${enPied("N")}</div>`,DUO=(()=>{let jeton=0,attente=[];const dits={},empreinte=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i)&255,16777619)>>>0;return h.toString(16).padStart(8,"0")},id=(q,t)=>empreinte(q+"|"+t),R=document.documentElement,plusTard=(f,ms)=>attente.push(setTimeout(f,ms)),dormir=ms=>new Promise(r=>setTimeout(r,ms));function bulle(q,t){let b=$("#dit");b||(b=document.createElement("div"),b.id="dit",b.setAttribute("role","status"),document.body.appendChild(b)),b.className=q?(q==="M"?"dm":"dn")+" la":"",q&&(b.innerHTML=`<i>${visage(q)}</i><p>${esc(t.replace(/ ([?!:;])/g," $1"))}</p>`)}function silence(){jeton++,attente.forEach(clearTimeout),attente=[],SFX.taire(),delete R.dataset.dit,bulle()}async function dire(L,lu){const j=++jeton;SFX.taire(),L.forEach(x=>SFX.prevoir(id(...x)));for(const[q,t]of L){lu?bulle():bulle(q,t);const d=await SFX.parler(id(q,t));if(j!==jeton||((d||!lu)&&(R.dataset.dit=q==="M"?"midi":"minuit"),await dormir(d||(lu?0:900+t.length*48)),j!==jeton)||(delete R.dataset.dit,await dormir(d?140:300),j!==jeton))return}await dormir(650),j===jeton&&bulle()}const choisir=(k,v,n=0)=>{const L=REPLIQUES[k];if(!L)return null;const g=parseInt(empreinte(k+(v&&v.code||"")+(v?v.players.reduce((s,p)=>s+p.score-(p.partie||0),0):"")),16);return L[(g+n)%L.length]},repondre=(k,v,n,ms)=>{const L=choisir(k,v,n);return L&&plusTard(()=>dire(L),ms),L},quiLit=q=>"MN"[parseInt(empreinte(q),16)%2];return{silence,dire,empreinte,quiLit,ecran(v,g,avance=0){silence();const i=g.i||0,n=v.players.filter(p=>p.on||p.partie).length;if(SFX.fond(["question","ecrire","vote","indice","dessin"].includes(g.ph)&&v.jeu!=="blindtest"),MUSIC.hold(!0),g.ph==="intro")return repondre(v.jeu,v,0,1500);if(g.ph==="annonce")return repondre(g.dbl?"finale":g.t,v,i,500);if(g.ph==="fin"){const s=Object.values(g.scores),m=Math.max(...s);return repondre(g.erreur?"":n===1?"seul":m<=0?"bredouille":s.filter(x=>x===m).length>1?"egalite":"victoire",v,0,2600)}if(g.ph==="question"&&v.jeu==="quiz")g.t!=="ordre"&&plusTard(()=>dire([[quiLit(g.q),g.q]],!0),350);else if(g.ph==="question"&&v.jeu==="quidenous"){const q="Qui de nous "+Q_QUI.split(`
`)[g.q];plusTard(()=>dire([[quiLit(q),q]],!0),350)}else g.ph==="pret"?repondre("oreille",v,i,150):v.jeu==="croquis"&&g.ph==="choix"?repondre("crayon",v,i,500):v.jeu==="intrus"&&g.ph==="vote"?repondre("soupcon",v,i,300):v.jeu==="menteurs"&&g.ph!=="reveal"&&repondre(g.ph==="ecrire"?"plume":"mensonge",v,i,500);if(g.ph!=="reveal")return;const G=g.gain||{},b=Object.keys(G).length;let k="";if(v.jeu==="quiz"?k=n===1?b?"seulbon":"seulrate":b?g.t==="estime"?"partage":b===n?"tous":b===1?"un":"partage":"personne":v.jeu==="connais"?k=g.rep[g.s]==null?"":b?"complices":"mystere":v.jeu==="quidenous"?k="debat":v.jeu==="croquis"?k="chefdoeuvre":v.jeu==="intrus"?k=g.elu===g.x?"demasque":"echappe":v.jeu==="menteurs"&&(k=b?"partage":"personne"),!k||(k==="partage"||k==="debat"||k==="complices")&&i%3===2)return;const L=repondre(k,v,i,avance+1100);L&&L.length===1&&L[0][0]==="N"&&i%2&&plusTard(()=>SFX.jouer("blague"),avance+1300+L[0][1].length*62)},presse(v){jetonOccupe()||repondre("presse",v,v.g.i||0,0)},accueil(v){dits[v.code||"solo"]||(dits[v.code||"solo"]=1,repondre("bienvenue",v,ri(3),700))},arrivee(v){jetonOccupe()||Date.now()-(dits.t||0)<9e3||(dits.t=Date.now(),repondre("arrivee",v,v.players.length,350))}};function jetonOccupe(){return!!R.dataset.dit||!!($("#dit")&&$("#dit").className)}})(),TITRES={variete:{n:"Chanson française",l:`La Bohème|Charles Aznavour
Emmenez-moi|Charles Aznavour
Ne me quitte pas|Jacques Brel
Amsterdam|Jacques Brel
Non, je ne regrette rien|Édith Piaf
La Vie en rose|Édith Piaf
Les Champs-Élysées|Joe Dassin
L'Été indien|Joe Dassin
Comme d'habitude|Claude François
Alexandrie Alexandra|Claude François
Je l'aime à mourir|Francis Cabrel
L'encre de tes yeux|Francis Cabrel
Je te promets|Johnny Hallyday
Allumer le feu|Johnny Hallyday
Il jouait du piano debout|France Gall
Résiste|France Gall
Le Paradis blanc|Michel Berger
Quand la musique est bonne|Jean-Jacques Goldman
Je te donne|Jean-Jacques Goldman
Mistral gagnant|Renaud
Paroles, paroles|Dalida
Laissez-moi danser|Dalida
Le Sud|Nino Ferrer
Foule sentimentale|Alain Souchon
La Ballade des gens heureux|Gérard Lenorman
Pour que tu m'aimes encore|Céline Dion
Dès que le vent soufflera|Renaud
Là-bas|Jean-Jacques Goldman
Le chanteur|Daniel Balavoine
Il est cinq heures, Paris s'éveille|Jacques Dutronc
Hier encore|Charles Aznavour
Milord|Édith Piaf
Et si tu n'existais pas|Joe Dassin
Magnolias for Ever|Claude François
Petite Marie|Francis Cabrel
La Corrida|Francis Cabrel
Que je t'aime|Johnny Hallyday
Gabrielle|Johnny Hallyday
Ella, elle l'a|France Gall
Poupée de cire, poupée de son|France Gall
La Groupie du pianiste|Michel Berger
Envole-moi|Jean-Jacques Goldman
Il suffira d'un signe|Jean-Jacques Goldman
Il venait d'avoir 18 ans|Dalida
Tous les garçons et les filles|Françoise Hardy
Le Poinçonneur des Lilas|Serge Gainsbourg
La Javanaise|Serge Gainsbourg
Les Copains d'abord|Georges Brassens
Les Lacs du Connemara|Michel Sardou
La Maladie d'amour|Michel Sardou
En chantant|Michel Sardou
Vivre pour le meilleur|Johnny Hallyday
Une belle histoire|Michel Fugain
Les Mots bleus|Christophe
Aline|Christophe
Belle-Île-en-Mer|Laurent Voulzy
Allô maman bobo|Alain Souchon
S'il suffisait d'aimer|Céline Dion
Si maman si|France Gall
Le Lac majeur|Mort Shuman
Capri c'est fini|Hervé Vilard
Pour un flirt|Michel Delpech
Dis, quand reviendras-tu ?|Barbara
L'Aigle noir|Barbara
Siffler sur la colline|Joe Dassin
Quand on n'a que l'amour|Jacques Brel
Ces gens-là|Jacques Brel
La Foule|Édith Piaf
Les Cornichons|Nino Ferrer
Et moi, et moi, et moi|Jacques Dutronc
L'Aziza|Daniel Balavoine
Tous les cris les S.O.S.|Daniel Balavoine
Quelque chose de Tennessee|Johnny Hallyday
Le Pénitencier|Johnny Hallyday
Laisse tomber les filles|France Gall
Le Jazz et la Java|Claude Nougaro
Toulouse|Claude Nougaro
Le temps de l'amour|Françoise Hardy
Comment te dire adieu|Françoise Hardy
Gigi l'amoroso|Dalida
Les Divas du dancing|Philippe Cataldo
Mon fils ma bataille|Daniel Balavoine
Couleur café|Serge Gainsbourg
Le Téléphone pleure|Claude François
Cette année-là|Claude François
J'ai encore rêvé d'elle|Il était une fois
Mon vieux|Daniel Guichard
Chanson sur ma drôle de vie|Véronique Sanson
Amoureuse|Véronique Sanson
Chanson populaire|Claude François
Dans les yeux d'Émilie|Joe Dassin
L'équipe à Jojo|Joe Dassin
Le mal aimé|Claude François
Toi et moi contre le monde entier|Claude François
J'ai oublié de vivre|Johnny Hallyday
Seul|Johnny Hallyday
Te manquer|Johnny Hallyday
Comme ils disent|Charles Aznavour
Mes emmerdes|Charles Aznavour
Hymne à l'amour|Édith Piaf
Il était là (le fauteuil)|Michel Sardou
Je le referai|Michel Sardou
Je vais t'aimer|Michel Sardou
La Valse à mille temps|Jacques Brel
Le moribond|Jacques Brel
La chanson des vieux amants|Jacques Brel
Brave Margot|Georges Brassens
Melody|Serge Gainsbourg
Valse de Melody|Serge Gainsbourg
Besoin d'amour|France Gall
Quelques mots d'amour|Michel Berger
Vivre|Michel Berger
Puisque tu pars|Jean-Jacques Goldman
Des bouts de moi|Jean-Jacques Goldman
Pas toi|Jean-Jacques Goldman
Il y a|Jean-Jacques Goldman
Encore et encore|Francis Cabrel
Je t'aimais, je t'aime, je t'aimerai|Francis Cabrel
J'ai dix ans|Alain Souchon
Le baiser|Alain Souchon
L'amour à la machine|Alain Souchon
Et si en plus y'a personne|Alain Souchon
Jeanne|Laurent Voulzy
La madrague|Laurent Voulzy
Rockollection|Laurent Voulzy
Les nuits sans Kim Wilde|Laurent Voulzy
Le pouvoir des fleurs|Laurent Voulzy
Manhattan-Kaboul|Renaud
Morgane de toi|Renaud
Docteur Renaud, Mister Renard|Renaud
Je ne suis pas un héros|Daniel Balavoine
S.O.S. d'un terrien en détresse|Daniel Balavoine
Quand on arrive en ville|Daniel Balavoine
Reviens-moi|Dalida
Mourir sur scène|Dalida
Le temps des fleurs|Dalida
Qui saura|Mike Brant
Laisse-moi t'aimer|Mike Brant
Rien qu'une larme|Mike Brant
Viens ce soir|Mike Brant
Que tu es belle|Mike Brant
Love Me, Please Love Me|Michel Polnareff
Lettre à France|Michel Polnareff
La poupée qui fait non|Michel Polnareff
Holidays|Michel Polnareff
Goodbye Marylou|Michel Polnareff
Vancouver|Véronique Sanson
Besoin de personne|Véronique Sanson
Ma révérence|Véronique Sanson
Quand je joue|Julien Clerc
Ma préférence|Julien Clerc
Souffrir par toi n'est pas souffrir|Julien Clerc
Ce n'est rien|Julien Clerc
La dernière séance|Eddy Mitchell
Tu peux préparer le café noir|Eddy Mitchell
Sur la route de Memphis|Eddy Mitchell
Pas de boogie woogie|Eddy Mitchell
J'aime les filles|Jacques Dutronc
Fais pas ci, fais pas ça|Jacques Dutronc
L'opportuniste|Jacques Dutronc
Message personnel|Françoise Hardy
Seras-tu là ?|Françoise Hardy
La Rua Madureira|Nino Ferrer
Viva la vida|Michel Fugain
Fais comme l'oiseau|Michel Fugain
Les Gentils, Les Méchants|Michel Fugain
Le chasseur (Les oies sauvages)|Michel Delpech
Quand j'étais chanteur|Michel Delpech
Le Loir & Cher|Michel Delpech
Michèle|Gérard Lenorman
Voici les clés|Gérard Lenorman
Lucie|Pascal Obispo
Les choses belles|Pascal Obispo
Rien ne dure|Pascal Obispo
Plus que tout au monde|Pascal Obispo
Savoir aimer|Florent Pagny
Ma liberté de penser|Florent Pagny
Là où je t'emmènerai|Florent Pagny
Tu Es Mon Autre (Duo with Maurane)|Lara Fabian
Je suis de toi|Lara Fabian
J'y Crois Encore|Lara Fabian
Tu T'en Vas|Lara Fabian
Je Suis Malade|Lara Fabian
Il y a trop de gens qui t'aiment|Hélène Ségara
Loin du froid de décembre|Hélène Ségara
À toi|Hélène Ségara
Dans les yeux d'Émilie|Hélène Ségara
Speed|Zazie
Zen|Zazie
Rue de la Paix|Zazie
Je suis un homme|Zazie
J'envoie valser|Zazie
Face à la mer|Calogero
En apesanteur|Calogero
Fondamental|Calogero
Le portrait|Calogero
Le dîner|Bénabar
Quatre murs et un toit|Bénabar
Tu peux compter sur moi|Bénabar
Évidemment|Vincent Delerm
On s'aimera|Vincent Delerm
La jetée|Vincent Delerm
Caravane|Raphaël
Les petits bâteaux|Raphaël
Sur la route|Raphaël
Et dans 150 ans|Raphaël
Ma môme|Jean Ferrat
Aimer à perdre la raison|Jean Ferrat
Ma plus belle histoire d'amour|Barbara
La Maritza|Sylvie Vartan
Baby c'est vous|Sylvie Vartan
L'amour c'est comme une cigarette|Sylvie Vartan
Danse ta vie|Sylvie Vartan
Spacer|Sheila
C'est le coeur|Sheila
Bang Bang|Sheila
Elle a les yeux revolver|Marc Lavoine
Le train|Marc Lavoine
Le parking des anges|Marc Lavoine
Occupé|Marc Lavoine
Le Premier jour (Du reste de ta vie)|Étienne Daho
Week-end à Rome|Étienne Daho
Comme un boomerang|Étienne Daho
Duel au soleil|Étienne Daho
Tombé pour la France|Étienne Daho
Vertige de l'amour|Alain Bashung
Sans contrefaçon|Mylène Farmer
La porte du désert|Garou
Seul|Garou
Je n'attendais que vous|Garou
L'amour|Christophe Maé
On s'attache|Christophe Maé
La lune|Christophe Maé
Une star|Christophe Maé
Il est où le bonheur|Christophe Maé
Le Graal|Kyo
Le chemin|Kyo
Dernière danse|Kyo
Dans les cordes|Kyo
Dimanche à Orly|Gilbert Bécaud
Et maintenant|Gilbert Bécaud
Je reviens te chercher|Gilbert Bécaud
Nathalie|Gilbert Bécaud
Douce France|Charles Trenet
La mer|Charles Trenet
J'ai la guitare qui me démange|Yves Duteil
Prendre un enfant|Yves Duteil
Au Parc Monceau|Yves Duteil
Tarentelle|Yves Duteil
J'Ai Perdu 25 Kilos|Enrico Macias
Le mendiant de l'amour|Enrico Macias
San Francisco|Maxime Le Forestier
Mon frère|Maxime Le Forestier
Passer ma route|Maxime Le Forestier
Né quelque part|Maxime Le Forestier
T'as beau pas être beau|Louis Chedid
Ainsi soit-il|Louis Chedid
Les battements du cœur|Louis Chedid
Je suis là|Louis Chedid
Elle est d'ailleurs|Pierre Bachelet
Les corons|Pierre Bachelet
En l'an 2001|Pierre Bachelet
Vingt ans|Pierre Bachelet
Mississippi River|Nicolas Peyrac
Et mon père|Nicolas Peyrac
Je pars|Nicolas Peyrac
Santiano|Hugues Aufray
Le port de Tacoma|Hugues Aufray
Flamme|Juliette Armanet
Le Dernier Jour du Disco|Juliette Armanet
L'amour en Solitaire|Juliette Armanet
A la Folie|Juliette Armanet
Qu'importe|Juliette Armanet
Pour oublier|Kendji Girac
Le feu|Kendji Girac
Tiago|Kendji Girac
Un homme debout|Claudio Capéo
Mamma|Claudio Capéo
Fou de toi|Claudio Capéo
Si j'avais su|Claudio Capéo
Vu du ciel|Claudio Capéo
Ton héritage|Benjamin Biolay
Oh la guitare|Benjamin Biolay
Comment est ta peine ?|Benjamin Biolay
Ta douleur|Camille
Etre à la hauteur|Emmanuel Moire
Confidentiel|Christophe Willem
Toi + Moi|Grégoire
Rue des etoiles|Grégoire
L'ami intime|Grégoire
Le soleil donne|Tryo
Les extrêmes|Tryo
Il y a ta bouche|Les Ogres de Barback
P'tit chat|Les Ogres de Barback
Gino|Têtes Raides
Fulgurance|Têtes Raides
Ma faute à toi|La Rue Kétanou
Almarita|La Rue Kétanou
Les mots|La Rue Kétanou
La fin du show|Les Cowboys Fringants
La reine|Les Cowboys Fringants
L'Amérique pleure|Les Cowboys Fringants
Parle-moi|Isabelle Boulay
Ma liberté|Isabelle Boulay
Tu trouveras|Natasha St-Pier
Mourir demain|Natasha St-Pier
Si j'étais un homme|Diane Tell
Faire à nouveau connaissance|Diane Tell
Je voulais te dire que je t'attends|Maurane
Mentir|Maurane
Elle oublie|Maurane
Je veux nager|Arno
À ma place|Axel Bauer
Mais je t'aime|Grand Corps Malade
On a pris le temps|Grand Corps Malade
Les voyages en train|Grand Corps Malade
Donnez-moi|Les Frangines
Dis-moi|Les Frangines
Pour une seconde|Les Frangines
Je me dis que toi aussi|Boulevard des Airs
C'est pas si facile|Boulevard des Airs
Bruxelles|Boulevard des Airs
Jimmy|L.E.J
Encore|L.E.J
Summer 2015|L.E.J
Le chant des sirènes|Fréro Delavega
Ton visage|Fréro Delavega
Sweet Darling|Fréro Delavega
Peut-être que peut-être|Patrick Fiori
J'y vais|Patrick Fiori
Elles|Patrick Fiori
Maxou|Vanessa Paradis
Dès que j'te vois|Vanessa Paradis
Le temps qui court|Alain Chamfort
Manureva|Alain Chamfort
Tombé du ciel|Jacques Higelin
La croisade des enfants|Jacques Higelin
Champagne|Jacques Higelin
Comme un avion sans aile|CharlElie Couture
Un homme heureux|William Sheller
Fier et fou de vous|William Sheller
Le carnet à spirale|William Sheller
J'ai rêvé New York|Yves Simon
Bruxelles|Dick Annegarn
Divague|Arthur H
Louise|Thomas Fersen
Pièce montée des grands jours|Thomas Fersen
Brest|Miossec
Éléor|Dominique A
Au revoir mon amour|Dominique A
La poésie|Dominique A
Les gens qui doutent|Jeanne Cherhal
Le Sel|Olivia Ruiz
La femme chocolat|Olivia Ruiz
J'traine des pieds|Olivia Ruiz
Le large|La Grande Sophie
La lettre|Renan Luce
Le nécessaire|Aldebert
L'arnaque|Aldebert
Pépette|Aldebert
Le monde est beau|OLDELAF
La tristitude|OLDELAF
Les mains froides|OLDELAF
Les miroirs dans la boue|Emily Loizeau
Grand Jean-Luc|Sanseverino
Range ta grange|Sanseverino
André|Sanseverino
Allo le monde|Pauline
Juste après|Pauline
Si je t'avais pas|Sofia Essaïdi
Je viens du Sud|Chimène Badi
Entre nous|Chimène Badi
Beauté|Willy Denzey
Ma philosophie|Amel Bent
1,2,3|Amel Bent
Pourquoi tu restes|Amel Bent
Un amour de vacances|Christophe Rippert
Toc toc|Patrick Sebastien
La chenille|La Bande à Basile
Il est vraiment phénoménal|La Bande à Basile
Les sunlights des tropiques|Gilbert Montagné
Boule de flipper|Corynne Charby
Louxor j'adore|Philippe Katerine
La banane|Philippe Katerine
Ils S'aiment|Vincent Niclo
Je Ne Sais Pas|Vincent Niclo
Prière pour la nuit|Barbara Pravi
Corps|Yseult
Un Monde Nouveau|Feu! Chatterton
Ce qu'on devient|Feu! Chatterton
Allons Voir|Feu! Chatterton
Infirmière|FAUVE
Rub a dub|FAUVE
Virile|Suzane
Champagne|Suzane
Lendemain de fête|Suzane
Nous deux contre le reste du monde|Ben Mazué
Rupture|Ben Mazué
Quand je marche|Ben Mazué
Les oubliés|Gauvain Sers
Monter à Paris|Gauvain Sers
Respire|Gaël Faye
L'hiver Indien|Gaël Faye
Balade brésilienne|Gaël Faye
Moi j'y crois|Mano Solo
Toujours (Et Toujours)|Massilia Sound System
Vive la Solidarité|Massilia Sound System
Au Marché Du Soleil|Massilia Sound System
Voilà l'été|Les Négresses Vertes
Sous le soleil de Bodega|Les Négresses Vertes
Dans la salle du bar-tabac de la rue des Martyrs|Pigalle
La patate|Pigalle
Colore|Les Innocents
Un homme extraordinaire|Les Innocents
L'autre Finistère|Les Innocents
Voilà les anges|Gamine
Loin|L'Affaire Louis' Trio
Le capitaine|L'Affaire Louis' Trio
Tout c'qui nous sépare|Jil Caplan
Natalie Wood|Jil Caplan
Un jour|Damien Sargue
Ça ira|Joyce Jonathan
Je ne sais pas|Joyce Jonathan
T'en va pas|Joyce Jonathan
À l'horizontale|Keen' V
Nation|Tibz
La tournée du patron|Sébastien Patoche
La cartouche|Sébastien Patoche`},annees80:{n:"Années 80",l:`Take On Me|a-ha
Billie Jean|Michael Jackson
Beat It|Michael Jackson
Like a Prayer|Madonna
Girls Just Want to Have Fun|Cyndi Lauper
Wake Me Up Before You Go-Go|Wham!
Sweet Dreams|Eurythmics
Africa|Toto
Every Breath You Take|The Police
The Final Countdown|Europe
Never Gonna Give You Up|Rick Astley
I Wanna Dance with Somebody|Whitney Houston
Don't You Forget About Me|Simple Minds
Livin' on a Prayer|Bon Jovi
Tainted Love|Soft Cell
Enola Gay|Orchestral Manoeuvres in the Dark
Voyage Voyage|Desireless
Les Démons de minuit|Images
Partenaire particulier|Partenaire Particulier
Nuit de folie|Début de Soirée
L'Aventurier|Indochine
Marcia Baïla|Les Rita Mitsouko
Joe le taxi|Vanessa Paradis
Big in Japan|Alphaville
Just Can't Get Enough|Depeche Mode
Smalltown Boy|Bronski Beat
Forever Young|Alphaville
Blue Monday|New Order
Maniac|Michael Sembello
Material Girl|Madonna
Thriller|Michael Jackson
Purple Rain|Prince
Kiss|Prince
Let's Dance|David Bowie
Careless Whisper|George Michael
Relax|Frankie Goes to Hollywood
You Spin Me Round|Dead or Alive
Enjoy the Silence|Depeche Mode
Such a Shame|Talk Talk
Shout|Tears for Fears
Everybody Wants to Rule the World|Tears for Fears
Video Killed the Radio Star|The Buggles
Ça plane pour moi|Plastic Bertrand
Femme libérée|Cookie Dingler
Macumba|Jean-Pierre Mader
Toute première fois|Jeanne Mas
En rouge et noir|Jeanne Mas
Ouragan|Stéphanie
Mise au point|Jakie Quartz
Libertine|Mylène Farmer
Embrasse-moi idiot|Bill Baxter
Etienne|Guesch Patti
Kolé séré|Jocelyne Béroard
3e sexe|Indochine
Il tape sur des bambous|Philippe Lavil
The Sun Always Shines on T.V.|a-ha
The Edge of Heaven|Wham!
Karma Chameleon|Culture Club
Do You Really Want To Hurt Me|Culture Club
Hungry Like the Wolf|Duran Duran
Here Comes the Rain Again|Eurythmics
Time After Time|Cyndi Lauper
True Colors|Cyndi Lauper
Total Eclipse of the Heart|Bonnie Tyler
Holding Out for a Hero|Bonnie Tyler
Kids In America|Kim Wilde
You Keep Me Hangin On|Kim Wilde
Sounds Like a Melody|Alphaville
Corps à corps|Images
Maîtresse|Images
La vie la nuit|Début de Soirée
Plus près des étoiles|Gold
Ville de lumière|Gold
Capitaine abandonné|Gold
Amoureuse solo|Lio
Fallait pas commencer|Lio
Le banana split|Lio
Ding Dang Dong (Ringing at Your Bell)|Les Rita Mitsouko
Les histoires d'a|Les Rita Mitsouko
Femme que j'aime|Jean-Luc Lahaye
C'est la ouate|Caroline Loeb
Cruel Summer|Bananarama
Venus|Bananarama
Touch Me (I Want Your Body)|Samantha Fox
Nothing's Gonna Stop Me Now|Samantha Fox
Brother Louie|Modern Talking
Cheri Cheri Lady|Modern Talking
Atlantis Is Calling (S.O.S. for Love)|Modern Talking
West End girls|Pet Shop Boys
It's a Sin|Pet Shop Boys
Why ?|Bronski Beat
Head Over Heels|Tears for Fears
Gold|Spandau Ballet
True|Spandau Ballet
Only When You Leave|Spandau Ballet
Too Shy|Kajagoogoo
99 Red Balloons|Nena
99 Luftballons|Nena
Nur geträumt|Nena
Tarzan Boy|Baltimora
Self Control|Laura Branigan
Gloria|Laura Branigan
Fame|Irene Cara
Heaven Is A Place On Earth|Belinda Carlisle
Walk Like an Egyptian|The Bangles
Manic Monday|The Bangles
Here I Go Again|Whitesnake
Is This Love|Whitesnake
Still Of The Night|Whitesnake
It's My Life|Talk Talk
Life's What You Make It|Talk Talk
Dancing with Tears in My Eyes|Ultravox
Vienna|Ultravox
If You Leave|Orchestral Manoeuvres in the Dark
The Power Of Love|Frankie Goes to Hollywood
Two Tribes|Frankie Goes to Hollywood
Down Under|Men at Work
Who Can It Be Now?|Men at Work
Out of Touch|Daryl Hall & John Oates
Maneater|Daryl Hall & John Oates
The Power Of Love|Huey Lewis & The News
Footloose|Kenny Loggins
Danger Zone|Kenny Loggins
Nothing's Gonna Stop Us Now|Starship
Sara|Starship
We Built This City|Starship
Burning Heart|Survivor
Every Time You Go Away|Paul Young
Come Back and Stay|Paul Young
Smooth Operator|Sade
Maria Magdalena|Sandra
In The Heat Of The Night|Sandra
Cherchez le garçon|Taxi Girl
Dites-le fort|Taxi Girl
Chacun fait (C'qui lui plait)|Chagrin D'amour
Toi mon toit|Elli Medeiros
A Bailar Calypso|Elli Medeiros
Yaka danse|Raft
L'amour à la plage|Niagara
Quand la ville dort|Niagara
Soleil d'hiver|Niagara
Tropique|Muriel Dacq
Africa|Rose Laurens
Un enfant de toi|Phil Barney
Disparue|Jean-Pierre Mader
Les Chemins de neige|Axel Bauer
Cargo|Axel Bauer
When Your Heart Is Weak|Cock Robin
The Promise You Made|Cock Robin
Something About You|Level 42
Lessons In Love|Level 42
What's Love Got to Do with It|Tina Turner
We Don't Need Another Hero (Thunderdome)|Tina Turner
The Best|Tina Turner
Irresistible|Stéphanie
Cœur de loup|Philippe Lafontaine
Pour le plaisir|Herbert Leonard
Quand tu m'aimes|Herbert Leonard
Never Let Me Down Again|Depeche Mode
Personal Jesus|Depeche Mode
Don't You Want Me|The Human League
Fade To Grey|Visage
Cars|Gary Numan
Hymn|Ultravox
Temptation|Heaven 17
Poison Arrow|ABC
When Smokey Sings|ABC
Hold Me Now|Thompson Twins
Things Can Only Get Better|Howard Jones
What Is Love?|Howard Jones
Wouldn't It Be Good|Nik Kershaw
I Won't Let The Sun Go Down On Me|Nik Kershaw
Never Ending Story|Limahl
Too Shy|Limahl
Rock Me Amadeus|Falco
Vienna Calling|Falco
Major Tom (Coming Home)|Peter Schilling
One Night In Bangkok|Murray Head
The Lady In Red|Chris de Burgh
Moonlight Shadow|Mike Oldfield
To France|Mike Oldfield
Nuclear|Mike Oldfield
Addicted To Love|Robert Palmer
In the Air Tonight|Phil Collins
Another Day in Paradise|Phil Collins
Against All Odds (Take a Look at Me Now)|Phil Collins
Don't Stop The Dance|Bryan Ferry
Slave To Love|Bryan Ferry
Let's Stick Together|Bryan Ferry
Virginia Plain|Roxy Music
Avalon|Roxy Music
La Isla Bonita|Madonna
Faith|George Michael
Freedom! '90|George Michael
I Get Lonely|Janet Jackson
Love Is A Battlefield|Pat Benatar
Heartbreaker|Pat Benatar
Hit Me With Your Best Shot|Pat Benatar
Bette Davis Eyes|Kim Carnes
I'll Be Here Where The Heart Is|Kim Carnes
Hopelessly Devoted To You|Olivia Newton-John
Physical|Olivia Newton-John
Magic|Olivia Newton-John
For Your Eyes Only|Sheena Easton
I Think We're Alone Now|Tiffany
Lost in Your Eyes|Debbie Gibson
Foolish Beat|Debbie Gibson
Tell It to My Heart|Taylor Dayne
Sealed with a Kiss|Jason Donovan
Buffalo Stance|Neneh Cherry
Woman|Neneh Cherry
Fast Car|Tracy Chapman
Talkin' Bout a Revolution|Tracy Chapman
Baby Can I Hold You|Tracy Chapman
Luka|Suzanne Vega
Tom's Diner|Suzanne Vega
She Drives Me Crazy|Fine Young Cannibals
Good Thing|Fine Young Cannibals
Johnny Come Home|Fine Young Cannibals
It Must Be Love|Madness
Ghost Town|The Specials
A Message to You Rudy|The Specials
Gangsters|The Specials
Come On Eileen|Dexys Midnight Runners
Golden Brown|The Stranglers
No More Heroes|The Stranglers
I Want Candy|Bow Wow Wow
Take My Breath Away|Berlin
Broken Wings|Mr. Mister
Kyrie|Mr. Mister
Nothing's Gonna Change My Love For You|Glenn Medeiros
Right Here Waiting|Richard Marx
You're the Voice|John Farnham
Can't Fight This Feeling|REO Speedwagon
Keep on Loving You|REO Speedwagon
Take It On the Run|REO Speedwagon
You're the Inspiration|Chicago
25 or 6 to 4|Chicago
Heat Of The Moment|Asia
Only Time Will Tell|Asia
Hot for Teacher|Van Halen
Panama|Van Halen
Ain't Talkin' 'Bout Love|Van Halen
Somebody's Watching Me|Rockwell
Ghostbusters|Ray Parker Jr.
A Woman Needs Love (Just Like You Do)|Ray Parker Jr.
I Like It|DeBarge
All This Love|DeBarge
It's Tricky|Run-DMC
Walk This Way|Run-DMC
Move This|Technotronic
No Sleep Till Brooklyn|Beastie Boys
Fight For Your Right|Beastie Boys
Big Fun|Inner City
Good Life|Inner City
Shattered Dreams|Johnny Hates Jazz
I Don't Want To Be A Hero|Johnny Hates Jazz
Turn Back The Clock|Johnny Hates Jazz
Living in a Box|Living In A Box
Love Changes (Everything)|Climie Fisher
We Will Dance Again|Boy George
The Crying Game|Boy George
(I Just) Died In Your Arms|Cutting Crew
I've Been In Love Before|Cutting Crew
In A Big Country|Big Country
Kayleigh|Marillion
Easter|Marillion
Running Up That Hill (A Deal With God)|Kate Bush
Fisherman's Blues|The Waterboys
The Whole of the Moon|The Waterboys
Orinoco Flow|Enya
Kinshasa|Bernard Lavilliers
Stand The Ghetto|Bernard Lavilliers
Body physical|Buzy
Pile ou face|Corynne Charby
À la vie, à l'amour|Jakie Quartz
Vivre ailleurs|Jakie Quartz
Ève lève-toi|Julie Piétri
Magdalena|Julie Piétri
Le Sampa|Richard Gotainer
Saperlipopette|Richard Gotainer
Le Mambo du Décalco|Richard Gotainer
Nuit sauvage|Les Avions
Un soir de pluie|Blues Trottoir
Chante|Les Forbans
Adélaïde|Arnold Turboust
Laurie Sky|Arnold Turboust
Dança Tago Mago|Kaoma
Le Pull-over blanc|Graziella De Michele
Je te survivrai|Jean-Pierre François
Petit Franck|François Feldman
Les valses de Vienne|François Feldman
Besoin de rien, envie de toi|Peter & Sloane
Le coup de folie|Thierry Pastor
Sur des musiques noires|Thierry Pastor
La gitane|Félix Gray
Quand je t'aime|Didier Barbelivien
Paris Latino|Bandolero`},annees90:{n:"Années 90 et 2000",l:`Wannabe|Spice Girls
Barbie Girl|Aqua
What Is Love|Haddaway
Freed from Desire|Gala
Wonderwall|Oasis
Zombie|The Cranberries
...Baby One More Time|Britney Spears
Toxic|Britney Spears
I Want It That Way|Backstreet Boys
Believe|Cher
One More Time|Daft Punk
Around the World|Daft Punk
Music Sounds Better with You|Stardust
Crazy in Love|Beyoncé
Umbrella|Rihanna
Hips Don't Lie|Shakira
Hey Ya!|OutKast
Can't Get You Out of My Head|Kylie Minogue
Lose Yourself|Eminem
Bitter Sweet Symphony|The Verve
Poker Face|Lady Gaga
I Gotta Feeling|The Black Eyed Peas
Viva la Vida|Coldplay
Femme like U|K.Maro
Moi... Lolita|Alizée
L'Envie d'aimer|Daniel Lévi
Désenchantée|Mylène Farmer
Alors on danse|Stromae
Gangsta's Paradise|Coolio
Rhythm Is a Dancer|Snap!
No Limit|2 Unlimited
Blue (Da Ba Dee)|Eiffel 65
Torn|Natalie Imbruglia
My Heart Will Go On|Céline Dion
Smooth|Santana
Livin' la Vida Loca|Ricky Martin
La Tribu de Dana|Manau
Sensualité|Axelle Red
Lemon Tree|Fool's Garden
Ironic|Alanis Morissette
Losing My Religion|R.E.M.
Lady (Hear Me Tonight)|Modjo
Murder on the Dancefloor|Sophie Ellis-Bextor
Complicated|Avril Lavigne
Family Affair|Mary J. Blige
Clocks|Coldplay
Mr. Brightside|The Killers
Feel Good Inc.|Gorillaz
Hung Up|Madonna
SexyBack|Justin Timberlake
Rehab|Amy Winehouse
Back to Black|Amy Winehouse
Dieu m'a donné la foi|Ophélie Winter
Les Rois du monde|Damien Sargue
J'ai demandé à la lune|Indochine
Parce qu'on vient de loin|Corneille
Dragostea din tei|O-Zone
Mambo No. 5|Lou Bega
2 Become 1|Spice Girls
Who Do You Think You Are|Spice Girls
Larger Than Life|Backstreet Boys
Everybody (Backstreet's Back)|Backstreet Boys
Bye Bye Bye|*NSYNC
Tearin' up My Heart|*NSYNC
I Want You Back|*NSYNC
Gimme More|Britney Spears
Oops!...I Did It Again|Britney Spears
Genie In a Bottle|Christina Aguilera
Fighter|Christina Aguilera
Beautiful|Christina Aguilera
Say My Name|Destiny's Child
Survivor|Destiny's Child
Bills, Bills, Bills|Destiny's Child
No Scrubs|TLC
Waterfalls|TLC
Creep|TLC
All That She Wants|Ace of Base
The Sign|Ace of Base
Don't Turn Around|Ace of Base
Happy Nation|Ace of Base
Doctor Jones|Aqua
Lollipop (Candyman)|Aqua
Turn Back Time|Aqua
It Must Have Been Love|Roxette
Listen To Your Heart|Roxette
The Look|Roxette
Fading Like A Flower (Every Time You Leave)|Roxette
I Don't Want a Lover|Texas
Inner Smile|Texas
Summer Son|Texas
You Oughta Know|Alanis Morissette
Hand in My Pocket|Alanis Morissette
Breathless|The Corrs
Runaway|The Corrs
Only When I Sleep|The Corrs
Shiver|Natalie Imbruglia
Angels|Robbie Williams
Patience|Take That
Picture Of You|Boyzone
Uptown Girl|Westlife
My Love|Westlife
If I Let You Go|Westlife
I Want You|Savage Garden
I Knew I Loved You|Savage Garden
Killing Me Softly With His Song|Fugees
Ready or Not|Fugees
Fu-Gee-La|Fugees
Doo Wop (That Thing)|Lauryn Hill
Miami|Will Smith
Gettin' Jiggy Wit It|Will Smith
Men In Black|Will Smith
Hit 'Em Up|2Pac
Ambitionz Az A Ridah|2Pac
Changes|2Pac
How Do U Want It|2Pac
Fantastic Voyage|Coolio
C U When U Get There|Coolio
Hypnotize|The Notorious B.I.G.
Big Poppa|The Notorious B.I.G.
Juicy|The Notorious B.I.G.
Still D.R.E.|Dr. Dre
Nuthin' But A "G" Thang|Dr. Dre
The Next Episode|Dr. Dre
Forgot About Dre|Dr. Dre
Without Me|Eminem
Till I Collapse|Eminem
In Da Club|50 Cent
Candy Shop|50 Cent
P.i.m.p.|50 Cent
Dilemma|Nelly
Hot In Herre|Nelly
Grillz|Nelly
Ms. Jackson|Outkast
The Way You Move|Outkast
B.o.b.|Outkast
Yeah!|Usher
My Boo|Usher
If I Ain't Got You|Alicia Keys
Fallin'|Alicia Keys
No One|Alicia Keys
If You Had My Love|Jennifer Lopez
Any Man Of Mine|Shania Twain
You're Still The One|Shania Twain
Man! I Feel Like A Woman!|Shania Twain
Fly Away|Lenny Kravitz
It Ain't Over 'Til It's Over|Lenny Kravitz
Are You Gonna Go My Way|Lenny Kravitz
American Woman|Lenny Kravitz
Hedonism (Just Because You Feel Good)|Skunk Anansie
Twisted (Everyday Hurts)|Skunk Anansie
Don't Speak|No Doubt
Just A Girl|No Doubt
It's My Life|No Doubt
Spiderwebs|No Doubt
White Flag|Dido
Thank You|Dido
Here With Me|Dido
Left Outside Alone|Anastacia
I'm Outta Love|Anastacia
Paid My Dues|Anastacia
So What|P!nk
I'm with You|Avril Lavigne
Sk8er Boi|Avril Lavigne
Girlfriend|Avril Lavigne
Maneater|Nelly Furtado
Promiscuous|Nelly Furtado
Say It Right|Nelly Furtado
J'en ai marre !|Alizée
L'Alizé|Alizée
Je serai (ta meilleure amie)|Lorie
Toute seule|Lorie
Sache|Ophélie Winter
Tu m'oublieras|Larusso
Je survivrai|Larusso
Hey Oh|Tragedie
Eternellement|Tragedie
Gentleman|Tragedie
Qu'a t'il de plus que moi?|Tragedie
Tellement je t'aime|Faudel
I Don't Care|Axelle Red
Parce que c'est toi|Axelle Red
Chanter pour elles|Axelle Red
Petite sœur|Lââm
Chanter pour ceux qui sont loin de chez eux|Lââm
Jamais loin de toi|Lââm
1er Gaou|MAGIC SYSTEM
Premier Gaou|MAGIC SYSTEM
Cassé|Nolwenn Leroy
Aller Plus Haut|Tina Arena
Aimer jusqu'à l'impossible|Tina Arena
Bad Day|Daniel Powter
You're Beautiful|James Blunt
1973|James Blunt
Pocketful of Sunshine|Natasha Bedingfield
Unwritten|Natasha Bedingfield
These Words|Natasha Bedingfield
The Sweet Escape|Gwen Stefani
Hollaback Girl|Gwen Stefani
Rich Girl|Gwen Stefani
A Medio Vivir|Ricky Martin
Vuelve|Ricky Martin
Save Tonight|Eagle-Eye Cherry
What's Up?|4 Non Blondes
Lonely|Akon
Smack That|Akon
I Wanna Love You|Akon
Right Now (Na Na Na)|Akon
All The Things She Said|t.A.T.u.
Not Gonna Get Us|t.A.T.u.
All About Us|t.A.T.u.
How Soon Is Now?|t.A.T.u.
It's All Coming Back to Me Now|Céline Dion
Fantasy|Mariah Carey
We Belong Together|Mariah Carey
Un-Break My Heart|Toni Braxton
You're Makin' Me High|Toni Braxton
End Of The Road|Boyz II Men
On Bended Knee|Boyz II Men
Nothing Compares 2 U|Sinéad O'Connor
Ice Ice Baby|Vanilla Ice
Informer|SNoW
U Can't Touch This|MC Hammer
Don't Let Go (Love)|En Vogue
My Lovin' (You're Never Gonna Get It)|En Vogue
Weak|SWV
The Boy Is Mine|Brandy
I Wanna Be Down|Brandy
Full Moon|Brandy
Angel of Mine|Monica
So Gone|Monica
Don't Take It Personal (Just One of Dem Days)|Monica
Get Ur Freak On|Missy Elliott
Lose Control|Missy Elliott
Work It|Missy Elliott
Try Again|Aaliyah
Are You That Somebody?|Aaliyah
One In A Million|Aaliyah
Foolish|Ashanti
Rain On Me|Ashanti
Rock Wit U (Awww Baby)|Ashanti
Happy|Ashanti
1, 2 Step|Ciara
Oh|Ciara
Always On Time|Ja Rule
Put It On Me|Ja Rule
Livin' It Up|Ja Rule
New York|Ja Rule
I Can Love You|Mary J. Blige
Real Love|Mary J. Blige
Caught Out There|Kelis
Gin and Juice|Snoop Dogg
Who Am I (What's My Name)?|Snoop Dogg
Numb / Encore|JAY Z
03' Bonnie & Clyde|JAY Z
Regulate|Warren G
Nobody Does It Better|Warren G
This D.J.|Warren G
Insane in the Brain|Cypress Hill
Dr. Greenthumb|Cypress Hill
Hits from the Bong|Cypress Hill
(Rock) Superstar|Cypress Hill
Jump Around|House of Pain
N.Y. State of Mind|Nas
Jazz (We've Got)|A Tribe Called Quest
Check the Rhime|A Tribe Called Quest
Electric Relaxation|A Tribe Called Quest
Me Myself and I|De La Soul
C.R.E.A.M. (Cash Rules Everything Around Me)|Wu-Tang Clan
Method Man|Wu-Tang Clan
Protect Ya Neck|Wu-Tang Clan
Wu-Tang Clan Ain't Nuthing ta F' Wit|Wu-Tang Clan
Hip Hop Hooray|Naughty by Nature
O.P.P|Naughty by Nature
Ruff Ryders' Anthem|DMX
Party Up|DMX
X Gon' Give It To Ya|DMX
Break Ya Neck|Busta Rhymes
Touch It|Busta Rhymes
Ridin'|Chamillionaire
Beautiful Girls|Sean Kingston
Fire Burning|Sean Kingston
Bartender|T-Pain
Rock Your Body|Justin Timberlake
Cry Me a River|Justin Timberlake
My Love|Justin Timberlake
Give It To Me|Timbaland
Human Nature|Madonna
If I Could Turn Back Time|Cher
All I Wanna Do|Sheryl Crow
Angel|Sarah McLachlan
River|Sarah McLachlan
I Don't Want to Wait|Paula Cole
One Of Us|Joan Osborne
I'm Kissing You|Des'ree
Life|Des'ree
Out Of Reach|Gabrielle
Dreams|Gabrielle
Moving on Up|M People
Coco Jamboo|Mr. President
Around the World|ATC
Butterfly|Crazy Town
All Star|Smash Mouth
Walkin' On The Sun|Smash Mouth
I'm A Believer|Smash Mouth
The Bad Touch|Bloodhound Gang
Fire Water Burn|Bloodhound Gang
Every Morning|Sugar Ray
Fly|Sugar Ray
Someday We'll Know|New Radicals
Kiss Me|Sixpence None the Richer
There She Goes|Sixpence None the Richer
MMMBop|Hanson
Tubthumping|Chumbawamba
Ready to Go|Republica
Lovefool|The Cardigans
Step On Me|The Cardigans
My Favourite Game|The Cardigans
Erase / Rewind|The Cardigans
Stacy's Mom|Fountains of Wayne
Teenage Dirtbag|Wheatus
Are You Happy Now?|Michelle Branch
Everywhere|Michelle Branch
A Thousand Miles|Vanessa Carlton
Don't Know Why|Norah Jones
She Will Be Loved|Maroon 5
This Love|Maroon 5
Pump It|Black Eyed Peas
My Humps|Black Eyed Peas
When I Grow Up|The Pussycat Dolls
I Hate This Part|The Pussycat Dolls
Whole Again|Atomic Kitten
Never Ever|All Saints
I Wanna Be the Only One|Eternal
One Love|Blue
U Make Me Wanna|Blue
Superstar|Jamelia
Stop|Jamelia
Mercy|Duffy
Bleeding Love|Leona Lewis
Better in Time|Leona Lewis
Suddenly I See|KT Tunstall
Other Side Of The World|KT Tunstall
Nine Million Bicycles|Katie Melua
Just Like Heaven|Katie Melua
No Air|Jordin Sparks
One Step At a Time|Jordin Sparks
Tattoo|Jordin Sparks
Glamorous|Fergie
Fergalicious|Fergie
Big Girls Don't Cry (Personal)|Fergie
London Bridge|Fergie
Come Clean|Hilary Duff
Trackin'|Billy Crawford
7 Days|Craig David
Rendezvous|Craig David
Fill Me In|Craig David
Walking Away|Craig David
Beautiful Soul|Jesse McCartney
It's My Life|Dr. Alban
Cantaloop (Flip Fantasia)|Us3
7 Seconds|Youssou N'Dour
Otra Como Tu|Eros Ramazzotti
La Cosa Mas Bella|Eros Ramazzotti
Ameno|Era
Enae Volare Mezzo|Era
The Mass|Era
Return To Innocence|Enigma
Sadeness|Enigma
Mea Culpa|Enigma
Et j'attends|Leslie
Pardonner|Leslie
Le bon choix|Leslie
Accorde-moi|Leslie
Elle est à toi|Assia
La-bàs|Assia
Prenons notre temps|Poetic Lover
Fier d'avoir ton love|Poetic Lover
Partir un jour|2 Be 3
Remind Me (Teardrops)|Tribal Jam
Je serai là|Teri Moïse
Les poèmes de Michelle|Teri Moïse
Quand je vois tes yeux|Dany Brillant
Suzette|Dany Brillant
Le lion est mort ce soir|Pow woW
Le chat|Pow woW
Déjeuner en paix|Stephan Eicher
Pas d'ami (comme toi)|Stephan Eicher
Tu ne me dois rien|Stephan Eicher
La Vie ne m'apprend rien|Liane Foly
On a tous le droit|Liane Foly
Et Si Tu N'existais Pas|Willy Denzey
Le Mur Du Son (Bounce)|Willy Denzey
Positif|Matt Houston
Avec classe|Corneille
Ensemble|Corneille
Seul au monde|Corneille
Quand une fille est love|Kayliah
Il avait les mots|Sheryfa Luna
Sensualité|Sheryfa Luna
PS : Je t'aime|Christophe Willem
C'est la vie|Christophe Willem
Marly-Gomont|Kamini
Ça m'énerve|Helmut Fritz
Un monde parfait|Ilona Mitrecey
Axel F|Crazy Frog
Tricky|Crazy Frog
Tomber la chemise|Zebda
Oualalaradime|Zebda
Tout le bonheur du monde|Sinsemilia
Je préfère cent fois|Sinsemilia
La mauvaise réputation|Sinsemilia
Désolé pour hier soir|Tryo`},recent:{n:"De 2010 à aujourd’hui",l:`Blinding Lights|The Weeknd
Shape of You|Ed Sheeran
Uptown Funk|Mark Ronson
Get Lucky|Daft Punk
Rolling in the Deep|Adele
Someone Like You|Adele
Bad Guy|Billie Eilish
Royals|Lorde
Shake It Off|Taylor Swift
Levitating|Dua Lipa
Don't Start Now|Dua Lipa
Happy|Pharrell Williams
Watermelon Sugar|Harry Styles
As It Was|Harry Styles
Flowers|Miley Cyrus
Dance Monkey|Tones and I
Titanium|David Guetta
Wake Me Up|Avicii
Despacito|Luis Fonsi
Papaoutai|Stromae
Formidable|Stromae
Balance ton quoi|Angèle
Tout oublier|Angèle
Djadja|Aya Nakamura
Je veux|Zaz
Andalouse|Kendji Girac
Dernière danse|Indila
Christine|Christine and the Queens
Espresso|Sabrina Carpenter
On ira|Zaz
La Grenade|Clara Luciani
Call Me Maybe|Carly Rae Jepsen
Counting Stars|OneRepublic
Radioactive|Imagine Dragons
Believer|Imagine Dragons
Somebody That I Used to Know|Gotye
Party Rock Anthem|LMFAO
Firework|Katy Perry
Roar|Katy Perry
Chandelier|Sia
Cheap Thrills|Sia
Take Me to Church|Hozier
Stay with Me|Sam Smith
Hello|Adele
Sorry|Justin Bieber
Havana|Camila Cabello
bad idea right?|Olivia Rodrigo
good 4 u|Olivia Rodrigo
drivers license|Olivia Rodrigo
Cruel Summer|Taylor Swift
Anti-Hero|Taylor Swift
Birds of a Feather|Billie Eilish
Houdini|Dua Lipa
Beautiful Things|Benson Boone
APT.|ROSÉ
Lean On|Major Lazer
Gangnam Style|PSY
Bruxelles je t'aime|Angèle
Saiyan|Heuss L'enfoiré
Ta fête|Stromae
Santé|Stromae
L'enfer|Stromae
Sur ma route|Black M
Si jamais j'oublie|Zaz
Color Gitano|Kendji Girac
Tourner dans le vide|Indila
Saint-Claude|Christine and the Queens
Respire encore|Clara Luciani
Le Reste|Clara Luciani
Mon amour|Slimane
Évidemment|La Zarra
Pookie|Aya Nakamura
Copines|Aya Nakamura
The Fate of Ophelia|Taylor Swift
Opalite|Taylor Swift
Perfect|Ed Sheeran
Thinking out Loud|Ed Sheeran
Photograph|Ed Sheeran
Set Fire to the Rain|Adele
Locked out of Heaven|Bruno Mars
I Just Might|Bruno Mars
Risk It All|Bruno Mars
That's What I Like|Bruno Mars
Dark Horse|Katy Perry
The One That Got Away|Katy Perry
California Gurls|Katy Perry
Die With A Smile|Lady Gaga
Abracadabra|Lady Gaga
Telephone|Lady Gaga
7 rings|Ariana Grande
thank u, next|Ariana Grande
Wildflower|Billie Eilish
Chihiro|Billie Eilish
Training Season|Dua Lipa
New Rules|Dua Lipa
Starboy|The Weeknd
The Hills|The Weeknd
Timeless|The Weeknd
Sign of the Times|Harry Styles
What Makes You Beautiful|One Direction
Drag Me Down|One Direction
Night Changes|One Direction
Steal My Girl|One Direction
Beauty And A Beat|Justin Bieber
Daisies|Justin Bieber
YUKON|Justin Bieber
Stitches|Shawn Mendes
Mercy|Shawn Mendes
I Know What You Did Last Summer|Shawn Mendes
Unholy|Sam Smith
I'm Not The Only One|Sam Smith
Dancing With A Stranger|Sam Smith
Unstoppable|Sia
We Can't Stop|Miley Cyrus
Paint The Town Red|Doja Cat
Say So|Doja Cat
Kiss Me More|Doja Cat
Snooze|SZA
Kill Bill|SZA
Saturn|SZA
Good Days|SZA
Sunflower|Post Malone
rockstar|Post Malone
I Had Some Help|Post Malone
Better Now|Post Malone
One Dance|Drake
God's Plan|Drake
Passionfruit|Drake
Not Like Us|Kendrick Lamar
luther|Kendrick Lamar
All The Stars|Kendrick Lamar
Sicko mode|Travis Scott
goosebumps|Travis Scott
I know ?|Travis Scott
Industry baby|Lil Nas X
Thats what i want|Lil Nas X
MONTERO (Call Me By Your Name)|Lil Nas X
Birds|Imagine Dragons
Natural|Imagine Dragons
Whatever It Takes|Imagine Dragons
Bad Liar|Imagine Dragons
I Ain't Worried|OneRepublic
Summertime Sadness|Lana Del Rey
Young And Beautiful|Lana Del Rey
Cinnamon Girl|Lana Del Rey
Ribs|Lorde
Team|Lorde
Buzzcut Season|Lorde
Too Sweet|Hozier
Someone You Loved|Lewis Capaldi
Before You Go|Lewis Capaldi
Bruises|Lewis Capaldi
Forget Me|Lewis Capaldi
Fly Away|Tones and I
Bad Child|Tones and I
Heat Waves|Glass Animals
Lose Control|Teddy Swims
The Door|Teddy Swims
Bad Dreams|Teddy Swims
Good Luck, Babe!|Chappell Roan
Pink Pony Club|Chappell Roan
Casual|Chappell Roan
The Subway|Chappell Roan
Mystical Magical|Benson Boone
Guess|Charli xcx
Camera|Charli xcx
party 4 u|Charli xcx
Von dutch|Charli xcx
Housewife|Tate McRae
Sports car|Tate McRae
greedy|Tate McRae
Just Keep Watching|Tate McRae
On The Ground|ROSÉ
toxic till the end|ROSÉ
JUMP|BLACKPINK
Shut Down|BLACKPINK
Pink Venom|BLACKPINK
Tchiki|Aya Nakamura
Sexy Nana|Aya Nakamura
Baddies|Aya Nakamura
J'ai menti|Vianney
Moi aimer toi|Vianney
Comment on fait|Vianney
beau-papa|Vianney
Rendez-vous avec toi|Christine and the Queens
conduire|Louane
Les étoiles|Louane
stylé|Louane
Avant toi|Vitaa
Game Over|Vitaa
Viens on essaie|Vitaa
Carrousel|Amir
Longtemps|Amir
États d'amour|Amir
À l'imparfaite|Amir
Le long de la route|ZAZ
Love Story|Indila
Ainsi bas la vida|Indila
Je prends le large|TAL
Le passé|TAL
Et alors !|Shy'm
On se fout de nous|Shy'm
Envole-moi|M. Pokora
Le monde|M. Pokora
seule dans la foule|Pomme
Ceux qui rêvent|Pomme
lumière bleue|Pomme
grandiose|Pomme
Ta marinière|Hoshi
Je vous trouve un charme fou|Hoshi
Et même après je t'aimerai|Hoshi
Ne saute pas|Hoshi
Nous|Julien Doré
Paris-Seychelles|Julien Doré
Le lac|Julien Doré
La fièvre|Julien Doré
Popcorn Salé|SANTA
Recommence-moi|SANTA
La Différence|SANTA
Dis-moi oui|SANTA
Adieu, nous deux|Pierre Garnier
L'horizon|Pierre Garnier
Ceux qu'on était|Pierre Garnier
Chaque seconde|Pierre Garnier
Mauvais Garçon|Helena
Tout a changé (Rien n'a changé)|Helena
Summer Body|Helena
Capuche|Helena
La symphonie des éclairs|Zaho de Sagazan
Dis-moi que tu m'aimes|Zaho de Sagazan
Habiba|Theodora
Something Just Like This|Coldplay
Makeba|Jain
Come|Jain
C'est comme ça la vie|Jain
Heavenbound|Marina Kaye
sous influence|Eddy de Pretto
Kid|Eddy de Pretto
personne pour l'hiver|Eddy de Pretto
Quartier des lunes|Eddy de Pretto
Want to Want Me|Jason Derulo
Swalla|Jason Derulo
Come & Get It|Selena Gomez
The Heart Wants What It Wants|Selena Gomez
Without Me|Halsey
Bad At Love|Halsey
Gasoline|Halsey
Choose Your Fighter|Ava Max
Sweet but Psycho|Ava Max
My Oh My|Camila Cabello
Never Be the Same|Camila Cabello
Me Too|Meghan Trainor
NO|Meghan Trainor
All About That Bass|Meghan Trainor
Love Me Like You Do|Ellie Goulding
That's So True|Gracie Abrams
I Love You, I'm Sorry|Gracie Abrams
Orbiter|Noah Kahan
Stick Season|Noah Kahan
Willing and Able|Noah Kahan
Stargazing|Myles Smith
Nice To Meet You|Myles Smith
Drive Safe|Myles Smith
Ordinary|Alex Warren
Eternity|Alex Warren
Fever dream|Alex Warren
12 to 12|sombr
back to friends|sombr
Messy|Lola Young
Conceited|Lola Young
One Thing|Lola Young
Where is my husband!|Raye
Escapism.|Raye
Click Clack Symphony.|Raye
Family Line|Conan Gray
Holidays|Conan Gray
Vodka Cranberry|Conan Gray
So Easy (To Fall In Love)|Olivia Dean
Man I Need|Olivia Dean
A Couple Minutes|Olivia Dean
2 Be Loved (Am I Ready)|Lizzo
Good as Hell|Lizzo
About Damn Time|Lizzo
Starships|Nicki Minaj
Super Bass|Nicki Minaj
Anaconda|Nicki Minaj
I Like It|Cardi B
Money|Cardi B
Lovin On Me|Jack Harlow
Mood|24kgoldn
Valentino|24kgoldn
City of angels|24kgoldn
STAY|The Kid Laroi
GIRLS|The Kid Laroi
Moonlight|XXXTentacion
Jocelyn Flores|XXXTentacion
Revenge|XXXTentacion
Come & Go|Juice Wrld
Lucid Dreams|Juice Wrld
All Girls Are The Same|Juice Wrld
Creepin'|Metro Boomin
Am I Dreaming|Metro Boomin
Superhero (Heroes & Villains)|Metro Boomin
a lot|21 Savage
Like That|Future
Mask Off|Future
Low Life|Future
Drip Too Hard|Lil Baby
Redbone|Childish Gambino
Me and Your Mama|Childish Gambino
Sticky|Tyler, The Creator
See You Again|Tyler, The Creator
Pink + White|Frank Ocean
Ivy|Frank Ocean
White Ferrari|Frank Ocean
Young Dumb & Broke|Khalid
Love Lies|Khalid
Location|Khalid
New Religion|Bebe Rexha
Meant to Be|Bebe Rexha
Sad Girls|Bebe Rexha
2002|Anne-Marie
Ciao Adios|Anne-Marie
Let You Love Me|Rita Ora
Lush Life|Zara Larsson
Midnight Sun|Zara Larsson
Never Forget You|Zara Larsson
Run Away With Me|Carly Rae Jepsen
Final Song|MØ
Thrift Shop|Macklemore & Ryan Lewis
White Walls|Macklemore & Ryan Lewis
Same Love|Macklemore & Ryan Lewis
My House|Flo Rida
Whistle|Flo Rida
Hangover|Taio Cruz
Fireflies|Owl City
We Are Young|fun.
Some Nights|fun.
Willow|Passenger
Wild Love|Passenger
Say You Won't Let Go|James Arthur
Car's Outside|James Arthur
Rewrite The Stars|James Arthur
Budapest|George Ezra
Shotgun|George Ezra
Green Green Grass|George Ezra
Let It Go|James Bay
Us|James Bay
Another Love|Tom Odell
When I Close My Eyes|Tom Odell
Black Friday|Tom Odell
Love Me Again (Again)|John Newman
Skinny Love|Birdy
7 Years|Lukas Graham
How Long|Charlie Puth
Attention|Charlie Puth
A Bar Song (Tipsy)|Shaboozey
Good News|Shaboozey
Amen|Shaboozey
I Won't Give Up|Jason Mraz
Hall of Fame|The Script
Superheroes|The Script
Youngblood|5 Seconds Of Summer
Teeth|5 Seconds Of Summer
Only Human|Jonas Brothers
Time|Jonas Brothers
Pillowtalk|ZAYN
Dusk Till Dawn|ZAYN
Die For Me|ZAYN
Gut Punch|Nick Jonas
Strip That Down|Liam Payne
Slow Hands|Niall Horan
This Town|Niall Horan
Dinner Party|Niall Horan
Black Magic|Little Mix
Salute|Little Mix
Wings|Little Mix
Worth It|Fifth Harmony
Work from Home|Fifth Harmony
That's My Girl|Fifth Harmony
Cool for the Summer|Demi Lovato
Confident|Demi Lovato
Sorry Not Sorry|Demi Lovato
Until I Found You|Stephen Sanchez
High|Stephen Sanchez
golden hour|Jvke
this is what falling in love feels like|Jvke
oh yeah?|Steve Lacy
nothing|Steve Lacy
the feeling|Steve Lacy
Calm Down|Rema
Oh No|Rema
Be Alright|Dean Lewis
Half A Man|Dean Lewis
I Hate That It's True|Dean Lewis
Dancing On My Own|Calum Scott
You Are The Reason|Calum Scott
Roots|Calum Scott
Tattoo|Loreen
Feels Like Heaven|Loreen
Euphoria|Loreen
Human|Rag'n'Bone Man
Skin|Rag'n'Bone Man
Anywhere Away from Here|Rag'n'Bone Man
Eté 90|Therapie TAXI
Candide Crush|Therapie TAXI
Hit Sale|Therapie TAXI
Écoute Chérie|Vendredi sur Mer
Les filles désir|Vendredi sur Mer
La femme à la peau bleue|Vendredi sur Mer
Été avec toi|Adèle Castillon
Sdk|Adèle Castillon
Impala|Adèle Castillon
Amour plastique|Videoclub
Roi|Videoclub
Mai|Videoclub
Lonely|Lous and The Yakuza
Close my eyes|Lous and The Yakuza
Dilemme|Lous and The Yakuza
Me Enamore|RIDSA
Rosa|RIDSA
Là c'est die|RIDSA
Bad boy|Marwa Loud
Ca y est|Marwa Loud
Fendi Gang|Marwa Loud
Passe ton chemin|Lynda
Fini d'espérer|Lynda
Adieu|Lynda
1ère fois|Imen Es
On Se Quitte|Camélia Jordana
Que Ma Peau|Camélia Jordana
I Know|Irma
Tahiti|Keen' V
Ne pars pas|Keen' V
French Cancan|Inna MODJA
C'est la vie|Collectif Métissé
Laisse tomber tes problèmes|Collectif Métissé
Beaucoup|Bilal Hassani
Voilà|Barbara Pravi
Louis|Barbara Pravi
Faut que tu m'aimes|Styleto
Dsl pas dsl|Styleto
Amour cyclone|Styleto
Comme un voleur|Madame Monsieur
Tu me manques|Linh
J'avoue|Linh
Feel Good|Charlotte Cardin
Et Bam|Mentissa
Mamma Mia|Mentissa
Désolée|Mentissa
Tricheur|Marine
Si j'étais Marin|Marine
Si j'essaie pas|Marine
Le jeu|Julien Lieb
Dis-moi où|Julien Lieb
Dépassé|Nuit Incolore
Crush|Nuit Incolore
La loi du papillon|Nuit Incolore
à deux|aupinard
revolver|aupinard
P&P|aupinard
J'Suis Pas Bo|Sam Sauvage
Pas Bourré|Sam Sauvage
Parfois|Solann
Rome|Solann
L'oiseau|Solann
tu dégages (JTWYA)|miki
particule|miki
ça pik un peu quand même|miki
Si tu m'aimes demain|ILIONA
Moins joli|ILIONA
Ce corps.|Zélie
On danse le dimanche.|Zélie
Moi|Yoa
Abysses|Zinee
Jamais|Joseph Kamel
Beau|Joseph Kamel
Ton regard|Joseph Kamel
Gamins des sables|Jérémy Frerot
Tout l'or du monde|Jérémy Frerot
Mr. Rager|Kid Cudi
À nos souvenirs|Trois Cafés Gourmands
On t'emmène|Trois Cafés Gourmands
Évidemment|Trois Cafés Gourmands
She Will|Lil Wayne
Stereo Hearts|Gym Class Heroes
Airplanes|B.o.B
Nothin' on You|B.o.B
You Make Me Feel...|Cobra Starship
Like A G6|Far East Movement
Living In A Haze|Milky Chance
U-Turn (Lili)|AaRON
Blouson Noir|AaRON
We Cut the Night|AaRON
Despair, Hangover & Ecstasy|The Dø
Dust It Off|The Dø
Keep Your Lips Sealed|The Dø
Run Boy Run|Woodkid
Iron|Woodkid
New Thang|Redfoo
Jerusalema|Master KG
Talk|Salvatore Ganacci
Anissa|Wejdene
Ensemble|Wejdene
Je t'aime de ouf|Wejdene`},rap:{n:"Rap français",l:`Demain, c'est loin|IAM
Je danse le mia|IAM
Petit frère|IAM
Ma Benz|Suprême NTM
Laisse pas traîner ton fils|Suprême NTM
Caroline|MC Solaar
Bouge de là|MC Solaar
Tonton du bled|113
Au summum|113
Confessions nocturnes|Diam's
La Boulette|Diam's
Jeune demoiselle|Diam's
Désolé|Sexion d'Assaut
Avant qu'elle parte|Sexion d'Assaut
Bella|Gims
Sapés comme jamais|Gims
Au DD|PNL
Basique|Orelsan
La Terre est ronde|Orelsan
La quête|Orelsan
Macarena|Damso
Réseaux|Niska
Bande organisée|13 Organisé
Tchikita|Jul
Ramenez la coupe à la maison|Vegedream
Dommage|Bigflo & Oli
Ma direction|Sexion d'Assaut
Suicide social|Orelsan
Nés sous la même étoile|IAM
Cosmo|Soprano
L'École du micro d'argent|IAM
Mon papa à moi est un gangster|Stomy Bugsy
Seine-Saint-Denis Style|Suprême NTM
That's My People|Suprême NTM
Nouveau Western|MC Solaar
Solaar pleure|MC Solaar
DJ|Diam's
Pour ceux|Mafia K'1 Fry
Le Combat continue|Ideal J
Qu'est-ce qu'on attend|Suprême NTM
Wati by Night|Sexion d'Assaut
Casquette à l'envers|Sexion d'Assaut
J'me tire|Gims
Est-ce que tu m'aimes ?|Gims
Le monde ou rien|PNL
À l'ammoniaque|PNL
Naha|PNL
Tout va bien|Orelsan
L'odeur de l'essence|Orelsan
DKR|Booba
92i Veyron|Booba
Boulbi|Booba
Validée|Booba
On m'appelle l'ovni|Jul
Wesh alors|Jul
Médicament|Niska
Dans ma paranoïa|Jul
Comme d'hab|Bigflo & Oli
Demain|Bigflo & Oli
Alors alors|Bigflo & Oli
Clown|Soprano
Fresh Prince|Soprano
En feu|Soprano
Cœurdonnier|Soprano
Bye bye|Ménélik
Trop beau|Lomepal
La Kiffance|Naps
Popopop|Gambi
Petit génie|Jungeli
Jolie nana|Aya Nakamura
C'est donc ça nos vies|IAM
L'empire du côté obscur|IAM
Pose ton Gun|Suprême NTM
Hasta la Vista|MC Solaar
Sonotone|MC Solaar
Si C'était le Dernier|Diam's
Dolce Camara|Booba
GDG|Booba
New Prime|Rohff
Hysteric love|Rohff
À bout portant|Rohff
Dirty Hous' (Classic)|Rohff
Flying Blue|La Fouine
U can't see me|La Fouine
300|La Fouine
Tranchées|La Fouine
Une époque formidable|Sinik
Si j'pouvais|Sinik
La cité des anges|Sinik
Wati House|Sexion d'Assaut
Triple S|GIMS
Soleil|GIMS
Parisienne|GIMS
Mme Pavoshko|Black M
Je suis chez moi|Black M
La légende Black|Black M
Le coach|Soprano
À nos héros du quotidien|Soprano
On se connaît|Youssoupha
Dieu est grande|Youssoupha
Nouveau karaté|Youssoupha
Entourage|Youssoupha
La pluie|Orelsan
Encore une fois|Orelsan
XXX|Orelsan
Comme pas deux|PNL
Bené|PNL
Hasta la vista|PNL
Zoulou tchaing|PNL
Elle pleut|Nekfeu
On verra|Nekfeu
Galatée|Nekfeu
Squa|Nekfeu
Ma préférée|Jul
Pour un violet|Jul
Parfum quartier|Jul
Maman ne le sait pas|Ninho
Malcolm|Ninho
Mood|Ninho
Lettre à une femme|Ninho
Romanée-Conti|SCH
Professionnels|SCH
Précipices|SCH
Autobahn|SCH
Chasse à l'homme|Niska
H&M|Niska
Tuba Life|Niska
Sur la lune|Bigflo & Oli
Picasso|Bigflo & Oli
On s'en remettra|Bigflo & Oli
Je t'aime|Vald
Abysses|Vald
Petete|Gambi
Dans l'espace|Gambi
HÉ OH|Gambi
Daddy chocolat|Koba LaD
Marie|Koba LaD
Rr 9.1|Koba LaD
Coffre plein|Koba LaD
Que des faits|Gazo
KAT|Gazo
Select|Gazo
Rappel|Gazo
Jet Lag|Tiakola
Mélo Décalé|Tiakola
La Nocturne|Tiakola
Mode de vie|Tiakola
Ça chauffe|SDM
Bantu mentalité|SDM
Bolide allemand|SDM
I.G|SDM
Triple V|Werenoi
Poney|Werenoi
Jalouse|Werenoi
WATA|Laylow
Eglise & grillz|Laylow
Une histoire étrange|Laylow
Intense|Laylow
Kyky2bondy|Hamza
God Bless|Hamza
Dragons|Hamza
Mi Amor|Hamza
Gun salute|Kaaris
Huracan|Kaaris
Chargé|Kaaris
Blanche|Maes
Criminel|Maes
Madrina|Maes
Survie|Maes
A TI|Lacrim
Joie de filles|Lacrim
No lo sé|Lacrim
Faut pas|PLK
Pocahontas|PLK
Demain|PLK
Pilote|PLK
Air Max|Rim'K
Azul|Rim'K
Run|Rim'K
Les Enfants Perdus|Rim'K
Jour de paix|113
36 quai des Orfèvres|113
Thug Life|Mafia K'1 Fry
C.b.r.|Mafia K'1 Fry
Dans ma rue (High for the Chronic !)|Doc Gynéco
Vanessa|Doc Gynéco
Hexagonal|Doc Gynéco
Nirvana|Doc Gynéco
Ne pas m'aimer|Oxmo Puccino
Toucher l'horizon|Oxmo Puccino
J'ai mal au mic|Oxmo Puccino
Soleil du nord|Oxmo Puccino
Le retour du rap français|Kery James
Je représente|Kery James
Je m'écris|Kery James
Le son des bandits|Psy 4 de la Rime
Justicier|Psy 4 de la Rime
Le Temps D'Un Instant|Psy 4 de la Rime
L'amour du risque|Fonky Family
Mystère et suspense|Fonky Family
Sans rémission|Fonky Family
Petit bordel|Fonky Family
melodrama|disiz
Oh madeleine|disiz
J'Pète Les Plombs|disiz
Rencontre|disiz
Marsellus Wallace|Heuss L'enfoiré
Mélanine|Heuss L'enfoiré
Moulaga|Heuss L'enfoiré
Savastano|L'Algérino
Va Bene|L'Algérino
Bottega|L'Algérino
Tout va bien|Alonzo
Elle t'a tué|Alonzo
Dinero|Alonzo
Bad woman|RK
Topboy|RK
VIANO|RK
No love|RK
I love you|Dadju
Compliqué|Dadju
J'ai zayé|Dadju
Reine|Dadju
Smile|Lefa
Sorry|Lefa
Mercury|Alpha Wann
Les émotions c'est comme les chiens|Alpha Wann
R.i.p.|Alpha Wann
Monday|Josman
Comme Toi|Josman
Même Si On S'aime|Josman
TENDU|Josman
S.P.S|Ziak
Kartel|Ziak
Même pas un grincement|Ziak
Raspoutine|Ziak
Monde|Luidji
Miskine|Luidji
Pour deux âmes solitaires (Part.1)|Luidji
Miss lily's|Dinos
Gaùcho|Dinos
D block afrique|Dinos
Insecure|Dinos
AMBER|Zola
Toute la journée|Zola
Temps en temps|Zola
Coeur de ice|Zola
Kiffeuse|Leto
Pineapple|Leto
Tes parents|Leto
Flash Gordon|Leto
Angela|Hatik
Éternel|Hatik
C'est quoi l'amour ?|Hatik
Adieu, mon amour|Hatik
Melrose Place|KeBlack
Mood|KeBlack
Bazardée|KeBlack
Charisme|KeBlack
Connectés|Naza
Tout donner|Naza
Loin de moi|Naza
On va|Naza
Génération impolie|Franglish
Position|Franglish
Energy|Franglish
Bolingo|Franglish
Today|Guy2Bezbar
Monaco|Guy2Bezbar
Je pense à toi|Guy2Bezbar
Jerrican|Guy2Bezbar
La fierté de mon papa|Zamdane
Les jolies filles|Zamdane
Poussière (Affamé #14)|Zamdane
Bleu demain|Zamdane
Flashback|Favé
Parle moi|Favé
BPM|Favé
Jeu|Favé
À tes côtés|Jungeli
Juste un peu|Jungeli
T'étais où ?|Jungeli
Panique celtique|Manau
Respect|Alliance Ethnik
No limites|Alliance Ethnik
Simple et funky|Alliance Ethnik
Ma té-ci va ké-kra|Ménélik
Tout baigne|Ménélik
Les flammes du mal|Passi
Je zappe et je mate|Passi
Émeutes|Passi
Le monde est à moi|Passi
La vie c'est comme ça|Stomy Bugsy
Gravé dans la roche|Sniper
Pris pour cible|Sniper
Sans (re)Pères|Sniper
Y a pas de mérite|Sniper
Le jugement|Tandem
93 Hardcore|Tandem
Vécu de poissard|Tandem
Si facile|Casseurs Flowters
Mauvais dans le fond|S-Crew
J'aurais pas dû|S-Crew
Nek O|S-Crew
À chaque ligne|1995
La source|1995
Comic sans MS|Caballero & JeanJass
Tornado|Caballero & JeanJass
Béatrice|Caballero & JeanJass
Soleil|Roméo Elvis
Maquette|Roméo Elvis
Parano|Roméo Elvis
Morenas|Lord Kossity
Affaires de famille|Ärsenik
J'fais mon job à plein temps|Busta Flex
Pourquoi?|Busta Flex
Undaground connexion|Assassin
Touche d'espoir|Assassin
Angela|Saïan Supa Crew
Raz de marée|Saïan Supa Crew
Le silence n'est pas un oubli|Lunatic
L'amour|Ideal J
Hardcore|Ideal J
Bad Boys de Marseille|Akhenaton
Samuraï|Shurik'n
Lettre|Shurik'n
Partis de rien|Scred Connexion
On pense tous monnaie monnaie|Scred Connexion
Ni mal ni bien|La Rumeur
Shalom salam salut|Seth Gueko
A Toi...|Mister you
Maghrebins|Mister you
Rien|Dosseh
Habitué|Dosseh
Changer|Sadek
Andale|Sadek
Tout l'monde s'en fout|Sofiane
Mon p'tit loup|Sofiane
Tour du monde|Soolking
Meleğim|Soolking
Sicario|Timal
Filtré|Timal
Bande organisée|Kofs
Santé & Bonheur|Kofs
Arrêt du cœur|Kalash Criminel
Dans la zone|Kalash Criminel
Mwaka Moon|Kalash
18h33|Kalash
La mère des enfants perdus|Keny Arkana
KYLL|Médine
Enfant du destin - Ataï|Médine
Borderline|Columbine
C'est pas grave|Columbine
Je vous déteste tous|Lorenzo
Coco|Lorenzo
sensuellement vôtre|Krisy
Basquiat|Georgio
Full Moon|Georgio
Fenêtre Sur Rue|Hugo TSR
Alors Dites Pas|Hugo TSR
Nouméa|Jok'air
Bonbon à la menthe|Jok'air
Afro Trap Pt. 7 (La puissance)|MHD
Bella|MHD
Com'dab|DJ Kayz
Jour J|DJ Kayz
MD|4Keus
En bas|4Keus
Criminel|Bramsito
Sale mood|Bramsito
Mafiosa|Lartiste
Chocolat|Lartiste
Pour mon ex|Alrima
Doucement|Alrima
Elle m'a dit|Still Fresh
Nouvelle gadji|Still Fresh
À tes côtés|Djadja & Dinaz
Distances|Djadja & Dinaz
Laisse moi|HOUDI
Médicament|HOUDI
T'aimerais|Kerchak
Peur|Kerchak
Businessman|La Mano 1.9
ATL|La Mano 1.9
barcelona92|Green Montana
Mood|13 Block
Moto|Mac Tyer
CARGO|Mac Tyer
A chaque jour suffit sa peine|Nessbeal
Nuage qui passe|Nessbeal
Ballade à deux|Tunisiano
arrêtez|Despo Rutti
Balotelli|Prince Waly
Finis-les|La Fève
Lyele outro|La Fève
Love you|Nono La Grinta
Paris|Nono La Grinta
Dedans|L2B
Cybertesla|L2B
Balek|TRIANGLE DES BERMUDES
À l'aise|TRIANGLE DES BERMUDES
Solide|Ronisia
Cuenta|Ronisia
Demain|Lyna Mahyem
Ena W Yek|Lyna Mahyem
Sur la piste|Eva
Cœur noir|Eva
Si j'étais un homme|Chilla
Shatta Confessions|Meryl
Instructions|Meryl
À la Gustavo|Hooss
Aniki, mon frère|Hooss
Follow Back|Dabs
Ouloulou|Dabs
Michael Jordan|DA Uzi
Lefric9|DA Uzi
Chambre d'hôtel|Rsko
Derecha|Rsko
Oh mama|Genezio
OG|Genezio
2FIK|TIF
À la base|TIF
Mosseba|Bouss
Maniac|Bouss
Fille à Papa|Vacra
Himalaya|Vacra
Wifi|Yamê
Bécane - A COLORS SHOW|Yamê
4 Kampé|Joé Dwèt Filé
Rihanna|Joé Dwèt Filé
Le bilan|Nèg' Marrons
Tout le monde debout|Nèg' Marrons
Bisso Na Bisso|Bisso Na Bisso
Trankillement|Fatal Bazooka
Ce matin va être une pure soirée|Fatal Bazooka`},rock:{n:"Rock",l:`Bohemian Rhapsody|Queen
We Will Rock You|Queen
Don't Stop Me Now|Queen
Smells Like Teen Spirit|Nirvana
Come as You Are|Nirvana
Back in Black|AC/DC
Highway to Hell|AC/DC
Thunderstruck|AC/DC
Hotel California|Eagles
Seven Nation Army|The White Stripes
Smoke on the Water|Deep Purple
Sweet Child o' Mine|Guns N' Roses
Another Brick in the Wall|Pink Floyd|Another Brick in the Wall, Pt. 2
Come Together|The Beatles
Here Comes the Sun|The Beatles
Paint It, Black|The Rolling Stones
Satisfaction|The Rolling Stones
Californication|Red Hot Chili Peppers
Under the Bridge|Red Hot Chili Peppers
Nothing Else Matters|Metallica
Enter Sandman|Metallica
Creep|Radiohead
In the End|Linkin Park
Boulevard of Broken Dreams|Green Day
Basket Case|Green Day
Un autre monde|Téléphone
Cendrillon|Téléphone
Le vent nous portera|Noir Désir
Antisocial|Trust
Eye of the Tiger|Survivor
Another One Bites the Dust|Queen
I Want to Break Free|Queen
Lithium|Nirvana
You Shook Me All Night Long|AC/DC
T.N.T.|AC/DC
Stairway to Heaven|Led Zeppelin
Whole Lotta Love|Led Zeppelin
Wish You Were Here|Pink Floyd
Money|Pink Floyd
November Rain|Guns N' Roses
Let It Be|The Beatles
Hey Jude|The Beatles
Twist and Shout|The Beatles
Angie|The Rolling Stones
Start Me Up|The Rolling Stones
Heroes|David Bowie
London Calling|The Clash
Should I Stay or Should I Go|The Clash
Blitzkrieg Bop|Ramones
Numb|Linkin Park
American Idiot|Green Day
The Pretender|Foo Fighters
Everlong|Foo Fighters
Do I Wanna Know?|Arctic Monkeys
Supermassive Black Hole|Muse
Uprising|Muse
Sultans of Swing|Dire Straits
Money for Nothing|Dire Straits
Jump|Van Halen
Born to Be Wild|Steppenwolf
All the Small Things|blink-182
Killing in the Name|Rage Against the Machine
Take Me Out|Franz Ferdinand
Dream On|Aerosmith
I Was Made for Lovin' You|KISS
Black Betty|Ram Jam
La Bombe humaine|Téléphone
Ça (c'est vraiment toi)|Téléphone
New York avec toi|Téléphone
L'homme pressé|Noir Désir
Tostaky|Noir Désir
Argent trop cher|Téléphone
Under Pressure|Queen
Golden Slumbers|The Beatles
Gimme Shelter|The Rolling Stones
Beast Of Burden|The Rolling Stones
Immigrant Song|Led Zeppelin
Kashmir|Led Zeppelin
Time|Pink Floyd
Heart-Shaped Box|Nirvana
With Or Without You|U2
One|U2
Sunday Bloody Sunday|U2
Welcome To The Jungle|Guns N' Roses
Knockin' On Heaven's Door|Guns N' Roses
You Give Love A Bad Name|Bon Jovi
It's My Life|Bon Jovi
I Don't Want to Miss a Thing|Aerosmith
Sweet Emotion|Aerosmith
Walk This Way|Aerosmith
Rock And Roll All Nite|KISS
Heaven's On Fire|KISS
Love Gun|KISS
Perfect Strangers|Deep Purple
Riders on the Storm|The Doors
Roadhouse Blues|The Doors
Break on Through (To the Other Side)|The Doors
People Are Strange|The Doors
All Along the Watchtower|Jimi Hendrix
Purple Haze|Jimi Hendrix
Hey Joe|Jimi Hendrix
Voodoo Child (Slight Return)|Jimi Hendrix
Can't Stop|Red Hot Chili Peppers
Scar Tissue|Red Hot Chili Peppers
Learn to Fly|Foo Fighters
My Hero|Foo Fighters
Good Riddance (Time of Your Life)|Green Day
You're Gonna Go Far, Kid|The Offspring
The Kids Aren't Alright|The Offspring
Self Esteem|The Offspring
Come Out and Play|The Offspring
I Miss You|blink-182
What's My Age Again?|blink-182
First Date|blink-182
What I've Done|Linkin Park
Somewhere I Belong|Linkin Park
Starlight|Muse
Hysteria|Muse
Let Down|Radiohead
All I Need|Radiohead
Jigsaw Falling Into Place|Radiohead
Yellow|Coldplay
The Scientist|Coldplay
Don't Look Back In Anger|Oasis
Champagne Supernova|Oasis
Stand By Me|Oasis
Song 2|Blur
Girls & Boys|Blur
Parklife|Blur
Beetlebum|Blur
Linger|The Cranberries
Dreams|The Cranberries
Ode To My Family|The Cranberries
Roxanne|The Police
Message In A Bottle|The Police
Every Little Thing She Does Is Magic|The Police
Wind Of Change|Scorpions
Rock You Like A Hurricane|Scorpions
Still Loving You|Scorpions
Always Somewhere|Scorpions
Carrie|Europe
Rock the Night|Europe
La Grange|ZZ Top
Gimme All Your Lovin'|ZZ Top
Sharp Dressed Man|ZZ Top
Rough Boy|ZZ Top
Fortunate Son|Creedence Clearwater Revival
Have You Ever Seen The Rain|Creedence Clearwater Revival
Bad Moon Rising|Creedence Clearwater Revival
Simple Man|Lynyrd Skynyrd
Free Bird|Lynyrd Skynyrd
Sweet Home Alabama|Lynyrd Skynyrd
Tuesday's Gone|Lynyrd Skynyrd
Baba O'Riley|The Who
Behind Blue Eyes|The Who
Pinball Wizard|The Who
Won't Get Fooled Again|The Who
Rock the Casbah|The Clash
Train in Vain (Stand by Me)|The Clash
I Wanna Be Sedated|Ramones
My Way|Sex Pistols
The Passenger|Iggy Pop
Lust For Life|Iggy Pop
Real Wild Child (Wild One)|Iggy Pop
Candy|Iggy Pop
Starman|David Bowie
Space Oddity|David Bowie
Perfect Day|Lou Reed
Vicious|Lou Reed
Dirty Blvd.|Lou Reed
Black|Pearl Jam
Even Flow|Pearl Jam
Jeremy|Pearl Jam
Daughter|Pearl Jam
Shiny Happy People|R.E.M.
The One I Love|R.E.M.
Man On The Moon|R.E.M.
Black Hole Sun|Soundgarden
Fell On Black Days|Soundgarden
Rusty Cage|Soundgarden
Spoonman|Soundgarden
Bulls On Parade|Rage Against the Machine
Guerrilla Radio|Rage Against the Machine
Testify|Rage Against the Machine
Chop Suey!|System of a Down
Toxicity|System of a Down
Aerials|System of a Down
Lonely Day|System of a Down
Bring Me To Life|Evanescence
Going Under|Evanescence
My Immortal|Evanescence
Call Me When You're Sober|Evanescence
505|Arctic Monkeys
I Wanna Be Yours|Arctic Monkeys
Why'd You Only Call Me When You're High?|Arctic Monkeys
The Adults Are Talking|The Strokes
Reptilia|The Strokes
Ode To The Mets|The Strokes
Fell In Love With a Girl|The White Stripes
Icky Thump|The White Stripes
Blue Orchid|The White Stripes
No You Girls|Franz Ferdinand
Do You Want To|Franz Ferdinand
This Fire|Franz Ferdinand
Sex on Fire|Kings of Leon
Use Somebody|Kings of Leon
Wait for Me|Kings of Leon
Pyro|Kings of Leon
Somebody Told Me|The Killers
When You Were Young|The Killers
All These Things That I've Done|The Killers
Stressed Out|Twenty One Pilots
Ride|Twenty One Pilots
Heathens|Twenty One Pilots
Misery Business|Paramore
All I Wanted|Paramore
Decode|Paramore
Still into You|Paramore
In Too Deep|Sum 41
Fat Lip|Sum 41
Pieces|Sum 41
I'm Just a Kid|Simple Plan
Perfect|Simple Plan
I'd Do Anything|Simple Plan
Ça c'est vraiment toi|Téléphone
Le Jour s'est levé|Téléphone
Victoria|Indochine
J't'emmène au vent|Louise Attaque
Les nuits parisiennes|Louise Attaque
Léa|Louise Attaque
Toute cette histoire|Louise Attaque
Lambé An Dro|Matmatah
La fille du chat noir|Matmatah
Les moutons|Matmatah
Lola|Superbus
Dis-moi|BB Brunes
Coups et blessures|BB Brunes
Lalalove You|BB Brunes
Stéréo|BB Brunes
My Name Is Stain|Shaka Ponk
I'm Picky|Shaka Ponk
Respire|Mickey 3D
Every You Every Me|Placebo
Pure Morning|Placebo
The Bitter End|Placebo
Last Resort|Papa Roach
Scars|Papa Roach
Between Angels And Insects|Papa Roach
Wake Up Calling|Papa Roach
Break Stuff|Limp Bizkit
Rollin' (Air Raid Vehicle)|Limp Bizkit
Nookie|Limp Bizkit
Du hast|Rammstein
Sonne|Rammstein
Deutschland|Rammstein
Feuer frei!|Rammstein
Don't Stop Believin'|Journey
Separate Ways (Worlds Apart)|Journey
Who's Crying Now|Journey
Faithfully|Journey
I Want to Know What Love Is|Foreigner
Waiting for a Girl like You|Foreigner
Urgent|Foreigner
Juke Box Hero|Foreigner
Give A Little Bit|Supertramp
The Logical Song|Supertramp
Breakfast In America|Supertramp
Goodbye Stranger|Supertramp
Rosanna|Toto
Georgy Porgy|Toto
I'll Be Over You|Toto
I Can't Dance|Genesis
That's All|Genesis
Invisible Touch|Genesis
Jesus He Knows Me|Genesis
House of the Rising Sun|The Animals
Lola|The Kinks
Sunny Afternoon|The Kinks
All Day And All Of The Night|The Kinks
I'm On Fire|Bruce Springsteen
Dancing In the Dark|Bruce Springsteen
Born in the U.S.A.|Bruce Springsteen
Born to Run|Bruce Springsteen
Eyes Without A Face|Billy Idol
Rebel Yell|Billy Idol
White Wedding|Billy Idol
Flesh For Fantasy|Billy Idol
School's Out|Alice Cooper
Poison|Alice Cooper
No More Mr. Nice Guy|Alice Cooper
Crazy Train|Ozzy Osbourne
No More Tears|Ozzy Osbourne
Mama, I'm Coming Home|Ozzy Osbourne
Mr. Crowley|Ozzy Osbourne
Ace of Spades|Motörhead
How Soon Is Now?|The Smiths
Please, Please, Please, Let Me Get What I Want|The Smiths
Bigmouth Strikes Again|The Smiths
There Is a Light That Never Goes Out|The Smiths
Love Will Tear Us Apart|Joy Division
Disorder|Joy Division
Atmosphere|Joy Division
Shadowplay|Joy Division
Age of Consent|New Order
Beds Are Burning|Midnight Oil
The Dead Heart|Midnight Oil
Blue Sky Mine|Midnight Oil
Put Down That Weapon|Midnight Oil
Where Is My Mind?|Pixies
Here Comes Your Man|Pixies
Hey|Pixies
Monkey Gone to Heaven|Pixies
Kool Thing|Sonic Youth
Sugar Kane|Sonic Youth
Nutshell|Alice in Chains
Man in the Box|Alice in Chains
Would?|Alice in Chains
Rooster|Alice in Chains
Interstate Love Song|Stone Temple Pilots
Island In The Sun|Weezer
Buddy Holly|Weezer
Beverly Hills|Weezer
Go Away|Weezer
Loser|Beck
Bullet With Butterfly Wings|The Smashing Pumpkins
1979|The Smashing Pumpkins
Tonight, Tonight|The Smashing Pumpkins
Celebrity Skin|Hole
Doll Parts|Hole
Malibu|Hole
Violet|Hole
Kryptonite|3 Doors Down
Here Without You|3 Doors Down
When I'm Gone|3 Doors Down
How You Remind Me|Nickelback
Burn It to the Ground|Nickelback
Animals|Nickelback
Rockstar|Nickelback
The Reason|Hoobastank
Crawling In The Dark|Hoobastank
Out Of Control|Hoobastank
You And Me|Lifehouse
Push|Matchbox Twenty
Unwell|Matchbox Twenty
How Far We've Come|Matchbox Twenty
Hey, Soul Sister|Train
Drops of Jupiter (Tell Me)|Train
Drive By|Train
Closing Time|Semisonic
Secret Smile|Semisonic
Lucky Man|The Verve
The Drugs Don't Work|The Verve
Sonnet|The Verve
Disco 2000|Pulp
Sing|Travis
Side|Travis
Why Does It Always Rain On Me?|Travis
Everybody's Changing|Keane
Bend & Break|Keane
Nothing In My Way|Keane
Is It Any Wonder?|Keane
Dakota|Stereophonics
Maybe Tomorrow|Stereophonics
Have A Nice Day|Stereophonics
I Wanna Get Lost With You|Stereophonics
Chasing Cars|Snow Patrol
Open Your Eyes|Snow Patrol
Run|Snow Patrol
Naive|The Kooks
Bad Habit|The Kooks
Sweet Emotion|The Kooks
Get Free|The Vines
Hate to Say I Told You So|The Hives
Tick Tick Boom|The Hives
Walk Idiot Walk|The Hives
Are You Gonna Be My Girl|Jet
Look What You've Done|Jet
Evil|Interpol
Much Love|Editors
Call It In|Editors
Lonely Boy|The Black Keys
Gold on the Ceiling|The Black Keys
Fever|The Black Keys
Trouble|Cage The Elephant
Pumped Up Kicks|Foster the People
Sit Next to Me|Foster the People
Houdini|Foster the People
Kids|MGMT
Electric Feel|MGMT
Little Dark Age|MGMT
Time to Pretend|MGMT
1901|Phoenix
Lisztomania|Phoenix
If I Ever Feel Better|Phoenix
We Are The People|Empire of the Sun
What You Know|Two Door Cinema Club
Dog Days Are Over|Florence + The Machine
Cosmic Love|Florence + The Machine
Dirty Paws|Of Monsters And Men
Mountain Sound|Of Monsters And Men
King And Lionheart|Of Monsters And Men
Ophelia|The Lumineers
Cleopatra|The Lumineers
Stubborn Love|The Lumineers
Way down We Go|KALEO
All the Pretty Girls|KALEO
No Good|KALEO
Lonely Cowboy|KALEO
Highway Tune|Greta Van Fleet
Safari Song|Greta Van Fleet
Do Your Worst|Rival Sons
Evolution|Nothing But Thieves
If I Get High|Nothing But Thieves
Amsterdam|Nothing But Thieves
Sugar, We're Goin Down|Fall Out Boy
Dance, Dance|Fall Out Boy
Thnks fr th Mmrs|Fall Out Boy
Centuries|Fall Out Boy
High Hopes|Panic! At the Disco
House of Memories|Panic! At the Disco
New Perspective|Panic! At the Disco
Welcome to the Black Parade|My Chemical Romance
Teenagers|My Chemical Romance
Helena|My Chemical Romance
I'm Not Okay (I Promise)|My Chemical Romance
The Anthem|Good Charlotte
Lifestyles of the Rich & Famous|Good Charlotte
Girls & Boys|Good Charlotte
Dear Maria, Count Me In|All Time Low
Monsters|All Time Low
Ocean Avenue|Yellowcard
Only One|Yellowcard
Dirty Little Secret|The All-American Rejects
Gives You Hell|The All-American Rejects
Move Along|The All-American Rejects
The Kill|Thirty Seconds to Mars
This Is War|Thirty Seconds to Mars
Kings And Queens|Thirty Seconds to Mars
I Hate Everything About You|Three Days Grace
Animal I Have Become|Three Days Grace
Never Too Late|Three Days Grace
Pain|Three Days Grace
The Diary Of Jane|Breaking Benjamin
I Will Not Bow|Breaking Benjamin
Dance With The Devil|Breaking Benjamin
So Cold|Breaking Benjamin
Down with the Sickness|Disturbed
The Sound of Silence|Disturbed
Stricken|Disturbed
Stupify|Disturbed
Fake It|Seether
Broken|Seether
Fine Again|Seether
Remedy|Seether
Duality|Slipknot
Wait and Bleed|Slipknot
Psychosocial|Slipknot
Before I Forget|Slipknot
Change (In the House of Flies)|Deftones
My Own Summer (Shove It)|Deftones
Be Quiet and Drive (Far Away)|Deftones
Cherry Waves|Deftones
Drive|Incubus
Wish You Were Here|Incubus
Pardon Me|Incubus
Anna Molly|Incubus
Like a Stone|Audioslave
I Am the Highway|Audioslave
Cochise|Audioslave
Be Yourself|Audioslave
Can You Feel My Heart|Bring Me the Horizon
Throne|Bring Me the Horizon
A Warrior's Call|Volbeat
The Devil's Bleeding Crown|Volbeat
Mary On A Cross|Ghost
The Last Stand|Sabaton
Night Witches|Sabaton
To Hell and Back|Sabaton
How's the Heart?|Nightwish
Nemo|Nightwish
Wish I Had an Angel|Nightwish
Paradise (What About Us?)|Within Temptation
Breaking the Law|Judas Priest
Painkiller|Judas Priest
You've Got Another Thing Comin'|Judas Priest
Living After Midnight|Judas Priest
Pour Some Sugar On Me|Def Leppard
Love Bites|Def Leppard
Hysteria|Def Leppard
Photograph|Def Leppard
Kickstart My Heart|Mötley Crüe
Dr. Feelgood|Mötley Crüe
Girls, Girls, Girls|Mötley Crüe
Home Sweet Home|Mötley Crüe
Nothin' But A Good Time|Poison
More Than a Feeling|Boston
Peace of Mind|Boston
Renegade|Styx
Carry on Wayward Son|Kansas
Dust in the Wind|Kansas
I Want You to Want Me|Cheap Trick
The Flame|Cheap Trick
Barracuda|Heart
Alone|Heart
Crazy On You|Heart
Bat Out of Hell|Meat Loaf
Paradise By the Dashboard Light|Meat Loaf
Heaven|Bryan Adams
Summer Of '69|Bryan Adams
Run To You|Bryan Adams
Love Is A Long Road|Tom Petty
Free Fallin'|Tom Petty
I Won't Back Down|Tom Petty
Runnin' Down A Dream|Tom Petty
Jack & Diane|John Mellencamp
Hurts So Good|John Mellencamp
Midnight Rider|The Allman Brothers Band
Just Ain't Easy|The Allman Brothers Band
Magic Carpet Ride|Steppenwolf
The Pusher|Steppenwolf
All Right Now|Free
Aqualung|Jethro Tull
Locomotive Breath|Jethro Tull
Owner of a Lonely Heart|Yes
Roundabout|Yes
21st Century Schizoid Man|King Crimson
The Court Of The Crimson King|King Crimson
Epitaph|King Crimson
I Talk To The Wind|King Crimson
Tears in Heaven|Eric Clapton
Still Got The Blues|Gary Moore
Bad To The Bone|George Thorogood & The Destroyers
Lover, You Should've Come Over|Jeff Buckley
Hallelujah|Jeff Buckley
Everybody Here Wants You|Jeff Buckley
Last Goodbye|Jeff Buckley
I Wanna Be Your Dog|The Stooges
Sunday Morning|The Velvet Underground
Pale Blue Eyes|The Velvet Underground
I'll Be Your Mirror|The Velvet Underground
This Must Be the Place (Naive Melody)|Talking Heads
Psycho Killer|Talking Heads
Once in a Lifetime|Talking Heads
Burning Down the House|Talking Heads
Drive|The Cars
Just What I Needed|The Cars
Heartbeat City|The Cars
My Sharona|The Knack
Try Honesty|Billy Talent
A Tout Moment La Rue|Eiffel
DARE|Gorillaz
On Melancholy Hill|Gorillaz
Parmi Eux|Deportivo
La sentinelle|Luke
Soledad|Luke
Pense à moi|Luke
Jeunesse lève-toi|Saez
Jeune et con|Saez
S'en aller|Saez
Les enfants paradis|Saez
Cayenne|Parabellum
Salut à toi|Bérurier Noir
Porcherie|Bérurier Noir
Vive le feu|Bérurier Noir
La peau|No One Is Innocent
Silvera|Gojira
Flying Whales|Gojira
Ghost|Skip the Use
Tout Contre Nature|Skip the Use
Nameless World|Skip the Use
Silence|Skip the Use
Hey you|Pony Pony Run Run
Take It Easy|Pony Pony Run Run
Voilà c'est fini|Jean-Louis Aubert
Bien sûr|Jean-Louis Aubert
Alter ego|Jean-Louis Aubert
Demain sera parfait|Jean-Louis Aubert`},films:{n:"Films",film:["film","De quel film vient cette musique ?"],l:`Star Wars|John Williams|Star Wars
Harry Potter|John Williams|Hedwig's Theme
Jurassic Park|John Williams|Theme from Jurassic Park
Indiana Jones|John Williams|Raiders March
Les Dents de la mer|John Williams|Jaws Main Title
Pirates des Caraïbes|Klaus Badelt|He's a Pirate
Le Seigneur des anneaux|Howard Shore|Concerning Hobbits
Titanic|Céline Dion|My Heart Will Go On
Rocky|Bill Conti|Gonna Fly Now
S.O.S. Fantômes|Ray Parker Jr.|Ghostbusters
Grease|John Travolta|You're the One That I Want
Dirty Dancing|Bill Medley|The Time of My Life
Pulp Fiction|Dick Dale|Misirlou
La La Land|Ryan Gosling|City of Stars
Interstellar|Hans Zimmer|Cornfield Chase
Gladiator|Hans Zimmer|Now We Are Free
Inception|Hans Zimmer|Time
Le Bon, la Brute et le Truand|Ennio Morricone|The Good, the Bad and the Ugly
Amélie Poulain|Yann Tiersen|Comptine d'un autre été
Intouchables|Ludovico Einaudi|Una mattina
Les Choristes|Bruno Coulais|Vois sur ton chemin
Retour vers le futur|Huey Lewis|The Power of Love
Top Gun|Kenny Loggins|Danger Zone
Bodyguard|Whitney Houston|I Will Always Love You
Flashdance|Irene Cara|What a Feeling
8 Mile|Eminem|Lose Yourself
Le Grand Bleu|Éric Serra|The Big Blue Overture
E.T., l'extra-terrestre|John Williams|Flying Theme
La Liste de Schindler|John Williams|Theme from Schindler's List
Superman|John Williams|Theme from Superman
Mission : Impossible|Lalo Schifrin|Mission: Impossible
James Bond|Monty Norman|James Bond Theme
Skyfall|Adele|Skyfall
Forrest Gump|Alan Silvestri|I'm Forrest... Forrest Gump
Avengers|Alan Silvestri|The Avengers
Le Parrain|Nino Rota|The Godfather Waltz
Il était une fois dans l'Ouest|Ennio Morricone|Once Upon a Time in the West
Mission|Ennio Morricone|Gabriel's Oboe
Le Professionnel|Ennio Morricone|Chi Mai
Les Chariots de feu|Vangelis|Chariots of Fire
Saturday Night Fever|Bee Gees|Stayin' Alive
Mamma Mia !|Meryl Streep|Mamma Mia
Pretty Woman|Roy Orbison|Oh, Pretty Woman
Men in Black|Will Smith|Men In Black
Armageddon|Aerosmith|I Don't Want to Miss a Thing
Rocky III|Survivor|Eye of the Tiger
Twilight|Christina Perri|A Thousand Years
Fast and Furious 7|Wiz Khalifa|See You Again
A Star Is Born|Lady Gaga|Shallow
Barbie|Billie Eilish|What Was I Made For?
The Greatest Showman|Hugh Jackman|The Greatest Show
Psychose|Bernard Herrmann|The Murder
Halloween|John Carpenter|Halloween Theme
L'Exorciste|Mike Oldfield|Tubular Bells
La Boum|Richard Sanderson|Reality
Kill Bill|Nancy Sinatra|Bang Bang
Matrix|Rage Against the Machine|Wake Up
Le Cinquième Élément|Éric Serra|The Diva Dance
Le Dernier des Mohicans|Trevor Jones|Main Title
Footloose|Kenny Loggins|Footloose
Fame|Irene Cara|Fame
Les Blues Brothers|The Blues Brothers|Everybody Needs Somebody to Love
Star Wars|John Williams|The Imperial March
Star Wars|John Williams|Duel of the Fates
Star Wars|John Williams|Cantina Band
Le Seigneur des anneaux|Enya|May It Be
Le Seigneur des anneaux|Annie Lennox|Into the West
Le Hobbit|Ed Sheeran|I See Fire
Hunger Games|James Newton Howard|The Hanging Tree
Hunger Games|Lorde|Yellow Flicker Beat
Black Panther|Kendrick Lamar|All the Stars
Les Gardiens de la Galaxie|Blue Swede|Hooked on a Feeling
Les Gardiens de la Galaxie|Redbone|Come and Get Your Love
Deadpool|Juice Newton|Angel of the Morning
Deadpool 2|Céline Dion|Ashes
Batman Forever|Seal|Kiss from a Rose
Batman|Danny Elfman|The Batman Theme
The Batman|Michael Giacchino|The Batman
The Dark Knight|Hans Zimmer|Why So Serious?
Man of Steel|Hans Zimmer|Flight
Wonder Woman|Hans Zimmer|Is She with You?
Spider-Man|Danny Elfman|Main Title
Spider-Man|Chad Kroeger|Hero
Oppenheimer|Ludwig Göransson|Can You Hear the Music
Dune|Hans Zimmer|Paul's Dream
Da Vinci Code|Hans Zimmer|Chevaliers de Sangreal
The Holiday|Hans Zimmer|Maestro
Le Dernier Samouraï|Hans Zimmer|A Way of Life
Rain Man|Hans Zimmer|Leaving Wallbrook
Pearl Harbor|Hans Zimmer|Tennessee
Pearl Harbor|Faith Hill|There You'll Be
Danse avec les loups|John Barry|The John Dunbar Theme
Out of Africa|John Barry|Main Title
Moonraker|Shirley Bassey|Moonraker
Goldfinger|Shirley Bassey|Goldfinger
Les diamants sont éternels|Shirley Bassey|Diamonds Are Forever
Vivre et laisser mourir|Wings|Live and Let Die
L'Espion qui m'aimait|Carly Simon|Nobody Does It Better
Dangereusement vôtre|Duran Duran|A View to a Kill
GoldenEye|Tina Turner|GoldenEye
Casino Royale|Chris Cornell|You Know My Name
Spectre|Sam Smith|Writing's on the Wall
Mourir peut attendre|Billie Eilish|No Time to Die
Robin des Bois, prince des voleurs|Bryan Adams|(Everything I Do) I Do It for You
Ghost|The Righteous Brothers|Unchained Melody
Officier et Gentleman|Joe Cocker|Up Where We Belong
Coup de foudre à Notting Hill|Ronan Keating|When You Say Nothing at All
Coup de foudre à Notting Hill|Elvis Costello|She
Love Actually|Craig Armstrong|Glasgow Love Theme
Bridget Jones|Jamie O'Neal|All by Myself
Quatre Mariages et un enterrement|Wet Wet Wet|Love Is All Around
La Cité des anges|Goo Goo Dolls|Iris
The Breakfast Club|Simple Minds|Don't You (Forget About Me)
Karaté Kid|Joe Esposito|You're the Best
Le Flic de Beverly Hills|Harold Faltermeyer|Axel F
Le Flic de Beverly Hills|Glenn Frey|The Heat Is On
Les Goonies|Cyndi Lauper|The Goonies 'R' Good Enough
Top Gun : Maverick|Lady Gaga|Hold My Hand
Drive|College|A Real Hero
Pulp Fiction|Urge Overkill|Girl, You'll Be a Woman Soon
Reservoir Dogs|Stealers Wheel|Stuck in the Middle with You
Kill Bill|Santa Esmeralda|Don't Let Me Be Misunderstood
Django Unchained|Luis Bacalov|Django
Trainspotting|Iggy Pop|Lust for Life
Trainspotting|Underworld|Born Slippy
Requiem for a Dream|Clint Mansell|Lux Aeterna
2001, l'Odyssée de l'espace|Richard Strauss|Also sprach Zarathustra
Apocalypse Now|The Doors|The End
Terminator 2|Guns N' Roses|You Could Be Mine
Terminator|Brad Fiedel|Terminator 2 Theme
Predator|Alan Silvestri|Main Title
Blade Runner|Vangelis|Blade Runner
1492 : Christophe Colomb|Vangelis|Conquest of Paradise
Cinema Paradiso|Ennio Morricone|Love Theme
Et pour quelques dollars de plus|Ennio Morricone|For a Few Dollars More
Pour une poignée de dollars|Ennio Morricone|A Fistful of Dollars
Mon nom est Personne|Ennio Morricone|My Name Is Nobody
Peur sur la ville|Ennio Morricone|Peur sur la ville
Borsalino|Claude Bolling|Borsalino
L'Arnaque|Marvin Hamlisch|The Entertainer
New York, New York|Liza Minnelli|Theme from New York, New York
Cabaret|Liza Minnelli|Cabaret
Chantons sous la pluie|Gene Kelly|Singin' in the Rain
Le Magicien d'Oz|Judy Garland|Over the Rainbow
Diamants sur canapé|Audrey Hepburn|Moon River
La Mélodie du bonheur|Julie Andrews|Do-Re-Mi
West Side Story|Leonard Bernstein|America
Docteur Jivago|Maurice Jarre|Lara's Theme
Lawrence d'Arabie|Maurice Jarre|Overture
Love Story|Francis Lai|Love Story
Un homme et une femme|Francis Lai|Un homme et une femme
Les Parapluies de Cherbourg|Michel Legrand|Les parapluies de Cherbourg
Les Demoiselles de Rochefort|Michel Legrand|Chanson des jumelles
Peau d'âne|Michel Legrand|Recette pour un cake d'amour
L'Affaire Thomas Crown|Noel Harrison|The Windmills of Your Mind
Les Aventures de Rabbi Jacob|Vladimir Cosma|Rabbi Jacob
Le Grand Blond avec une chaussure noire|Vladimir Cosma|Le grand blond avec une chaussure noire
Diva|Vladimir Cosma|Promenade sentimentale
Les Bronzés|Serge Gainsbourg|Sea, Sex and Sun
Le Gendarme de Saint-Tropez|Raymond Lefèvre|Douliou douliou Saint-Tropez
Nikita|Éric Serra|The Dark Side of Time
Le Fabuleux Destin d'Amélie Poulain|Yann Tiersen|La valse d'Amélie
Le Pianiste|Frédéric Chopin|Nocturne No. 20
La Leçon de piano|Michael Nyman|The Heart Asks Pleasure First
La Marche de l'empereur|Émilie Simon|The Frozen World
Bienvenue chez les Ch'tis|Philippe Rombi|Bienvenue chez les Ch'tis
Podium|Claude François|Magnolias for Ever
Slumdog Millionaire|A.R. Rahman|Jai Ho
Moulin Rouge|Christina Aguilera|Lady Marmalade
Chicago|Catherine Zeta-Jones|All That Jazz
Les Misérables|Anne Hathaway|I Dreamed a Dream
Hairspray|Nikki Blonsky|Good Morning Baltimore
Dreamgirls|Beyoncé|Listen
Camp Rock|Demi Lovato|This Is Me
Le Fantôme de l'Opéra|Emmy Rossum|The Phantom of the Opera
The Rocky Horror Picture Show|Richard O'Brien|Time Warp
Flashdance|Michael Sembello|Maniac
Fast and Furious : Tokyo Drift|Teriyaki Boyz|Tokyo Drift
Cinquante Nuances de Grey|Ellie Goulding|Love Me Like You Do
Suicide Squad|Twenty One Pilots|Heathens
Gatsby le Magnifique|Lana Del Rey|Young and Beautiful
Twilight|Paramore|Decode
Gravity|Steven Price|Gravity
Avatar|Leona Lewis|I See You
Edward aux mains d'argent|Danny Elfman|Ice Dance
Beetlejuice|Danny Elfman|Main Titles
Beetlejuice|Harry Belafonte|Day-O
Charlie et la Chocolaterie|Danny Elfman|Wonka's Welcome Song
Maman, j'ai raté l'avion|John Williams|Somewhere in My Memory
Hook|John Williams|The Flight to Neverland
Arrête-moi si tu peux|John Williams|Catch Me If You Can
Dirty Dancing|The Ronettes|Be My Baby
Dirty Dancing|Patrick Swayze|She's Like the Wind
Good Morning, Vietnam|Louis Armstrong|What a Wonderful World
Le Lauréat|Simon & Garfunkel|Mrs. Robinson
Macadam Cowboy|Harry Nilsson|Everybody's Talkin'
Philadelphia|Bruce Springsteen|Streets of Philadelphia
Esprits rebelles|Coolio|Gangsta's Paradise
Emmanuelle|Pierre Bachelet|Emmanuelle
Shaft|Isaac Hayes|Theme from Shaft
Saw|Charlie Clouser|Hello Zepp
Les Dents de la mer|John Williams|Main Title (Theme from Jaws)
Fast and Furious|Don Omar|Danza Kuduro
Wayne's World|Queen|Bohemian Rhapsody
Joker|Hildur Guðnadóttir|Bathroom Dance
Tigre et Dragon|Yo-Yo Ma|The Eternal Vow
Furyo|Ryuichi Sakamoto|Merry Christmas Mr. Lawrence
Braveheart|James Horner|For the Love of a Princess
Troie|Josh Groban|Remember Me
Sexe Intentions|The Verve|Bitter Sweet Symphony
American Pie|James|Laid
Napoléon Dynamite|Jamiroquai|Canned Heat
Call Me by Your Name|Sufjan Stevens|Mystery of Love
Juno|The Moldy Peaches|Anyone Else But You
Once|Glen Hansard|Falling Slowly
La Boum 2|Vladimir Cosma|Your Eyes
Le Père Noël est une ordure|Guy Marchand|Destinée
La Soupe aux choux|Raymond Lefèvre|La soupe aux choux
La Folie des grandeurs|Michel Polnareff|La folie des grandeurs
Les Visiteurs|ERA|Enae Volare
Les Bronzés font du ski|Eric Filet|Just Because of You
Astérix et Obélix : Mission Cléopâtre|Philippe Chany|Astérix et Obélix: Mission Cléopâtre
Le Dîner de cons|Vladimir Cosma|Le dîner de cons
La Gloire de mon père|Vladimir Cosma|La gloire de mon père
Brice de Nice|Bruno Coulais|Le casse de Brice
L'Histoire sans fin|Limahl|Never Ending Story
High School Musical|Troy|Breaking Free
Barbie|Ryan Gosling|I'm Just Ken
Donnie Darko|Gary Jules|Mad World
500 jours ensemble|Regina Spektor|Us
Fight Club|Pixies|Where Is My Mind?
Shaun of the Dead|Queen|Don't Stop Me Now
Easy Rider|Steppenwolf|Born to Be Wild
Rocky IV|Survivor|Burning Heart
Mannequin|Starship|Nothing's Gonna Stop Us Now
American Gigolo|Blondie|Call Me
Jackie Brown|Bobby Womack|Across 110th Street
Lost in Translation|Phoenix|Too Young
Virgin Suicides|Air|Playground Love
Pretty Woman|Roxette|It Must Have Been Love
Roméo + Juliette|Des'ree|I'm Kissing You
Sexy Dance|Sean Paul|(When You Gonna) Give It Up to Me
Le Journal de Bridget Jones|Gabrielle|Out of Reach
Vendredi 13|Harry Manfredini|Friday the 13th
Princesse malgré elle|Kelly Clarkson|Breakaway
Transformers|Linkin Park|What I've Done
Spider-Man 3|Snow Patrol|Signal Fire
Iron Man|AC/DC|Back in Black
Iron Man 2|AC/DC|Shoot to Thrill
Le Loup de Wall Street|The Lemonheads|Mrs. Robinson
Hunger Games|Taylor Swift|Safe & Sound
Divergente|Ellie Goulding|Beating Heart
Nos étoiles contraires|Ed Sheeran|All of the Stars
Creed III|Dreamville|Under the Sun
Paris, Texas|Ry Cooder|Paris, Texas
Le Troisième Homme|Anton Karas|The Third Man Theme
Zorba le Grec|Mikis Theodorakis|Zorba's Dance
Jeux interdits|Narciso Yepes|Jeux interdits
La Panthère rose|Henry Mancini|The Pink Panther Theme
Le Pont de la rivière Kwaï|Mitch Miller|Colonel Bogey March
Les Sept Mercenaires|Elmer Bernstein|The Magnificent Seven
Le Train sifflera trois fois|Tex Ritter|High Noon`},italie:{n:"Musique italienne",l:`L'italiano|Toto Cutugno
Felicità|Al Bano
Ci sarà|Al Bano
Sarà perché ti amo|Ricchi e Poveri
Mamma Maria|Ricchi e Poveri
Che sarà|Ricchi e Poveri
Ti amo|Umberto Tozzi
Gloria|Umberto Tozzi
Tu|Umberto Tozzi
Volare|Domenico Modugno|Nel blu dipinto di blu
Azzurro|Adriano Celentano
Prisencolinensinainciusol|Adriano Celentano
Con te partirò|Andrea Bocelli
Vivo per lei|Andrea Bocelli
Caruso|Lucio Dalla
Senza una donna|Zucchero
Baila (Sexy Thing)|Zucchero|Baila
Più bella cosa|Eros Ramazzotti
Adesso tu|Eros Ramazzotti
Se bastasse una canzone|Eros Ramazzotti
Cose della vita|Eros Ramazzotti
La solitudine|Laura Pausini
Strani amori|Laura Pausini
Il mondo|Jimmy Fontana
Sapore di sale|Gino Paoli
Tu vuò fà l'americano|Renato Carosone
Via con me|Paolo Conte
Parole parole|Mina
Se telefonando|Mina
Il cielo in una stanza|Mina
Tanti auguri|Raffaella Carrà
A far l'amore comincia tu|Raffaella Carrà
Vamos a la playa|Righeira
L'estate sta finendo|Righeira
Bello e impossibile|Gianna Nannini
Un'estate italiana|Gianna Nannini
Marina|Rocco Granata
La canzone del sole|Lucio Battisti
Centro di gravità permanente|Franco Battiato
Voglio vederti danzare|Franco Battiato
Perdere l'amore|Massimo Ranieri
Albachiara|Vasco Rossi
50 Special|Lùnapop
Ma che freddo fa|Nada
Storie di tutti i giorni|Riccardo Fogli
Sereno è|Drupi
Self Control|Raf
Soldi|Mahmood
Tuta Gold|Mahmood
Brividi|Mahmood
Zitti e buoni|Måneskin
Torna a casa|Måneskin
La noia|Angelina Mango
Sinceramente|Annalisa
Bellissima|Annalisa
Italodisco|The Kolors
Cuoricini|Coma_Cose
Bella ciao|Modena City Ramblers
Laura non c'è|Nek
Ancora|Eduardo De Crescenzo
Gelato al cioccolato|Pupo
Su di noi|Pupo
Ma quale idea|Pino D'Angiò
Easy Lady|Spagna
Figli delle stelle|Alan Sorrenti
Tu sei l'unica donna per me|Alan Sorrenti
Maledetta primavera|Loretta Goggi
Non ho l'età|Gigliola Cinquetti
Una lacrima sul viso|Bobby Solo
Io che amo solo te|Sergio Endrigo
Senza fine|Ornella Vanoni
Quando quando quando|Tony Renis
Guarda che luna|Fred Buscaglione
Non succederà più|Claudia Mori
Terra promessa|Eros Ramazzotti
Un'emozione per sempre|Eros Ramazzotti
Diamante|Zucchero
Il mare calmo della sera|Andrea Bocelli
Vita spericolata|Vasco Rossi
Certe notti|Ligabue
L'ombelico del mondo|Jovanotti
Serenata rap|Jovanotti
L'emozione non ha voce|Adriano Celentano
Il ragazzo della via Gluck|Adriano Celentano
Ti sento|Matia Bazar
Vacanze romane|Matia Bazar
Hanno ucciso l'uomo ragno|883
Roma-Bangkok|Baby K
Andiamo a comandare|Fabio Rovazzi
Mille|Fedez
Rolls Royce|Achille Lauro
Supereroi|Mr. Rain
Due vite|Marco Mengoni
Balorda nostalgia|Olly
Sempre, Sempre|Al Bano
Gli altri siamo noi|Umberto Tozzi
Innamorati|Toto Cutugno
La mia musica|Toto Cutugno
Donna, donna mia|Toto Cutugno
Svalutation|Adriano Celentano
Cosa sarà|Lucio Dalla
Ancora tu|Lucio Battisti
La collina dei ciliegi|Lucio Battisti
I giardini di marzo|Lucio Battisti
E penso a te|Lucio Battisti
Rossa Mela Della Sera|Zucchero
Città vuota|Mina
I Maschi|Gianna Nannini
Latin Lover|Gianna Nannini
Ogni volta|Vasco Rossi
La Cura|Franco Battiato
Radio Varsavia|Franco Battiato
Solo Tu|Matia Bazar
Nord sud ovest est|883
Come mai|883
O Forse Sei Tu|Elisa
Ancora Qui|Elisa
Beggin'|Måneskin
I wanna be your slave|Måneskin
Honey (are u coming?)|Måneskin
The loneliest|Måneskin
Sempre / jamais|Mahmood
Il mondo prima di te|Annalisa
Tribale|ELODIE
Un ragazzo una ragazza|The Kolors
Pronto come va|The Kolors
KARMA|The Kolors
La dolce vita|Fedez
Male necessario|Fedez
Sorry Scusa Lo Siento|Pinguini Tattici Nucleari
Amaro|Pinguini Tattici Nucleari
Non vale|Marco Mengoni
Giornate perse|Marco Mengoni
Guerriero|Marco Mengoni
Bella davvero|Ultimo
Altrove|Ultimo
Pianeti|Ultimo
Romantica|Ultimo
Nostalgia|Blanco
Notti In Bianco|Blanco
Sottogonna|Blanco
Questo piccolo grande amore|Claudio Baglioni
Che fantastica storia è la vita|Antonello Venditti
Rimmel|Francesco De Gregori
Buonanotte Fiorellino|Francesco De Gregori
Bocca di rosa|Fabrizio De André
Bambina|Pino Daniele
Sparring Partner|Paolo Conte
Max|Paolo Conte
Era già tutto previsto|Riccardo Cocciante
Margherita|Riccardo Cocciante
Un nuovo bacio|Gigi D'Alessio
Laura no està|Nek
Sei solo tu|Nek
Cosa Resterà Degli Anni 80|Raf
Sei La Piu Bella Del Mondo|Raf
Bla Bla Bla|Gigi D'Agostino
L'Amour Toujours|Gigi D'Agostino
La Passion|Gigi D'Agostino
La bambola|Patty Pravo
Pensiero stupendo|Patty Pravo
Non sono una signora|Loredana Bertè
J'adore Venise|Loredana Bertè
Sognami|Biagio Antonacci
Non vivo più senza te|Biagio Antonacci
GreyGoose|Cesare Cremonini
Ora che non ho più te|Cesare Cremonini
Amore e Capoeira|Takagi & Ketra
Shimmy shimmy|Takagi & Ketra
Tropicana|BoomDaBash
Mambo Salentino|BoomDaBash
OH MA|Rocco Hunt
Caramello|Rocco Hunt
Ti volevo dedicare|Rocco Hunt
I p' me, tu p' te|Geolier
Phantom|Geolier
081|Geolier
Canzone d'amore|Geolier
Canto d'amore (con Marco Mengoni)|Angelina Mango
Piccola e fragile|Drupi
Vado via|Drupi
Dettagli|Ornella Vanoni
L'appuntamento|Ornella Vanoni
E Così Per Non Morire|Ornella Vanoni
Non guardarmi così|Sfera Ebbasta
Sola|Sfera Ebbasta
800 cv|Sfera Ebbasta
La tua canzone|Coez
Alta marea|Coez
Lovebars|Coez
Summer Funk|Francesco Gabbani
Occidentali's Karma|Francesco Gabbani
Non mi avete fatto niente|Ermal Meta
La notte|Arisa
Parafulmini|Giorgia
Diamanti|Giorgia
Storie brevi|Tananai
Booster|Tananai
Baby goddamn|Tananai
Ovunque Sarai|Irama
Nera|Irama
Ma il cielo è sempre più blu|Rino Gaetano
Gianna|Rino Gaetano
Volevo essere un duro|Lucio Corsi
Senza fine|Gino Paoli
Mi sono innamorato di te|Luigi Tenco
Cento giorni|Caterina Caselli
Champagne|Peppino Di Capri
Mambo Italiano|Renato Carosone
Juke box|Fred Buscaglione
Amore fermati|Fred Bongusto
Che vuole questa musica stasera|Peppino Gagliardi
Magari|Renato Zero
I Like Chopin|Gazebo
Lunatic|Gazebo
Future Brain|Den Harrow
Minuetto|Mia Martini
Almeno tu nell'universo|Mia Martini
Perché lo fai|Marco Masini
Solo Una Volta|Alex Britti
Vamos a bailar (Esta vida nueva)|Paola & Chiara
Furore|Paola & Chiara
Qualcosa Di Grande|Lùnapop
Vieni A Ballare In Puglia|Caparezza
Stavo Pensando A Te|Fabri Fibra
Goya|Fabri Fibra
Il mio giorno più bello nel mondo|Francesco Renga
Dedicato a te|Le Vibrazioni
Portami via|Fabrizio Moro
Pensa|Fabrizio Moro
Canzone d'odio|Lazza
Zeri in più (locura)|Lazza
PIOVE|Lazza
Giovane Fuoriclasse|Capo Plaza
Non Fare Così|Capo Plaza
Nuovo range|Rkomi
La coda del diavolo|Rkomi
Paprika|Ghali
Cara Italia|Ghali
La canzone nostra|Mace
Volevo capire|Madame
Io e te|Madame
fuorilegge|Rose Villain
Michelle Pfeiffer|Rose Villain
Cosa mi manchi a fare|Calcutta
Oroscopo|Calcutta
2minuti|Calcutta
Non Avere Paura|Tommaso Paradiso
Piove in discoteca|Tommaso Paradiso
I romantici|Tommaso Paradiso
Zero stare sereno|Thegiornalisti
Riccione|Thegiornalisti
Nottetempo|Franco126
Ciao Ciao|La rappresentante di lista
Malavita|Coma_Cose
Playa|Baby K
Da zero a cento|Baby K
Bolero|Baby K
La testa gira|Fred De Palma
Benihana|ANNA
30ºC|ANNA
Taxi sulla luna|Tony Effe
Bambola|Artie 5ive
Guasto D'Amore|Bresh
Dai che fai|Bresh
Musica leggerissima|Colapesce
Tarantella|Gabry Ponte
mariposas|Sangiovanni
farfalle|Sangiovanni
Eri solo da incontrare|Alfa
O' Primmo Ammore|Luche
Puccini: Nessun dorma!|Luciano Pavarotti
The Ecstasy of Gold - L'Estasi dell'Oro|Ennio Morricone
Tornerò|I Santo California
Io ho in mente te|Equipe 84`},dessins:{n:"Dessins animés",film:["dessin animé","De quel dessin animé vient cette musique ?"],l:`La Reine des neiges|Anaïs Delva|Libérée, Délivrée
Le Roi lion|Debbie Davis|L'histoire de la vie
La Petite Sirène|Henri Salvador|Sous l'océan
Aladdin|Robin Williams|Prince Ali
Mulan|Patrick Fiori|Comme un homme
Pocahontas|Judy Kuhn|Colors of the Wind
Vaiana|Cerise Calixte|Le bleu lumière
La Belle et la Bête|Daniel Beretta|C'est la Fête
Les Aristochats|José Germain|Tout le monde veut devenir un cat
Blanche-Neige|Bruno Magne|Heigh-Ho
Encanto|Sharon Laloum|Ne parlons pas de Bruno
Coco|Anthony Gonzalez|Un Poco Loco
Raiponce|Maéva Méline|Je veux y croire
Hercule|Chorus - Hercules|Zero To Hero
Toy Story|Charlélie Couture|Je suis ton ami
Le Livre de la jungle|Phil Harris|The Bare Necessities
Shrek|Smash Mouth|All Star
Moi, moche et méchant|Pharrell Williams|Happy
Les Trolls|Justin Timberlake|Can't Stop the Feeling!
Spider-Man : New Generation|Post Malone|Sunflower
Là-haut|Michael Giacchino|Married Life
Les Indestructibles|Michael Giacchino|The Incredits
Ratatouille|Camille|Le Festin
Monstres & Cie|Randy Newman|Monsters, Inc.
Tarzan|Phil Collins|You'll Be in My Heart
Frère des ours|Phil Collins|On My Way
Anastasia|Liz Callaway|Once Upon a December
Les Triplettes de Belleville|Béatrice Bonifassi|Belleville Rendez-Vous
KPop Demon Hunters|HUNTR/X|Golden
Le Prince d'Égypte|Whitney Houston|When You Believe
Madagascar|will.i.am|I Like to Move It
Lilo & Stitch|Mark Keali'i Ho'omalu|Hawaiian Roller Coaster Ride
Zootopie|Shakira|Try Everything
Arcane|Imagine Dragons|Enemy
L'Étrange Noël de monsieur Jack|Danny Elfman|This Is Halloween
Pinocchio|Cliff Edwards|When You Wish Upon a Star
Inspecteur Gadget|Jacques Cardona|Inspecteur Gadget
Les Mystérieuses Cités d'or|Le Groupe Apollo|Les cités d'or
Il était une fois la vie|Michel Legrand|Générique Hymne à la vie
Ulysse 31|Lionel Leroy|Ulysse 31
La Panthère rose|Henry Mancini|The Pink Panther Theme
Miraculous|Lou|Miraculous
Code Lyoko|Justine Sainte|Un monde sans danger
Oggy et les cafards|Hugues Le Bars|Générique
Totally Spies!|Totally Spies! les histoires audio|Générique Totally Spies!
Denver, le dernier dinosaure|Peter Lorne|Denver le dernier dinosaure
Peppa Pig|Peppa Pig (Français)|C'est Peppa Pig
Pat' Patrouille|Pups Superstars|Pat' Patrouille Générique
Les Schtroumpfs|Dorothée|Schtroumpf Lala
Babar|Top TV 80|La Chanson De Babar
Dora l'exploratrice|Dora the Explorer|Dora the Explorer Theme
Les Simpson|Green Day|The Simpsons Theme
Futurama|Christopher Tyng|Futurama
Vaiana|Dwayne Johnson|You're Welcome
Le Roi lion|Elton John|Can You Feel the Love Tonight
Le Roi lion|Nathan Lane|Hakuna Matata
La Petite Sirène|Jodi Benson|Part of Your World
Aladdin|Lea Salonga|A Whole New World
Les Mondes de Ralph|Owl City|When Can I See You Again?
La Grande Aventure Lego|Tegan and Sara|Everything Is AWESOME!!!
Dragons|John Powell|Test Drive
Kung Fu Panda|Hans Zimmer|Oogway Ascends
Cars|Rascal Flatts|Life Is a Highway
Le Monde de Nemo|Thomas Newman|Nemo Egg
Rio|Taio Cruz|Telling the World
Vice-versa|Michael Giacchino|Bundle of Joy
Les Minions|The Turtles|Happy Together
South Park|Primus|South Park Theme
Tous en scène|Stevie Wonder|Faith
Mary Poppins|Julie Andrews|Supercalifragilisticexpialidocious
Le Roi lion|Hans Zimmer|This Land
La Reine des neiges 2|Idina Menzel|Into the Unknown
La Reine des neiges|Kristen Bell|Do You Want to Build a Snowman?
La Reine des neiges|Josh Gad|In Summer
Vaiana 2|Auli'i Cravalho|Beyond
Encanto|Jessica Darrow|Surface Pressure
Mulan|Donny Osmond|I'll Make a Man Out of You
Mulan|Christina Aguilera|Reflection
Tarzan|Phil Collins|Son of Man
Hercule|Michael Bolton|Go the Distance
Hercule|Susan Egan|I Won't Say (I'm in Love)
Le Bossu de Notre-Dame|All-4-One|Someday
La Belle et la Bête|Céline Dion|Beauty and the Beast
La Belle et la Bête|Angela Lansbury|Be Our Guest
Cendrillon|Ilene Woods|A Dream Is a Wish Your Heart Makes
La Belle au bois dormant|Mary Costa|Once Upon a Dream
Robin des Bois|Roger Miller|Whistle Stop
Robin des Bois|Roger Miller|Oo-De-Lally
La Princesse et la Grenouille|Anika Noni Rose|Almost There
Raiponce|Mandy Moore|When Will My Life Begin
Wish|Ariana DeBose|This Wish
Rebelle|Julie Fowlis|Touch the Sky
Cars|Sheryl Crow|Real Gone
WALL-E|Michael Crawford|Put On Your Sunday Clothes
Shrek|Rufus Wainwright|Hallelujah
Shrek 2|Counting Crows|Accidentally in Love
Shrek|The Proclaimers|I'm on My Way
Moi, moche et méchant|Pharrell Williams|Despicable Me
Moi, moche et méchant 3|Pharrell Williams|Yellow Light
Les Trolls|Anna Kendrick|True Colors
Les Trolls 2|SZA|The Other Side
Spider-Man : New Generation|Blackway|What's Up Danger
Spider-Man : Across the Spider-Verse|Metro Boomin|Annihilate
Super Mario Bros. le film|Jack Black|Peaches
Happy Feet|Gia Farrell|Hit Me Up
Le Pôle Express|Josh Groban|Believe
Spirit, l'étalon des plaines|Bryan Adams|Here I Am
La Route d'Eldorado|Elton John|El Dorado
Fievel et le Nouveau Monde|Linda Ronstadt|Somewhere Out There
Corpse Bride|Danny Elfman|Remains of the Day
Coraline|Bruno Coulais|Exploration
Le Chant de la mer|Nolwenn Leroy|La chanson de la mer
Astérix : Le Domaine des dieux|Sabrina|Boys
KPop Demon Hunters|HUNTR/X|How It's Done
KPop Demon Hunters|Saja Boys|Soda Pop
KPop Demon Hunters|Saja Boys|Your Idol
KPop Demon Hunters|TWICE|Takedown
Arcane|Stromae|Ma Meilleure Ennemie
Arcane|Sting|What Could Have Been
Phinéas et Ferb|Bowling for Soup|Today Is Gonna Be a Great Day
Kim Possible|Christina Milian|Call Me, Beep Me!
Barbapapa|Ricet Barrier|Barbapapa
Petit Ours Brun|Petit Ours Brun|Petit Ours Brun
Trotro|Trotro|L'âne Trotro
Coco|Miguel|Remember Me
Le Roi lion 2|Lebo M.|He Lives in You
Les Mondes engloutis|Vladimir Cosma|Les mondes engloutis
La Bande à Picsou|The Disney Afternoon Studio Chorus|Duck Tales Theme
Les Douze Travaux d'Astérix|Gérard Calvi|Les 12 travaux d'Astérix
Anastasia|Liz Callaway|Journey to the Past
Steven Universe|Steven Universe|Stronger Than You
Rick et Morty|Rick and Morty|Rick and Morty Theme
La Reine des neiges 2|Charlotte Hervieux|Dans un autre monde
Vaiana|Anthony Kavanagh|Pour les hommes
Aladdin|Richard Darbois|Je suis ton meilleur ami
Le Livre de la jungle|Louis Prima|I Wan'na Be Like You
Les Aristochats|Phil Harris|Ev'rybody Wants to Be a Cat
Moi, moche et méchant 2|Pharrell Williams|Happy
Les Trolls 3|*NSYNC|Better Place
Zootopie 2|Shakira|Zoo
Le Chat potté|Lady Gaga|Americano
Sing 2|U2|Your Song Saved My Life
Rio|Jesse Eisenberg|Real in Rio
Happy Feet|Prince|The Song of the Heart`},animes:{n:"Animés japonais",film:["animé","De quel animé vient cette musique ?"],l:`Neon Genesis Evangelion|Yoko Takahashi|The Cruel Angel's Thesis
Demon Slayer|LiSA|Gurenge
Demon Slayer|Aimer|Zankyosanka
Tokyo Ghoul|TK from Ling tosite sigure|Unravel
Naruto|Ikimonogakari|Blue Bird
Naruto|KANA-BOON|Silhouette
Naruto|Asian Kung-Fu Generation|Haruka Kanata
L'Attaque des Titans|Linked Horizon|Guren no Yumiya
L'Attaque des Titans|Linked Horizon|Shinzo wo Sasageyo !
L'Attaque des Titans|Ai Higuchi|Akuma no Ko
My Hero Academia|Kenshi Yonezu|Peace Sign
Chainsaw Man|Kenshi Yonezu|KICK BACK
Jujutsu Kaisen|Eve|Kaikai Kitan
Jujutsu Kaisen|King Gnu|SPECIALZ
Cowboy Bebop|Seatbelts|Tank!
One Piece|Hiroshi Kitadani|We Are!
Fullmetal Alchemist: Brotherhood|YUI|Again
Your Lie in April|Goose house|Hikarunara
Death Note|Nightmare|the WORLD
Bleach|Orange Range|*Asterisk
Oshi no Ko|YOASOBI|Idol
Frieren|YOASOBI|The Brave
Beastars|YOASOBI|Monster
Sword Art Online|LiSA|Crossing Field
Hunter × Hunter|Masatoshi Ono|departure!
Bakemonogatari|MONOGATARI Series|Renai Circulation
Your Name.|RADWIMPS|Zenzenzense
Le Château ambulant|Joe Hisaishi|Merry-Go-Round of Life
Le Voyage de Chihiro|Joe Hisaishi|One Summer's Day
Mon voisin Totoro|Joe Hisaishi|Totoro
Princesse Mononoké|Joe Hisaishi|The Legend of Ashitaka
Spy × Family|OFFICIAL HIGE DANDISM|Mixed Nuts
Fire Force|Mrs. GREEN APPLE|Inferno
Black Clover|VK Blanka|Black Catcher
Mashle|Creepy Nuts|Bling-Bang-Bang-Born
Code Geass|FLOW|Colors
Kenshin le vagabond|Judy & Mary|Sobakasu
Angel Beats!|lia|My Soul, Your Beats!
Pokémon|Jason Paige|Pokémon Theme-New Studio Recording
Dragon Ball Z|Ariane|Dragon Ball Z
Les Chevaliers du Zodiaque|Bernard Minet|Les chevaliers du zodiaque
Nicky Larson|Jean-Paul Césari|Nicky Larson
Goldorak|Noam|Goldorak
Albator|Éric Charden|Albator, le corsaire de l'espace
Candy|Dominique Poulain|Au Pays de Candy
Sailor Moon|Bernard Minet|Sailor Moon
Cat's Eyes|Isabelle Guillard|Signé Cat's Eyes
Juliette je t'aime|Bernard Minet|Juliette je t'aime
Olive et Tom|Top TV 80|Olive Et Tom
Princesse Sarah|Top TV 80|Princesse Sarah
Jeanne et Serge|Bernard Minet|Jeanne et Serge
Naruto Shippuden|FLOW|Sign
Fairy Tail|FUNKIST|Snow fairy
Demon Slayer|LiSA|Homura
Solo Leveling|LiSA|ReawakeR
Dandadan|Creepy Nuts|Otonoke
Haikyū!!|BURNOUT SYNDROMES|FLY HIGH!!
Dr. Stone|BURNOUT SYNDROMES|Good Morning World!
Bleach|UVERworld|D-tecnoLife
Blue Exorcist|UVERworld|CORE PRIDE
Seven Deadly Sins|Ikimonogakari|Netsujo No Spectrum
Eden of the East|Oasis|Falling Down
Vinland Saga|MAN WITH A MISSION|Dark Crow
Demon Slayer|MAN WITH A MISSION|Kizuna no Kiseki
Fate/Zero|LiSA|Oath Sign
Re:Zero|Konomi Suzuki|Redo
No Game No Life|Konomi Suzuki|This Game
Kaguya-sama|Masayuki Suzuki|Love Dramatic
Parasite|Fear, and Loathing in Las Vegas|Let Me Hear
One Punch Man|JAM Project|THE HERO !!
Ranking of Kings|King Gnu|BOY
Les Enfants du temps|RADWIMPS|Is There Still Anything That Love Can Do?
Suzume|RADWIMPS|Suzume
Kiki la petite sorcière|Joe Hisaishi|A Town with an Ocean View
Le Château dans le ciel|Joe Hisaishi|Carrying You
Ponyo sur la falaise|Joe Hisaishi|Ponyo on the Cliff by the Sea
Porco Rosso|Joe Hisaishi|Bygone Days
Nausicaä|Joe Hisaishi|Nausicaä of the Valley of the Wind
One Piece Film Red|Ado|New Genesis
Naruto Shippuden|KANA-BOON|Silhouette
Naruto Shippuden|Ikimono Gakari|Blue Bird
Naruto|FLOW|GO!!!
L'Attaque des Titans|SiM|The Rumbling
L'Attaque des Titans|Hiroyuki Sawano|YouSeeBIGGIRL/T:T
Jujutsu Kaisen|Tatsuya Kitani|Where Our Blue Is
Jujutsu Kaisen|ALI|LOST IN PARADISE
Jujutsu Kaisen 0|King Gnu|Ichizu
Chainsaw Man|Kenshi Yonezu|IRIS OUT
Chainsaw Man|Vaundy|CHAINSAW BLOOD
My Hero Academia|Porno Graffitti|THE DAY
My Hero Academia|UVERworld|ODD FUTURE
My Hero Academia|Yuki Hayashi|You Say Run
One Piece Film Red|Ado|Tot Musica
Bleach|Aqua Timez|Alones
Bleach|Shiro Sagisu|Number One
Death Note|Maximum The Hormone|What's Up, People?!
Death Note|Nightmare|Alumina
Fullmetal Alchemist|Asian Kung-Fu Generation|Rewrite
Fullmetal Alchemist|L'Arc~en~Ciel|READY STEADY GO
Fullmetal Alchemist|Porno Graffitti|Melissa
Fullmetal Alchemist: Brotherhood|Sid|Rain
Fullmetal Alchemist: Brotherhood|Nico Touches the Walls|Hologram
Tokyo Ghoul:re|Cö shu Nie|asphyxia
Cowboy Bebop|The Seatbelts|The Real Folk Blues
Evangelion|Hikaru Utada|One Last Kiss
Evangelion|Hikaru Utada|Beautiful World
Sword Art Online|Eir Aoi|INNOCENCE
Sword Art Online|LiSA|ADAMAS
Sword Art Online|Haruka Tomatsu|courage
Hunter × Hunter|Yuzu|REASON
Haikyū!!|SPYAIR|I'm a Believer
Haikyū!!|SPYAIR|Orange
Gintama|SPYAIR|Samurai Heart
Blue Lock|UNISON SQUARE GARDEN|Chaos ga Kiwamaru
Tokyo Revengers|Official HIGE DANdism|Cry Baby
Spy × Family|Gen Hoshino|Comedy
Spy × Family|Ado|Kura Kura
Oshi no Ko|Queen Bee|Mephisto
Oshi no Ko|GEMN|Fatal
Frieren|milet|Anytime Anywhere
Dandadan|Zutomayo|TAIDADA
Dandadan|AiNA THE END|On the Way
Sakamoto Days|Vaundy|Run Sakamoto Run
Kaiju No. 8|YUNGBLUD|Abyss
Kaiju No. 8|OneRepublic|Nobody
Solo Leveling|Hiroyuki Sawano|DARK ARIA
Mob Psycho 100|MOB CHOIR|99
Cyberpunk: Edgerunners|Rosa Walton|I Really Want to Stay at Your House
Cyberpunk: Edgerunners|Franz Ferdinand|This Fffire
JoJo's Bizarre Adventure|Yes|Roundabout
JoJo's Bizarre Adventure|Yugo Kanno|Il vento d'oro
JoJo's Bizarre Adventure|Coda|BLOODY STREAM
Serial Experiments Lain|Bôa|Duvet
Noragami|THE ORAL CIGARETTES|Kyouran Hey Kids!!
Hellsing|Yasushi Ishii|Logos Naki World
Puella Magi Madoka Magica|ClariS|Connect
Anohana|Galileo Galilei|Aoi Shiori
Violet Evergarden|TRUE|Sincerely
Clannad|Lia|Toki wo Kizamu Uta
Overlord|OxT|Clattanoia
KonoSuba|Machico|fantastic dreamer
Détective Conan|Katsuo Ohno|Detective Conan Main Theme
Kenshin le vagabond|T.M.Revolution|HEART OF SWORD
Great Teacher Onizuka|L'Arc~en~Ciel|Driver's High
Beck|Beat Crusaders|HIT IN THE USA
Samurai Champloo|Nujabes|Battlecry
Samurai Champloo|Minmi|Shiki no Uta
Initial D|Dave Rodgers|Deja Vu
Initial D|m.o.v.e|Gamble Rumble
Initial D|Manuel|Gas Gas Gas
Akira|Geinoh Yamashirogumi|Kaneda
Le Garçon et le Héron|Kenshi Yonezu|Spinning Globe
Your Name.|RADWIMPS|Nandemonaiya
Your Name.|RADWIMPS|Sparkle
Arrietty, le petit monde des chapardeurs|Cécile Corbel|Arrietty's Song
Dragon Ball Z|Hironobu Kageyama|CHA-LA HEAD-CHA-LA
Dragon Ball Z|Hironobu Kageyama|We Gotta Power
Dragon Ball|Hiroki Takahashi|Makafushigi Adventure!
Dragon Ball Super|Kazuya Yoshii|Chozetsu Dynamic!
Pokémon|Jason Paige|Pokémon Theme
Ken le Survivant|Crystal King|Ai wo Torimodose!!
Nicky Larson|TM NETWORK|Get Wild
Yū Yū Hakusho|Matsuko Mawatari|Hohoemi no Bakudan
Card Captor Sakura|Maaya Sakamoto|Platinum
Nana|Anna Tsuchiya|rose
Soul Eater|T.M.Revolution|resonance
Fullmetal Alchemist: Brotherhood|SCANDAL|Shunkan Sentimental
Steins;Gate|いとうかなこ|Hacking to the Gate
Cowboy Bebop|Seatbelts|Space Lion
Les Carnets de l'apothicaire|Ryokuoushoku Shakai|Be a flower
Fairy Tail|FUNKIST|ft.
Darling in the Franxx|Mika Nakashima|KISS OF DEATH
Banana Fish|BLUE ENCOUNT|FREEDOM
The Promised Neverland|UVERworld|Touch Off
Fruits Basket|Beverly|Again
Made in Abyss|MYTH & ROID|FOREVER LOST
Overlord|MYTH & ROID|VORACITY
Zankyou no Terror|Yuuki Ozaki|Trigger
Kids on the Slope|YUKI|Sakamichi no Melody
Psycho-Pass|Ling Tosite Sigure|abnormalize
Psycho-Pass|EGOIST|All Alone With You
Guilty Crown|EGOIST|Departures
Guilty Crown|supercell|My Dearest
Black Lagoon|MELL|Red fraction
Assassination Classroom|Moumoon|Hello, shooting-star
Record of Ragnarok|Maximum the Hormone|KAMIGAMI
Baki|Granrodeo|Beastful
Kengan Ashura|MY FIRST STORY|KING & ASHLEY
Tower of God|Stray Kids|TOP
Gachiakuta|Paledusk|HUGs
Demon Slayer|Aimer|Asa ga Kuru
Demon Slayer|MY FIRST STORY|MUGEN
Demon Slayer|Aimer|A World Where the Sun Never Rises
Bungo Stray Dogs|GRANRODEO|TRASH CANDY`},disco:{n:"Soul, funk et disco",l:`I Will Survive|Gloria Gaynor
Le Freak|CHIC
Good Times|CHIC
September|Earth, Wind & Fire
Boogie Wonderland|Earth, Wind & Fire
Dancing Queen|ABBA
Gimme! Gimme! Gimme!|ABBA
Voulez-Vous|ABBA
I Feel Love|Donna Summer
Hot Stuff|Donna Summer
Born to Be Alive|Patrick Hernandez
Y.M.C.A.|Village People
Night Fever|Bee Gees
You Should Be Dancing|Bee Gees
We Are Family|Sister Sledge
Lost in Music|Sister Sledge
Rasputin|Boney M.
Daddy Cool|Boney M.
Superstition|Stevie Wonder
Sir Duke|Stevie Wonder
Isn't She Lovely|Stevie Wonder
Respect|Aretha Franklin
I Say a Little Prayer|Aretha Franklin
I Got You (I Feel Good)|James Brown
Sex Machine|James Brown
What's Going On|Marvin Gaye
Let's Get It On|Marvin Gaye
Ain't No Mountain High Enough|Marvin Gaye
I Want You Back|Jackson 5
ABC|Jackson 5
My Girl|The Temptations
Ain't No Sunshine|Bill Withers
Lovely Day|Bill Withers
Stand by Me|Ben E. King
(Sittin' On) The Dock of the Bay|Otis Redding|the Dock of the Bay
Hit the Road Jack|Ray Charles
What'd I Say|Ray Charles
Proud Mary|Tina Turner
Celebration|Kool & The Gang
Get Down on It|Kool & The Gang
Ladies' Night|Kool & The Gang
Funkytown|Lipps Inc.
Play That Funky Music|Wild Cherry
Car Wash|Rose Royce
Never Too Much|Luther Vandross
Give Me the Night|George Benson
Ain't Nobody|Chaka Khan
Let's Groove|Earth, Wind & Fire
Ring My Bell|Anita Ward
Upside Down|Diana Ross
Got to Be Real|Cheryl Lynn
Cuba|Gibson Brothers
D.I.S.C.O.|Ottawan
Yes Sir, I Can Boogie|Baccara
Super Freak|Rick James
Dance to the Music|Sly & The Family Stone
The Winner Takes It All|ABBA
Lay All Your Love On Me|ABBA
Mamma Mia|ABBA
Super Trouper|ABBA
How Deep Is Your Love|Bee Gees
More Than A Woman|Bee Gees
Tragedy|Bee Gees
Sunny|Boney M.
Ma Baker|Boney M.
On The Radio|Donna Summer
MacArthur Park|Donna Summer
Never Can Say Goodbye|Gloria Gaynor
I Am What I Am|Gloria Gaynor
I Want Your Love|Chic
Dance, Dance, Dance (Yowsah, Yowsah, Yowsah)|Chic
Thinking of You|Sister Sledge
He's the Greatest Dancer|Sister Sledge
Reasons|Earth, Wind & Fire
Fantasy|Earth, Wind & Fire
Jungle Boogie|Kool & The Gang
Sexual Healing|Marvin Gaye
Distant Lover|Marvin Gaye
Don't Stop 'Til You Get Enough|Michael Jackson
I'm Coming Out|Diana Ross
The Boss|Diana Ross
You Can't Hurry Love|The Supremes
Where Did Our Love Go|The Supremes
Baby Love|The Supremes
Just My Imagination (Running Away With Me)|The Temptations
I Can't Help Myself (Sugar Pie, Honey Bunch)|Four Tops
Reach Out I'll Be There|Four Tops
(You Make Me Feel Like) A Natural Woman|Aretha Franklin
Try a Little Tenderness|Otis Redding
These Arms of Mine|Otis Redding
The Right Time|Ray Charles
Use Me|Bill Withers
Lean on Me|Bill Withers
Grandma's Hands|Bill Withers
Can't Get Enough Of Your Love, Babe|Barry White
Never Gonna Give You Up|Barry White
Let The Music Play|Barry White
You're The First, The Last, My Everything|Barry White
Let's Stay Together|Al Green
How Can You Mend a Broken Heart|Al Green
Love and Happiness|Al Green
Tired of Being Alone|Al Green
Simply Beautiful|Al Green
I'd Rather Go Blind|Etta James
At Last|Etta James
A Sunday Kind Of Love|Etta James
Something's Got A Hold On Me|Etta James
I Just Want To Make Love To You|Etta James
Feeling Good|Nina Simone
I Put A Spell On You|Nina Simone
Don't Let Me Be Misunderstood|Nina Simone
A Change Is Gonna Come|Sam Cooke
Bring It On Home to Me|Sam Cooke
Twistin' the Night Away|Sam Cooke
Cupid|Sam Cooke
Nothing Can Change This Love|Sam Cooke
Superfly|Curtis Mayfield
So in Love|Curtis Mayfield
The Makings of You|Curtis Mayfield
Freddie's Dead|Curtis Mayfield
Theme From Shaft|Isaac Hayes
Just an Illusion|Imagination
Body Talk|Imagination
Music and Lights|Imagination
In the Heat of the Night|Imagination
I'm So Excited|The Pointer Sisters
Automatic|The Pointer Sisters
Fire|The Pointer Sisters
Breezin'|George Benson
On Broadway|George Benson
Nothing's Gonna Change My Love for You|George Benson
Give It To Me Baby|Rick James
Mary Jane|Rick James
Fire And Desire|Rick James
When Doves Cry|Prince
Let's Go Crazy|Prince
Supernature|Cerrone
Give Me Love|Cerrone
Hands Up|Ottawan
T'es OK, T'es Bath, T'es In|Ottawan
Don't Let Me Be Misunderstood|Santa Esmeralda
Knock On Wood|Amii Stewart
I'm Every Woman|Chaka Khan
I Feel for You|Chaka Khan
Boogie's in My Soul|Chaka Khan
Through the Fire|Chaka Khan
Disco Inferno|The Trammps
All Night Long (All Night)|Lionel Richie
Hello|Lionel Richie
Stuck On You|Lionel Richie
Say You, Say Me|Lionel Richie
You Are|Lionel Richie
Blame It on the Boogie|The Jacksons
Can You Feel It|The Jacksons
Show You the Way to Go|The Jacksons
Give It Up|Kc & The Sunshine Band
Please Don't Go|Kc & The Sunshine Band
Keep It Comin' Love|Kc & The Sunshine Band
Every 1's a Winner|Hot Chocolate
Killing Me Softly With His Song|Roberta Flack
Where Is the Love|Roberta Flack
The First Time Ever I Saw Your Face|Roberta Flack
Feel Like Makin' Love|Roberta Flack
The Closer I Get to You|Roberta Flack
Back Stabbers|The O'Jays
Between the Sheets|The Isley Brothers
This Magic Moment|Ben E. King
Spanish Harlem|Ben E. King
Fever|Ben E. King
When a Man Loves a Woman|Percy Sledge
The Dark End of the Street|Percy Sledge
Land of 1000 Dances|Wilson Pickett
In the Midnight Hour|Wilson Pickett
Walk on By|Dionne Warwick
I Say a Little Prayer|Dionne Warwick
Deja Vu|Dionne Warwick
I Will Always Love You|Whitney Houston
I Have Nothing|Whitney Houston
Caribbean Queen (No More Love On the Run)|Billy Ocean
Love Really Hurts Without You|Billy Ocean
Get Outta My Dreams, Get Into My Car|Billy Ocean
When the Going Gets Tough, The Tough Get Going|Billy Ocean
Suddenly|Billy Ocean
You Know I'm No Good|Amy Winehouse
Love Is A Losing Game|Amy Winehouse
Tears Dry On Their Own|Amy Winehouse
Virtual Insanity|Jamiroquai
Cosmic Girl|Jamiroquai
Canned Heat|Jamiroquai
Little L|Jamiroquai
Seven Days in Sunny June|Jamiroquai
I Need A Dollar|Aloe Blacc
The Man|Aloe Blacc
Ain't No Stoppin' Us Now|Mcfadden & Whitehead
Betcha By Golly, Wow|The Stylistics
Wake Up Everybody|Harold Melvin & The Blue Notes
The Love I Lost|Harold Melvin & The Blue Notes
I'll Be Around|The Spinners
Could It Be I'm Falling in Love|The Spinners
It's A Shame|The Spinners
The Rubberband Man|The Spinners
Didn't I (Blow Your Mind This Time)|The Delfonics
Ready or Not Here I Come (Can't Hide from Love)|The Delfonics
Kiss and Say Goodbye|The Manhattans
Shining Star|The Manhattans
Boogie Nights|Heatwave
Wishing on a Star|Rose Royce
Love Rollercoaster|Ohio Players
Fire|Ohio Players
Give Up The Funk (Tear The Roof Off The Sucker)|Parliament
Flash Light|Parliament
Can You Get To That|Funkadelic
Maggot Brain|Funkadelic
You Dropped A Bomb On Me|The Gap Band
More Bounce to the Ounce|Zapp
Word Up|Cameo
Candy|Cameo
Forget Me Nots|Patrice Rushen
Love Come Down|Evelyn "champagne" King
I'm In Love|Evelyn "champagne" King
Rock Your Baby|George McCrae
Keep the Fire Burning|Gwen McCrae
Kung Fu Fighting|Carl Douglas
Heaven Must Be Missing An Angel|Tavares
Rock the Boat|The Hues Corporation
Fly Robin Fly|Silver Convention
You Make Me Feel (Mighty Real)|Sylvester
Last Night a D.J. Saved My Life|Indeep
Get Down Saturday Night|Oliver Cheatham
The Breaks|Kurtis Blow
Close the Door|Teddy Pendergrass
You'll Never Find Another Love Like Mine|Lou Rawls
If You Think You're Lonely Now|Bobby Womack
California Dreamin'|Bobby Womack
A Song for You|Donny Hathaway
Someday We'll All Be Free|Donny Hathaway
The Ghetto|Donny Hathaway
The Revolution Will Not Be Televised|Gil Scott-Heron
I'll Take Care of U|Gil Scott-Heron
Lovin' You|Minnie Riperton
Les Fleurs|Minnie Riperton
Baby, This Love I Have|Minnie Riperton
Let's Hear It for the Boy|Deniece Williams
Street Life|Randy Crawford
You Might Need Somebody|Randy Crawford
Just the Two of Us|Grover Washington, Jr.
In the Name of Love|Grover Washington, Jr.
Sweet Love|Anita Baker
No Ordinary Love|Sade
Kiss of Life|Sade
Is It a Crime|Sade
He Wasn't Man Enough|Toni Braxton
On & On|Erykah Badu
Didn't Cha Know|Erykah Badu
Orange Moon|Erykah Badu
Lady|D'Angelo
Brown Sugar|D'Angelo
Ascension (Don't Ever Wonder)|Maxwell
I Try|Macy Gray
Sweet Baby|Macy Gray
Video|India.Arie
Favorite Time Of Year|India.Arie
Wish I Didn't Miss You|Angie Stone
River|Leon Bridges
Coming Home|Leon Bridges
Cold Little Heart|Michael Kiwanuka
Hero|Michael Kiwanuka
Love & Hate|Michael Kiwanuka
Rolling|Michael Kiwanuka
Heart Don't Stand a Chance|Anderson .Paak
Fun, Fun, Fun|Pharrell Williams
I Like That|Janelle Monáe
Make Me Feel|Janelle Monáe
Yoga|Janelle Monáe
Something Keeps Calling|Raphael Saadiq
Get Involved|Raphael Saadiq
All of Me|John Legend
Crazy|Gnarls Barkley
If I Were Your Woman|Gladys Knight & The Pips
(Love Is Like A) Heat Wave|Martha Reeves & The Vandellas
Nowhere To Run|Martha Reeves & The Vandellas
Ooo Baby Baby|Smokey Robinson & The Miracles
My Guy|Mary Wells
War|Edwin Starr
Hold On, I'm Comin'|Sam & Dave
Soul Man|Sam & Dave
Green Onions|Booker T. & the M.G.'s
Knock on Wood|Eddie Floyd
Cry to Me|Solomon Burke
Everybody Needs Somebody to Love|Solomon Burke
(Your Love Keeps Lifting Me) Higher & Higher|Jackie Wilson
I Can't Stand the Rain|Ann Peebles
I'm Gonna Tear Your Playhouse Down|Ann Peebles
Drift Away|Dobie Gray
Dancing in the Moonlight|King Harvest
Low Rider|War
Why Can't We Be Friends|War
Everyday People|Sly & The Family Stone
Family Affair|Sly & The Family Stone
If You Want Me to Stay|Sly & The Family Stone
Thank You (Falettinme Be Mice Elf Agin)|Sly & The Family Stone
Cissy Strut|The Meters
Right Place Wrong Time|Dr. John
Rockit|Herbie Hancock
Watermelon Man|Herbie Hancock
Think (About It)|Lyn Collins
Everybody Loves The Sunshine|Roy Ayers
Young Hearts Run Free|Candi Staton
So Many Men, So Little Time|Miquel Brown
Follow Me|Amanda Lear
Back To Life (However Do You Want Me)|Soul II Soul
Keep On Movin'|Soul II Soul
Holding Back the Years|Simply Red
If You Don't Know Me by Now|Simply Red
Stars|Simply Red
Sunrise|Simply Red
All Around the World|Lisa Stansfield
The Real Thing|Lisa Stansfield
Someday (I'm Coming Back)|Lisa Stansfield
Feel so High|Des'ree
Kiss from a Rose|Seal
Crazy|Seal`},electro:{n:"Électro et dance",l:`Around the World|Daft Punk
Harder, Better, Faster, Stronger|Daft Punk
Da Funk|Daft Punk
Titanium|David Guetta
Love Is Gone|David Guetta
When Love Takes Over|David Guetta
Wake Me Up|Avicii
Levels|Avicii
Hey Brother|Avicii
Animals|Martin Garrix
D.A.N.C.E.|Justice
We Are Your Friends|Justice
Genesis|Justice
Insomnia|Faithless
Children|Robert Miles
Sandstorm|Darude
Freed from Desire|Gala
What Is Love|Haddaway
The Rhythm of the Night|Corona
Barbra Streisand|Duck Sauce
Satisfaction|Benny Benassi
World, Hold On|Bob Sinclar
Love Generation|Bob Sinclar
Call on Me|Eric Prydz
Pump Up the Jam|Technotronic
Smack My Bitch Up|The Prodigy
Firestarter|The Prodigy
Galvanize|The Chemical Brothers
Hey Boy Hey Girl|The Chemical Brothers
Praise You|Fatboy Slim
Right Here, Right Now|Fatboy Slim
Porcelain|Moby
Natural Blues|Moby
La Ritournelle|Sébastien Tellier
Sexy Boy|Air
Oxygène, Pt. 4|Jean-Michel Jarre
Midnight City|M83
Nightcall|Kavinsky
Sun Is Shining|Bob Marley
Prayer in C|Lilly Wood & The Prick
Waves|Mr. Probz
Firestone|Kygo
Faded|Alan Walker
Clarity|Zedd
Don't You Worry Child|Swedish House Mafia
One|Swedish House Mafia
Summer|Calvin Harris
Feel So Close|Calvin Harris
Latch|Disclosure
Losing It|FISHER
Cola|CamelPhat
Head & Heart|Joel Corry
Adagio for Strings|Tiësto
The Business|Tiësto
9 PM (Till I Come)|ATB
Better Off Alone|Alice Deejay
Flat Beat|Mr. Oizo
Lady|Modjo
Starlight|The Supermen Lovers
Voyage voyage|Desireless
Popcorn|Hot Butter
Everybody's Free|Rozalla
Scatman|Scatman John
Memories|David Guetta
Gone Gone Gone|David Guetta
My Only Vice|Justice
Neverender|Justice
The Nights|Avicii
Waiting For Love|Avicii
This Is What You Came For|Calvin Harris
Outside|Calvin Harris
I Need Your Love|Calvin Harris
In the Name of Love|Martin Garrix
This Dream Of You|Martin Garrix
Scared to Be Lonely|Martin Garrix
Moth To A Flame|Swedish House Mafia
Happiness Is So Sad|Swedish House Mafia
Save The World|Swedish House Mafia
Hot In It|Tiësto
Ritual|Tiësto
Red Lights|Tiësto
Rock This Party (Everybody Dance Now)|Bob Sinclar
Do It Right|Martin Solveig
All Stars|Martin Solveig
Juliet & Romeo|Martin Solveig
Intoxicated|Martin Solveig
Feeling for You|Cassius
Toop Toop|Cassius
Brass Band|Etienne de Crécy
Am I Wrong|Etienne de Crécy
You|Etienne de Crécy
The Man With The Red Face|Laurent Garnier
Playground Love|Air
Extreme Ways|Moby
Breathe|The Prodigy
Omen|The Prodigy
Go|The Chemical Brothers
Piku|The Chemical Brothers
God Is a DJ|Faithless
Born Slippy (Nuxx)|Underworld
Dark And Long|Underworld
Where's Your Head At|Basement Jaxx
The Riddle|Gigi D'Agostino
Cinema|Benny Benassi
We Are Mirage|Eric Prydz
Pjanoo|Eric Prydz
Opus|Eric Prydz
Proper Education|Eric Prydz
Escape|Deadmau5
Science|Deadmau5
Make It Bun Dem|Skrillex
Bangarang|Skrillex
First of the Year (Equinox)|Skrillex
Heartbroken|Diplo
Would U Still Love Me|Diplo
Know U Don't|Diplo
Let Me Love You|DJ Snake
Turn Down for What|DJ Snake
Loco Contigo|DJ Snake
You Know You Like It|DJ Snake
Stole the Show|Kygo
Higher Love|Kygo
Alone|Alan Walker
The Spectre|Alan Walker
Darkside|Alan Walker
Lily|Alan Walker
I Want You To Know|ZEDD
365|ZEDD
Roses|The Chainsmokers
Don't Let Me Down|The Chainsmokers
The Middle|The Chainsmokers
Miles On It|Marshmello
One Thing Right|Marshmello
Silence|Marshmello
El Merengue|Marshmello
Sugar|Robin Schulz
Speechless|Robin Schulz
Eines Tages|Robin Schulz
In Your Eyes|Robin Schulz
Where Are You Now|Lost Frequencies
Are You With Me|Lost Frequencies
Reality|Lost Frequencies
Black Friday (pretty like the sun)|Lost Frequencies
Four To The Floor|Ofenbach
Set Me Free (Hangin' On)|Ofenbach
Overdrive|Ofenbach
Be Mine|Ofenbach
This Girl|Kungs
Get Away|Kungs
All Night Long|Kungs
Goodbye|Feder
Loto|Feder
Lordly|Feder
Call Me Papi|Feder
early breeze|Petit Biscuit
Sunset Lover|Petit Biscuit
Alone|Petit Biscuit
Odd Look|Kavinsky
Outro|M83
Wait|M83
Solitude|M83
Lost in the Fire|Gesaffelstein
Opr|Gesaffelstein
Aleph|Gesaffelstein
Poison Lips|Vitalic
My Friend Dario|Vitalic
Stamina|Vitalic
Poney Part 1|Vitalic
Victory Lap|Fred again..
Marea (we've lost dancing)|Fred again..
Lights Burn Dimmer|Fred again..
Staring At The Sun|Fisher
Atmosphere|Fisher
Favour|Fisher
Starry Night|Peggy Gou
Paradise|Meduza
Piece of Your Love|Meduza
Tell It To My Heart|Meduza
Bad Memories|Meduza
Cosmic Stardust Disco|Purple Disco Machine
Substitution|Purple Disco Machine
Hypnotized|Purple Disco Machine
Something On My Mind|Purple Disco Machine
U Remind Me|Joel Corry
Out out|Joel Corry
BED|Joel Corry
White Noise|Disclosure
Magnets|Disclosure
Help Me Lose My Mind|Disclosure
Never Be Like You|Flume
Drop The Game|Flume
The Difference|Flume
Jubel|Klingande
Pumped Up|Klingande
Hide Away|Synapson
All in You|Synapson
Djon maya maï|Synapson
Fireball|Synapson
Fade Out Lines|The Avener
Porque Te Vas|The Avener
Porto|Worakls
Rome Is Burning|Worakls
Salzburg|Worakls
Entrudo|Worakls
Diamond Veins|French 79
Lovin' Feeling|French 79
Colors Collide|French 79
Love Among the Sailors|French 79
The Model|Kraftwerk
The Robots|Kraftwerk
Équinoxe, Pt. 5|Jean-Michel Jarre
Here She Comes Again|Röyksopp
Eple|Röyksopp
All Night|Parov Stelar
Booty Swing|Parov Stelar
Step Two|Parov Stelar
Black Lilies|Parov Stelar
Down The Road|C2C
Happy|C2C
Delta|C2C
The Cell|C2C
Trans Boulogne Express|Birdy Nam Nam
Abbesses|Birdy Nam Nam
Que Sera|Wax Tailor
Ungodly Fruit|Wax Tailor
Seize The Day|Wax Tailor
This Train|Wax Tailor
Baby I'm Yours|Breakbot
Je t'aime encore|Yelle
Move Your Body|Eiffel 65
We Like To Party! (The Vengabus)|Vengaboys
Up & Down|Vengaboys
Mr. Vain|Culture Beat
Be My Lover|La Bouche
Sweet Dreams|La Bouche
Get Up (Before The Night Is Over)|Technotronic
The Logical Song|Scooter
Heart Attack|Scooter
Nessaja|Scooter
9Pm (Till I Come)|ATB
Your Love (9PM)|ATB
Hold You|ATB
Ecstasy|ATB
Azure|Paul Kalkbrenner
Sky and Sand|Paul Kalkbrenner
Time To Dance|Paul Kalkbrenner
No Money|Galantis
Runaway (U & I)|Galantis
Heartbreak Anthem|Galantis
Peanut Butter Jelly|Galantis
Rather Be|Clean Bandit
Symphony|Clean Bandit
Rockabye|Clean Bandit
Solo|Clean Bandit
Dracula|Tame Impala
The Less I Know The Better|Tame Impala
Anthropology|Vladimir Cauchemar
Bellatores|Vladimir Cauchemar
Aulos|Vladimir Cauchemar
EYES|The Blaze
Territory|The Blaze
DUST|The Blaze
Take Me Home|Armin van Buuren
Play With The Voice|Armin van Buuren
For An Angel|Paul van Dyk
Heroes (we could be)|Alesso
Fight For Love|Alesso
Awake Tonight|Afrojack
Adrenaline|Afrojack
Azukita|Steve Aoki
Just Hold On|Steve Aoki
Thank You (Not So Bad)|Dimitri Vegas & Like Mike
Tremor|Dimitri Vegas & Like Mike
Rock My Body|R3HAB
Believe (Shooting Stars)|R3HAB
Cutting Shapes|Don Diablo
Gecko (Overdrive)|Oliver Heldens
Need That Love|Sam Feldt
Show Me Love|Sam Feldt
Bring It Back|Lucas & Steve
Perfect Strangers|Jonas Blue
Edge of Desire|Jonas Blue
Came Here for Love|Sigala
You Don't Know Me|Jax Jones
All Day And Night|Jax Jones
Find Me|Sigma
Send Shots|Rudimental
All I Know|Rudimental
Ocean Drive|Duke Dumont
Need U (100%)|Duke Dumont
Only Love|Gorgon City
Everything Started Changing|Gorgon City
I Wanna Feel|SecondCity
Turn Me On|Riton
Rinse & Repeat|Riton
Sex|Cheat Codes
Last Song We Danced To|Cheat Codes
It's Not Right But It's Okay|Felix Jaehn
Call It Love|Felix Jaehn
The Ocean|Mike Perry
Stay Young|Mike Perry
Hear Me Now|Alok
Breaking Me|Topic
Chain My Heart|Topic
Do It To It|Acraze
Believe|Acraze
Ride It|Regard
You|Regard
Be Mine|James Hype
Where You Are|John Summit
Danger danger|Dom Dolla
Make You Fight|Chris Lake
Mi Amor|Artbat
Take You There|Artbat
Gas|Bicep
Glue|Bicep
Cirrus|Bonobo
Avril 14th|Aphex Twin
Xtal|Aphex Twin
Angel|Massive Attack
Teardrop|Massive Attack
Glory Box|Portishead
Roads|Portishead
Rome Wasn't Built in a Day|Morcheeba
In The Waiting Line|Zero 7
Show Me Love|Robin S
Ride on Time|Black Box
Everybody Everybody|Black Box
Another Night|Real McCoy
Run Away|Real McCoy
Think About the Way|Ice MC
It's a Rainy Day|Ice MC
Uh La La La|Alexia
Let the Dream Come True|DJ BoBo
Everybody|DJ BoBo
More And More|Captain Hollywood Project
I Like to Move It|Reel 2 Real
Ecuador|Sash!
Adelante|Sash!
Kernkraft 400|Zombie Nation
Castles In The Sky|Ian Van Dahl
Something|Lasgo
Alone|Lasgo
Everytime We Touch|Cascada
Evacuate The Dancefloor|Cascada
All I Ever Wanted|Basshunter
DotA|Basshunter
Cry for You|September
Cola Song|INNA
Amazing|INNA
Mr. Saxobeat|Alexandra Stan
Get Back (ASAP)|Alexandra Stan
Stereo Love|Edward Maya
We No Speak Americano|Yolanda Be Cool
I Want Your Soul|Armand van Helden
U Don't Know Me|Armand van Helden
Feelings|Junior Jack
Lucky Star|Superfunk
Palladium|Alan Braxe
You Are My High|Demon
Disco Science|Mirwais
Naïve Song|Mirwais
Sacré français|Dimitri From Paris
Sure Thing|St Germain
Pont des Arts|St Germain
Get Up|Joris Delacroix
Ani Kuni|Polo & Pan
Nanã|Polo & Pan
Agitations tropicales|L'Impératrice
Vanille fraise|L'Impératrice
The Sun|Myd
Loverini|Myd
Le temps est bon|Bon Entendeur
L'amour, l'amour, l'amour|Bon Entendeur
Aloha|Møme
Playground|Møme
Ego|Willy William
Ratata|Willy William
Gold|Antoine Clamaran
No Stress|Laurent Wolf
The World Is Mine|Joachim Garraud
Rise Up|Yves Larock
Feel It|The Tamperer
Make Luv|Room 5
Groovejet (If This Ain't Love)|Spiller
Go Again|Roger Sanchez
Hit My Heart|Benassi Bros.
Loneliness|Tomcraft
Offshore|Chicane
Saltwater|Chicane
Halcyon + on + on|Orbital
Blind Faith|Chase & Status
Baddadan|Chase & Status
Bonfire|Knife Party
Freaks|Timmy Trumpet
Make Me Dream|Showtek
Booyah|Showtek
Axel F (Take It To The Floor)|W&W
Bonfire|KSHMR
More Than A Feeling|KSHMR
One Day (Vandaag)|Bakermat
Baby|Bakermat
Stolen Dance|Milky Chance
Jamaican (Bam Bam)|HUGEL
H.o.u.s.e|HUGEL
Breathing|Ben Böhmer
Innerbloom|RÜFÜS DU SOL
You Were Right|RÜFÜS DU SOL
A Moment Apart|ODESZA
The Last Goodbye|ODESZA
World Away|Gryffin
On Your Mind|Kaskade`},latino:{n:"Latino et soleil",l:`Despacito|Luis Fonsi
Gasolina|Daddy Yankee
Limbo|Daddy Yankee
Dura|Daddy Yankee
Con Calma|Daddy Yankee
Danza Kuduro|Don Omar
Bailando|Enrique Iglesias
Hips Don't Lie|Shakira
Waka Waka|Shakira
La Tortura|Shakira
Suerte|Shakira
La Bicicleta|Carlos Vives
Obsesión|Aventura
Propuesta Indecente|Romeo Santos
Mi Gente|J Balvin
Vivir Mi Vida|Marc Anthony
Oye Como Va|Santana
Maria Maria|Santana
María|Ricky Martin
La Mordidita|Ricky Martin
Tití Me Preguntó|Bad Bunny
Dákiti|Bad Bunny
MONACO|Bad Bunny
DtMF|Bad Bunny
Provenza|KAROL G
Tusa|KAROL G
DESPECHÁ|ROSALÍA
Malamente|ROSALÍA
Bzrp Music Sessions, Vol. 53|Bizarrap
Quevedo: Bzrp Music Sessions, Vol. 52|Bizarrap
La Camisa Negra|Juanes
Me gustas tú|Manu Chao
Clandestino|Manu Chao
Desaparecido|Manu Chao
Bamboleo|Gipsy Kings
Djobi Djoba|Gipsy Kings
Volare|Gipsy Kings
Macarena|Los del Río
Aserejé|Las Ketchup|The Ketchup Song
Chan Chan|Buena Vista Social Club
La Bamba|Los Lobos
Lambada|Kaoma
Ai Se Eu Te Pego|Michel Teló
Mas que nada|Sérgio Mendes
Garota de Ipanema|João Gilberto
Conga|Miami Sound Machine
La Vida Es Un Carnaval|Celia Cruz
Quimbara|Celia Cruz
Pedro Navaja|Rubén Blades
El Cantante|Héctor Lavoe
Felices los 4|Maluma
Hawái|Maluma
Calma|Pedro Capó
Eva María|Fórmula V
Porque te vas|Jeanette
Eres tú|Mocedades
Bailar pegados|Sergio Dalma
Zouk la sé sèl médikaman nou ni|Kassav'
Sweet Mother|Prince Nico Mbarga
Is This Love|Bob Marley
Could You Be Loved|Bob Marley
Three Little Birds|Bob Marley
Mr. Boombastic|Shaggy|Boombastic
It Wasn't Me|Shaggy
Temperature|Sean Paul
She Wolf|Shakira
El Perdón|Enrique Iglesias
I Like It|Enrique Iglesias
Subeme la radio|Enrique Iglesias
No Me Doy Por Vencido|Luis Fonsi
Imposible|Luis Fonsi
Aqui Estoy Yo|Luis Fonsi
Rompe|Daddy Yankee
Lo Que Pasó, Pasó|Daddy Yankee
Dile|Don Omar
Salió El Sol|Don Omar
Bandoleros|Don Omar
Taboo|Don Omar
EoO|Bad Bunny
NUEVAYoL|Bad Bunny
BAILE INoLVIDABLE|Bad Bunny
La canción|J Balvin
Si Tu Novio Te Deja Sola|J Balvin
Azul|J Balvin
AGUA|Maluma
Según Quién|Maluma
Borro Cassette|Maluma
Si Antes Te Hubiera Conocido|KAROL G
TQG|KAROL G
Matadora|KAROL G
Dile Que Tu Me Quieres|Ozuna
Una Locura|Ozuna
Tú Foto|Ozuna
Malas Ideas|Ozuna
Qué Pasaría...|Rauw Alejandro
Todo De Ti|Rauw Alejandro
La Perla|ROSALÍA
BESO|ROSALÍA
Berghain|ROSALÍA
Ella Y Yo|Aventura
Volví|Aventura
Un Beso|Aventura
Imitadora|Romeo Santos
Dardos|Romeo Santos
Eres Mía|Romeo Santos
Flor Pálida|Marc Anthony
Ahora Quien|Marc Anthony
Tu Amor Me Hace Bien|Marc Anthony
Robarte un Beso|Carlos Vives
Canción Bonita|Carlos Vives
Es Por Ti|Juanes
A Dios Le Pido|Juanes
Nada Valgo Sin Tu Amor|Juanes
Oye Mi Amor|Maná
Mariposa Traicionera|Maná
Clavado en Un Bar|Maná
En El Muelle de San Blas|Maná
Bongo Bong|Manu Chao
Je ne t'aime plus|Manu Chao
La Negra Tiene Tumbao|Celia Cruz
Rie y Llora|Celia Cruz
Mil Años|Gipsy Kings
Vicenta|Buena Vista Social Club
Dos Gardenias|Buena Vista Social Club
Lágrimas Negras|Buena Vista Social Club
Guajira guantanamera|Compay Segundo
Chan chan|Compay Segundo
Black Magic Woman|Santana
Don't Wanna Lose You|Gloria Estefan
Timber|Pitbull
Give Me Everything|Pitbull
Fireball|Pitbull
Rakata|Wisin & Yandel
Noche De Sexo|Wisin & Yandel
Me Estas Tentando|Wisin & Yandel
Pam Pam|Wisin & Yandel
X|Nicky Jam
El Amante|Nicky Jam
En La Cama|Nicky Jam
Pepas|Farruko
Yapaque|Farruko
Cositas Que Haciamos|Farruko
Passion Whine|Farruko
Pareja Del Año|Sebastian Yatra
Tacones Rojos|Sebastian Yatra
Vagabundo|Sebastian Yatra
SUTRA|Sebastian Yatra
BEBÉ|Camilo
La Mitad|Camilo
El Mismo Aire|Camilo
Alaska|Camilo
LUNA|Feid
Romansexx del Ruido|Feid
La graciosa|Quevedo
Columbia|Quevedo
Vista al mar|Quevedo
Te Imagino|Myke Towers
Carita feliz|Myke Towers
LALA|Myke Towers
Tremendo Desastre|Myke Towers
Downtown|Anitta
Envolver|Anitta
Touch & Go|Anitta
Fugidinha|Michel Teló
Bala Alojada|Gusttavo Lima
Balada|Gusttavo Lima
Cep Novo|Gusttavo Lima
Mala dos Porta-Mala|Gusttavo Lima
Magalenha|Sergio Mendes
Desafinado|Antônio Carlos Jobim
Wave|Antônio Carlos Jobim
Aos Pés da Cruz|Gilberto Gil
Toda Menina Baiana|Gilberto Gil
Milagre|Gilberto Gil
Ive Brussell|Jorge Ben Jor
Mas, Que Nada!|Jorge Ben Jor
Chove Chuva|Jorge Ben Jor
Amiga da Minha Mulher|Seu Jorge
Felicidade|Seu Jorge
Burguesinha|Seu Jorge
Could You Be Loved|Bob Marley & The Wailers
Is This Love|Bob Marley & The Wailers
Three Little Birds|Bob Marley & The Wailers
Jamming|Bob Marley & The Wailers
Angel|Shaggy
Boombastic|Shaggy
Hey Sexy Lady|Shaggy
Get Busy|Sean Paul
No Lie|Sean Paul
Like Glue|Sean Paul
Bad Boys|Inner Circle
Sweat (A La La La La Long)|Inner Circle
Games People Play|Inner Circle
Red Red Wine|UB40
(I Can't Help) Falling In Love With You|UB40
Kingston Town|UB40
Reggae Night|Jimmy Cliff
You Can Get It If You Really Want|Jimmy Cliff
Legalize It|Peter Tosh
Johnny B. Goode|Peter Tosh
Reggae Mylitis|Peter Tosh
Sove lanmou|Zouk Machine
Ou Lé|Kassav'
Syé Bwa|Kassav'
A.I.E (A Moun'La)|La Compagnie Créole
Ça fait rire les oiseaux|La Compagnie Créole
Le bal masqué|La Compagnie Créole
Fruit de la passion|Francky Vincent
Vas y Francky c'est Bon|Francky Vincent
Le tourment d'amour|Francky Vincent
Ils veulent nous faire peur|Tiken Jah Fakoly
Human Race|Alpha Blondy
Brigadier Sabari|Alpha Blondy
Ya Rayah|Rachid Taha
Minouche|Rachid Taha
C'est la vie|Khaled
El Arbi|Khaled
Halili|Cheb Mami
El Mismo Sol|Alvaro Soler
La Cintura|Alvaro Soler
Volar|Alvaro Soler
Shower|Becky G
Mamiii|Becky G
Mayores|Becky G
Chanel|Becky G
Sin Sentimientos|Grupo Niche
Una Aventura|Grupo Niche
Cali Pachanguero|Grupo Niche
Busca Por Dentro|Grupo Niche
Lloraras|Oscar D'León
Detalles|Oscar D'León
Oh Qué Será?|Willie Colón
El Gran Varón|Willie Colón
Talento De Televisión|Willie Colón
Idilio|Willie Colón
Suavemente|Elvis Crespo
Tatuaje|Elvis Crespo
Burbujas de Amor|Juan Luis Guerra
Bachata En Fukuoka|Juan Luis Guerra
El Niágara en Bicicleta|Juan Luis Guerra
Las Avispas|Juan Luis Guerra
Ram Pam Pam|NATTI NATASHA
Mayor Que Usted|NATTI NATASHA
Tu Loca|NATTI NATASHA
Mala Vida|Mano Negra
Pas assez de toi|Mano Negra
Senor Matanza|Mano Negra
No Me Enseñaste|Thalia
No Me Acuerdo|Thalia
Desde Esa Noche|Thalia
Corazón Sin Cara|Prince Royce
Rechazame|Prince Royce
El Amor Que Perdimos|Prince Royce
Darte un Beso|Prince Royce
Ni Una Sola Palabra|Paulina Rubio
El Ultimo Adios|Paulina Rubio
Con la Misma Piedra|Julio Iglesias
Hasta Que Me Olvides|Luis Miguel
A Un Paso De La Luna|Ana Mena
Periódico De Ayer|Héctor Lavoe
Amor y Control|Rubén Blades
En Barranquilla Me Quedo|Joe Arroyo
La rebelion|Joe Arroyo
La noche|Joe Arroyo
We Belong Together|Ritchie Valens
Come On, Let's Go|Ritchie Valens
Israelites|Desmond Dekker
True To Myself|Ziggy Marley
Welcome To Jamrock|Damian Marley
Road To Zion|Damian Marley
Medication|Damian Marley
Night Nurse|Gregory Isaacs
Cool Down The Pace|Gregory Isaacs
1865 (96º In The Shade)|Third World
Electric Avenue|Eddy Grant
Gimme Hope Jo'anna|Eddy Grant
Baby, I Love Your Way|Big Mountain
World A Music|Ini Kamoze
Mr. Loverman|Shabba Ranks
Murder She Wrote|Chaka Demus & Pliers
Bam Bam|Chaka Demus & Pliers
Hills And Valleys|Buju Banton
No Letting Go|Wayne Wonder
Turn Me On|Kevin Lyttle
Summer Time|Vybz Kartel
Silence|Popcaan
Rasta Love|Protoje
Rude|Magic!
No Way No|Magic!
You and Me|SOJA
Je sais pas jouer|Pierpoljak
Faut pas me prendre pour un âne|Raggasonic
Hotel Room|Lord Kossity
You and me|Admiral T
Flamme|Slaï
Je t'emmène au loin|Slaï
Wèp|Jocelyne Béroard
Kay-Manman|Jocelyne Béroard
Ki Jan Ke Fe|Patrick Saint-Eloi
West Indies|Patrick Saint-Eloi
J'ai déposé les clés|Jocelyne Labylle
Elles demandent|Medhy Custos
Ancrée à ton port|Fanny J
Okay|Fanny J
Que toi|Fanny J
Alone|Burna Boy
Last Last|Burna Boy
Essence|Wizkid
B4 B4|DaVido
With You|DaVido
What You Need|Tems
Me & U|Tems
Free Mind|Tems
Velvet|Rema
Rush|Ayra Starr
Heaven Baby|Ayra Starr
Who's Dat Girl|Ayra Starr
love nwantiti (ah ah ah)|CKay
emiliana|CKay
BODY (danz)|CKay
Delirium|Fally Ipupa
Sabali|Amadou & Mariam
Senegal Fast Food|Amadou & Mariam
Je pense à toi|Amadou & Mariam
Soul Makossa|Manu Dibango
Sodade|Cesária Evora
Petit pays|Cesária Evora
Sbaart Ou Tal Adabi|Cheb Hasni
Latebkiche|Cheb Hasni
Ghir Enta|Souad Massi
Water|Tyla
Chanel|Tyla
Push 2 start|Tyla
Qusad Einy|Amr Diab
Nour El Ein|Amr Diab
Tamally Maak|Amr Diab
Amigos Con Derechos|Reik
Me Niego|Reik
Ya Me Enteré|Reik
Reggaetón Lento (Bailemos)|CNCO
Hey DJ|CNCO
Pa' Olvidarme De Ella|Piso 21
Te Vi|Piso 21
Me Mata|Morat
Cuando Nadie Ve|Morat
Colgando en tus manos (con Marta Sánchez)|Carlos Baute
¡Corre!|Jesse & Joy
Dueles|Jesse & Joy
Dígale|David Bisbal
Aunque no te pueda ver|Álex Ubago
Sin miedo a nada|Álex Ubago
Rosas|La Oreja de Van Gogh
La Playa|La Oreja de Van Gogh
Jueves|La Oreja de Van Gogh
Amiga mía|Alejandro Sanz
El vino de tu boca|Alejandro Sanz
Corazón partío|Alejandro Sanz
Destino o casualidad|Melendi
Un violinista en tu tejado|Melendi
Tu jardín con enanitos|Melendi
Morena mía|Miguel Bosé
Si tú no vuelves|Miguel Bosé
Black Is Black|Los Bravos
Bailando Bachata|Chayanne
No Podrás|Cristian Castro
Azul|Cristian Castro
Por Amarte Así|Cristian Castro
Secreto De Amor|Joan Sebastian
Tatuajes|Joan Sebastian
Amor Prohibido|Selena
Si Una Vez|Selena
un x100to|Grupo Frontera
El amor de su vida|Grupo Frontera
Suzuki|Fuerza Regida
Marlboro Rojo|Fuerza Regida
Coqueta|Fuerza Regida
Me Rehúso|Danny Ocean
Imagínate|Danny Ocean
Dembow|Danny Ocean
La Bachata|Manuel Turizo
De lunes a lunes|Manuel Turizo
La Nota|Manuel Turizo
Neblina|Anuel AA
Pa' Que La Pases Bien|Arcangel
La Jumpa|Arcangel
Tu No Vive Asi|Arcangel
Yo Voy|Zion & Lennox
La player (Bandolera)|Zion & Lennox
Otra Vez|Zion & Lennox
Fanática Sensual|Plan B
Ley Seca|JHAYCO
Passoa|JHAYCO
Quiero Bailar|Ivy Queen
Pa' Que Retozen|Tego Calderón
Al Natural|Tego Calderón
Atrévete-Te-Te|Calle 13
Muerte En Hawaii|Calle 13
Miénteme|TINI
La Loto|TINI
Consejo de Amor|TINI
Malportada|Nathy Peluso
Tú Me Dejaste De Querer|C. Tangana
Demasiadas Mujeres|C. Tangana
Mala Mujer|C. Tangana
Superestrella|Aitana
6 de febrero|Aitana
La Niña de la Escuela|Lola Indigo
La reina|Lola Indigo
Una bachata|Lola Indigo
Loco Enamorado|Abraham Mateo
Macetando|Ivete Sangalo
Sozinho|Caetano Veloso
Fé|Caetano Veloso
Você É Linda|Caetano Veloso
Coração Vagabundo|Gal Costa
Que Pena (Ele Já Não Gosta Mais De Mim)|Gal Costa
Azul|Gal Costa
Águas De Março|Elis Regina
Madalena|Elis Regina
Feliz, Alegre e Forte|Marisa Monte
Beija Eu|Marisa Monte
Não Vá Embora|Marisa Monte
O Descobridor Dos Sete Mares|Tim Maia
Que Beleza|Tim Maia
Azul Da Cor Do Mar|Tim Maia
Aliança|Tribalistas
Passe Em Casa|Tribalistas
Velha Infância|Tribalistas
Telefone|Luísa Sonza
Volta logo|Pabllo Vittar
Amor de Que|Pabllo Vittar
Leave The World Behind|Axwell`},series:{n:"Séries télé",film:["série","De quelle série vient cette musique ?"],l:`Game of Thrones|Ramin Djawadi|Main Title
Westworld|Ramin Djawadi|Main Title Theme - Westworld
Stranger Things|Kyle Dixon & Michael Stein|Stranger Things
Stranger Things|Kate Bush|Running Up That Hill
Friends|The Rembrandts|I'll Be There for You
Peaky Blinders|Nick Cave & The Bad Seeds|Red Right Hand
La Casa de Papel|Cecilia Krull|My Life Is Going On
The Walking Dead|L'Orchestra Cinematique|The Walking Dead Theme
Mercredi|Danny Elfman|Wednesday Main Titles
X-Files|Mark Snow|The X-Files
Twin Peaks|Angelo Badalamenti|Twin Peaks Theme
Dr House|Massive Attack|Teardrop
Les Experts|The Who|Who Are You
Les Experts : Miami|The Who|Won't Get Fooled Again
The Big Bang Theory|Barenaked Ladies|Big Bang Theory Theme
Malcolm|They Might Be Giants|Boss of Me
Les Soprano|Alabama 3|Woke Up This Morning
Dexter|Rolfe Kent|Dexter Main Title
Squid Game|Jung Jae Il|Way Back Then
Succession|Nicholas Britell|Succession
The White Lotus|Cristobal Tapia De Veer|Aloha!
Newport Beach|Phantom Planet|California
Smallville|Remy Zero|Save Me
Charmed|TV Sounds Unlimited|How Soon Is Now?
Dawson|Paula Cole|I Don't Want to Wait
Le Prince de Bel-Air|DJ Jazzy Jeff & The Fresh Prince|The Fresh Prince of Bel-Air
Mission : Impossible|Lalo Schifrin|Mission: Impossible
Mannix|Lalo Schifrin|Mannix
Deux flics à Miami|Jan Hammer|Miami Vice Theme
Magnum|London Music Works|Theme (From "Magnum P.I.")
L'Agence tous risques|Mike Post|The A-Team
K 2000|Stu Phillips|Knight Rider
La Petite Maison dans la prairie|David Rose|Little House On The Prairie
Dallas|TV Theme Kings|Dallas Theme
Hawaï police d'État|The Ventures|Hawaii Five-O
Ally McBeal|Vonda Shepard|Searchin' My Soul
Orange Is the New Black|Regina Spektor|You've Got Time
Narcos|Rodrigo Amarante|Tuyo
True Detective|The Handsome Family|Far From Any Road
Vikings|Fever Ray|If I Had a Heart
The Mandalorian|Ludwig Göransson|The Mandalorian
Downton Abbey|John Lunn|Downton Abbey
Sherlock|David Arnold|Opening Titles
Doctor Who|Murray Gold|Doctor Who Theme
Scrubs|Lazlo Bane|Superman
The Last of Us|Gustavo Santaolalla|The Last of Us
Hélène et les garçons|Hélène|Pour l'amour d'un garçon
The Witcher|Sonya Belousova|Toss A Coin To Your Witcher
Alerte à Malibu|Jimi Jamison|I'm Always Here
Stranger Things|Metallica|Master of Puppets
Mercredi|The Cramps|Goo Goo Muck
La Famille Addams|Vic Mizzy|The Addams Family Theme
Breaking Bad|Dave Porter|Breaking Bad Main Title Theme
Breaking Bad|Badfinger|Baby Blue
Better Call Saul|Little Barrie|Better Call Saul Main Title Theme
Prison Break|Faf Larage|Pas le temps
House of the Dragon|Ramin Djawadi|The Prince That Was Promised
Chernobyl|Hildur Guðnadóttir|Bridge of Death
Dark|Apparat|Goodbye
The Crown|Hans Zimmer|The Crown Main Title
Bridgerton|Vitamin String Quartet|thank u, next
Bridgerton|Kris Bowers|We Could Form an Attachment
Mad Men|RJD2|A Beautiful Mine
The Wire|Tom Waits|Way Down in the Hole
Boardwalk Empire|The Brian Jonestown Massacre|Straight Up and Down
Six Feet Under|Sia|Breathe Me
True Blood|Jace Everett|Bad Things
Vampire Diaries|The Fray|Never Say Never
Sons of Anarchy|Curtis Stigers|This Life
Grey's Anatomy|Snow Patrol|Chasing Cars
Grey's Anatomy|The Fray|How to Save a Life
Desperate Housewives|Danny Elfman|Desperate Housewives
Gilmore Girls|Carole King|Where You Lead
Les Frères Scott|Gavin DeGraw|I Don't Want to Be
Veronica Mars|The Dandy Warhols|We Used to Be Friends
Gossip Girl|The Pierces|Secret
Euphoria|Labrinth|Forever
Euphoria|Labrinth|Still Don't Know My Name
Euphoria|Labrinth|All for Us
Supernatural|Kansas|Carry On Wayward Son
Suits|Ima Robot|Greenback Boogie
How I Met Your Mother|The Solids|Hey Beautiful
Glee|Glee Cast|Don't Stop Believin'
Cheers|Gary Portnoy|Where Everybody Knows Your Name
Une nounou d'enfer|Ann Hampton Callaway|The Nanny Named Fran
Happy Days|Pratt & McClain|Happy Days
Ma sorcière bien-aimée|Peggy Lee|Bewitched
Batman|Neal Hefti|Batman Theme
Chapeau melon et bottes de cuir|Laurie Johnson|The Avengers
Star Trek|Alexander Courage|Theme from Star Trek
Cosmos 1999|Barry Gray|Space: 1999
Starsky et Hutch|Tom Scott|Gotcha
Starsky et Hutch|Lionel Leroy|Starsky et Hutch
Wonder Woman|Charles Fox|Wonder Woman
New York, police judiciaire|Mike Post|Law & Order
Hill Street Blues|Mike Post|Hill Street Blues
Beverly Hills 90210|John Davis|Beverly Hills 90210
Parker Lewis ne perd jamais|Dennis McCarthy|Parker Lewis
Les Feux de l'amour|Barry De Vorzon|Nadia's Theme
Lost|Michael Giacchino|Life and Death
Fringe|J.J. Abrams|Fringe
Luther|Massive Attack|Paradise Circus
Misfits|The Rapture|Echoes
Ted Lasso|Marcus Mumford|Ted Lasso Theme
Seinfeld|Jonathan Wolff|Seinfeld
Daredevil|John Paesano|Main Title
Loki|Natalie Holt|TVA
Severance|Theodore Shapiro|Main Titles
Yellowstone|Brian Tyler|Yellowstone Theme
Outlander|Bear McCreary|The Skye Boat Song
Black Sails|Bear McCreary|Theme from Black Sails
Battlestar Galactica|Bear McCreary|All Along the Watchtower
The Handmaid's Tale|Lesley Gore|You Don't Own Me
American Horror Story|Cesar Davila-Irizarry|American Horror Story Theme
Penny Dreadful|Abel Korzeniowski|Demimonde
The Leftovers|Max Richter|Dona Nobis Pacem
The Leftovers|Iris DeMent|Let the Mystery Be
Fallout|The Ink Spots|I Don't Want to Set the World on Fire
Big Little Lies|Michael Kiwanuka|Cold Little Heart
Derry Girls|The Cranberries|Dreams
Heartstopper|Baby Queen|Colours of You
Hannah Montana|Hannah Montana|The Best of Both Worlds
Soy Luna|Elenco de Soy Luna|Alas
iCarly|Miranda Cosgrove|Leave It All to Me
Les Revenants|Mogwai|Hungry Face
Kaamelott|Alexandre Astier|Kaamelott
Lupin|Mathieu Lamboley|Arsène
Lupin III|Yuji Ohno|Theme from Lupin III
Arsène Lupin|Jacques Dutronc|Gentleman cambrioleur
Thierry la Fronde|Jacques Loussier|Thierry la Fronde
Les Musclés|Les Musclés|La fête au village
Premiers baisers|Emmanuelle|Premier baiser
La croisière s'amuse|Jack Jones|Love Boat
Commissaire Moulin|François de Roubaix|Commissaire Moulin
Les Années coup de cœur|Joe Cocker|With a Little Help from My Friends
Violetta|Violetta|En mi mundo
Victorious|Victorious Cast|Make It Shine
Stranger Things|Limahl|Never Ending Story
Stranger Things|The Clash|Should I Stay or Should I Go
Newport Beach|Imogen Heap|Hide and Seek
Newport Beach|Jeff Buckley|Hallelujah
La Casa de Papel|Manu Pilas|Bella ciao
Les Experts : Manhattan|The Who|Baba O'Riley
Weeds|Malvina Reynolds|Little Boxes
Entourage|Jane's Addiction|Superhero
Shameless|The High Strung|The Luck You Got
Teen Wolf|Dino Meneghin|Teen Wolf Main Title
Riverdale|Riverdale Cast|Milkshake
13 Reasons Why|Lord Huron|The Night We Met
L'Été où je suis devenue jolie|Taylor Swift|This Love
Emily in Paris|Ashley Park|Mon soleil
Validé|Hatik|Angela
Cold Case|E.S. Posthumus|Nara`},jeuxvideo:{n:"Jeux vidéo",film:["jeu vidéo","De quel jeu vidéo vient cette musique ?"],l:`The Last of Us|Gustavo Santaolalla|The Last of Us
Minecraft|C418|Sweden
Halo|Martin O'Donnell|Halo
Skyrim|Jeremy Soule|Dragonborn
Assassin's Creed II|Jesper Kyd|Ezio's Family
Undertale|Toby Fox|MEGALOVANIA
Portal|Jonathan Coulton|Still Alive
Red Dead Redemption|José González|Far Away
Final Fantasy VII|Nobuo Uematsu|One-Winged Angel
Final Fantasy X|Nobuo Uematsu|To Zanarkand
Super Mario Bros.|Geek Music|Super Mario Bros. Main Theme
The Legend of Zelda|L'Orchestra Cinematique|The Legend of Zelda - Main Theme
Tetris|Andrew Skeet|Tetris Theme (Korobeiniki)
DOOM|Mick Gordon|BFG Division
Hollow Knight|Christopher Larkin|Hollow Knight
Celeste|Lena Raine|Resurrections
Hotline Miami|M.O.O.N.|Hydrogen
Cuphead|Kristofer Maddigan|Floral Fury
NieR: Automata|Keiichi Okabe|Weight of the World
Clair Obscur: Expedition 33|Lorien Testard|Lumière
League of Legends|Imagine Dragons|Warriors
Baldur's Gate 3|Borislav Slavov|Down by the River
The Witcher 3|Marcin Przybyłowicz|The Trail
Stardew Valley|ConcernedApe|Stardew Valley Overture
Angry Birds|Ari Pulkkinen|Angry Birds Theme
God of War|Bear McCreary|God of War
Kingdom Hearts|Hikaru Utada|Simple And Clean
Mortal Kombat|The Immortals|Techno Syndrome
Silent Hill|Akira Yamaoka|Silent Hill
Civilization IV|Christopher Tin|Baba Yetu
Journey|Austin Wintory|Nascence
Elden Ring|Tsukasa Saitoh|Elden Ring
Uncharted|Greg Edmonson|Nate's Theme
Mass Effect 2|Jack Wall|Suicide Mission
Castlevania|Michiru Yamane|Lost Painting
Persona 5|Lyn|Last Surprise
Outer Wilds|Andrew Prahlow|Timber Hearth
Sonic Adventure 2|Crush 40|Live & Learn
Minecraft|C418|Wet Hands
Minecraft|C418|Mice on Venus
Undertale|Toby Fox|Hopes and Dreams
Deltarune|Toby Fox|Rude Buster
Deltarune|Toby Fox|BIG SHOT
Red Dead Redemption 2|D'Angelo|Unshaken
Cyberpunk 2077|Marcin Przybyłowicz|V
Cyberpunk 2077|Samurai|Never Fade Away
Cyberpunk 2077|Samurai|Chippin' In
Death Stranding|Low Roar|Don't Be So Serious
Death Stranding|CHVRCHES|Death Stranding
Metal Gear Solid V|Midge Ure|The Man Who Sold the World
Metal Gear Solid V|Donna Burke|Sins of the Father
Metal Gear Solid 3|Cynthia Harrell|Snake Eater
Assassin's Creed IV|Brian Tyler|Assassin's Creed IV Black Flag Main Theme
Far Cry 3|Skrillex|Make It Bun Dem
Far Cry 3|M.I.A.|Paper Planes
Grand Theft Auto IV|Michael Hunter|Soviet Connection
Grand Theft Auto : San Andreas|Michael Hunter|Grand Theft Auto: San Andreas Theme
Call of Duty : Zombies|Elena Siegman|115
Call of Duty : Modern Warfare 2|Hans Zimmer|Extraction Point
League of Legends|K/DA|POP/STARS
League of Legends|K/DA|MORE
League of Legends|Lil Nas X|STAR WALKIN'
Fortnite|Marshmello|Happier
Among Us|CG5|Show Yourself
Five Nights at Freddy's|The Living Tombstone|Five Nights at Freddy's
Bendy and the Ink Machine|DAGames|Build Our Machine
Geometry Dash|F-777|Deadlocked
Geometry Dash|Waterflame|Electroman Adventures
Super Meat Boy|Danny Baranowsky|Forest Funk
FTL|Ben Prunty|Space Cruise
Hades|Darren Korb|Good Riddance
Bastion|Darren Korb|Build That Wall
Transistor|Darren Korb|In Circles
Ori and the Blind Forest|Gareth Coker|Ori, Lost in the Storm
Hollow Knight|Christopher Larkin|City of Tears
Hollow Knight : Silksong|Christopher Larkin|Silksong
Cuphead|Kristofer Maddigan|Die House
Fez|Disasterpeace|Adventure
Shovel Knight|Jake Kaufman|Strike the Earth!
Beyond Good & Evil|Christophe Héral|Propaganda
Life Is Strange|Syd Matters|Obstacles
Life Is Strange|Syd Matters|To All of You
Detroit: Become Human|Philip Sheppard|Kara Main Theme
Clair Obscur: Expedition 33|Lorien Testard|Alicia
Final Fantasy VII|Nobuo Uematsu|Aerith's Theme
Final Fantasy XV|Florence + the Machine|Stand by Me
Final Fantasy X|Rikki|Suteki da ne
Kingdom Hearts III|Hikaru Utada|Face My Fears
Chrono Trigger|Yasunori Mitsuda|Corridors of Time
Chrono Cross|Yasunori Mitsuda|Scars of Time
Persona 5|Lyn|Life Will Change
Persona 5|Lyn|Beneath the Mask
Persona 4|Shihoko Hirata|Reach Out to the Truth
Persona 3|Yumi Kawamura|Burn My Dread
NieR|Keiichi Okabe|Song of the Ancients
Dark Souls|Motoi Sakuraba|Gwyn, Lord of Cinder
Resident Evil 7|Michael A. Levine|Go Tell Aunt Rhody
Silent Hill 2|Akira Yamaoka|Theme of Laura
Sonic the Hedgehog|Masato Nakamura|Green Hill Zone
Sonic Adventure|Crush 40|Open Your Heart
Sonic Heroes|Crush 40|Sonic Heroes
Sonic Forces|Hoobastank|Fist Bump
Crazy Taxi|The Offspring|All I Want
Tony Hawk's Pro Skater|Goldfinger|Superman
Tony Hawk's Pro Skater 2|Rage Against the Machine|Guerrilla Radio
FIFA 98|Blur|Song 2
FIFA 11|Martin Solveig|Hello
FIFA 13|Imagine Dragons|On Top of the World
FIFA 14|John Newman|Love Me Again
Coupe du monde de la FIFA 2010|K'naan|Wavin' Flag
Need for Speed : Underground|Lil Jon|Get Low
Burnout Paradise|Guns N' Roses|Paradise City
Guitar Hero III|DragonForce|Through the Fire and Flames
Just Dance|Kat DeLuna|Whine Up
SimCity|Chris Tilton|SimCity Theme
Plants vs. Zombies|Laura Shigihara|Zombies on Your Lawn
World of Warcraft|Jason Hayes|Legends of Azeroth
World of Warcraft|Russell Brower|Invincible
Diablo II|Matt Uelmen|Tristram
StarCraft|Glenn Stafford|Terran One
Command & Conquer : Alerte rouge|Frank Klepacki|Hell March
Fallout 3|The Ink Spots|I Don't Want to Set the World on Fire
Fallout 4|Inon Zur|Fallout 4 Main Theme
Fallout : New Vegas|Frank Sinatra|Blue Moon
BioShock|Bobby Darin|Beyond the Sea
Skyrim|Malukah|The Dragonborn Comes
Oblivion|Jeremy Soule|Reign of the Septims
The Witcher 3|Percival|Silver for Monsters
Genshin Impact|Yu-Peng Chen|Liyue
Alan Wake|Poets of the Fall|War
Alan Wake 2|Old Gods of Asgard|Herald of Darkness
Control|Old Gods of Asgard|Take Control
Max Payne 2|Poets of the Fall|Late Goodbye
God of War|Bear McCreary|Memories of Mother
The Last of Us Part II|Ashley Johnson|Through the Valley
Devil May Cry 5|Casey Edwards|Devil Trigger
Payday 2|Simon Viklund|Razormind
Hotline Miami|Perturbator|Miami Disco
Sable|Japanese Breakfast|Glider
Undertale|Toby Fox|Bonetrousle
Kerbal Space Program|Kevin MacLeod|Monkeys Spinning Monkeys
Katamari Damacy|Masayuki Tanaka|Katamari on the Rocks
Secret of Mana|Hiroki Kikuta|Fear of the Heavens
Pac-Man|Buckner & Garcia|Pac-Man Fever
Valorant|VALORANT|Die for You
League of Legends|League of Legends|RISE
League of Legends|League of Legends|Legends Never Die
League of Legends|League of Legends|GODS
Halo 2|Martin O'Donnell|Halo Theme Mjolnir Mix
Tony Hawk's Pro Skater 3|Motörhead|Ace of Spades
Tony Hawk's Pro Skater 4|AC/DC|T.N.T.
Tony Hawk's Pro Skater 2|Papa Roach|Blood Brothers
FIFA 06|Bloc Party|Helicopter
FIFA 12|The Naked and Famous|Punching in a Dream
FIFA 2000|Robbie Williams|It's Only Us
Grand Theft Auto : Vice City|Laura Branigan|Self Control
Grand Theft Auto : Vice City|A Flock of Seagulls|I Ran
Grand Theft Auto : Vice City|Michael Jackson|Billie Jean
Grand Theft Auto : San Andreas|Rage Against the Machine|Killing in the Name
Grand Theft Auto V|Stevie Nicks|I Can't Wait
Guitar Hero II|Kansas|Carry On Wayward Son
Guitar Hero|Franz Ferdinand|Take Me Out
Rock Band|Boston|Foreplay / Long Time
Life Is Strange|Foals|Spanish Sahara
Final Fantasy VIII|Nobuo Uematsu|Liberi Fatali
Final Fantasy XVI|Kenshi Yonezu|Tsuki Wo Miteita
Just Dance|Technotronic|Pump Up the Jam
Dance Dance Revolution|Smile.dk|Butterfly
Borderlands|Cage the Elephant|Ain't No Rest for the Wicked
Borderlands 2|The Heavy|Short Change Hero
Mafia II|Dean Martin|Let It Snow! Let It Snow! Let It Snow!
Saints Row : The Third|Kanye West|Power
The Last of Us Part II|Pearl Jam|Future Days
Assassin's Creed Unity|Lorde|Everybody Wants to Rule the World`},noel:{n:"Chansons de Noël",l:`All I Want for Christmas Is You|Mariah Carey
Last Christmas|Wham!
Petit Papa Noël|Tino Rossi
Jingle Bell Rock|Bobby Helms
Rockin' Around the Christmas Tree|Brenda Lee
White Christmas|Bing Crosby
Let It Snow! Let It Snow! Let It Snow!|Dean Martin
It's Beginning to Look a Lot Like Christmas|Michael Bublé
Feliz Navidad|José Feliciano
Driving Home for Christmas|Chris Rea
Do They Know It's Christmas?|Band Aid
Happy Xmas (War Is Over)|John Lennon
Wonderful Christmastime|Paul McCartney
Santa Tell Me|Ariana Grande
Underneath the Tree|Kelly Clarkson
Santa Baby|Eartha Kitt
Santa Claus Is Coming to Town|Jackson 5
Blue Christmas|Elvis Presley
Jingle Bells|Frank Sinatra
The Christmas Song|Nat King Cole
It's the Most Wonderful Time of the Year|Andy Williams
Merry Christmas Everyone|Shakin' Stevens
Merry Xmas Everybody|Slade
Thank God It's Christmas|Queen
Christmas Lights|Coldplay
Mistletoe|Justin Bieber
Winter Wonderland|Ella Fitzgerald
A Holly Jolly Christmas|Burl Ives
Rudolph the Red-Nosed Reindeer|Gene Autry
Vive le vent|Dalida
Mon beau sapin|Nana Mouskouri
Christmas (Baby Please Come Home)|Darlene Love
Sleigh Ride|The Ronettes
Fairytale of New York|The Pogues
Carol of the Bells|Lindsey Stirling
Il est né le divin enfant|Les Petits Chanteurs à la Croix de Bois
Père Noël noir|Renaud
Cozy Little Christmas|Katy Perry
Snowman|Sia
Step Into Christmas|Elton John
2000 Miles|Pretenders
Mary, Did You Know?|Pentatonix
Hallelujah|Pentatonix
Little Drummer Boy|Pentatonix
Carol of the Bells|Pentatonix
Someday at Christmas|Stevie Wonder
What Christmas Means to Me|Stevie Wonder
This Christmas|Donny Hathaway
Please Come Home for Christmas|Eagles
Merry Christmas Baby|Otis Redding
White Christmas|Otis Redding
White Christmas|The Drifters
Run Rudolph Run|Chuck Berry
Little Saint Nick|The Beach Boys
Rockin' Around the Christmas Tree|Kim Wilde
Frosty the Snowman|The Ronettes
I Saw Mommy Kissing Santa Claus|Jackson 5
I Saw Mommy Kissing Santa Claus|The Ronettes
Give Love on Christmas Day|Jackson 5
Marshmallow World|Darlene Love
A Marshmallow World|Dean Martin
Baby, It's Cold Outside|Dean Martin
Winter Wonderland|Dean Martin
Silver Bells|Dean Martin
Have Yourself a Merry Little Christmas|Frank Sinatra
Have Yourself a Merry Little Christmas|Judy Garland
Santa Claus Is Coming to Town|Mariah Carey
Oh Santa!|Mariah Carey
Holly Jolly Christmas|Michael Bublé
Santa Baby|Michael Bublé
Here Comes Santa Claus|Elvis Presley
Santa Claus Is Back in Town|Elvis Presley
Joy to the World|Nat King Cole
O Holy Night|Céline Dion
Don't Save It All for Christmas Day|Céline Dion
Happy Xmas (War Is Over)|Céline Dion
Santa Claus Llegó a la Ciudad|Luis Miguel
Christmas Tree Farm|Taylor Swift
Merry Christmas|Ed Sheeran
Like It's Christmas|Jonas Brothers
A Nonsense Christmas|Sabrina Carpenter
Wrapped in Red|Kelly Clarkson
Christmas Tree|Lady Gaga
My Only Wish (This Year)|Britney Spears
Merry Christmas, Happy Holidays|*NSYNC
8 Days of Christmas|Destiny's Child
Candy Cane Lane|Sia
Santa's Coming for Us|Sia
Everyday Is Christmas|Sia
You Make It Feel Like Christmas|Gwen Stefani
Last Christmas|Ariana Grande
Christmas Time (Don't Let the Bells End)|The Darkness
I Wish It Could Be Christmas Everyday|Wizzard
Stop the Cavalry|Jona Lewie
Lonely This Christmas|Mud
A Spaceman Came Travelling|Chris de Burgh
I Believe in Father Christmas|Greg Lake
Mistletoe and Wine|Cliff Richard
Saviour's Day|Cliff Richard
Mary's Boy Child / Oh My Lord|Boney M.
Little Drummer Boy|Boney M.
Feliz Navidad|Boney M.
The Power of Love|Frankie Goes to Hollywood
Stay Another Day|East 17
One More Sleep|Leona Lewis
Christmas in Hollis|Run-D.M.C.
Christmas Is All Around|Billy Mack
Merry Christmas (I Don't Want to Fight Tonight)|Ramones
Linus and Lucy|Vince Guaraldi Trio
Christmas Time Is Here|Vince Guaraldi Trio
You're a Mean One, Mr. Grinch|Thurl Ravenscroft
What's This?|Danny Elfman
Where Are You Christmas?|Faith Hill
Believe|Josh Groban
O Holy Night|Josh Groban
Silent Night|Bing Crosby
I'll Be Home for Christmas|Bing Crosby
Do You Hear What I Hear?|Whitney Houston
I Want a Hippopotamus for Christmas|Gayla Peevey
Dominick the Donkey|Lou Monte
Santa Claus Is Coming to Town|Bill Evans
La Fille du Père Noël|Jacques Dutronc
Noël blanc|Dalida
Petit Papa Noël|Dalida
Petit Papa Noël|Roch Voisine
Petit Papa Noël|Les Petits Chanteurs à la Croix de Bois
Noël sans toi|Sylvie Vartan
Le Père Noël et la Petite Fille|Georges Brassens
Douce nuit, sainte nuit|Nana Mouskouri
Minuit, chrétiens|Luciano Pavarotti
Minuit, chrétiens|Tino Rossi
Noël blanc|Tino Rossi
Noël à Jérusalem|Enrico Macias
Les Rois mages|Sheila
Bons baisers de Fort-de-France|La Compagnie Créole
Mon beau sapin|Tino Rossi
Il est né le divin enfant|Annie Lennox
Tu scendi dalle stelle|Andrea Bocelli
Adeste Fideles|Andrea Bocelli
White Christmas|Andrea Bocelli
C'est Noël|Hugues Aufray
La Fille du Père Noël|Clara Luciani
Joyeux Noël|Barbara
Chanson pour Noël|Charles Trenet
Christmas in Hollis|Run-DMC
O Holy Night|Mariah Carey
Shake Up Christmas|Train
Christmas Time|Bryan Adams
Early Christmas Morning|Cyndi Lauper
Pretty Paper|Roy Orbison
Hard Candy Christmas|Dolly Parton
Must Be Santa|Bob Dylan
Merry Christmas Darling|Carpenters
Sleigh Ride|Carpenters
We Wish You the Merriest|Frank Sinatra
Jingle Bell Rock|aespa
Christmas Tree|V
Kiss Me Babe, It's Christmas Time|Owl City
Christmas Eve|Kelly Clarkson
Joyeux Noël|Collectif Métissé
C'est bientôt Noël|Keen'V
Mon premier sapin blanc|Roch Voisine`},annees60:{n:"Années 60 et 70",l:`California Dreamin'|The Mamas & The Papas
Capri c'est fini|Hervé Vilard
Imagine|John Lennon
Good Vibrations|The Beach Boys
Wouldn't It Be Nice|The Beach Boys
The Boxer|Simon & Garfunkel
Cecilia|Simon & Garfunkel
Bridge Over Troubled Water|Simon & Garfunkel
The Only Living Boy in New York|Simon & Garfunkel
Dream A Little Dream Of Me|The Mamas & The Papas
Monday, Monday|The Mamas & The Papas
Dedicated To The One I Love|The Mamas & The Papas
I'm a Believer|The Monkees
Daydream Believer|The Monkees
(I'm Not Your) Steppin' Stone|The Monkees
You Never Can Tell|Chuck Berry
Long Tall Sally|Little Richard
Lucille|Little Richard
Good Golly Miss Molly|Little Richard
Great Balls Of Fire|Jerry Lee Lewis
Everyday|Buddy Holly
True Love Ways|Buddy Holly
All I Have to Do Is Dream|The Everly Brothers
Bye Bye Love|The Everly Brothers
Wake up Little Susie|The Everly Brothers
Oh, Pretty Woman|Roy Orbison
In Dreams|Roy Orbison
These Boots Are Made for Walkin'|Nancy Sinatra
Bang Bang|Nancy Sinatra
Summer Wine|Nancy Sinatra
Sugar Town|Nancy Sinatra
She's A Lady|Tom Jones
It's Not Unusual|Tom Jones
With These Hands|Tom Jones
Downtown|Petula Clark
La nuit n'en finit plus|Petula Clark
The Look Of Love|Dusty Springfield
Elenore|The Turtles
You Showed Me|The Turtles
Happy Together|The Turtles
She'd Rather Be With Me|The Turtles
Mr. Tambourine Man|The Byrds
She's Not There|The Zombies
Time of the Season|The Zombies
A Whiter Shade of Pale|Procol Harum
Knockin' On Heaven's Door|Bob Dylan
Like a Rolling Stone|Bob Dylan
Hurricane|Bob Dylan
The Night They Drove Old Dixie Down|Joan Baez
It Ain't Me Babe|Joan Baez
Me and Bobby McGee|Janis Joplin
Cry Baby|Janis Joplin
Move Over|Janis Joplin
Try (Just a Little Bit Harder)|Janis Joplin
White Rabbit|Jefferson Airplane
Somebody to Love|Jefferson Airplane
Today|Jefferson Airplane
Comin' Back to Me|Jefferson Airplane
Season of the Witch|Donovan
Mellow Yellow|Donovan
Hurdy Gurdy Man|Donovan
Catch The Wind|Donovan
Your Song|Elton John
Bennie And The Jets|Elton John
Da Ya Think I'm Sexy?|Rod Stewart
Maggie May|Rod Stewart
Take It Easy|Eagles
One of These Nights|Eagles
The Chain|Fleetwood Mac
Dreams|Fleetwood Mac
Go Your Own Way|Fleetwood Mac
Ventura Highway|America
Sister Golden Hair|America
Lonely People|America
I Feel the Earth Move|Carole King
It's Too Late|Carole King
So Far Away|Carole King
You've Got a Friend|Carole King
Heart of Gold|Neil Young
Old Man|Neil Young
How?|John Lennon
Beautiful Boy (Darling Boy)|John Lennon
My Sweet Lord|George Harrison
What Is Life|George Harrison
Isn't It A Pity|George Harrison
Fire and Rain|James Taylor
Mexico|James Taylor
Something in the Way She Moves|James Taylor
Carolina in My Mind|James Taylor
Bang a Gong (Get It On)|T. Rex
Cum On Feel The Noize|Slade
Coz I Luv You|Slade
Ballroom Blitz|Sweet
Love Is Like Oxygen|Sweet
48 Crash|Suzi Quatro
Devil Gate Drive|Suzi Quatro
Venus|Shocking Blue
In the Summertime|Mungo Jerry
American Pie|Don McLean
Vincent|Don McLean
Seasons in the Sun|Terry Jacks
You're So Vain|Carly Simon
Alone Again (Naturally)|Gilbert O'Sullivan
Clair|Gilbert O'Sullivan
Piano Man|Billy Joel
Vienna|Billy Joel
Right Down the Line|Gerry Rafferty
Baker Street|Gerry Rafferty
Mr. Blue Sky|Electric Light Orchestra
Don't Bring Me Down|Electric Light Orchestra
Evil Woman|Electric Light Orchestra
Telephone Line|Electric Light Orchestra
One Way Or Another|Blondie
Heart Of Glass|Blondie
Dancing Barefoot|Patti Smith
Gloria: In Excelsis Deo|Patti Smith
Nights In White Satin|The Moody Blues
I'm Not In Love|10cc
The Things We Do For Love|10cc
Dreadlock Holiday|10cc
(They Long To Be) Close To You|Carpenters
Everything I Own|Bread
Make It with You|Bread
Guitar Man|Bread
Baby I'm-a Want You|Bread
Sweet Caroline|Neil Diamond
Cracklin' Rosie|Neil Diamond
Girl, You'll Be A Woman Soon|Neil Diamond
Song Sung Blue|Neil Diamond
Ring of Fire|Johnny Cash
I Walk the Line|Johnny Cash
The Gambler|Kenny Rogers
Coward Of The County|Kenny Rogers
Jolene|Dolly Parton
When The Saints Go Marching In|Louis Armstrong
Put Your Head On My Shoulder|Paul Anka
Laughter in the Rain|Neil Sedaka
Be My Baby|The Ronettes
Baby, I Love You|The Ronettes
Will You Love Me Tomorrow|The Shirelles
Soldier Boy|The Shirelles
Mama Said|The Shirelles
Parade Of The Wooden Soldiers|The Crystals
Then He Kissed Me|The Crystals
Under the Boardwalk|The Drifters
I Got You Babe|Sonny & Cher
The Beat Goes On|Sonny & Cher
Wild Thing|The Troggs
Love Is All Around|The Troggs
With A Girl Like You|The Troggs
Long Cool Woman (In a Black Dress)|The Hollies
The Air That I Breathe|The Hollies
Caroline|Status Quo
Rockin' All Over The World|Status Quo
With A Little Help From My Friends|Joe Cocker
Feelin' Alright|Joe Cocker
Brown-Eyed Girl|Van Morrison
Into the Mystic|Van Morrison
And It Stoned Me|Van Morrison
Lowdown|Boz Scaggs
Lido Shuffle|Boz Scaggs
Listen to the Music|The Doobie Brothers
What a Fool Believes|The Doobie Brothers
Long Train Runnin'|The Doobie Brothers
Black Water|The Doobie Brothers
Do It Again|Steely Dan
Dirty Work|Steely Dan
Reelin' In The Years|Steely Dan
Peg|Steely Dan
Let's Twist Again|Chubby Checker
Amoureux de ma femme|Richard Anthony
Je suis amoureux de ma femme|Richard Anthony
Itsy bitsy, petit bikini|Richard Anthony
Ma biche|Frank Alamo
Méditerranéenne|Hervé Vilard
Nous (Donna Donna Mia)|Hervé Vilard
Elle, Je Ne Veux Qu'elle|Ringo
Pour La Fin Du Monde|Gerard Palaprat
Fais-Moi Un Signe|Gerard Palaprat
Viens, viens|Marie Laforêt
Il a neigé sur Yesterday|Marie Laforêt
Ex-fan des sixties|Jane Birkin
La madrague|Brigitte Bardot
Rien qu'un ciel|Il était une fois
Viens faire un tour sous la pluie|Il était une fois
Que fais-tu ce soir après dîner ?|Il était une fois
Elle était si jolie|Alain Barrière
Cathy|Alain Barrière
Une autre vie|Alain Barrière
Astérix est là|Plastic Bertrand
Téléphone-moi|Nicole Croisille
Parlez-moi de lui|Nicole Croisille
L'oiseau et l'enfant|Marie Myriam
Tout est pardonné|Marie Myriam
Casatschok|Rika Zarai
La tendresse|Bourvil
Ballade irlandaise (un oranger)|Bourvil
C'était bien (Le p'tit bal perdu)|Bourvil
La fille du pêcheur|Boby Lapointe
Framboise|Boby Lapointe
Une chanson douce|Henri Salvador
J'ai tant rêvé|Henri Salvador
Big bisous|Carlos
Les vacances au bord de la mer|Michel Jonasz
Les fourmis rouges|Michel Jonasz
Je voulais te dire que je t'attends|Michel Jonasz
Dites-moi|Michel Jonasz
Les loups sont entrés dans Paris|Serge Reggiani
Il suffirait de presque rien|Serge Reggiani
Bella Ciao|Yves Montand
Les Feuilles Mortes|Yves Montand
À bicyclette|Yves Montand
Sous le ciel de Paris|Juliette Gréco
Ma solitude|Georges Moustaki
Le métèque|Georges Moustaki
Ma Liberté|Georges Moustaki
Oh ! Chéri Chéri...|Karen Cheryl
Avant de nous dire adieu|Jeane Manson`},kpop:{n:"K-pop",l:`Gangnam Style|Psy
Dynamite|BTS
How You Like That|BLACKPINK
SWIM|BTS
Kill This Love|BLACKPINK
Charmer|Stray Kids
Chk Chk Boom|Stray Kids
Strategy|TWICE
This is for|TWICE
Super|SEVENTEEN
Very nice|SEVENTEEN
Love Shot|EXO
Monster|EXO
12월의 기적 Miracles in December|EXO
Cosmic|Red Velvet
That's a no no|ITZY
Wannabe|ITZY
Lemonade|aespa
Kiss n tell|aespa
Whiplash|aespa
Ditto|NewJeans
Super Shy|NewJeans
ETA|NewJeans
Iconic by mistake|LE SSERAFIM
Spaghetti|LE SSERAFIM
CRAZY|LE SSERAFIM
Bang bang|IVE
I AM|IVE
Nxde|i-dle
Queencard|i-dle
Good Thing|i-dle
Angel Bite|TOMORROW X TOGETHER
Sweetest Escape|TOMORROW X TOGETHER
Bloody Paradise|ENHYPEN
Bite Me|ENHYPEN
Drunk-Dazed|ENHYPEN
BAD|ATEEZ
Drip|ATEEZ
Kick It|NCT 127
Cherry Bomb|NCT 127
Candy|NCT DREAM
Gentleman|Psy
Fantastic Baby|BIGBANG
Tonight|BIGBANG
Run Devil Run|Girls' Generation
Mr. Simple|SUPER JUNIOR
I Am The Best|2NE1
누난 너무 예뻐 Replay|SHINee
Ring Ding Dong|SHINee
HIP|MAMAMOO
Illella|MAMAMOO
Egotistic|MAMAMOO
Python|GOT7
If You Do|GOT7
Just Right|GOT7
HERO|Monsta X
Beautiful Liar|Monsta X
ICKY|KARD
Back To Life|KARD
Cupid|FIFTY FIFTY
Tell Me|FIFTY FIFTY
You're Under Arrest|ILLIT
It's Me|ILLIT
Magnetic|ILLIT
Sugar honey ice tea|BABYMONSTER
Ghost|BABYMONSTER
Lips Hips Kiss|KISS OF LIFE
Sticky|KISS OF LIFE
Igloo|KISS OF LIFE
Who|Jimin
Like Crazy|Jimin
Fri(end)s|V
Killin' It Girl|j-hope
Sweet Dreams|j-hope
Mona lisa|j-hope
Wild Flower|Rm
Lonely|Rm
Haegeum|Agust D
Daechwita|Agust D
Amygdala|Agust D
Don't Say You Love Me|JIN
Super Tuna|JIN
Heart on the Window|JIN
like JENNIE|JENNIE
ExtraL|JENNIE
Mantra|JENNIE
SaWaDiKa|LISA
Tarantino|LISA
MONEY|LISA
earthquake|JISOO
Addicted|JISOO
Flower|JISOO
INVU|TAEYEON
TAIL|SUNMI
Gashina|SUNMI
Dream of You|CHUNG HA
LILAC|IU
Love wins all|IU
Good Goodbye|HWASA
Maria|HWASA
SPOT!|Zico
Any song|Zico
Too bad|G-DRAGON
Home sweet home|G-DRAGON
ZOOM|JESSI
Gabriela|KATSEYE
Shoong!|TAEYANG
VIBE|TAEYANG
Depends|XG
Howling|XG
Hypnotize|XG
Girls Never Die|tripleS
Stereotype|STAYC
BEBE|STAYC
Heavy Serenade|NMIXX
Birthday Wish|NMIXX
Blue Valentine|NMIXX
Love Me Back|fromis_9
MAGO|GFRIEND
Rewind|Wonder Girls
Tell Me|Wonder Girls
Bad Girl Good Girl|Miss A
Masayume chasing|BoA
Fame|RIIZE
Boom Boom Bass|RIIZE
Iconik|ZEROBASEONE
TOP 5|ZEROBASEONE
Watch it|THE BOYZ
Hit 'Em|MEOVV
Ddi ro ri|MEOVV
RUDE!|Hearts2Hearts
FOCUS|Hearts2Hearts
The Chase|Hearts2Hearts
Famous|ALLDAY PROJECT
Look at me|ALLDAY PROJECT
One more time|ALLDAY PROJECT
Redred|CORTIS
GO!|CORTIS
FaSHioN|CORTIS
Wrap Me In Plastic|momoland
Pray (I'll be your man)|BTOB
Butter|BTS
Boy With Luv|BTS
DNA|BTS
Fake Love|BTS
Permission to Dance|BTS
DDU-DU DDU-DU|BLACKPINK
As If It's Your Last|BLACKPINK
Lovesick Girls|BLACKPINK
Boombayah|BLACKPINK
What Is Love?|TWICE
Fancy|TWICE
Feel Special|TWICE
Cheer Up|TWICE
Growl|EXO
Psycho|Red Velvet
Red Flavor|Red Velvet
Next Level|aespa
Supernova|aespa
Hype Boy|NewJeans
Attention|NewJeans
Antifragile|LE SSERAFIM
Fearless|LE SSERAFIM
Love Dive|IVE
After Like|IVE
Tomboy|(G)I-DLE
God's Menu|Stray Kids
S-Class|Stray Kids
Bang Bang Bang|BIGBANG
Haru Haru|BIGBANG
Sorry, Sorry|Super Junior
Solo|JENNIE
Lalisa|LISA
How It's Done|HUNTR/X
Golden|HUNTR/X
Standing Next to You|Jung Kook
Seven|Jung Kook
3D|Jung Kook`},musicales:{n:"Comédies musicales",film:["comédie musicale","De quelle comédie musicale vient cette chanson ?"],l:`Starmania|Fabienne Thibeault|Le monde est stone
Notre-Dame de Paris|Patrick Fiori|Belle
Starmania|Fabienne Thibeault|Les uns contre les autres
Starmania|Fabienne Thibeault|Un garçon pas comme les autres
Starmania|Fabienne Thibeault|Complainte de la serveuse automate
Starmania|Daniel Balavoine|Quand on arrive en ville
Starmania|Daniel Balavoine|S.O.S. d'un terrien en détresse
Starmania|Claude Dubois|Le blues du businessman
Starmania|France Gall|Besoin d'amour
Notre-Dame de Paris|Bruno Pelletier|Le temps des cathédrales
Notre-Dame de Paris|Hélène Ségara|Vivre
Notre-Dame de Paris|Hélène Ségara|Bohémienne
Notre-Dame de Paris|Daniel Lavoie|Tu vas me détruire
Notre-Dame de Paris|Garou|Dieu que le monde est injuste
Roméo et Juliette|Damien Sargue|Les rois du monde
Roméo et Juliette|Damien Sargue|Aimer
Roméo et Juliette|Gérard Presgurvic|Vérone
Roméo et Juliette|Damien Sargue|On dit dans la rue
Les Dix Commandements|Les dix commandements|L'envie d'aimer
Les Dix Commandements|Ahmed Mouici|Mon frère
Le Roi Soleil|Emmanuel Moire|Être à la hauteur
Le Roi Soleil|Emmanuel Moire|Je fais de toi mon essentiel
Le Roi Soleil|Emmanuel Moire|Pour arriver à moi
Le Roi Soleil|Le Roi Soleil|Tant qu'on rêve encore
Le Roi Soleil|Christophe Maé|Ça marche
Mozart, l'opéra rock|Mozart Opera Rock|Tatoue-moi
Mozart, l'opéra rock|Mozart Opera Rock|L'assasymphonie
Mozart, l'opéra rock|Mozart Opera Rock|Le bien qui fait mal
Mozart, l'opéra rock|Mozart Opera Rock|Vivre à en crever
1789, les amants de la Bastille|Rod Janois|Ça ira mon amour
La Légende du roi Arthur|Florent Mothe|Quelque chose de magique
La Légende du roi Arthur|Zaho|Mon combat
Les 3 Mousquetaires|Olivier Dion|Je t'aime c'est tout
Molière, l'opéra urbain|Molière l'opéra urbain|Rêver j'en ai l'habitude
Le Soldat rose|Le Soldat Rose|Love, Love, Love
Émilie Jolie|Séverine Vincent|Chanson du hérisson
Émilie Jolie|Johnny Hallyday|Chanson d'Émilie Jolie et du grand oiseau
Dracula|Dracula|L'amour plus fort que la mort
Je vais t'aimer|Michel Sardou|Je vais t'aimer
Hair|The 5th Dimension|Aquarius/Let the Sunshine In
Hair|Julien Clerc|Laissons entrer le soleil
Les Misérables|Anne Hathaway|I Dreamed a Dream
Les Misérables|Aaron Tveit|Do You Hear the People Sing?
Les Misérables|Samantha Barks|On My Own
Hamilton|Lin-Manuel Miranda|My Shot
Hamilton|Leslie Odom Jr.|Alexander Hamilton
Hamilton|Renee Elise Goldsberry|Satisfied
Hamilton|Phillipa Soo|Burn
Wicked|Cynthia Erivo|Defying Gravity
Wicked|Ariana Grande|Popular
Rent|Rosario Dawson|Seasons of Love
Annie|Annie|Tomorrow
Chicago|Catherine Zeta-Jones|Cell Block Tango
Chicago|Catherine Zeta-Jones|All That Jazz
The Greatest Showman|Loren Allred|Never Enough
The Greatest Showman|Keala Settle|This Is Me
The Greatest Showman|Hugh Jackman|The Greatest Show
Grease|John Travolta|Greased Lightnin'
Grease|John Travolta|Summer Nights
Grease|John Travolta|You're the One That I Want
Grease|Olivia Newton-John|Hopelessly Devoted to You
Grease|Frankie Valli|Grease
West Side Story|Jim Bryant|Tonight
My Fair Lady|Julie Andrews|I Could Have Danced All Night
Dear Evan Hansen|Ben Platt|Waving Through a Window
Fame|Irene Cara|Out Here on My Own
Fame|Irene Cara|Fame
Le Fantôme de l'Opéra|Emmy Rossum|The Phantom of the Opera
Le Fantôme de l'Opéra|Andrew Lloyd Webber|The Music of the Night
Matilda|Alisha Weir|Naughty
Mary Poppins|Julie Andrews|Supercalifragilisticexpialidocious
La Mélodie du bonheur|Julie Andrews|Do-Re-Mi
La Mélodie du bonheur|Julie Andrews|My Favorite Things
Cabaret|Liza Minnelli|Cabaret
Chantons sous la pluie|Gene Kelly|Singin' in the Rain
Mamma Mia !|Meryl Streep|Mamma Mia
Mamma Mia !|Amanda Seyfried|Honey, Honey
Mamma Mia !|Meryl Streep|The Winner Takes It All
Evita|Madonna|Don't Cry for Me Argentina
Chess|Murray Head|One Night in Bangkok
La La Land|Ryan Gosling|City of Stars
La La Land|La La Land Cast|Another Day of Sun
Les Demoiselles de Rochefort|Michel Legrand|Chanson des jumelles
Les Parapluies de Cherbourg|Michel Legrand|Les parapluies de Cherbourg
The Rocky Horror Picture Show|Richard O'Brien|Time Warp
Le Magicien d'Oz|Judy Garland|Over the Rainbow
Hairspray|Nikki Blonsky|Good Morning Baltimore
Moulin Rouge|Ewan McGregor|Your Song
Moulin Rouge|Nicole Kidman|Come What May`},enfance:{n:"Chansons d’enfance",l:`Bécassine, c'est ma cousine|Chantal Goya
Un lapin|Chantal Goya
Pandi Panda|Chantal Goya
Voulez-vous danser grand-mère|Chantal Goya
Monsieur le chat botté|Chantal Goya
Snoopy|Chantal Goya
Davy Crockett|Chantal Goya
Hou ! La menteuse|Dorothée
La Valise|Dorothée
Allô allô Monsieur l'ordinateur|Dorothée
Les Petits Ewoks|Dorothée
Tremblement de terre|Dorothée
Attention danger|Dorothée
Maman|Dorothée
Pour faire une chanson|Dorothée
Rox et Rouky|Dorothée
La Machine avalée|Dorothée
Les Bêtises à l'école|Henri Dès
Le Petit Zinzin|Henri Dès
La Petite Charlotte|Henri Dès
Polyglotte|Henri Dès
Quand on revient d'ailleurs|Henri Dès
On ne verra jamais|Henri Dès
Veux-tu monter dans mon bateau|Anne Sylvestre
Les super-pouvoirs pourris|Aldebert
On ne peut rien faire quand on est petit|Aldebert
Les Grenouilles|Steve Waring
La Baleine bleue|Steve Waring
Les Jolies Colonies de vacances|Pierre Perret
Le Zizi|Pierre Perret
Big bisous|Carlos
Le Tirelipimpon|Carlos
Papayou|Carlos
Mickey, Donald et moi|Douchka
Élémentaire mon cher Baloo|Douchka
Un monde parfait|Ilona Mitrecey
Le Papa Pingouin|Pigloo
La Danse de Titou|Titou Le Lapinou
Mignon Mignon|René La Taupe
Pinocchio en hiver|Pinocchio
Dur dur d'être bébé !|Jordy
Les Minipouss|Les Minipouss
Vive le douanier Rousseau|La Compagnie Créole
Colchiques dans les prés|Dorothée
On écrit sur les murs|Kids United
Le lion est mort ce soir|Pow Wow
La Tactique du gendarme|Bourvil
Zorro est arrivé|Henri Salvador
Le travail c'est la santé|Henri Salvador
Une chanson douce|Henri Salvador
Scoubidou|Sacha Distel
La Bonne du curé|Annie Cordy
Tata Yoyo|Annie Cordy
Cho ka ka o|Annie Cordy
La Petite Fugue|Maxime Le Forestier
Le Chibidibidi|Nestor
L'Île aux enfants|Anne Germain
La Danse des canards|J.J. Lionel
Prendre un enfant|Yves Duteil`},comptines:{n:"Comptines",film:["comptine","Quelle est cette comptine ?"],l:`Baby Shark|Pinkfong|Baby Shark
Au clair de la lune|Comptines TV|Au clair de la lune
Frère Jacques|Comptines TV|Frère Jacques
Une souris verte|La Reine des chansons pour enfants et bébés|Une souris verte
Alouette, gentille alouette|La Reine des chansons pour enfants et bébés|Alouette, gentille alouette
Sur le pont d'Avignon|La Reine des chansons pour enfants et bébés|Sur le pont d'Avignon
Promenons-nous dans les bois|La Reine des chansons pour enfants et bébés|Promenons-nous dans les bois
Meunier, tu dors|La Reine des chansons pour enfants et bébés|Meunier, tu dors
Savez-vous planter les choux ?|La Reine des chansons pour enfants et bébés|Savez-vous planter les choux ?
Ainsi font, font, font|La Reine des chansons pour enfants et bébés|Ainsi font, font, font
Il était un petit navire|La Reine des chansons pour enfants et bébés|Il était un petit navire
La Mère Michel|La Reine des chansons pour enfants et bébés|La Mère Michel
Petit Escargot|Monde des Titounis|Petit Escargot
Bateau sur l'eau|Monde des Titounis|Bateau sur l'eau
Dans la forêt lointaine|La Reine des chansons pour enfants et bébés|Dans la forêt lointaine
J'ai du bon tabac|La Compagnie Créole|J'ai du bon tabac
Cadet Rousselle|La Reine des chansons pour enfants et bébés|Cadet Rousselle
À la claire fontaine|La Reine des chansons pour enfants et bébés|À la claire fontaine
Malbrough s'en va-t-en guerre|La Reine des chansons pour enfants et bébés|Malbrough s'en va-t-en guerre
Le Bon Roi Dagobert|La Reine des chansons pour enfants et bébés|Le Bon Roi Dagobert
Il court, il court, le furet|La Reine des chansons pour enfants et bébés|Il court, il court, le furet
Un éléphant qui se balançait|La Reine des chansons pour enfants et bébés|Un éléphant qui se balançait
C'est Gugusse avec son violon|Mister Toony|C'est Gugusse avec son violon
Ah ! Les crocodiles|La Reine des chansons pour enfants et bébés|Ah ! Les crocodiles
Pomme de reinette et pomme d'api|La Reine des chansons pour enfants et bébés|Pomme de reinette et pomme d'api
Jean Petit qui danse|The comptine|Jean Petit qui danse
La Famille Tortue|La Reine des chansons pour enfants et bébés|La Famille Tortue
L'Araignée Gipsy|La Reine des chansons pour enfants et bébés|L'Araignée Gipsy
Pirouette, cacahuète|La Reine des chansons pour enfants et bébés|Pirouette, cacahuète
Mon âne|La Reine des chansons pour enfants et bébés|Mon âne
Compère Guilleri|Comptines TV|Compère Guilleri
Nous n'irons plus au bois|Christophe Willem|Nous n'irons plus au bois
Il pleut bergère|Comptines.net|Il pleut bergère
Dansons la capucine|Agnès Chaumié|Dansons la capucine
Vent frais, vent du matin|Gallimard Jeunesse|Vent frais, vent du matin`}},Q_CONNAIS=`Un dimanche parfait pour {n}, c’est…|Au lit jusqu’à midi|Dehors, à marcher|À table avec du monde|Devant un écran
Le petit défaut {de}, c’est plutôt…|Le retard|La mauvaise foi|L’impatience|La distraction
Au restaurant, {n}…|Prend toujours la même chose|Goûte le plat le plus étrange|Hésite pendant vingt minutes|Pique dans l’assiette des autres
Si {n} gagnait au loto, la première dépense serait…|Une maison|Un tour du monde|Un cadeau à ses proches|Rien, tout à la banque
La plus grande peur {de}…|Les araignées et compagnie|Le vide|Parler en public|La solitude
En vacances, {n} choisit…|La plage|La montagne|Une grande ville|Rester à la maison
Le super-pouvoir {de} serait…|Voler|Devenir invisible|Lire dans les pensées|Remonter le temps
Au réveil, {n}…|Se lève d’un bond|Repousse l’alarme cinq fois|Ne parle à personne avant une heure|Regarde son téléphone
Ce qui énerve le plus {n}…|Les gens en retard|Le bruit|Le mensonge|Perdre au jeu
Le plat réconfort {de}…|Des pâtes|Une pizza|Quelque chose de sucré|Le plat de ses parents
En soirée, on trouve {n}…|Sur la piste de danse|Dans la cuisine à refaire le monde|Aux commandes de la musique|Déjà sur le départ
Si {n} était un animal…|Un chat|Un chien|Un oiseau|Un ours
Pour {n}, un secret, c’est…|Sacré, une tombe|Répété à une seule personne|Oublié dans l’heure|Connu de tout le monde le lendemain
La saison préférée {de}…|Le printemps|L’été|L’automne|L’hiver
Quand {n} s’énerve…|Ça crie|Ça boude|Ça ironise|Ça passe en deux minutes
Le message type {de}…|Un pavé|« ok »|Un message vocal de trois minutes|Des émojis et rien d’autre
Sur une île déserte, {n} emporte…|Un couteau|De la musique|Un livre|Un ami
Le métier rêvé {de} enfant…|Vétérinaire|Artiste ou star|Astronaute|Sportif de haut niveau
Un film avec {n}, ce sera…|Une comédie|Un film d’horreur|Une histoire d’amour|De la science-fiction
Le plus dur à supporter pour {n}…|Le froid|La chaleur|La faim|Le manque de sommeil
Face à un problème, {n}…|Fait une liste|Appelle quelqu’un|Attend que ça passe|Fonce sans réfléchir
La cuisine {de}…|Un vrai talent|Trois plats, toujours les mêmes|Le micro-ondes|Dangereuse pour la santé
Le cadeau qui ferait plaisir à {n}…|Quelque chose fait main|De l’argent|Un voyage|Une surprise totale
Au karaoké, {n}…|Prend le micro et ne le rend plus|Chante en groupe seulement|Filme les autres|Disparaît mystérieusement
Le trajet en voiture avec {n}…|Conduit et peste|Choisit la musique|S’endort au bout de dix minutes|Demande quand on arrive
La dernière chose que {n} fait avant de dormir…|Regarder son téléphone|Lire|Repenser à toute sa journée|S’endormir devant une série
{n} pourrait se passer pendant un mois…|De son téléphone|De sucre|De sorties|De musique
Ce que {n} regarde en premier chez quelqu’un…|Le sourire|Le regard|Le style|La façon de parler
Au jeu, {n}…|Joue pour gagner|Joue pour rire|Triche un peu|Refait les règles
Si {n} pouvait dîner avec quelqu’un…|Une star|Un personnage historique|Un proche disparu|Soi-même à 80 ans
La valise {de}…|Prête une semaine avant|Faite dix minutes avant le départ|Trois fois trop pleine|Il manque toujours l’essentiel
Le péché mignon {de}…|Le chocolat|Le fromage|Les achats inutiles|Les potins
Pour {n}, le pire serait de perdre…|Son téléphone|Ses clés|Ses photos|Son sang-froid
{n} pleure devant…|Les films tristes|Les vidéos d’animaux|Les mariages|Rien, jamais
La maison de rêve {de}…|Au bord de la mer|Un chalet|Un loft en ville|Une ferme avec des animaux
Quand on propose une idée folle, {n} dit…|« On y va ! »|« Ça coûte combien ? »|« Je vais réfléchir »|« Sans moi »
{n} à l’école, c’était…|Au premier rang|Au fond près du radiateur|Le clown de la classe|Dans la lune
La boisson {de}…|Le café|Le thé|L’eau, très sagement|Quelque chose de pétillant
Le sport et {n}…|Une passion|Une bonne résolution chaque janvier|À la télé uniquement|Une vieille rancune
Si {n} écrivait un livre…|Un polar|Une autobiographie|Un livre de cuisine|Un roman d’amour
La plus grande qualité {de}…|L’humour|La générosité|Le calme|Le courage
En cas d’invasion de zombies, {n}…|Prend la tête du groupe|Se cache très bien|Se fait mordre en premier|Négocie avec les zombies
Les photos {de}…|Triées par dossier|Quinze mille, jamais regardées|Surtout des selfies|Surtout de la nourriture
{n} et les surprises…|Adore|Déteste|Devine toujours avant|Fait semblant d’être surpris
Le style {de}…|Le confort avant tout|Toujours impeccable|Le même pull depuis dix ans|Ça dépend de l’humeur
Le premier réflexe {de} en arrivant à l’hôtel…|Tester le lit|Ouvrir le minibar|Regarder la vue|Compter les serviettes
Dans un parc d’attractions, {n}…|Fait les plus gros manèges|Garde les sacs|Vise la barbe à papa|Fait la queue en râlant
Si {n} ouvrait un commerce, ce serait…|Une librairie|Un restaurant|Une friperie|Un bar
La pièce préférée {de} dans une maison…|La cuisine|La chambre|Le salon|La salle de bains
L’emoji {de}…|Celui qui pleure de rire|Le cœur|Le pouce levé|Le visage qui lève les yeux au ciel
Face à une araignée, {n}…|Hurle|La met dehors avec un verre|Déménage|Lui donne un prénom
Quand le téléphone sonne, {n}…|Décroche tout de suite|Regarde sonner|Rappelle trois jours après|Répond par message
Le grand talent caché {de}…|La danse|La cuisine|L’imitation|Dormir n’importe où
Au supermarché, {n}…|Suit sa liste à la lettre|Oublie ce qu’il fallait acheter|Repart avec des gâteaux|Goûte tout ce qui est offert
Le genre musical {de} sous la douche…|Variété française|Rap|Rock|Grand silence
Le rapport {de} à l’argent…|Tout est compté|Tout est dépensé|Le compte est un mystère|Il y en a toujours pour les amis
Dans un groupe de travail, {n}…|Prend les commandes|Fait tout la veille|Trouve les idées|Apporte les biscuits
Une soirée idéale pour {n}…|Un resto|Un jeu de société|Une fête jusqu’à l’aube|Un plaid et un film
Le petit bruit qui rend {n} fou de rage…|Quelqu’un qui mâche|Un robinet qui goutte|Un moustique|Un réveil qui insiste
La pizza {de}…|Quatre fromages|Margherita|Avec de l’ananas|La plus chargée de la carte
Pendant un film, {n}…|Pose des questions|Devine la fin|S’endort|Mange tout le pop-corn
Le sujet dont {n} peut parler des heures…|Le sport|Les voyages|Les gens|Les séries
Le jour de son anniversaire, {n}…|Le rappelle à tout le monde|Fait semblant de l’oublier|Veut une grande fête|Préfère un dîner tranquille
La première chose que {n} sauve d’un incendie…|Ses photos|Son ordinateur|Son animal ou sa plante|Son téléphone
En randonnée, {n}…|Marche devant|Demande une pause|Photographie chaque fleur|Attend au refuge
La tenue {de} à la maison…|Pyjama toute la journée|Jogging|La même que pour sortir|Un vieux tee-shirt troué
L’époque où {n} aurait aimé vivre…|Le Moyen Âge|Les années folles|Les années 80|Le futur
Le pire métier pour {n}…|Contrôleur des impôts|Dentiste|Animateur de colonie|Dompteur
Au bureau ou en classe, {n} est la personne qui…|Fait rire tout le monde|Range tout|Arrive en dernier|Connaît tous les secrets
Pour s’excuser, {n}…|Le dit franchement|Offre quelque chose à manger|Fait comme si de rien n’était|Envoie un long message
Quand il pleut, {n}…|Reste au lit|Sort quand même|Râle|A oublié son parapluie
Ce que {n} collectionne sans le vouloir…|Les chargeurs|Les sacs en tissu|Les tasses|Les onglets ouverts
La chose que {n} ne prête jamais…|Son téléphone|Ses livres|Ses vêtements|Sa nourriture
Le pire voisin pour {n} serait…|Un batteur|Un cuisinier de poisson|Un bavard|Un matinal
Pour {n}, un bon ami, c’est quelqu’un qui…|Fait rire|Écoute|Dit la vérité|Aide à déménager
À la piscine, {n}…|Plonge en bombe|Entre centimètre par centimètre|Fait des longueurs|Reste sur sa serviette
Le fromage {de}…|Un camembert bien fait|Du comté|Du chèvre|Aucun, merci
Quand {n} perd ses clés…|Elles sont dans la poche|Elles sont sur la porte|Tout le quartier cherche|Ça n’arrive jamais
Le dessert {de}…|Au chocolat|Aux fruits|Une glace|Celui des autres
Quand {n} a une minute d’avance…|Impossible|Un café|Un tour sur le téléphone|Un moment de panique
Sur une photo de groupe, {n}…|Sourit parfaitement|A les yeux fermés|Fait une grimace|Tient l’appareil
Le superpouvoir inutile {de}…|Trouver une place de parking|Finir les phrases des autres|Se cogner partout|Connaître l’heure sans montre
Un animal à adopter pour {n}…|Un chat|Un chien|Un poisson|Un animal bizarre
Ce que {n} dit le plus souvent…|« J’arrive »|« T’inquiète »|« J’ai faim »|« C’est pas moi »
En voyage, {n} rapporte…|Des aimants|De la nourriture|Du linge sale|Trois mille photos
Sur la route, {n} chante…|Très juste|Très faux|Dans une langue inventée|Jamais, il faut se concentrer
Le niveau {de} en bricolage…|Un pro|Un clou, deux doigts abîmés|Appelle un ami|Du ruban adhésif partout
Ce que {n} ferait en premier avec une machine à remonter le temps…|Voir les dinosaures|Éviter une gaffe|Jouer les bons numéros|Revoir quelqu’un
À la plage, {n}…|Bronze sans bouger|Construit un château|Reste dans l’eau|Cherche l’ombre
Le petit plaisir {de} après une dure journée…|Un bain|Une série|Un verre entre amis|Aller dormir à 21 h
La résolution {de} au 1er janvier…|Faire du sport|Moins de téléphone|Économiser|Aucune, c’est plus honnête
Dans un escape game, {n}…|Trouve tous les codes|Casse un accessoire|Panique|Surveille le chrono
Au restaurant, au moment de l’addition, {n}…|Propose d’inviter|Calcule au centime|Va aux toilettes|Partage en parts égales
Le meilleur moment de la journée pour {n}…|Le matin tôt|La pause de midi|Le début de soirée|Le milieu de la nuit
Avec un plan de meuble à monter, {n}…|Suit chaque étape|Jette la notice|Finit avec des vis en trop|Attend qu’on le fasse
Ce que {n} regarde le plus en ligne…|Des recettes|Des animaux|Du sport|Des vidéos de gens qui rangent
La chose la plus vieille dans le frigo {de}…|Un pot de moutarde|Un citron|Une sauce mystère|Rien, tout est trié
Dans une fête costumée, {n} vient…|Avec un costume incroyable|Avec un simple chapeau|Sans déguisement|En pirate, comme toujours
La langue que {n} aimerait parler…|L’italien|Le japonais|L’espagnol|La langue des animaux
Au moment de choisir un film, {n}…|Décide en une minute|Lit tous les résumés|Laisse choisir puis critique|S’endort avant
La plante verte {de}…|Est magnifique|Survit de justesse|Est en plastique|Est morte en mars
Si {n} avait un bateau, il s’appellerait…|Un prénom de famille|Un jeu de mots|Un nom de héros|Le Titanic 2
Quand on lui fait un compliment, {n}…|Dit merci|Rougit|Change de sujet|En redemande
Quand {n} raconte une histoire…|Elle est courte et drôle|Elle dure une heure|Elle change à chaque fois|Il manque toujours la fin
Le plus grand rêve {de} en ce moment…|Voyager|Trouver le calme|Lancer un projet|Dormir douze heures
Le jeu préféré {de}…|Les cartes|Les jeux vidéo|Les jeux de société|Les paris stupides
La mémoire {de}…|N’oublie aucun visage|N’oublie aucune dette|Oublie tous les prénoms|Est restée quelque part
Au marché, {n}…|Négocie|Goûte tout|Discute avec les vendeurs|Repart avec un bouquet
Le sandwich {de}…|Jambon-beurre|Poulet crudités|Trois étages au moins|Végétarien
Face à un buffet à volonté, {n}…|Commence par les desserts|Remplit trois assiettes|Prend un peu de tout|Observe et juge
Chez le coiffeur, {n}…|Discute sans arrêt|Ferme les yeux|Dit que c’est parfait et pleure ensuite|Coupe tout seul à la maison
Si {n} devenait invisible une heure…|Écouterait les conversations|Ferait des farces|Entrerait au cinéma|En profiterait pour dormir
À une question gênante, {n}…|Répond franchement|Répond par une blague|Fait semblant de ne pas entendre|Devient tout rouge
La soirée jeux avec {n}, c’est…|Beaucoup de rires|Une guerre totale|Une lecture des règles|Des pauses pour manger
Pour impressionner quelqu’un, {n}…|Cuisine|Fait de l’humour|Raconte ses voyages|Ne fait surtout rien
Le mot qui résume les matins {de}…|Café|Silence|Course|Énergie
Dans un vieux carton {de}, on trouverait…|Des lettres|Des dessins d’enfant|Des câbles inconnus|Des peluches
Pour aller à un rendez-vous, {n}…|Arrive dix minutes avant|Arrive pile à l’heure|Prévient de son retard|Se trompe de jour
Quand un ami est triste, {n}…|Écoute longtemps|Fait des blagues|Apporte à manger|Propose de sortir
En camping, {n}…|Monte la tente en deux minutes|Regrette son lit|Fait un feu parfait|Entend des ours partout
Le côté du lit {de}…|Le gauche|Le droit|Le milieu|En travers
Le devoir d’école que {n} rendait…|Impeccable|Plein de taches|En retard|Copié sur le voisin
Si {n} avait une chaîne de vidéos, ce serait sur…|La cuisine|Les jeux|Les blagues|Les voyages
La décoration {de}…|Très rangée|Un joyeux bazar|Des plantes partout|Des murs encore vides
À la fin d’un paquet de biscuits, {n}…|Laisse le dernier aux autres|Prend le dernier|Range le paquet vide|En ouvre un autre
Pour faire peur à {n}, il suffit…|D’un bruit dans le noir|D’une facture|D’un clown|D’un « il faut qu’on parle »
Les cadeaux {de}…|Trouvés des mois avant|Achetés le 24 au soir|Faits à la main|Toujours une enveloppe
Avec les enfants, {n}…|Est le plus grand gamin|Raconte des histoires|Donne trop de bonbons|Compte les minutes
Pour passer le temps dans un train, {n}…|Dort|Lit|Regarde le paysage|Écoute la conversation d’à côté
La dépense que {n} ne regrette jamais…|Un bon repas|Un concert|Des vêtements|Un voyage
Un matin sans réseau, {n}…|Ne le remarque pas|Respire enfin|Redémarre tout quinze fois|Sort chercher un signal
Quand {n} fait une bêtise…|L’avoue tout de suite|Accuse le chat|Répare en secret|En rit avant tout le monde
Le moyen de transport {de}…|Le vélo|La voiture|Les transports en commun|La marche
Dans la valise {de}, on trouve toujours…|Un maillot de bain, même en hiver|Une pharmacie complète|Trois livres|Une seule chaussette
La chose que {n} apprendrait en premier…|Un instrument|Une langue|Piloter un avion|Faire de la magie
En cas de panne d’électricité, {n}…|Allume des bougies|Raconte des histoires qui font peur|Va se coucher|Mange toute la glace qui fond
Le héros qui ressemble le plus à {n}…|Sherlock Holmes|Indiana Jones|Obélix|Gaston Lagaffe
Une nuit blanche avec {n}, c’est à cause…|D’une fête|D’un livre|D’une insomnie|D’une conversation sans fin
Si {n} dirigeait un pays, la première loi serait…|La sieste obligatoire|Le fromage gratuit|Les week-ends de trois jours|Le silence avant 10 heures
Le rapport {de} aux horoscopes…|Y croit un peu|En rit|Lit celui des autres|Ne connaît pas son signe
Dans une chorale, {n}…|Chante le solo|Bouge les lèvres sans bruit|Rit au mauvais moment|Dirige tout le monde
Le bruit de fond idéal {de}…|La pluie|Une radio|Des conversations|Rien du tout
Pour {n}, une bonne sieste dure…|Dix minutes|Une heure|Tout l’après-midi|La sieste, c’est pour les autres
Au zoo, {n} reste devant…|Les singes|Les fauves|Les manchots|La boutique
La couleur {de}…|Le bleu|Le vert|Le rouge|Le noir
Le goûter {de} enfant…|Du pain et du chocolat|Des gâteaux industriels|Un fruit|Tout ce qui traînait
À la fête foraine, {n} file vers…|Les autos tamponneuses|Le tir à la carabine|La maison hantée|Le stand de churros
Le talent {de} avec les prénoms…|Les retient tous|Les mélange|Appelle tout le monde « toi »|Invente des surnoms
À un appel inconnu, {n}…|Décroche avec curiosité|Laisse sonner|Cherche le numéro en ligne|Imite un répondeur
Le pire oubli {de}…|Un anniversaire|Une casserole sur le feu|Un rendez-vous|Ses clés à l’intérieur
Dans un musée, {n}…|Lit chaque panneau|Fait le tour en vingt minutes|Cherche la cafétéria|Imite les statues
Pour {n}, le bonheur tient dans…|Un bon lit|Un bon repas|Une bonne compagnie|Un bon silence
Si {n} avait un perroquet, il répéterait…|Un gros mot|Une chanson|« À table »|« C’est où mon téléphone ? »
Le style de conduite {de}…|Prudent|Sportif|Bavard|Passager, et c’est très bien
L’odeur préférée {de}…|Le pain chaud|L’herbe coupée|Le café|La pluie sur le sol chaud
Au moment de la vaisselle, {n}…|Lave tout de suite|Laisse tremper trois jours|Essuie en chantant|A soudain un appel urgent
Dans un château hanté, {n}…|Ouvre toutes les portes|Reste collé au groupe|Discute avec le fantôme|Attend dans la voiture
Le voyage {de} idéal…|Un grand road trip|Un hôtel sans bouger|Un trek au bout du monde|Une ville et ses restaurants
Ce qui fait craquer {n} au marché de Noël…|Les gaufres|Les petites décorations|Le vin ou le jus chaud|Rien, il fait trop froid
Le rôle {de} dans un braquage de film…|Le cerveau|Le chauffeur|L’expert en déguisements|La personne qui éternue
Le mot que {n} utilise trop…|« Genre »|« Du coup »|« Franchement »|« Bref »
Pour ses 80 ans, {n} aura…|Un vélo de course|Une grande tablée|Des histoires invérifiables|Un groupe de rock
Le petit-déjeuner {de}…|Sucré|Salé|Un café, c’est tout|Ce qui reste d’hier soir
À la bibliothèque, {n} prend…|Un gros roman|Une bande dessinée|Un guide de voyage|Une place pour dormir
La vengeance {de}…|Un regard noir|Une blague bien préparée|Un silence de trois jours|Aucune, tout est oublié
Le moment où {n} devient sérieux ou sérieuse…|Quand il y a à manger|Quand on joue|Quand on parle d’argent|Jamais vu
La phobie secrète {de}…|Les pigeons|Les ascenseurs|Les aiguilles|Les appels téléphoniques
Le cadeau raté reçu par {n}, sa réaction…|« Oh, j’adore ! »|Un silence gênant|« Tu as gardé le ticket ? »|Un fou rire
La danse {de}…|Le slow|Le rock|La macarena|Un hochement de tête au bar
Pour {n}, faire du sport, c’est…|Un besoin|Une punition|Porter les courses|Un joli survêtement
Si {n} avait un restaurant, la spécialité serait…|Les frites|Un plat de famille|Un dessert géant|Les plats livrés par un autre
La superstition {de}…|Ne passe pas sous une échelle|Touche du bois|Croise les doigts|Aucune
En voiture, la place {de}…|Au volant|Devant, à côté|Derrière, à la fenêtre|Au milieu, avec les genoux serrés
La météo intérieure {de} le lundi matin…|Grand soleil|Brouillard|Orage|Neige, tout est fermé
Le premier concert {de}…|Une grande star|Un groupe du coin|Un spectacle pour enfants|Toujours pas fait
Dans une file d’attente, {n}…|Discute avec tout le monde|Soupire très fort|Change de file au mauvais moment|Repart sans rien
Le petit luxe que {n} mérite…|Un massage|Un grand restaurant|Quelqu’un qui fait le ménage|Une semaine sans réveil
L’objet que {n} emmène partout…|Une gourde|Un chargeur|Un baume à lèvres|Un vieux ticket froissé
Pour se cacher, {n} choisirait…|Un placard|Derrière un rideau|Un autre pays|Sous la table avec le dessert
Pour {n}, Noël, c’est surtout…|La famille|Le repas|Les cadeaux|La fin des vacances qui approche`,Q_QUI=`arriverait en retard à son propre mariage ?
survivrait le plus longtemps sur une île déserte ?
finirait célèbre sans l’avoir cherché ?
garderait le mieux un très gros secret ?
adopterait dix animaux sur un coup de tête ?
pleurerait devant une publicité ?
se perdrait avec un GPS allumé ?
oublierait l’anniversaire de tout le monde ?
serait le meilleur complice pour un braquage ?
craquerait en premier pendant l’interrogatoire ?
parlerait à une plante verte ?
répondrait à un message trois semaines plus tard ?
deviendrait président par accident ?
mangerait la dernière part sans demander ?
dépenserait tout le jour de la paie ?
s’endormirait en plein film ?
gagnerait un concours de mauvaise foi ?
partirait vivre à l’autre bout du monde demain ?
connaît les paroles de toutes les chansons ?
se ferait mordre en premier par un zombie ?
rirait au pire moment ?
écrirait le message à la mauvaise personne ?
garderait un ticket de caisse de 2014 ?
deviendrait ami avec un inconnu dans le train ?
relancerait la soirée à trois heures du matin ?
partirait de la soirée sans dire au revoir ?
croirait à la blague la plus grosse ?
inventerait une excuse incroyable ?
gagnerait à cache-cache aujourd’hui encore ?
mettrait le feu en faisant cuire des pâtes ?
passerait un mois sans téléphone ?
serait insupportable avec un million en poche ?
donnerait sa chemise à un ami ?
appellerait pour raconter un rêve ?
se vexerait en perdant à ce jeu ?
a le rire le plus reconnaissable ?
donne les meilleurs conseils ?
ne suit jamais ses propres conseils ?
serait le méchant dans un film ?
mourrait en premier dans un film d’horreur ?
ferait le tour du monde à vélo ?
se réconcilierait en premier après une dispute ?
achèterait un objet inutile à minuit ?
tient le moins bien debout sur des patins ?
raconte toujours la même histoire ?
aurait le plus de choses à cacher ?
lirait les conditions générales jusqu’au bout ?
pourrait animer une émission de télé ?
négocierait le prix d’une baguette ?
se lèverait à cinq heures pour voir le soleil ?
imite le mieux les autres ?
garderait son calme dans un ascenseur en panne ?
casserait un verre ce soir ?
survivrait à une semaine sans café ni sucre ?
tomberait dans le piège d’un faux héritage ?
ferait le meilleur loup-garou ?
pourrait vivre dans une cabane au fond des bois ?
passerait la nuit dans une maison hantée pour dix euros ?
raconterait sa vie à un chauffeur de taxi ?
ferait la meilleure voix de dessin animé ?
garderait un caillou parce qu’il est joli ?
oublierait où est garée la voiture ?
applaudirait à l’atterrissage de l’avion ?
gagnerait un concours de grimaces ?
apprivoiserait un pigeon ?
finirait un puzzle de cinq mille pièces ?
tomberait de sa chaise ce soir ?
arriverait en pyjama à un rendez-vous ?
inviterait tout l’immeuble à dîner ?
tiendrait le plus longtemps sans parler ?
ferait croire n’importe quoi à n’importe qui ?
adresserait la parole à une célébrité sans la reconnaître ?
serait capable de se marier à Las Vegas ?
ouvrirait un bar sur une plage ?
aurait un chapeau pour chaque occasion ?
ferait demi-tour pour caresser un chien ?
se ferait enfermer dans un musée ?
rirait tout seul en repensant à une blague ?
serait le meilleur espion ?
serait le pire espion ?
ferait la sieste n’importe où ?
gagnerait un marathon par erreur ?
dirait « on est presque arrivés » pendant trois heures ?
mangerait un insecte pour gagner un pari ?
mettrait du ketchup sur tout ?
finirait toutes les assiettes ?
goûterait le plat le plus piquant ?
rate toujours les pâtes ?
ferait un gâteau à trois étages un mardi soir ?
survivrait uniquement avec des céréales ?
cacherait du chocolat pour ne pas partager ?
commanderait une pizza après un repas complet ?
ferait le tour de la ville pour un bon croissant ?
renverserait son verre sur la nappe blanche ?
porterait des chaussettes dépareillées sans le savoir ?
passe le plus de temps devant le miroir ?
achèterait un vêtement et ne le porterait jamais ?
aurait le déguisement le plus fou au carnaval ?
lancerait une mode sans le vouloir ?
se teindrait les cheveux en bleu demain ?
se ferait tatouer un prénom avec une faute ?
a le sac le plus rempli de choses inutiles ?
marcherait pieds nus en ville ?
garderait le même manteau pendant vingt ans ?
serait élu maire de son village ?
écrirait un roman de mille pages ?
monterait un groupe de rock à cinquante ans ?
deviendrait millionnaire avec une idée absurde ?
perdrait sa fortune en une semaine ?
gagnerait une émission de cuisine ?
serait éliminé dès la première semaine d’une télé-réalité ?
ferait le meilleur commentateur de football ?
ferait un discours de remerciement de vingt minutes ?
aurait sa statue sur une place ?
serait le meilleur professeur ?
se ferait renvoyer de l’école de magie ?
dirigerait un équipage de pirates ?
s’inscrirait au premier voyage vers Mars ?
trouverait un trésor avec un détecteur de métaux ?
serait le meilleur détective ?
résoudrait l’énigme avant tout le monde ?
tomberait dans un piège évident ?
serait ami avec un extraterrestre ?
apprendrait à parler aux dauphins ?
aurait peur de son ombre ?
crierait le plus fort dans un train fantôme ?
monterait sur scène au premier rappel ?
connaît les pas de toutes les danses ?
danse le plus mal, mais avec le cœur ?
chante le plus faux ?
mettrait la même chanson dix fois de suite ?
connaît les répliques de films par cœur ?
pleurerait devant un dessin animé ?
raconterait la fin du film sans faire exprès ?
s’attacherait le plus à un personnage de série ?
regarderait une saison entière en une nuit ?
resterait bloqué dans un jeu vidéo tout un week-end ?
triche le mieux aux cartes ?
lirait les règles en entier avant de jouer ?
inventerait des règles pour gagner ?
renverserait le plateau en perdant ?
fêterait une victoire comme une Coupe du monde ?
se blesserait en jouant au ping-pong ?
ferait un marquage au sol avant une partie de pétanque ?
courrait le plus vite devant un taureau ?
abandonnerait le sport après une séance ?
sauterait en parachute sans réfléchir ?
demanderait une pause au bout de cent mètres ?
nagerait avec des requins ?
resterait en bas de la grande roue ?
raterait son avion ?
prendrait le train dans le mauvais sens ?
partirait en voyage sans valise ?
prendrait trois valises pour deux jours ?
parlerait français plus fort pour se faire comprendre à l’étranger ?
se ferait des amis dans un ascenseur ?
rapporterait le souvenir le plus moche ?
attraperait un coup de soleil en avril ?
ferait dix kilomètres à pied pour éviter un bus ?
planterait la tente à l’envers ?
allumerait un feu avec deux bouts de bois ?
serait le chef sur une île déserte ?
mangerait les provisions en cachette sur l’île ?
construirait le radeau ?
se perdrait dans son propre quartier ?
répond le plus vite aux messages ?
envoie les messages vocaux les plus longs ?
a le plus de messages non lus ?
appellerait au lieu d’écrire ?
répondrait « ok » à une déclaration d’amour ?
aimerait par erreur une photo d’il y a six ans ?
a le mot de passe le plus facile à deviner ?
passerait la journée à regarder des vidéos de chats ?
casserait son téléphone pour la troisième fois ?
croirait un message qui promet un héritage ?
dit toujours « j’arrive » en étant encore au lit ?
trouve toujours une bonne raison d’être en retard ?
arriverait un jour trop tôt ?
prépare tout trois mois à l’avance ?
fait tout la veille au soir ?
range par couleur ?
a la chambre la plus en désordre ?
retrouverait un sandwich oublié dans son sac ?
garde tous les emballages au cas où ?
répare tout avec du ruban adhésif ?
monterait un meuble à l’envers ?
casserait un objet en voulant le réparer ?
arroserait une plante en plastique ?
a la main la plus verte ?
sauverait une araignée ?
donnerait un prénom à son aspirateur ?
dormirait avec dix peluches ?
parle en dormant ?
ronfle le plus fort ?
se lève le plus tôt ?
dormirait jusqu’à quinze heures ?
est insupportable avant son café ?
ne sait jamais quel jour on est ?
fait les meilleurs câlins ?
fait les plus beaux cadeaux ?
offrirait un cadeau déjà reçu ?
se souvient de tous les anniversaires ?
défendrait un ami contre le monde entier ?
serait là à quatre heures du matin en cas de problème ?
dit toujours la vérité, même quand il ne faudrait pas ?
ment le plus mal ?
boude le plus longtemps ?
pardonne le plus vite ?
a toujours le dernier mot ?
change d’avis toutes les cinq minutes ?
met deux heures à choisir un film ?
dirait oui à n’importe quel défi ?
regrette toujours ce qu’il vient de commander ?
ferait rire un garde royal ?
rirait pendant une minute de silence ?
raconte les pires blagues ?
rit de ses propres blagues avant la fin ?
comprend la blague trois minutes après ?
ferait le plus beau discours de mariage ?
attraperait le bouquet de la mariée ?
aurait cinq enfants ?
aurait cinq chats ?
tomberait amoureux en vacances ?
rédigerait une lettre d’amour à la main ?
aura le plus d’histoires à raconter à 80 ans ?
sera le papi ou la mamie la plus drôle ?
ne changera jamais ?
serait un excellent fantôme ?
survivrait au Moyen Âge ?
serait roi ou reine dans une autre vie ?
aurait été pirate au dix-huitième siècle ?
gagnerait un duel de regards ?
gagnerait un concours de rots ?
négocierait avec un dragon ?
adopterait le dragon ?
provoquerait la fin du monde en appuyant sur un bouton ?
serait le seul à avoir lu le mode d’emploi ?`,QZ_THEMES={geo:`Quel est le plus long fleuve de France ?|La Loire|Le Rhône|La Seine|La Garonne|Avec environ 1 006 kilomètres, elle prend sa source en Ardèche et rejoint l’Atlantique à Saint-Nazaire.
Quelle est la capitale de l’Australie ?|Canberra|Sydney|Melbourne|Perth|La ville a été bâtie exprès au début du XXe siècle pour départager Sydney et Melbourne.
Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver|La reine Victoria a choisi cette ville, entre l’Ontario anglophone et le Québec francophone.
Quel est le plus grand océan ?|Le Pacifique|L’Atlantique|L’océan Indien|L’Arctique|À lui seul, il couvre environ un tiers de la surface de la Terre.
Quel pays a la forme d’une botte ?|L’Italie|La Grèce|Le Portugal|La Croatie|Sa pointe semble donner un coup de pied à la Sicile.
Dans quel pays se trouve le Machu Picchu ?|Le Pérou|La Bolivie|Le Chili|Le Mexique|Cette cité inca est perchée à environ 2 400 mètres dans les Andes, près de Cuzco.
Quelle mer borde la ville de Nice ?|La Méditerranée|L’Adriatique|La mer du Nord|La mer Noire|La ville donne sur la baie des Anges, bordée par la promenade des Anglais.
Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya|Mustafa Kemal Atatürk y a installé la capitale en 1923, à la place d’Istanbul.
Quelle est la capitale du Brésil ?|Brasilia|Rio de Janeiro|São Paulo|Salvador|Cette ville moderne, inaugurée en 1960, a remplacé Rio de Janeiro.
Quel est le plus petit État du monde ?|Le Vatican|Monaco|Saint-Marin|Le Liechtenstein|Il mesure à peine 0,44 km² et se trouve en plein cœur de Rome.
Quel désert couvre le nord de l’Afrique ?|Le Sahara|Le Kalahari|Le Gobi|Le Namib|C’est le plus grand désert chaud du monde, presque aussi vaste que les États-Unis.
Quel est le plus haut sommet des Alpes ?|Le mont Blanc|Le Cervin|Le mont Rose|L’Eiger|Il culmine à un peu plus de 4 805 mètres, une hauteur qui varie avec la neige du sommet.
Quelle ville est traversée par le Danube ?|Vienne|Berlin|Prague|Varsovie|Le Danube traverse aussi Bratislava, Budapest et Belgrade, un record de capitales.
Quelle est la capitale du Portugal ?|Lisbonne|Porto|Faro|Coimbra|Elle est bâtie sur des collines, à l’embouchure du Tage.
Quelle est la capitale du Maroc ?|Rabat|Casablanca|Marrakech|Fès|Casablanca est plus peuplée, mais le roi et le gouvernement siègent à Rabat.
Quelle est la capitale de la Suisse ?|Berne|Zurich|Genève|Bâle|La Suisse n’a pas de capitale officielle : Berne est la « ville fédérale ».
Quelle est la capitale du Vietnam ?|Hanoï|Hô Chi Minh-Ville|Hué|Da Nang|Hô Chi Minh-Ville, l’ancienne Saïgon, est plus peuplée, mais le pouvoir est à Hanoï.
Quelle est la capitale de l’Argentine ?|Buenos Aires|Córdoba|Rosario|Mendoza|Elle se trouve sur le Río de la Plata, et ses habitants s’appellent les Porteños.
Quelle est la capitale du Kenya ?|Nairobi|Mombasa|Kampala|Dodoma|Son nom vient d’une expression massaï qui évoque l’eau fraîche.
Quelle est la capitale de la Norvège ?|Oslo|Bergen|Stockholm|Trondheim|La ville s’est appelée Christiania, puis Kristiania, jusqu’en 1925.
Quelle est la capitale de l’Islande ?|Reykjavik|Akureyri|Tórshavn|Nuuk|C’est la capitale d’un État souverain la plus au nord du monde.
Quelle est la capitale de la Mongolie ?|Oulan-Bator|Astana|Tachkent|Bichkek|Près de la moitié des Mongols vivent dans cette ville aux hivers glacials.
Quelle est la capitale du Pérou ?|Lima|Cuzco|Quito|La Paz|Fondée par le conquistador Pizarro en 1535, elle borde l’océan Pacifique.
Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Hamilton|Auckland est bien plus grande, mais Wellington est la capitale depuis 1865.
Quelle est la capitale du Sénégal ?|Dakar|Bamako|Saint-Louis|Conakry|La ville occupe la pointe la plus à l’ouest du continent africain.
Quel est le plus grand pays du monde par la superficie ?|La Russie|Le Canada|La Chine|Les États-Unis|Avec 17 millions de km², elle couvre onze fuseaux horaires.
Quel pays partage la plus longue frontière terrestre avec la France ?|Le Brésil|L’Espagne|La Belgique|L’Allemagne|Grâce à la Guyane, la France partage environ 730 kilomètres de frontière avec le Brésil.
Quelle chaîne de montagnes sépare la France de l’Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges|Leur plus haut sommet, l’Aneto, dépasse 3 400 mètres et se trouve en Espagne.
Quel est le plus haut sommet d’Afrique ?|Le Kilimandjaro|Le mont Kenya|Le Toubkal|Le mont Cameroun|Ce volcan de Tanzanie culmine à 5 895 mètres.
Quel détroit sépare l’Espagne du Maroc ?|Gibraltar|Le Bosphore|Magellan|Ormuz|À son point le plus étroit, il ne mesure qu’environ 14 kilomètres.
Dans quel pays se trouve la ville de Tombouctou ?|Le Mali|Le Niger|Le Tchad|La Mauritanie|Cette ancienne cité du désert était un grand centre du commerce et du savoir islamique.
Quelle est la plus grande île de la Méditerranée ?|La Sicile|La Sardaigne|Chypre|La Corse|Elle dépasse de peu la Sardaigne, sa voisine.
À quel pays appartiennent les îles Canaries ?|L’Espagne|Le Portugal|Le Maroc|La France|Elles se trouvent pourtant au large du Maroc, dans l’Atlantique.
Quelle ville française est la préfecture du Bas-Rhin ?|Strasbourg|Colmar|Mulhouse|Metz|La ville accueille aussi le Parlement européen.
Quel fleuve traverse Bordeaux ?|La Garonne|La Loire|L’Adour|La Charente|Elle rejoint ensuite la Dordogne pour former l’estuaire de la Gironde.
Quel fleuve traverse Londres ?|La Tamise|La Severn|Le Shannon|La Mersey|Elle passe devant le Parlement et sous le Tower Bridge.
Quel fleuve traverse Le Caire ?|Le Nil|Le Tigre|L’Euphrate|Le Jourdain|Il se sépare en delta juste après la ville, avant la Méditerranée.
Dans quel pays peut-on visiter les temples d’Angkor ?|Le Cambodge|La Thaïlande|Le Laos|La Birmanie|Le plus célèbre, Angkor Vat, figure sur le drapeau du pays.
Quel pays compte le plus d’habitants en Afrique ?|Le Nigeria|L’Égypte|L’Éthiopie|L’Afrique du Sud|Il compte plus de 200 millions d’habitants.
Combien de pays ont une frontière avec le Portugal ?|Un|Deux|Trois|Aucun|Son seul voisin est l’Espagne. À l’ouest et au sud, il n’y a que l’océan.
Quel océan borde la côte est des États-Unis ?|L’Atlantique|Le Pacifique|L’Arctique|L’océan Indien|La côte ouest, elle, donne sur le Pacifique.
Quel lac est le plus profond du monde ?|Le lac Baïkal|Le lac Tanganyika|Le lac Supérieur|Le lac Victoria|Ce lac de Sibérie descend à plus de 1 600 mètres.
Dans quelle région se trouve Quimper ?|La Bretagne|La Normandie|Les Pays de la Loire|La Nouvelle-Aquitaine|C’est la préfecture du Finistère, célèbre pour sa faïence.
Quelle ville est à cheval sur l’Europe et l’Asie ?|Istanbul|Moscou|Athènes|Tbilissi|Le détroit du Bosphore sépare ses deux rives.
Quel pays entoure entièrement le Lesotho ?|L’Afrique du Sud|La Namibie|Le Botswana|Le Mozambique|Ce petit royaume de montagnes est une enclave dans son unique voisin.
Quelle est la capitale de la Roumanie ?|Bucarest|Budapest|Sofia|Cluj|On l’a surnommée le petit Paris de l’Est entre les deux guerres.
Quelle île française est surnommée l’île de Beauté ?|La Corse|La Réunion|Belle-Île|L’île de Ré|Son point culminant, le Monte Cinto, dépasse 2 700 mètres.
Quel volcan domine la ville de Naples ?|Le Vésuve|L’Etna|Le Stromboli|Le Vulcano|Sa dernière éruption date de 1944.
Quel est le plus long fleuve d’Europe ?|La Volga|Le Danube|Le Rhin|Le Dniepr|Elle parcourt plus de 3 500 kilomètres en Russie avant la mer Caspienne.
Dans quel pays se trouve la Transylvanie ?|La Roumanie|La Hongrie|La Slovaquie|La Serbie|C’est la région associée au comte Dracula de Bram Stoker.
Quelle est la capitale de l’Inde ?|New Delhi|Bombay|Calcutta|Bangalore|Les Britanniques y ont transféré la capitale depuis Calcutta au début du XXe siècle.
Quel désert est réputé le plus aride, au nord du Chili ?|L’Atacama|Le Gobi|Le Sonora|Le Mojave|Certaines de ses stations météo n’ont presque jamais mesuré de pluie.
Dans quelle ville se trouve la Cannebière ?|Marseille|Toulon|Nice|Montpellier|Cette grande avenue descend jusqu’au Vieux-Port.
Quelle est la capitale de l’Écosse ?|Édimbourg|Glasgow|Aberdeen|Inverness|Glasgow est plus peuplée, mais le Parlement écossais siège à Édimbourg.
Quelle est la capitale de la Corée du Sud ?|Séoul|Busan|Pyongyang|Taipei|Près de la moitié des Sud-Coréens vivent dans la ville ou autour d’elle.
Quelle est la capitale de la Finlande ?|Helsinki|Tallinn|Stockholm|Riga|Un ferry la relie en deux heures environ à Tallinn, en Estonie.
Quelle est la capitale de Cuba ?|La Havane|Santiago|Kingston|Saint-Domingue|Elle est célèbre pour ses vieilles voitures américaines des années 1950.
Quelle est la capitale de l’Éthiopie ?|Addis-Abeba|Nairobi|Khartoum|Kampala|Elle accueille le siège de l’Union africaine.
Quelle est la capitale de la Pologne ?|Varsovie|Cracovie|Gdansk|Prague|Son centre ancien a été reconstruit après la Seconde Guerre mondiale.
Quelle est la capitale de la Bulgarie ?|Sofia|Bucarest|Belgrade|Skopje|Son nom signifie « sagesse » en grec, comme le prénom.
Dans quel pays se trouve la ville de Marrakech ?|Le Maroc|La Tunisie|L’Algérie|L’Égypte|On la surnomme la ville rouge, à cause de la couleur de ses murs.
Quel est le plus petit océan du monde ?|L’Arctique|L’Atlantique|L’océan Indien|Le Pacifique|Une grande partie est couverte de glace, surtout l’hiver.
Quel canal relie la mer Méditerranée à la mer Rouge ?|Le canal de Suez|Le canal de Panama|Le canal de Corinthe|Le canal du Midi|Ouvert en 1869, il évite aux bateaux de contourner l’Afrique.
Quelle ville est la préfecture du Rhône ?|Lyon|Grenoble|Valence|Saint-Étienne|La Saône y rejoint le Rhône.
Quelle mer borde la ville de Venise ?|L’Adriatique|La mer Égée|La mer Noire|La mer Tyrrhénienne|La ville est bâtie sur plus de cent petites îles, dans une lagune.
Quel pays a la forme d’une longue bande de plus de 4 000 kilomètres ?|Le Chili|L’Argentine|Le Pérou|La Norvège|Il ne mesure en moyenne que 180 kilomètres de large environ.
Quel pays possède la ville de Dubrovnik ?|La Croatie|La Grèce|L’Albanie|La Slovénie|Ses remparts ont servi de décor à « Game of Thrones ».
Dans quelle mer se trouve l’île de la Jamaïque ?|La mer des Caraïbes|La mer Rouge|La mer du Nord|La mer de Chine|Son nom viendrait d’une langue amérindienne et signifierait « terre des sources ».`,monde:`Quelle est la monnaie du Japon ?|Le yen|Le yuan|Le won|Le baht|Son symbole est ¥, et son nom signifie « rond » en japonais.
Quelle ville est surnommée la Grosse Pomme ?|New York|Los Angeles|Chicago|Boston|Un journaliste sportif, John J. Fitz Gerald, a popularisé ce surnom dans les années 1920.
Dans quel pays se déroule la fête de la bière de Munich ?|L’Allemagne|L’Autriche|La Suisse|La Belgique|L’Oktoberfest commence en réalité en septembre.
Quelle organisation a son siège à Genève ?|La Croix-Rouge internationale|L’OTAN|L’UNESCO|Interpol|Elle est née dans cette ville en 1863, à l’initiative d’Henry Dunant.
Dans quel pays danse-t-on traditionnellement le flamenco ?|L’Espagne|Le Portugal|L’Argentine|Le Mexique|Cet art vient surtout d’Andalousie et mêle chant, guitare et danse.
Dans quelle ville est né le tango, avec Montevideo ?|Buenos Aires|La Havane|Lima|Séville|Il est apparu à la fin du XIXe siècle sur les deux rives du Río de la Plata.
Quelle est la monnaie du Royaume-Uni ?|La livre sterling|L’euro|La couronne|Le dollar|C’est l’une des plus anciennes monnaies encore utilisées.
Quelle est la monnaie de l’Inde ?|La roupie|Le baht|Le dirham|Le yuan|Son symbole, ₹, date seulement de 2010.
Quelle est la monnaie de la Suède ?|La couronne|L’euro|Le florin|Le mark|Les Suédois ont refusé l’euro par référendum en 2003.
Quel vêtement traditionnel japonais se ferme avec un obi ?|Le kimono|Le sari|Le poncho|Le boubou|L’obi est une large ceinture nouée dans le dos.
Quel vêtement traditionnel porte-t-on en Écosse ?|Le kilt|Le dirndl|Le poncho|Le caftan|Son motif à carreaux s’appelle le tartan.
Quelle fête mexicaine honore les ancêtres début novembre ?|Le jour des Morts|La Pâque|Le carnaval|La Saint-Patrick|Les familles dressent des autels avec des fleurs orange, des bougies et des photos.
Quel pays fête la Saint-Patrick, son saint patron, le 17 mars ?|L’Irlande|L’Écosse|Le pays de Galles|L’Australie|Selon la légende, saint Patrick expliquait la Trinité avec un trèfle.
Que lance-t-on pendant la fête indienne de Holi ?|Des poudres colorées|Des tomates|Des pétales séchés|Des lanternes|Cette fête des couleurs célèbre l’arrivée du printemps.
Que se lance-t-on à la Tomatina, en Espagne ?|Des tomates|Des oranges|De la farine|Des œufs|Cette bataille a lieu à Buñol, le dernier mercredi d’août.
Quel mois est sacré et jeûné chez les musulmans ?|Le ramadan|Le muharram|Le safar|Le rajab|C’est le neuvième mois du calendrier musulman, qui suit la Lune.
Quelle ville est célèbre pour son carnaval et ses masques sur les canaux ?|Venise|Bruges|Amsterdam|Vérone|Les masques permettaient de se mêler aux autres sans montrer son rang.
Quel animal est sacré pour les hindous ?|La vache|Le tigre|Le paon|Le buffle|Elle symbolise la vie et la générosité, notamment grâce à son lait.
Combien de couleurs compte le drapeau de l’Italie ?|Trois|Deux|Quatre|Cinq|Vert, blanc et rouge, en bandes verticales.
Quel pays a une feuille d’érable sur son drapeau ?|Le Canada|Le Liban|Le Japon|La Suède|Ce drapeau n’a été adopté qu’en 1965.
Quel arbre figure sur le drapeau du Liban ?|Le cèdre|L’olivier|Le palmier|Le cyprès|Cet arbre est cité de nombreuses fois dans la Bible.
Quel pays n’a pas un drapeau rectangulaire ?|Le Népal|Le Bhoutan|Le Sri Lanka|Cuba|Il est formé de deux triangles superposés, avec la Lune et le Soleil.
Comment dit-on « merci » en japonais ?|Arigato|Sayonara|Konnichiwa|Sushi|Pour être plus poli, on dit « arigato gozaimasu ».
Comment dit-on « bonjour » en grec ?|Kalimera|Efharisto|Yamas|Opa|Le mot vient de « bonne journée » et se dit surtout le matin.
Que veut dire « hakuna matata » en swahili ?|Sans souci|Bon voyage|Vive le roi|Bonne chance|L’expression est devenue célèbre avec « Le Roi lion ».
Quelle langue parle-t-on au Brésil ?|Le portugais|L’espagnol|Le brésilien|L’italien|Le pays fut une colonie portugaise jusqu’en 1822.
Combien de langues officielles compte la Belgique ?|Trois|Deux|Une|Quatre|Le néerlandais, le français et l’allemand.
Dans quel pays offre-t-on des poupées gigognes appelées matriochkas ?|La Russie|La Finlande|La Chine|L’Autriche|Leur nom vient du prénom Matriona, qui évoque la mère de famille.
Dans quel pays se trouve la tour de Pise ?|L’Italie|L’Espagne|La Grèce|La Croatie|Elle penche parce que le sol est trop mou sous ses fondations.
Quelle ville est surnommée la Ville éternelle ?|Rome|Athènes|Jérusalem|Le Caire|Les poètes romains de l’Antiquité l’appelaient déjà ainsi.
Quel monument indien l’empereur Shah Jahan a-t-il fait bâtir pour son épouse ?|Le Taj Mahal|Le Fort Rouge|Le Temple d’or|Le palais des Vents|Ce mausolée de marbre blanc fut construit pour Mumtaz Mahal.
Comment s’appelle la danse guerrière des Maoris ?|Le haka|La hula|Le tamouré|La capoeira|Les All Blacks l’exécutent avant leurs matchs de rugby.
Quel art martial brésilien ressemble à une danse ?|La capoeira|Le judo|Le krav-maga|Le muay-thaï|Elle a été développée par des esclaves venus d’Afrique.
De quel archipel vient la hula ?|Hawaï|Les Canaries|Les Philippines|Les Maldives|Les gestes des danseurs racontent une histoire.
Quelle ville est surnommée la Cité des anges ?|Los Angeles|San Francisco|Miami|Las Vegas|Son nom vient de l’espagnol, « les anges ».
Comment appelle-t-on le bain de vapeur finlandais ?|Le sauna|Le hammam|L’onsen|Le jacuzzi|On compte plusieurs millions de saunas pour 5,5 millions de Finlandais.
Quel jour les Américains célèbrent-ils leur fête nationale ?|Le 4 juillet|Le 14 juillet|Le 1er mai|Le 25 novembre|Cette date rappelle la Déclaration d’indépendance de 1776.
Quel fruit sculpte-t-on pour Halloween ?|La citrouille|La pastèque|Le melon|La noix de coco|Les Irlandais sculptaient à l’origine des navets.
Comment appelle-t-on la maison de glace des Inuits ?|L’igloo|Le tipi|La yourte|La case|La neige tassée isole très bien : il y fait bien plus chaud que dehors.
Quelle habitation ronde utilisent les nomades de Mongolie ?|La yourte|Le tipi|Le chalet|L’isba|Sa structure en bois et en feutre se démonte en quelques heures.
Quelle est la monnaie de la Suisse ?|Le franc|L’euro|Le mark|La couronne|C’est le dernier pays d’Europe à utiliser une monnaie appelée franc, avec son voisin le Liechtenstein.
Quelle est la monnaie de la Pologne ?|Le zloty|La couronne|Le forint|Le leu|Son nom signifie « en or ».
Quelle est la monnaie du Mexique ?|Le peso|Le real|Le dollar|Le sol|Le signe $ a d’abord servi pour le peso, avant le dollar.
Quel animal figure sur le drapeau de l’Albanie ?|Un aigle à deux têtes|Un lion|Un dragon|Un cheval|Il est noir sur fond rouge.
Quelle couleur occupe le drapeau du Japon, avec le blanc ?|Le rouge|Le bleu|Le vert|Le jaune|Le disque représente le Soleil : le Japon est le « pays du Soleil levant ».
Comment dit-on « bonjour » en espagnol ?|Buenos días|Bom dia|Guten Tag|Dobry den|On dit « buenas tardes » l’après-midi et « buenas noches » le soir.
Comment dit-on « merci » en allemand ?|Danke|Bitte|Grazie|Tack|« Bitte » veut dire à la fois « s’il vous plaît » et « de rien ».
Que veut dire « ciao » en Italie ?|Bonjour ou au revoir|Merci beaucoup|Bon appétit|S’il vous plaît|Le mot vient d’une expression vénitienne qui voulait dire « je suis votre esclave ».
Quel chapeau à larges bords est typique du Mexique ?|Le sombrero|Le panama|Le béret|Le fez|Son nom vient de « sombra », l’ombre.
De quel pays vient en réalité le chapeau panama ?|L’Équateur|Le Panama|Le Mexique|Cuba|Il a pris ce nom en transitant par le Panama.
Quelle danse à deux vient de Vienne et se danse à trois temps ?|La valse|La salsa|Le rock|La polka|Elle a choqué au début, car les danseurs se tenaient enlacés.
Quelle ville organise un carnaval géant avec des écoles de samba ?|Rio de Janeiro|Nice|Dunkerque|Venise|Les écoles défilent dans un stade spécial, le Sambodrome.
Avec quoi mange-t-on traditionnellement au Japon ?|Des baguettes|Une fourchette|Les pieds|Une louche|On évite de les planter dans le riz : ce geste rappelle les funérailles.`,histoire:`Quel roi était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Henri IV|Il avait choisi le Soleil comme emblème et a dansé le rôle d’Apollon.
Où Napoléon est-il mort ?|À Sainte-Hélène|À l’île d’Elbe|À Waterloo|À Paris|Il est mort en 1821 sur cette île perdue dans l’Atlantique Sud.
Quel pays a offert la statue de la Liberté aux États-Unis ?|La France|Le Royaume-Uni|L’Italie|L’Espagne|Le sculpteur Bartholdi l’a dessinée, et Gustave Eiffel a conçu sa charpente.
Quelle est la couleur du cheval blanc d’Henri IV ?|Blanc|Gris|Noir|Bai|La réponse est dans la question ! C’est une vieille devinette française.
Quel roi de France fut guillotiné en 1793 ?|Louis XVI|Louis XV|Charles X|Louis XVIII|Il fut exécuté le 21 janvier sur l’actuelle place de la Concorde.
Qui fut la dernière reine de la monarchie d’Ancien Régime ?|Marie-Antoinette|Catherine de Médicis|Anne d’Autriche|Marie de Médicis|Née en Autriche, elle fut guillotinée neuf mois après son mari.
Quel navigateur a dirigé la première expédition autour du monde ?|Magellan|Vasco de Gama|Jacques Cartier|James Cook|Tué aux Philippines en 1521, il n’a pas terminé lui-même le voyage.
Quel peuple a bâti le Machu Picchu ?|Les Incas|Les Mayas|Les Aztèques|Les Olmèques|Il fut construit au XVe siècle, sans doute pour l’empereur Pachacutec.
Quelle reine d’Égypte a séduit César et Marc Antoine ?|Cléopâtre|Néfertiti|Hatchepsout|Isis|Elle fut la dernière souveraine de l’Égypte des Ptolémées.
Quel chef gaulois a affronté César à Alésia ?|Vercingétorix|Ambiorix|Brennus|Clovis|Il s’est rendu à César en 52 avant notre ère.
Quel général carthaginois a traversé les Alpes avec des éléphants ?|Hannibal|Spartacus|Scipion|Xerxès|Il est parti d’Espagne en 218 avant notre ère, avec une trentaine d’éléphants.
Quel roi des Francs fut baptisé à Reims ?|Clovis|Charlemagne|Dagobert|Pépin le Bref|L’évêque Remi l’a baptisé autour de l’an 500.
Quel cardinal fut le grand ministre de Louis XIII ?|Richelieu|Dubois|Fleury|Retz|Il a aussi fondé l’Académie française en 1635.
Qui a lancé l’appel du 18 juin 1940 ?|Charles de Gaulle|Jean Moulin|Philippe Pétain|Léon Blum|Il parlait depuis Londres, au micro de la BBC.
Quelle pucelle a libéré Orléans des Anglais ?|Jeanne d’Arc|Jeanne Hachette|Geneviève|Aliénor d’Aquitaine|Elle a levé le siège en mai 1429, à environ 17 ans.
Quel empire a construit le Colisée ?|L’Empire romain|L’Empire ottoman|L’Empire perse|L’Empire byzantin|Les empereurs Vespasien et Titus l’ont fait bâtir au Ier siècle.
Quel président américain a aboli l’esclavage aux États-Unis ?|Abraham Lincoln|George Washington|Thomas Jefferson|Ulysses Grant|Il a soutenu le treizième amendement, ratifié en 1865 peu après sa mort.
Qui fut le premier président des États-Unis ?|George Washington|Abraham Lincoln|Benjamin Franklin|John Adams|Élu en 1789, il a donné son nom à la capitale du pays.
Quel mur a coupé une capitale européenne en deux de 1961 à 1989 ?|Le mur de Berlin|Le mur d’Hadrien|Le mur de Vienne|Le mur de l’Atlantique|Il a été élevé en une nuit, du 12 au 13 août 1961.
Quelle guerre a opposé la France et l’Angleterre à la fin du Moyen Âge ?|La guerre de Cent Ans|La guerre de Trente Ans|La guerre de Sept Ans|La guerre des Deux-Roses|Elle a duré de 1337 à 1453, avec de longues trêves.
Quel château Louis XIV a-t-il transformé en immense palais ?|Versailles|Chambord|Fontainebleau|Chenonceau|Ce n’était au départ qu’un pavillon de chasse de son père, Louis XIII.
Quelle maladie a ravagé l’Europe au milieu du XIVe siècle ?|La peste noire|Le choléra|La variole|La grippe espagnole|Elle a tué entre un tiers et la moitié des Européens.
Quel peuple nordique naviguait sur des drakkars ?|Les Vikings|Les Huns|Les Celtes|Les Wisigoths|« Drakkar » est un mot inventé en France au XIXe siècle : les Vikings ne l’utilisaient pas.
Qui menait les Huns au Ve siècle ?|Attila|Gengis Khan|Alaric|Tamerlan|On le surnommait le « fléau de Dieu ».
Quel conquérant mongol a fondé un immense empire au XIIIe siècle ?|Gengis Khan|Attila|Saladin|Darius|Son vrai nom était Temüjin.
En quelle année a commencé la Révolution française ?|1789|1799|1776|1815|La Bastille est tombée le 14 juillet de cette année-là.
Quelle pierre a permis à Champollion de déchiffrer les hiéroglyphes ?|La pierre de Rosette|La pierre de Bologne|La pierre philosophale|La pierre de Ré|Le même texte y est gravé en trois écritures, dont le grec.
Quel roi d’Angleterre a eu six épouses ?|Henri VIII|Richard Cœur de Lion|Charles Ier|Jacques II|Il a rompu avec le pape, qui refusait d’annuler son premier mariage.
Quelle ville fut ensevelie par le Vésuve en 79 ?|Pompéi|Syracuse|Ostie|Carthage|Les cendres ont conservé rues, fresques et même des pains.
Quel paquebot a coulé après avoir heurté un iceberg en 1912 ?|Le Titanic|Le Lusitania|Le Normandie|Le France|Environ 1 500 personnes ont péri dans l’eau glacée.
Quel explorateur vénitien a raconté son voyage en Chine ?|Marco Polo|Amerigo Vespucci|Jean Cabot|Casanova|Son récit a été dicté à un compagnon de prison, à Gênes.
Quel était le métier de Robespierre avant la Révolution ?|Avocat|Médecin|Boulanger|Imprimeur|Il exerçait à Arras avant d’être élu aux états généraux.
Où fut exilé Napoléon en 1814, avant les Cent-Jours ?|L’île d’Elbe|Sainte-Hélène|La Corse|Malte|Il s’en est échappé au bout de dix mois pour reprendre le pouvoir.
Quelle femme a refusé de céder sa place dans un bus de Montgomery en 1955 ?|Rosa Parks|Angela Davis|Coretta King|Harriet Tubman|Son arrestation a déclenché un an de boycott des bus.
Qui a prononcé le discours « I have a dream » ?|Martin Luther King|Malcolm X|John F. Kennedy|Nelson Mandela|Il l’a prononcé à Washington le 28 août 1963.
Quelle ville fut la capitale de l’Empire byzantin ?|Constantinople|Athènes|Antioche|Alexandrie|C’est aujourd’hui Istanbul.
Quel prisonnier légendaire de Louis XIV avait le visage caché ?|Le Masque de fer|Le comte de Monte-Cristo|Vidocq|Cartouche|Son identité reste discutée. Son masque était sans doute en velours, pas en fer.
Quel hors-la-loi volait les riches dans la forêt de Sherwood ?|Robin des Bois|Zorro|Mandrin|Billy the Kid|Il apparaît dans des ballades anglaises dès le Moyen Âge.
Quelle année marque la fin de la Seconde Guerre mondiale ?|1945|1944|1943|1946|L’Allemagne capitule en mai, le Japon en septembre.
Quel droit les Françaises ont-elles exercé pour la première fois en 1945 ?|Le droit de vote|Le droit au divorce|Le droit de conduire|Le droit de travailler|Il leur avait été accordé par une ordonnance d’avril 1944.
Quel empereur fut sacré à Rome en l’an 800 ?|Charlemagne|Napoléon|Clovis|Charles Quint|Le pape Léon III l’a couronné le jour de Noël.
Quel roi de France a accueilli Léonard de Vinci à Amboise ?|François Ier|Henri IV|Louis XI|Saint Louis|C’est ainsi que « La Joconde » est arrivée en France.
Quel roi a signé l’édit de Nantes ?|Henri IV|Louis XIV|François Ier|Charles IX|Signé en 1598, il accordait une certaine liberté aux protestants.
Qui fut assassiné par Ravaillac en 1610 ?|Henri IV|Henri III|Louis XIII|Richelieu|Son carrosse était bloqué dans un embouteillage, rue de la Ferronnerie à Paris.
Quel pharaon a une tombe découverte presque intacte en 1922 ?|Toutânkhamon|Ramsès II|Khéops|Akhenaton|Howard Carter y a trouvé plus de 5 000 objets.
Quel savant fut condamné par l’Église en 1633 pour ses idées sur la Terre ?|Galilée|Newton|Copernic|Pasteur|Il soutenait qu’elle tourne autour du Soleil.
Quelle ville a été détruite par la première bombe atomique ?|Hiroshima|Tokyo|Nagasaki|Kyoto|C’était le 6 août 1945. Nagasaki fut touchée trois jours plus tard.
Quel président américain fut assassiné à Dallas en 1963 ?|John F. Kennedy|Richard Nixon|Ronald Reagan|Harry Truman|Il avait 46 ans et était président depuis moins de trois ans.
Quel homme est devenu président d’Afrique du Sud après 27 ans de prison ?|Nelson Mandela|Desmond Tutu|Steve Biko|Kofi Annan|Il a reçu le prix Nobel de la paix en 1993, un an avant son élection.
Quel leader indien a mené une marche du sel en 1930 ?|Gandhi|Nehru|Tagore|Bouddha|Il protestait sans violence contre l’impôt britannique sur le sel.
Quelle femme politique a défendu la loi sur l’avortement en France en 1974 ?|Simone Veil|Simone de Beauvoir|Édith Cresson|Louise Michel|Rescapée d’Auschwitz, elle a ensuite présidé le Parlement européen.
Quelle reine a régné 70 ans sur le Royaume-Uni ?|Élisabeth II|Victoria|Élisabeth Ire|Anne|Elle est montée sur le trône en 1952 et est morte en 2022.
Quel navigateur portugais a rejoint l’Inde par la mer en 1498 ?|Vasco de Gama|Magellan|Jacques Cartier|Christophe Colomb|Il a contourné l’Afrique par le cap de Bonne-Espérance.`,espace:`Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|La Terre|Elle en fait le tour en 88 jours seulement.
Quelle est la plus grande planète du système solaire ?|Jupiter|Saturne|Neptune|Uranus|On pourrait y loger plus de mille planètes comme la Terre.
Combien de temps met la lumière du Soleil pour nous atteindre ?|Environ 8 minutes|Environ 8 secondes|Environ 1 heure|Environ 1 jour|Le Soleil est à environ 150 millions de kilomètres.
Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Jupiter|Mercure|Sa couleur vient de l’oxyde de fer, autrement dit de la rouille.
Quelle planète est célèbre pour ses grands anneaux brillants ?|Saturne|Mars|Vénus|Mercure|Ils sont surtout faits de blocs et de grains de glace.
Combien de planètes compte le système solaire ?|Huit|Neuf|Sept|Dix|Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus et Neptune.
Quel astre a perdu son statut de planète en 2006 ?|Pluton|Cérès|Neptune|Éris|Il est classé depuis comme « planète naine ».
Dans quelle galaxie vivons-nous ?|La Voie lactée|Andromède|Le Triangle|La galaxie du Sombrero|Elle compte au moins cent milliards d’étoiles.
Qui fut le premier humain dans l’espace ?|Youri Gagarine|Neil Armstrong|John Glenn|Alexeï Leonov|Son vol du 12 avril 1961 a duré 108 minutes.
Qui a marché le premier sur la Lune ?|Neil Armstrong|Buzz Aldrin|Michael Collins|Youri Gagarine|Il a posé le pied le 21 juillet 1969, heure de Paris.
Quel animal nommé Laïka est parti dans l’espace en 1957 ?|Une chienne|Une guenon|Une chatte|Une souris|Elle a voyagé dans Spoutnik 2 et n’a pas survécu au vol.
Quelle mission a posé les premiers humains sur la Lune ?|Apollo 11|Apollo 13|Gemini 4|Soyouz 1|Armstrong et Aldrin se sont posés pendant que Collins restait en orbite.
Quelle est la planète la plus chaude du système solaire ?|Vénus|Mercure|Mars|Jupiter|Son épaisse atmosphère piège la chaleur : il y fait environ 460 °C.
Comment s’appelle l’étoile la plus proche de la Terre ?|Le Soleil|Proxima du Centaure|Sirius|L’étoile polaire|La suivante, Proxima du Centaure, est à plus de quatre années-lumière.
Combien de temps met la Terre pour faire le tour du Soleil ?|Environ 365 jours|Environ 30 jours|Environ 24 heures|Environ 100 jours|Plus précisément 365 jours et presque 6 heures, d’où les années bissextiles.
Qu’est-ce qui provoque surtout les marées ?|L’attraction de la Lune|Le vent|La rotation des pôles|Les courants chauds|Le Soleil joue aussi un rôle, environ deux fois plus faible.
Comment appelle-t-on une étoile filante arrivée jusqu’au sol ?|Une météorite|Une comète|Un astéroïde|Un satellite|Dans le ciel, la traînée lumineuse s’appelle un météore.
Quelle comète célèbre revient environ tous les 76 ans ?|Halley|Hale-Bopp|Tchouri|Encke|Son dernier passage date de 1986, et elle reviendra en 2061.
Quel télescope spatial a été lancé en 1990 ?|Hubble|James-Webb|Kepler|Spitzer|Des astronautes ont dû corriger son miroir, un peu flou au départ.
Quel phénomène colore le ciel polaire de vert ?|L’aurore boréale|L’arc-en-ciel|La foudre|Le mirage|Des particules venues du Soleil y excitent l’oxygène de l’air.
Que se passe-t-il pendant une éclipse solaire ?|La Lune passe devant le Soleil|La Terre passe devant le Soleil|Le Soleil s’éteint un instant|Vénus cache la Lune|Elle paraît aussi grande que le Soleil parce qu’elle est bien plus proche.
Quel Français a passé six mois dans l’ISS en 2016 et 2017 ?|Thomas Pesquet|Jean-Loup Chrétien|Patrick Baudry|Philippe Perrin|Il y est retourné en 2021 pour la mission Alpha.
Comment s’appelle le robot de la NASA posé sur Mars en 2012 ?|Curiosity|Philae|Rosetta|Cassini|Ce robot de la taille d’une voiture explore le cratère Gale.
Quelle constellation contient l’étoile polaire ?|La Petite Ourse|Orion|Cassiopée|Le Cygne|Elle indique presque exactement le nord.
Quelle est la planète la plus éloignée du Soleil ?|Neptune|Uranus|Saturne|Jupiter|Elle met environ 165 ans à faire le tour du Soleil.
Quelle grande tache Jupiter porte-t-elle depuis des siècles ?|Une tempête rouge|Un océan noir|Un cratère blanc|Une forêt verte|Cette tempête est plus large que la Terre.
De quoi le Soleil est-il surtout composé ?|D’hydrogène|De lave|D’oxygène|De fer|Il le transforme en hélium, ce qui produit sa lumière et sa chaleur.
Quel astre tourne autour de la Terre ?|La Lune|Le Soleil|Mars|Vénus|Elle s’éloigne de nous d’environ 4 centimètres par an.
Comment appelle-t-on la phase où la Lune est invisible ?|La nouvelle lune|La pleine lune|Le premier quartier|La lune rousse|Sa face éclairée est alors tournée vers le Soleil, à l’opposé de nous.
D’où décollent les fusées Ariane ?|Kourou|Toulouse|Cap Canaveral|Baïkonour|Près de l’équateur, la rotation de la Terre donne un élan aux fusées.
Quel savant italien a observé les lunes de Jupiter en 1610 ?|Galilée|Copernic|Léonard de Vinci|Volta|Il en a vu quatre : Io, Europe, Ganymède et Callisto.
Quelle unité mesure les distances entre les étoiles ?|L’année-lumière|Le nœud|Le mille marin|Le mégamètre|C’est la distance que parcourt la lumière en un an, près de 9 500 milliards de kilomètres.
Qui a placé le Soleil au centre du système au XVIe siècle ?|Copernic|Ptolémée|Newton|Aristote|Son livre est paru en 1543, l’année de sa mort.
Comment s’appellent les deux lunes de Mars ?|Phobos et Déimos|Io et Europe|Titan et Rhéa|Castor et Pollux|Leurs noms signifient « peur » et « terreur » en grec.
Quel trou a une gravité si forte que la lumière n’en sort pas ?|Le trou noir|Le trou de ver|Le trou d’ozone|Le trou blanc|La première image de l’un d’eux a été publiée en 2019.
Autour de quelle planète tourne Titan ?|Saturne|Jupiter|Neptune|Mars|C’est la seule lune connue à avoir une atmosphère épaisse.
Quelle est la plus petite planète du système solaire ?|Mercure|Mars|Vénus|La Terre|Elle est à peine plus grande que notre Lune.
Quelle planète tourne presque couchée sur le côté ?|Uranus|Jupiter|Mars|Mercure|Un choc géant l’aurait renversée il y a très longtemps.
Quelle planète est la troisième en partant du Soleil ?|La Terre|Vénus|Mars|Jupiter|Elle est à une distance qui permet à l’eau de rester liquide.
Qui fut la première femme dans l’espace ?|Valentina Terechkova|Sally Ride|Claudie Haigneré|Svetlana Savitskaïa|Elle a fait 48 fois le tour de la Terre en juin 1963.
Qui fut la première Française dans l’espace ?|Claudie Haigneré|Valentina Terechkova|Marie Curie|Sophie Adenot|Elle a volé vers la station russe Mir en 1996.
Quel volcan de Mars est le plus haut du système solaire ?|Olympus Mons|L’Etna|Le Mauna Kea|Le Vésuve|Il est plus de deux fois plus haut que l’Everest.
Quelle lune de Jupiter est la plus grande du système solaire ?|Ganymède|Io|Titan|Triton|Elle est même plus grande que la planète Mercure.
Quel télescope spatial géant a été lancé à Noël 2021 ?|James-Webb|Hubble|Kepler|Gaia|Une fusée Ariane 5 l’a emporté depuis la Guyane.
Quelle sonde lancée en 1977 a quitté la zone d’influence du Soleil ?|Voyager 1|Cassini|Rosetta|Philae|Elle emporte un disque d’or avec des sons de la Terre.
Quel petit robot s’est posé sur une comète en 2014 ?|Philae|Curiosity|Hubble|Spoutnik|La sonde européenne Rosetta l’a largué après dix ans de voyage.
Comment appelle-t-on un groupe d’étoiles qui forme un dessin dans le ciel ?|Une constellation|Une comète|Une nébuleuse|Une orbite|On en compte 88 officielles. Leurs étoiles sont souvent très loin les unes des autres.
Que voit-on sur la Lune quand on parle de ses « mers » ?|Des plaines de lave|De l’eau|De la glace|Des nuages|Les premiers astronomes les prenaient pour de vraies mers.`,arts:`Qui a peint « La Nuit étoilée » ?|Vincent van Gogh|Claude Monet|Paul Cézanne|Salvador Dalí|Il l’a peinte en 1889, alors qu’il était soigné à Saint-Rémy-de-Provence.
Qui a peint « Guernica » ?|Pablo Picasso|Joan Miró|Henri Matisse|Francisco de Goya|Le tableau dénonce le bombardement de cette ville basque en 1937.
Dans quelle ville se trouve la Sagrada Família ?|Barcelone|Madrid|Séville|Valence|Le chantier de cette basilique a commencé en 1882.
Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Vérone|Il pouvait accueillir au moins 50 000 spectateurs.
Quelle ville accueille un grand festival de théâtre en juillet ?|Avignon|Lyon|Arles|Nîmes|Jean Vilar l’a créé en 1947.
Qui a peint « La Joconde » ?|Léonard de Vinci|Raphaël|Michel-Ange|Botticelli|Le tableau mesure à peine 77 centimètres sur 53.
Qui a peint « La Naissance de Vénus » ?|Botticelli|Titien|Léonard de Vinci|Le Caravage|Il est exposé à la galerie des Offices, à Florence.
Qui a peint le plafond de la chapelle Sixtine ?|Michel-Ange|Raphaël|Giotto|Donatello|Il y a travaillé environ quatre ans, de 1508 à 1512.
Qui a peint une célèbre série de nymphéas à Giverny ?|Claude Monet|Edgar Degas|Auguste Renoir|Camille Pissarro|Il avait lui-même fait creuser le bassin dans son jardin.
Qui a peint « Le Cri » ?|Edvard Munch|Gustav Klimt|Egon Schiele|Paul Klee|Il existe plusieurs versions de cette œuvre, dont deux ont été volées puis retrouvées.
Qui a peint « Le Baiser » couvert de feuilles d’or ?|Gustav Klimt|Alfons Mucha|Edvard Munch|Marc Chagall|Son père était orfèvre.
Qui a sculpté « Le Penseur » ?|Auguste Rodin|Camille Claudel|Michel-Ange|Alberto Giacometti|Il devait à l’origine représenter le poète Dante.
Qui a peint « La Jeune Fille à la perle » ?|Johannes Vermeer|Rembrandt|Rubens|Jan van Eyck|On ne sait toujours pas qui était le modèle.
Quel peintre surréaliste a peint des montres molles ?|Salvador Dalí|René Magritte|Joan Miró|Max Ernst|Le tableau s’appelle « Persistance de la mémoire » et date de 1931.
Quel artiste belge a écrit « Ceci n’est pas une pipe » ?|René Magritte|Hergé|Paul Delvaux|James Ensor|Car l’image d’une pipe n’est pas une pipe : on ne peut pas la fumer.
Quel artiste a peint des boîtes de soupe Campbell ?|Andy Warhol|Roy Lichtenstein|Keith Haring|Jackson Pollock|Il en a peint 32 en 1962, une par parfum.
Quel artiste de rue a vu son œuvre se déchirer aux enchères en 2018 ?|Banksy|Invader|JR|Shepard Fairey|Un broyeur était caché dans le cadre de « La Petite Fille au ballon ».
Quel musée parisien occupe une ancienne gare ?|Le musée d’Orsay|Le Louvre|Le Centre Pompidou|Le musée Rodin|Elle avait été construite pour l’Exposition universelle de 1900.
Dans quel musée est exposée la « Vénus de Milo » ?|Le Louvre|Le British Museum|Le Prado|Les Offices|Elle a été découverte sur l’île grecque de Milo en 1820.
Qui a conçu la pyramide du Louvre ?|Ieoh Ming Pei|Jean Nouvel|Renzo Piano|Le Corbusier|Très critiquée au départ, elle a été inaugurée en 1989.
Quel architecte a dessiné la Sagrada Família ?|Antoni Gaudí|Gustave Eiffel|Frank Gehry|Oscar Niemeyer|Il y a consacré plus de quarante ans de sa vie.
Quel peintre s’est coupé un morceau d’oreille ?|Vincent van Gogh|Paul Gauguin|Paul Cézanne|Toulouse-Lautrec|C’était à Arles, en décembre 1888, après une dispute avec Gauguin.
Quel peintre est parti vivre à Tahiti ?|Paul Gauguin|Henri Matisse|Georges Seurat|Édouard Manet|Il s’y est installé en 1891 et est mort aux îles Marquises.
Quelle artiste mexicaine est connue pour ses autoportraits ?|Frida Kahlo|Tamara de Lempicka|Georgia O’Keeffe|Berthe Morisot|Elle a commencé à peindre après un grave accident de bus.
Quel mouvement Claude Monet a-t-il contribué à lancer ?|L’impressionnisme|Le cubisme|Le surréalisme|Le pop art|Le nom vient de son tableau « Impression, soleil levant ».
Quel mouvement Picasso et Braque ont-ils créé ?|Le cubisme|Le fauvisme|Le dadaïsme|Le futurisme|Ils montraient un objet sous plusieurs angles à la fois.
Quelles couleurs mélange-t-on pour obtenir du vert ?|Le bleu et le jaune|Le bleu et le rouge|Le rouge et le jaune|Le violet et le jaune|Plus il y a de jaune, plus le vert est clair.
Quelles sont les couleurs primaires en peinture ?|Bleu, rouge, jaune|Vert, orange, violet|Noir, blanc, gris|Rouge, vert, blanc|En imprimerie, on utilise plutôt le cyan, le magenta et le jaune.
Comment appelle-t-on l’art japonais du papier plié ?|L’origami|L’ikebana|Le kabuki|Le haïku|« Ori » veut dire plier, et « kami » papier.
Comment appelle-t-on l’art de la belle écriture ?|La calligraphie|La typographie|La sténographie|La graphologie|Le mot vient du grec « kallos », la beauté.
Quel photographe a pris « Le Baiser de l’hôtel de ville » ?|Robert Doisneau|Henri Cartier-Bresson|Willy Ronis|Brassaï|La photo de 1950 était posée par deux comédiens.
Quel couturier a imaginé la petite robe noire et le parfum N° 5 ?|Coco Chanel|Christian Dior|Yves Saint Laurent|Hubert de Givenchy|Le parfum a été lancé en 1921.
Quel ballet de Tchaïkovski oppose un jouet au roi des souris ?|Casse-Noisette|Pétrouchka|Coppélia|Giselle|Il est joué dans le monde entier au moment de Noël.
Comment appelle-t-on une peinture faite sur un enduit frais ?|Une fresque|Une aquarelle|Une gouache|Une estampe|Les couleurs pénètrent dans l’enduit avant qu’il ne sèche.
Qui a peint « La Liberté guidant le peuple » ?|Eugène Delacroix|Théodore Géricault|Jacques-Louis David|Ingres|Le tableau évoque les journées de juillet 1830, pas la Révolution de 1789.
Qui a peint « Le Radeau de la Méduse » ?|Théodore Géricault|Eugène Delacroix|Gustave Courbet|Nicolas Poussin|Il s’inspire d’un vrai naufrage survenu en 1816.
Qui a gravé « La Grande Vague de Kanagawa » ?|Hokusai|Hiroshige|Murakami|Utamaro|On aperçoit le mont Fuji, tout petit, derrière la vague.
Quel peintre a collectionné les danseuses en tutu sur ses toiles ?|Edgar Degas|Paul Signac|Alfred Sisley|Eugène Boudin|Il a aussi sculpté une danseuse vêtue d’un vrai tutu.
Quelle technique consiste à peindre par petits points ?|Le pointillisme|Le lavis|Le pochoir|Le glacis|Georges Seurat en est le maître. L’œil mélange les couleurs de loin.
Quel matériau travaille un souffleur de Murano ?|Le verre|Le marbre|Le bronze|Le bois|Les verriers y ont été regroupés en 1291 par crainte des incendies à Venise.
Quel monument de Paris Gustave Eiffel a-t-il construit ?|La tour Eiffel|L’Arc de triomphe|Le Sacré-Cœur|Le Panthéon|Elle devait marquer l’Exposition universelle de 1889.
Qui a peint « Les Tournesols » dans un vase ?|Vincent van Gogh|Claude Monet|Henri Matisse|Paul Cézanne|Il voulait en décorer la chambre de Gauguin, à Arles.
Qui a peint « Le Déjeuner sur l’herbe » ?|Édouard Manet|Claude Monet|Gustave Courbet|Edgar Degas|Une femme nue à côté d’hommes habillés a fait scandale en 1863.
Qui a peint « La Ronde de nuit » ?|Rembrandt|Vermeer|Rubens|Van Dyck|La scène se passait de jour : c’est le vernis qui avait noirci.
Qui a sculpté le « David » de marbre, à Florence ?|Michel-Ange|Rodin|Donatello|Le Bernin|Il mesure plus de cinq mètres et a été taillé dans un bloc abandonné.
Qui a peint « Les Demoiselles d’Avignon » ?|Pablo Picasso|Henri Matisse|Salvador Dalí|Joan Miró|Il s’agit d’une rue de Barcelone, pas de la ville française.
Quel artiste a emballé l’Arc de triomphe en 2021 ?|Christo|Banksy|Jeff Koons|Daniel Buren|Le projet a été réalisé après sa mort, selon ses plans.
Qui a installé des colonnes rayées au Palais-Royal ?|Daniel Buren|César|Jean Tinguely|Yves Klein|Elles sont 260, de hauteurs différentes.
Quel peintre a donné son nom à un bleu très intense ?|Yves Klein|Joan Miró|Pierre Soulages|Vassily Kandinsky|Il s’appelle IKB, pour « International Klein Blue ».
Quel peintre français n’utilisait presque que du noir ?|Pierre Soulages|Yves Klein|Henri Matisse|Marc Chagall|Il jouait avec la lumière sur la matière et parlait d’« outrenoir ».
Quelle ville abrite le musée du Prado ?|Madrid|Barcelone|Séville|Lisbonne|On peut y voir « Les Ménines » de Velázquez.
Quelle artiste a créé une araignée géante appelée « Maman » ?|Louise Bourgeois|Niki de Saint Phalle|Camille Claudel|Frida Kahlo|Elle rendait hommage à sa mère, qui réparait des tapisseries.
Qui a sculpté les « Nanas » rondes et colorées ?|Niki de Saint Phalle|Louise Bourgeois|Camille Claudel|Sonia Delaunay|Elle a aussi décoré la fontaine Stravinsky à Paris, avec Jean Tinguely.`,musique:`Combien de cordes possède un violon ?|Quatre|Cinq|Six|Trois|Sol, ré, la et mi, de la plus grave à la plus aiguë.
Quel instrument Frédéric Chopin pratiquait-il ?|Le piano|Le violon|La flûte|Le violoncelle|Né en Pologne, il a vécu près de la moitié de sa vie en France.
Quel compositeur a écrit « Les Quatre Saisons » ?|Vivaldi|Mozart|Bach|Beethoven|Ce sont quatre concertos pour violon, un par saison.
Quel groupe a chanté « Hey Jude » ?|The Beatles|The Rolling Stones|Queen|ABBA|Paul McCartney l’a écrite pour consoler Julian, le fils de John Lennon.
De quel pays vient le groupe ABBA ?|La Suède|La Norvège|Le Danemark|Les Pays-Bas|Le nom reprend les initiales des quatre membres.
Combien de cordes a une guitare classique ?|Six|Quatre|Cinq|Huit|Mi, la, ré, sol, si, mi, de la plus grave à la plus aiguë.
Combien de touches noires y a-t-il dans une octave de piano ?|Cinq|Sept|Quatre|Six|Elles sont groupées par deux et par trois, entre sept touches blanches.
Quel compositeur devenu sourd a écrit la « Neuvième Symphonie » avec l’« Ode à la joie » ?|Beethoven|Mozart|Brahms|Schubert|À la première, en 1824, on a dû le retourner pour qu’il voie les applaudissements.
Qui a composé « La Flûte enchantée » ?|Mozart|Verdi|Haydn|Rossini|Il l’a créée à Vienne en 1791, deux mois avant sa mort.
Qui a composé le « Boléro » ?|Maurice Ravel|Claude Debussy|Erik Satie|Hector Berlioz|Le tambour y répète le même rythme du début à la fin.
Qui a composé l’opéra « Carmen » ?|Georges Bizet|Giuseppe Verdi|Jules Massenet|Charles Gounod|Mal accueilli en 1875, c’est devenu l’un des opéras les plus joués du monde.
Qui a composé « Le Lac des cygnes » ?|Tchaïkovski|Stravinsky|Prokofiev|Rachmaninov|La première, à Moscou en 1877, n’avait pas eu de succès.
Quel chanteur était surnommé le King ?|Elvis Presley|Michael Jackson|Chuck Berry|Johnny Cash|Sa maison de Memphis, Graceland, se visite encore.
Quel chanteur était surnommé le roi de la pop ?|Michael Jackson|Prince|Elvis Presley|Stevie Wonder|« Thriller » reste l’un des albums les plus vendus de l’histoire.
Qui chantait « La Vie en rose » ?|Édith Piaf|Barbara|Dalida|Juliette Gréco|Elle en a aussi écrit les paroles.
Qui chantait « Ne me quitte pas » ?|Jacques Brel|Georges Brassens|Léo Ferré|Charles Trenet|Il l’a enregistrée pour la première fois en 1959.
Quel était le groupe de Freddie Mercury ?|Queen|Genesis|Pink Floyd|The Who|Son vrai nom était Farrokh Bulsara, né à Zanzibar.
De quel pays venait Bob Marley ?|La Jamaïque|Cuba|Haïti|Trinité-et-Tobago|Il est né dans le village de Nine Mile.
Quel duo français portait des casques de robots ?|Daft Punk|Justice|Air|Cassius|Thomas Bangalter et Guy-Manuel de Homem-Christo se sont séparés en 2021.
De quel pays vient la chanteuse Björk ?|L’Islande|La Suède|La Finlande|Le Danemark|Elle a enregistré son premier disque à onze ans.
De quel pays vient le groupe U2 ?|L’Irlande|L’Écosse|L’Australie|Les États-Unis|Le groupe s’est formé à Dublin en 1976.
De quel pays vient le groupe AC/DC ?|L’Australie|Le Royaume-Uni|Les États-Unis|Le Canada|Les frères Young, ses fondateurs, étaient nés en Écosse.
De quel pays vient la K-pop ?|La Corée du Sud|Le Japon|La Chine|La Thaïlande|Le K vient de « Korea ».
Quel chanteur belge a interprété « Papaoutai » ?|Stromae|Damso|Roméo Elvis|Arno|Son nom de scène est « maestro » en verlan.
Quel instrument Louis Armstrong jouait-il ?|La trompette|Le saxophone|La clarinette|La contrebasse|On le surnommait « Satchmo ».
Quel instrument a des pédales, des cordes et se joue assis entre les bras ?|La harpe|La mandoline|Le luth|La viole|Une harpe de concert a 47 cordes et sept pédales.
À quelle famille appartient le saxophone ?|Les bois|Les cuivres|Les cordes|Les percussions|Il est en métal, mais le son vient d’une anche en bois.
Quelle voix d’homme est la plus grave ?|La basse|Le baryton|Le ténor|Le contre-ténor|Au-dessus viennent le baryton, puis le ténor.
Quelle voix de femme est la plus aiguë ?|La soprano|L’alto|La mezzo-soprano|La contralto|La célèbre Reine de la nuit de Mozart est un rôle de soprano.
Combien de lignes compte une portée musicale ?|Cinq|Quatre|Six|Sept|On peut ajouter de petites lignes supplémentaires au-dessus et au-dessous.
Quelle note suit le « fa » dans la gamme ?|Sol|La|Mi|Si|Do, ré, mi, fa, sol, la, si.
Quel instrument est typique de l’Écosse ?|La cornemuse|L’accordéon|Le banjo|Le bandonéon|L’air est stocké dans une poche, ce qui donne un son continu.
Quel instrument indien Ravi Shankar a-t-il fait connaître ?|Le sitar|Le tabla|Le koto|L’oud|Il en a donné des leçons à George Harrison, des Beatles.
Quel festival américain a marqué l’été 1969 ?|Woodstock|Coachella|Lollapalooza|Burning Man|Environ 400 000 personnes y ont assisté.
Quel chanteur est l’auteur de « La Bohème » ?|Charles Aznavour|Yves Montand|Gilbert Bécaud|Serge Reggiani|Il l’a créée en 1965, avec des paroles de Jacques Plante.
Quel pays a remporté l’Eurovision 1974 avec « Waterloo » ?|La Suède|Le Royaume-Uni|La France|Israël|C’est la chanson d’ABBA.
Quel groupe anglais a sorti l’album « The Dark Side of the Moon » ?|Pink Floyd|Led Zeppelin|The Beatles|The Clash|Sa pochette montre un rayon de lumière qui traverse un prisme.
Quel rocker français chantait « Allumer le feu » ?|Johnny Hallyday|Eddy Mitchell|Jacques Dutronc|Alain Bashung|Il l’a chantée pour ses concerts au Stade de France en 1998.
Quelle chanteuse québécoise a interprété « My Heart Will Go On » ?|Céline Dion|Lara Fabian|Isabelle Boulay|Garou|C’est la chanson du film « Titanic ».
Quel mot italien indique de jouer doucement ?|Piano|Forte|Presto|Allegro|L’instrument s’appelait « pianoforte », car il jouait doux et fort.
Que fait un chef d’orchestre avec son bras droit, le plus souvent ?|Il bat la mesure|Il tourne les pages|Il accorde le violon|Il joue du triangle|Sa main gauche indique plutôt les nuances et l’expression.
Combien de cordes a une basse électrique classique ?|Quatre|Six|Huit|Trois|Mi, la, ré et sol, comme la contrebasse.
Qui chantait « Non, je ne regrette rien » ?|Édith Piaf|Barbara|Dalida|Juliette Gréco|Charles Dumont a composé la musique, et elle l’a créée en 1960.
Quel groupe a chanté « Bohemian Rhapsody » ?|Queen|Genesis|The Who|Pink Floyd|La chanson dure presque six minutes et n’a pas de refrain.
Quel groupe a chanté « Smells Like Teen Spirit » ?|Nirvana|Oasis|Metallica|Radiohead|Teen Spirit était à l’origine une marque de déodorant.
Quelle chanteuse a été surnommée la « Queen of Pop » ?|Madonna|Beyoncé|Rihanna|Cher|Elle s’appelle vraiment Madonna Louise Ciccone.
Qui a composé « Clair de lune », pour piano ?|Claude Debussy|Maurice Ravel|Erik Satie|Gabriel Fauré|Le titre vient d’un poème de Verlaine.
Qui a composé les « Gymnopédies » ?|Erik Satie|Claude Debussy|Frédéric Chopin|Franz Liszt|Il possédait, dit-on, une douzaine de costumes de velours identiques.
Quel est le métier d’un luthier ?|Il fabrique des violons|Il accorde des pianos|Il écrit des paroles|Il dirige un chœur|Le plus célèbre est Antonio Stradivari, dit Stradivarius.
Quel instrument à percussion a des lames de bois ?|Le xylophone|Le triangle|Les cymbales|Le tambourin|« Xylon » signifie bois en grec.
Que veut dire « a cappella » ?|Sans instruments|Très vite|À deux voix|Très fort|En italien, cela veut dire « à la manière de la chapelle ».
Qui a chanté « Tous les garçons et les filles » ?|Françoise Hardy|Sylvie Vartan|France Gall|Sheila|Elle l’a écrite et sortie à 18 ans, en 1962.
Quelle chanteuse a gagné l’Eurovision pour le Luxembourg en 1965 ?|France Gall|Françoise Hardy|Dalida|Nana Mouskouri|C’était avec « Poupée de cire, poupée de son », de Serge Gainsbourg.
De quel instrument joue un « batteur » ?|La batterie|La basse|Le clavier|La guitare|Il utilise les deux mains et les deux pieds, souvent sur des rythmes différents.`,livres:`Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Alexandre Dumas|Gustave Flaubert|Il l’a publié en 1862, pendant son exil à Guernesey.
Qui a écrit « Le Petit Prince » ?|Antoine de Saint-Exupéry|Jules Verne|Marcel Pagnol|Jacques Prévert|Il l’a écrit aux États-Unis, où il est paru en 1943.
Dans quelle maison de Poudlard est Harry Potter ?|Gryffondor|Serpentard|Serdaigle|Poufsouffle|Le Choixpeau avait pourtant hésité avec Serpentard.
Qui a écrit « Le Comte de Monte-Cristo » ?|Alexandre Dumas|Victor Hugo|Honoré de Balzac|Théophile Gautier|Le roman est paru en feuilleton dans un journal, à partir de 1844.
Qui a écrit « Vingt mille lieues sous les mers » ?|Jules Verne|H. G. Wells|Robert Louis Stevenson|Pierre Loti|Le sous-marin du capitaine Nemo s’appelle le Nautilus.
Qui a écrit « Germinal » ?|Émile Zola|Guy de Maupassant|Stendhal|Victor Hugo|Pour l’écrire, il est descendu dans une mine à Anzin.
Qui a écrit « Madame Bovary » ?|Gustave Flaubert|Honoré de Balzac|George Sand|Marcel Proust|L’auteur fut jugé pour ce roman en 1857, puis acquitté.
Qui a écrit « Les Fleurs du mal » ?|Charles Baudelaire|Arthur Rimbaud|Paul Verlaine|Alfred de Musset|Six poèmes du recueil ont été interdits en 1857.
Qui a écrit « L’Étranger » ?|Albert Camus|Jean-Paul Sartre|Boris Vian|André Gide|Il a reçu le prix Nobel de littérature en 1957.
Qui a écrit « Le Malade imaginaire » ?|Molière|Racine|Corneille|Marivaux|Il est mort quelques heures après la quatrième représentation.
Qui a écrit « Le Cid » ?|Corneille|Racine|Molière|Beaumarchais|La pièce de 1637 a déclenché une grande querelle littéraire.
Qui a écrit « Le Corbeau et le Renard » en vers français ?|Jean de La Fontaine|Charles Perrault|Jean Racine|Pierre de Ronsard|Il s’est inspiré d’Ésope, un conteur grec de l’Antiquité.
Qui a écrit « Hamlet » ?|William Shakespeare|Oscar Wilde|Christopher Marlowe|Charles Dickens|C’est la pièce de « Être ou ne pas être ».
Qui a écrit « 1984 » ?|George Orwell|Aldous Huxley|Ray Bradbury|Philip K. Dick|Le roman a popularisé l’expression « Big Brother ».
Qui a écrit « Le Seigneur des anneaux » ?|J. R. R. Tolkien|C. S. Lewis|George R. R. Martin|Terry Pratchett|Il était professeur à Oxford et inventait des langues.
Qui a créé Sherlock Holmes ?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe|Maurice Leblanc|Il était médecin, et s’est inspiré d’un de ses professeurs.
Qui a créé Arsène Lupin ?|Maurice Leblanc|Gaston Leroux|Georges Simenon|Eugène Sue|Le gentleman cambrioleur est apparu en 1905.
Qui a créé le commissaire Maigret ?|Georges Simenon|Fred Vargas|San-Antonio|Maurice Leblanc|Il lui a consacré 75 romans.
Quel est le prénom du détective Poirot ?|Hercule|Achille|Hector|Auguste|Agatha Christie a créé ce détective belge en 1920.
Qui a écrit « Frankenstein » ?|Mary Shelley|Bram Stoker|Jane Austen|Emily Brontë|Elle a imaginé l’histoire à 18 ans, lors d’un été pluvieux près de Genève.
Qui a écrit « Dracula » ?|Bram Stoker|Mary Shelley|Edgar Allan Poe|Stephen King|Cet Irlandais n’a jamais visité la Transylvanie.
Qui a écrit « Orgueil et Préjugés » ?|Jane Austen|Charlotte Brontë|Virginia Woolf|Agatha Christie|Le roman est paru en 1813 sans son nom.
Qui a écrit « Don Quichotte » ?|Cervantès|Lope de Vega|García Lorca|Borges|La première partie est parue en 1605.
Qui a écrit « Cent ans de solitude » ?|Gabriel García Márquez|Pablo Neruda|Paulo Coelho|Isabel Allende|Cet auteur colombien a reçu le prix Nobel en 1982.
Qui a écrit « Le Vieil Homme et la mer » ?|Ernest Hemingway|John Steinbeck|Herman Melville|Jack London|Le livre lui a valu le prix Pulitzer en 1953.
Quelle baleine poursuit le capitaine Achab ?|Moby Dick|Willy|Monstro|Bruce|Herman Melville a publié ce roman en 1851.
Qui a écrit « Guerre et Paix » ?|Léon Tolstoï|Fiodor Dostoïevski|Anton Tchekhov|Alexandre Pouchkine|Son récit suit la Russie face à Napoléon.
Qui dit au Petit Prince qu’on ne voit bien qu’avec le cœur ?|Le renard|La rose|Le serpent|L’allumeur de réverbères|Il ajoute : « L’essentiel est invisible pour les yeux. »
Comment s’appelle le voisin de cellule qui instruit Edmond Dantès ?|L’abbé Faria|Le père Goriot|L’abbé Mouret|Caderousse|Il lui révèle aussi où se trouve le trésor.
Combien sont les mousquetaires du roman de Dumas, d’Artagnan compris ?|Quatre|Trois|Cinq|Sept|Athos, Porthos, Aramis et d’Artagnan.
Quel personnage des « Misérables » vole un pain ?|Jean Valjean|Javert|Marius|Thénardier|Ce vol et ses évasions lui valent dix-neuf ans de bagne.
Quel conte met en scène une pantoufle de verre ?|Cendrillon|Peau d’âne|Blanche-Neige|Raiponce|La pantoufle de verre apparaît dans la version de Charles Perrault, en 1697.
Qui a écrit « La Petite Sirène » ?|Hans Christian Andersen|Les frères Grimm|Charles Perrault|Lewis Carroll|Dans son conte de 1837, la fin est bien plus triste que chez Disney.
Qui a écrit « Alice au pays des merveilles » ?|Lewis Carroll|James Barrie|Roald Dahl|Rudyard Kipling|Son vrai nom était Charles Dodgson, et il était mathématicien.
Qui a écrit « Le Livre de la jungle » ?|Rudyard Kipling|Jack London|Daniel Defoe|Mark Twain|Né en Inde, il y a situé les aventures de Mowgli.
Qui a écrit « Charlie et la Chocolaterie » ?|Roald Dahl|J. K. Rowling|Enid Blyton|Michael Ende|Enfant, il goûtait des chocolats pour la marque Cadbury.
Quel prix littéraire français est remis chaque automne chez Drouant ?|Le Goncourt|Le Nobel|Le César|Le Booker|Le gagnant ne reçoit que dix euros, mais ses ventes s’envolent.
Que cherche Harry Potter au quai neuf trois quarts ?|Le train pour Poudlard|La banque des sorciers|Une baguette|La carte du Maraudeur|On y accède en traversant un mur à la gare de King’s Cross.
Dans quel roman les pompiers brûlent-ils les livres ?|Fahrenheit 451|1984|Dune|Le Meilleur des mondes|Ce titre désigne la température à laquelle le papier brûlerait.
Comment appelle-t-on un poème japonais de dix-sept syllabes ?|Un haïku|Un sonnet|Une ode|Une ballade|Ses syllabes sont réparties en 5, 7 et 5.
Combien de vers compte un sonnet ?|Quatorze|Douze|Dix|Seize|Deux strophes de quatre vers, puis deux de trois.
Qui a écrit « Notre-Dame de Paris » ?|Victor Hugo|Émile Zola|Alexandre Dumas|Honoré de Balzac|On y rencontre Quasimodo et Esmeralda.
Qui a écrit « Bel-Ami » ?|Guy de Maupassant|Gustave Flaubert|Émile Zola|Stendhal|Il a aussi écrit plus de 300 nouvelles, dont « Le Horla ».
Qui a écrit « Le Rouge et le Noir » ?|Stendhal|Balzac|Flaubert|Chateaubriand|Son vrai nom était Henri Beyle.
Qui a écrit « Candide » ?|Voltaire|Rousseau|Diderot|Montesquieu|Le conte finit par « il faut cultiver notre jardin ».
Qui a écrit « À la recherche du temps perdu » ?|Marcel Proust|André Gide|Albert Camus|Colette|Le goût d’une madeleine y réveille des souvenirs d’enfance.
Qui a écrit « Antigone » en 1944 ?|Jean Anouilh|Jean Giraudoux|Jean-Paul Sartre|Eugène Ionesco|Il a repris une tragédie grecque de Sophocle.
Qui a écrit « Le Petit Nicolas » ?|René Goscinny|Marcel Pagnol|Jacques Prévert|Roald Dahl|Sempé en a fait les dessins.
Qui a écrit « La Gloire de mon père » ?|Marcel Pagnol|Jean Giono|Marcel Proust|Alphonse Daudet|Il y raconte ses vacances d’enfant dans les collines de Provence.
Qui a écrit « Le Meilleur des mondes » ?|Aldous Huxley|George Orwell|Ray Bradbury|H. G. Wells|Huxley a été le professeur de français d’Orwell au collège.
Qui a écrit « La Métamorphose », où un homme se réveille en insecte ?|Franz Kafka|Thomas Mann|Stefan Zweig|Hermann Hesse|Le héros s’appelle Gregor Samsa.
Quelle autrice a créé la série « Harry Potter » ?|J. K. Rowling|Suzanne Collins|Enid Blyton|Stephenie Meyer|Plusieurs éditeurs avaient d’abord refusé son manuscrit.
Quelle héroïne se bat dans « Hunger Games » ?|Katniss Everdeen|Hermione Granger|Bella Swan|Arya Stark|Elle prend la place de sa petite sœur aux jeux.
Comment appelle-t-on le résumé au dos d’un livre ?|La quatrième de couverture|La préface|L’épilogue|La jaquette|On compte les faces de la couverture : devant, ses deux intérieurs et le dos.
Quel conte raconte l’histoire de trois maisons de paille, de bois et de briques ?|Les Trois Petits Cochons|Boucle d’or|Hansel et Gretel|Le Chat botté|Seule la maison de briques résiste au souffle du loup.`,animaux:`Quel animal est le plus rapide sur terre ?|Le guépard|Le lion|L’antilope|L’autruche|Il ne tient sa vitesse maximale que quelques centaines de mètres.
Combien de cœurs possède une pieuvre ?|Trois|Un|Deux|Huit|Deux envoient le sang aux branchies, et le troisième au reste du corps.
Quel animal est un cétacé ?|Le dauphin|Le requin|Le phoque|Le lamantin|C’est un mammifère : il respire à la surface et allaite ses petits.
Comment appelle-t-on le petit du sanglier ?|Le marcassin|Le faon|Le levraut|Le goret|Son pelage rayé le cache dans les sous-bois.
Comment appelle-t-on la femelle du cerf ?|La biche|La chevrette|La laie|La hase|Elle ne porte pas de bois, et son petit s’appelle le faon.
Quel oiseau pond les plus gros œufs ?|L’autruche|L’aigle|L’émeu|Le cygne|Un seul équivaut à une vingtaine d’œufs de poule.
De quoi se nourrit surtout le panda géant ?|De bambou|De feuilles d’eucalyptus|De fourmis|De poisson|Il peut en manger plus de dix kilos par jour.
Quel est le plus grand animal du monde ?|La baleine bleue|L’éléphant d’Afrique|Le requin-baleine|Le cachalot|Elle peut peser environ 150 tonnes, plus qu’aucun dinosaure connu.
Quel mammifère sait vraiment voler ?|La chauve-souris|L’écureuil volant|Le lémurien|Le galago|Les autres planent. Elle, elle bat des ailes, faites de peau tendue entre ses doigts.
Quel mammifère pond des œufs ?|L’ornithorynque|Le pangolin|Le tatou|Le hérisson|Les échidnés sont les seuls autres mammifères à pondre.
Combien de pattes a une araignée ?|Huit|Six|Dix|Douze|C’est ce qui la distingue des insectes.
Combien de pattes a un insecte ?|Six|Huit|Quatre|Dix|Leur corps se divise aussi en trois : tête, thorax et abdomen.
Comment appelle-t-on le petit de la jument ?|Le poulain|Le veau|L’ânon|Le chevreau|Si c’est une femelle, on l’appelle une pouliche.
Comment appelle-t-on le petit de l’oie ?|L’oison|Le caneton|Le dindonneau|L’aiglon|Le mâle de l’oie s’appelle le jars.
Comment appelle-t-on la femelle du sanglier ?|La laie|La truie|La biche|La hase|Elle élève ses marcassins en groupe avec d’autres femelles.
Comment appelle-t-on la femelle du lièvre ?|La hase|La lapine|La laie|La renarde|Son petit s’appelle le levraut.
Quel cri pousse la chouette ?|Elle hulule|Elle croasse|Elle cancane|Elle glapit|On dit aussi qu’elle chuinte, selon l’espèce.
Quel cri pousse le corbeau ?|Il croasse|Il coasse|Il jacasse|Il roucoule|À ne pas confondre avec la grenouille, qui coasse.
Quel cri pousse l’éléphant ?|Il barrit|Il brame|Il blatère|Il meugle|Le mot vient du latin « barrire ».
Quel animal brame ?|Le cerf|Le bœuf|L’âne|Le loup|On l’entend à l’automne, pendant la saison des amours.
Quel animal change de couleur et bouge ses yeux séparément ?|Le caméléon|Le gecko|L’iguane|La salamandre|Il change de couleur surtout pour communiquer, pas pour se cacher.
Quel oiseau vole à reculons ?|Le colibri|L’hirondelle|Le martinet|Le faucon|Il bat des ailes des dizaines de fois par seconde.
Quel est l’oiseau le plus rapide en piqué ?|Le faucon pèlerin|L’aigle royal|Le martinet|L’albatros|Il peut dépasser 300 km/h quand il plonge sur sa proie.
Quel animal a le plus long cou ?|La girafe|L’autruche|Le lama|Le chameau|Il peut mesurer environ deux mètres.
Combien de bosses a un dromadaire ?|Une|Deux|Trois|Aucune|Le chameau de Bactriane en a deux.
Où vivent les kangourous à l’état sauvage ?|En Australie|En Afrique du Sud|En Argentine|En Inde|Le pays compte plus de kangourous que d’habitants, selon les années.
Quel animal construit des barrages ?|Le castor|La loutre|Le ragondin|Le raton laveur|Il inonde la zone pour protéger l’entrée de sa hutte.
Quel poisson porte les petits dans la poche du mâle ?|L’hippocampe|Le poisson-clown|La raie|Le saumon|C’est donc le père qui « accouche » des petits.
Quel poisson remonte les rivières pour pondre là où il est né ?|Le saumon|Le thon|La sole|La sardine|Il retrouve sa rivière en partie grâce à son odorat.
Où les manchots empereurs couvent-ils leurs œufs ?|Sur leurs pattes|Dans un terrier|Dans l’eau|Dans un arbre|Un repli de peau garde l’œuf au chaud, loin de la glace.
Qui couve l’œuf chez le manchot empereur ?|Le mâle|La femelle|Les deux ensemble|Personne|Il jeûne pendant environ deux mois au cœur de l’hiver antarctique.
Quel animal est un marsupial ?|Le koala|Le paresseux|Le panda roux|Le lémurien|Son petit grandit dans une poche pendant environ six mois.
Que produit le ver à soie ?|Un cocon|Du miel|De la cire|De la nacre|Un seul fil de soie peut mesurer plusieurs centaines de mètres.
Comment appelle-t-on la maison des abeilles élevées ?|La ruche|Le guêpier|La fourmilière|Le clapier|L’apiculteur en récolte le miel.
Quel reptile perd sa queue pour s’échapper ?|Le lézard|La vipère|La tortue|Le crocodile|Elle repousse, mais souvent plus courte.
Quel est le plus grand félin sauvage ?|Le tigre|Le lion|Le jaguar|La panthère|Un tigre de Sibérie mâle peut dépasser 200 kilos.
Quel animal est l’emblème du WWF ?|Le panda|Le tigre|L’ours polaire|La baleine|Le dessin est inspiré de Chi-Chi, un panda du zoo de Londres.
Que mange surtout un koala ?|De l’eucalyptus|Du bambou|Des insectes|Des racines|Ces feuilles sont toxiques pour beaucoup d’autres animaux.
Quel animal rit, dit-on, dans la savane ?|La hyène|Le chacal|Le babouin|Le phacochère|Ce « rire » de la hyène tachetée signale souvent du stress.
Quel animal est réputé le plus lent des mammifères ?|Le paresseux|Le tatou|Le blaireau|Le porc-épic|Il descend de son arbre environ une fois par semaine pour ses besoins.
Comment s’appelle un groupe de loups ?|Une meute|Un troupeau|Un essaim|Une harde|C’est le plus souvent une famille : un couple et ses petits.
Comment s’appelle un groupe d’abeilles en vol ?|Un essaim|Une meute|Un banc|Une nuée|Les abeilles suivent leur reine pour fonder une nouvelle colonie.
Quelle race de chien a une langue bleue ?|Le chow-chow|Le dalmatien|Le husky|Le carlin|Les chiots naissent avec la langue rose, qui fonce ensuite.
De quelle couleur est la peau de l’ours polaire sous ses poils ?|Noire|Blanche|Rose|Grise|Ses poils sont en fait transparents et creux.
Quel grand singe roux vit à Bornéo et à Sumatra ?|L’orang-outan|Le gorille|Le chimpanzé|Le gibbon|Son nom signifie « homme de la forêt » en malais.
Comment appelle-t-on le petit de la chèvre ?|Le chevreau|L’agneau|Le veau|Le faon|On l’appelle aussi cabri.
Comment appelle-t-on le petit du lapin ?|Le lapereau|Le levraut|Le lionceau|Le raton|Il naît sans poils et aveugle, contrairement au petit lièvre.
Comment appelle-t-on la femelle du cheval ?|La jument|La biche|La brebis|L’ânesse|Elle porte son petit pendant environ onze mois.
Comment appelle-t-on la femelle du singe ?|La guenon|La laie|La hase|La louve|Les espèces de singes se comptent par centaines.
Quel cri pousse le cochon ?|Il grogne|Il brait|Il bêle|Il glousse|On dit aussi qu’il grouine.
Quel cri pousse l’âne ?|Il brait|Il hennit|Il bêle|Il mugit|On peut l’entendre à plusieurs kilomètres.
Quel animal dort la tête en bas ?|La chauve-souris|Le paresseux|Le hibou|Le koala|Ses tendons bloquent ses griffes, sans aucun effort.
Quel est le plus grand poisson du monde ?|Le requin-baleine|Le grand requin blanc|Le thon rouge|La baleine bleue|Il peut dépasser 12 mètres et se nourrit de plancton.
Quel animal a des empreintes digitales presque comme les nôtres ?|Le koala|Le chat|L’ours|Le lapin|Même au microscope, elles sont difficiles à distinguer.
Quelle est la plus grande chauve-souris, surnommée renard volant ?|La roussette|La pipistrelle|Le vampire|La noctule|Certaines ont des ailes d’un mètre et demi et mangent des fruits.
Quel animal roule sa boule de bouse ?|Le bousier|La cigale|Le scorpion|La mante religieuse|Certains se repèrent la nuit grâce à la Voie lactée.
Quel oiseau accuse-t-on, à tort, de voler les objets brillants ?|La pie|Le merle|La mésange|Le pigeon|Des tests montrent qu’elle a plutôt peur des objets inconnus.
Quel animal peut survivre à des froids et des chaleurs extrêmes, malgré sa taille minuscule ?|Le tardigrade|La puce|Le moustique|L’acarien|On en a même envoyé dans l’espace, et certains ont survécu.
Quelle méduse est réputée capable de redevenir jeune ?|Turritopsis|La physalie|La méduse lune|La cuboméduse|Blessée ou affamée, elle peut revenir au stade de polype.`,sciences:`Quel est le symbole chimique de l’or ?|Au|Or|Ag|Go|Du latin « aurum », qui a aussi donné « aurifère ».
Quel gaz les plantes absorbent-elles pour la photosynthèse ?|Le dioxyde de carbone|L’oxygène|L’azote|L’hélium|Elles rejettent en échange de l’oxygène.
Qui a découvert la pénicilline ?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch|En 1928, il a remarqué qu’une moisissure tuait ses bactéries.
Qui a formulé la théorie de la relativité ?|Albert Einstein|Isaac Newton|Niels Bohr|Galilée|Sa formule la plus célèbre est E = mc².
Combien de faces possède un cube ?|Six|Quatre|Huit|Douze|Il a aussi huit sommets et douze arêtes.
Que mesure un sismographe ?|Les tremblements de terre|Le vent|La pression|La pluie|Il trace les vibrations du sol sur un graphique.
Que mesure un anémomètre ?|La vitesse du vent|L’humidité|L’altitude|La température|Le modèle courant a de petites coupelles qui tournent.
Quel est le point d’ébullition de l’eau au niveau de la mer ?|100 °C|90 °C|80 °C|120 °C|En altitude, elle bout plus tôt : environ 70 °C au sommet de l’Everest.
Quelle est la formule chimique de l’eau ?|H2O|CO2|O2|NaCl|Deux atomes d’hydrogène pour un d’oxygène.
Quel est le symbole chimique du fer ?|Fe|Fr|F|Ir|Du latin « ferrum ».
Quel est le symbole chimique de l’argent ?|Ag|Ar|Au|At|Du latin « argentum », qui a aussi donné son nom à l’Argentine.
Quel est le nom chimique du sel de table ?|Chlorure de sodium|Bicarbonate de soude|Sulfate de cuivre|Nitrate de potassium|Sa formule est NaCl.
Quel gaz est le plus abondant dans l’air ?|L’azote|L’oxygène|Le dioxyde de carbone|L’argon|Il représente environ 78 % de l’air, contre 21 % pour l’oxygène.
Quel gaz fait flotter les ballons de fête ?|L’hélium|Le néon|L’oxygène|Le méthane|Il est plus léger que l’air et ne brûle pas, contrairement à l’hydrogène.
Quel métal est liquide à température ambiante ?|Le mercure|L’étain|Le plomb|Le zinc|Il a longtemps servi dans les thermomètres.
Avec quel métal fabrique-t-on surtout les canettes ?|L’aluminium|Le cuivre|Le plomb|L’or|Il se recycle à l’infini, ou presque.
Quelle est l’unité de la force ?|Le newton|Le watt|Le volt|Le pascal|Elle porte le nom d’Isaac Newton.
Quelle est l’unité de la puissance électrique ?|Le watt|L’ampère|L’ohm|Le lumen|James Watt a perfectionné la machine à vapeur.
Quelle est l’unité de fréquence ?|Le hertz|Le joule|Le tesla|Le décibel|Un hertz correspond à un battement par seconde.
Que mesure un baromètre ?|La pression de l’air|Le vent|La pluie|La lumière|Quand elle baisse vite, le mauvais temps arrive souvent.
Que mesure-t-on en décibels ?|L’intensité du son|La lumière|La vitesse|La chaleur|Dix décibels de plus correspondent à une intensité dix fois plus forte.
Quel est l’angle d’un angle droit ?|90 degrés|45 degrés|180 degrés|60 degrés|C’est un quart de tour complet.
Combien vaut la somme des angles d’un triangle ?|180 degrés|360 degrés|90 degrés|270 degrés|C’est vrai pour tous les triangles dessinés à plat.
Combien de côtés a un hexagone ?|Six|Cinq|Huit|Sept|Les alvéoles des abeilles ont cette forme.
Combien de côtés a un dodécagone ?|Douze|Dix|Vingt|Deux|« Dodéca » signifie douze en grec.
Quelle est la racine carrée de 144 ?|12|14|11|16|Car 12 fois 12 font 144.
Combien font 7 fois 8 ?|56|54|48|64|L’astuce : 5, 6, 7, 8, car 56 = 7 × 8.
Quel nombre vaut environ 3,14 ?|Pi|Le nombre d’or|Phi|Epsilon|C’est le rapport entre le tour d’un cercle et son diamètre.
Que donne un nombre multiplié par zéro ?|Zéro|Le même nombre|Un|L’infini|C’est vrai même pour un nombre énorme.
Quel est le plus petit nombre premier ?|2|1|3|0|C’est aussi le seul nombre premier pair.
Quel nombre s’écrit L en chiffres romains ?|50|100|500|5|Suivent C pour 100, D pour 500 et M pour 1 000.
Quel nombre s’écrit D en chiffres romains ?|500|50|1000|100|C’est la moitié de M, qui vaut 1 000.
Quelle savante a reçu deux prix Nobel, en physique et en chimie ?|Marie Curie|Irène Joliot-Curie|Rosalind Franklin|Lise Meitner|Elle les a reçus en 1903 et en 1911.
Quel savant aurait crié « Eurêka » dans son bain ?|Archimède|Pythagore|Euclide|Thalès|Il aurait compris pourquoi les corps flottent en voyant l’eau monter.
Quel savant est lié à la chute d’une pomme ?|Isaac Newton|Galilée|Albert Einstein|Blaise Pascal|Rien ne dit qu’elle lui soit tombée sur la tête.
Qui a proposé la théorie de l’évolution par la sélection naturelle ?|Charles Darwin|Gregor Mendel|Louis Pasteur|Carl von Linné|Il l’a publiée en 1859, après son voyage sur le Beagle.
Qui a mis au point le vaccin contre la rage ?|Louis Pasteur|Alexander Fleming|Edward Jenner|Robert Koch|Il l’a testé en 1885 sur le jeune Joseph Meister.
Quel savant a classé les éléments chimiques en tableau ?|Mendeleïev|Lavoisier|Dalton|Bohr|En 1869, il y a laissé des cases vides pour des éléments encore inconnus.
Quel est l’état de l’eau à −10 °C, normalement ?|Solide|Liquide|Gazeux|Plasma|Elle gèle à 0 °C, à pression normale.
Comment appelle-t-on le passage de l’état solide à l’état liquide ?|La fusion|La condensation|La sublimation|L’évaporation|Le passage inverse s’appelle la solidification.
Quelle pierre précieuse est verte ?|L’émeraude|Le rubis|Le saphir|L’améthyste|Elle doit sa couleur à des traces de chrome ou de vanadium.
Quelle pierre précieuse est rouge ?|Le rubis|L’opale|La topaze|Le jade|Il est fait du même minéral que le saphir, le corindon.
Quel est le minéral naturel le plus dur ?|Le diamant|Le quartz|Le granite|Le marbre|Il atteint 10, le maximum, sur l’échelle de Mohs.
Quelle roche volcanique flotte sur l’eau ?|La pierre ponce|Le basalte|L’obsidienne|Le granite|Elle est pleine de bulles de gaz.
Quelle échelle classe les séismes ?|L’échelle de Richter|L’échelle de Beaufort|L’échelle de Scoville|L’échelle de Mohs|Les spécialistes utilisent aujourd’hui surtout la magnitude de moment.
Que mesure l’échelle de Scoville ?|Le piquant du piment|La dureté des roches|Le vent|Le sucre|Un poivron est à zéro, un habanero dépasse 100 000.
Quel est le symbole chimique de l’oxygène ?|O|Ox|Og|Y|Il se trouve en général par deux dans l’air, d’où O2.
Quel est le symbole chimique du potassium ?|K|P|Po|Pt|Il vient de « kalium », son nom latin.
Quel est l’élément le plus léger ?|L’hydrogène|L’hélium|L’oxygène|Le carbone|C’est aussi le plus répandu dans l’univers.
Que mesure un hygromètre ?|L’humidité de l’air|La pluie tombée|La température|L’altitude|Les premiers utilisaient un cheveu, qui s’allonge quand l’air est humide.
Que mesure un pluviomètre ?|La pluie tombée|Le vent|La neige au sol|L’humidité|Un millimètre correspond à un litre d’eau par mètre carré.
Quelle force nous maintient au sol ?|La gravité|Le magnétisme|La friction|L’électricité|Elle est six fois plus faible sur la Lune.
Combien de côtés a un octogone ?|Huit|Six|Sept|Dix|« Octo » signifie huit, comme les bras de l’octopus, la pieuvre.
Comment s’appelle le plus long côté d’un triangle rectangle ?|L’hypoténuse|La médiane|La hauteur|La diagonale|Le théorème de Pythagore permet de calculer sa longueur.
Combien font 9 fois 9 ?|81|72|90|99|Dans la table de 9, les chiffres du résultat font toujours 9 : 8 + 1.
Combien font 15 % de 200 ?|30|15|20|45|10 % font 20, et 5 % font 10.
Quel nombre s’écrit XC en chiffres romains ?|90|110|60|40|Le X placé avant le C se retire : cent moins dix.
Quel gaz donne ses bulles aux sodas ?|Le dioxyde de carbone|L’oxygène|L’azote|L’hélium|Il est dissous sous pression et s’échappe à l’ouverture.
De quoi est fait un crayon à papier au milieu ?|De graphite|De plomb|De charbon de bois|De fer|On parle encore de mine de plomb, mais il n’y en a pas.
Quel scientifique a donné son nom à un chat à la fois mort et vivant ?|Schrödinger|Einstein|Heisenberg|Bohr|C’était une expérience de pensée, aucun chat n’a été mis en danger.`,corps:`Quel os est le plus long du corps humain ?|Le fémur|Le tibia|L’humérus|La colonne|Il représente environ un quart de notre taille.
Combien de dents de lait a un enfant ?|20|16|24|32|Elles tombent à partir de six ans environ.
Quel est l’organe le plus étendu du corps humain ?|La peau|Le foie|Les poumons|L’intestin|Elle mesure près de deux mètres carrés chez l’adulte.
Quel organe pompe le sang ?|Le cœur|Le foie|Le poumon|La rate|Il bat environ 100 000 fois par jour.
Quel organe filtre le sang et fabrique l’urine ?|Le rein|L’estomac|Le pancréas|La vessie|Nous en avons deux, mais on peut vivre avec un seul.
Quel est le plus petit os du corps humain ?|L’étrier, dans l’oreille|La rotule|Le coccyx|L’os du petit doigt|Il mesure environ 3 millimètres.
Où se trouve la rotule ?|Au genou|Au coude|À l’épaule|À la cheville|Ce petit os mobile protège l’articulation.
Où se trouve le tympan ?|Dans l’oreille|Dans l’œil|Dans la gorge|Dans le nez|Cette fine membrane vibre au rythme des sons.
Où se trouve la clavicule ?|Près de l’épaule|Dans le pied|Dans le bassin|Au poignet|Elle relie le sternum à l’omoplate.
Quelle partie colorée de l’œil entoure la pupille ?|L’iris|La rétine|La cornée|Le cristallin|Il se resserre ou s’ouvre selon la lumière.
Quelle vitamine le soleil aide-t-il à fabriquer ?|La vitamine D|La vitamine C|La vitamine A|La vitamine K|Elle aide à fixer le calcium sur les os.
Quelle vitamine trouve-t-on surtout dans les agrumes ?|La vitamine C|La vitamine D|La vitamine B12|La vitamine K|Le kiwi et le poivron en contiennent encore plus que l’orange.
Quel manque causait le scorbut chez les marins ?|La vitamine C|Le fer|Le sel|Le calcium|La marine britannique leur a donné des citrons.
Combien de côtes a normalement un être humain ?|24|12|20|30|Douze paires, chez les hommes comme chez les femmes.
Quel muscle permet surtout de respirer ?|Le diaphragme|Le biceps|Le deltoïde|Le quadriceps|Quand il se contracte par surprise, on a le hoquet.
Où se trouve le biceps ?|Dans le bras|Dans la cuisse|Dans le dos|Dans le mollet|Il sert à plier le coude.
Où se trouvent les quadriceps ?|Dans la cuisse|Dans le bras|Dans le ventre|Dans le cou|Leur nom vient de leurs quatre parties.
Combien de temps dure en moyenne une grossesse ?|Neuf mois|Sept mois|Onze mois|Six mois|L’enfant pèse en moyenne un peu plus de 3 kilos à la naissance.
Quel sens utilise-t-on avec les papilles ?|Le goût|L’odorat|Le toucher|L’ouïe|On en distingue cinq : sucré, salé, acide, amer et umami.
Quelle est la température normale du corps, environ ?|37 °C|35 °C|39 °C|33 °C|Elle varie un peu selon l’heure et les personnes.
Quelles cellules transportent l’oxygène dans le sang ?|Les globules rouges|Les globules blancs|Les plaquettes|Les neurones|Leur couleur vient de l’hémoglobine, qui contient du fer.
Quelles cellules transmettent les messages nerveux ?|Les neurones|Les plaquettes|Les globules rouges|Les cellules grasses|Notre cerveau en compte environ 86 milliards.
Quel groupe sanguin est dit donneur universel ?|O négatif|AB positif|A positif|B négatif|Ses globules rouges peuvent être donnés à presque tout le monde.
Quelle hormone fait baisser le sucre dans le sang ?|L’insuline|L’adrénaline|La mélatonine|La cortisone|Elle est fabriquée par le pancréas.
Quelle hormone aide à s’endormir ?|La mélatonine|L’adrénaline|L’insuline|La dopamine|Le cerveau en produit quand la lumière baisse.
Que soigne un cardiologue ?|Le cœur|La peau|Les os|Les yeux|« Kardia » signifie cœur en grec.
Que soigne un dermatologue ?|La peau|Les dents|Le cœur|Les reins|« Derma » signifie peau en grec.
Que soigne un ophtalmologue ?|Les yeux|Les oreilles|Les pieds|Les poumons|« Ophtalmos » signifie œil en grec.
Que soigne un podologue ?|Les pieds|Les enfants|Les mains|Les poumons|« Podos » signifie pied en grec, comme dans « podium ».
Que soigne un pédiatre ?|Les enfants|Les pieds|Les animaux|Les nerfs|« Paidos » signifie enfant en grec.
Quelle maladie d’enfance donne des boutons qui grattent ?|La varicelle|L’otite|L’angine|La bronchite|Le même virus peut revenir plus tard sous forme de zona.
Quel est le nom savant du mal de tête ?|La céphalée|La myalgie|L’otite|La gastralgie|« Képhalê » signifie tête en grec.
Que n’arrive pas à faire un insomniaque ?|Dormir|Manger|Marcher|Entendre|« Somnus » signifie sommeil en latin.
Combien de paires de chromosomes a un être humain ?|23|46|12|32|Soit 46 au total, une moitié de chaque parent.
Où se trouvent les cordes vocales ?|Dans le larynx|Dans les poumons|Sur la langue|Dans le nez|Elles vibrent au passage de l’air quand on parle.
Quel os protège le cerveau ?|Le crâne|Le sternum|L’omoplate|Le bassin|Il est formé de plusieurs os soudés entre eux.
Que lave-t-on dans un pédiluve ?|Les pieds|Les mains|Les cheveux|Le dos|On en trouve à l’entrée des piscines.
Combien de doigts et d’orteils a en général un être humain ?|Vingt|Dix|Quinze|Vingt-quatre|Ils contiennent 56 os au total.
Quel est le plus gros muscle du corps ?|Le grand fessier|Le biceps|Le mollet|Le trapèze|Il nous aide à tenir debout et à monter les escaliers.
Combien de poumons a en général un être humain ?|Deux|Un|Trois|Quatre|Le gauche est un peu plus petit pour laisser de la place au cœur.
Quel organe fabrique la bile ?|Le foie|L’estomac|Le rein|La rate|La vésicule biliaire la met en réserve.
Quel organe produit l’insuline ?|Le pancréas|Le foie|La thyroïde|La vessie|Il se cache derrière l’estomac.
Où se trouve le tibia ?|Dans la jambe|Dans le bras|Dans le dos|Dans la main|La fibule, autrefois appelée péroné, se trouve juste à côté.
Où se trouve l’humérus ?|Dans le bras|Dans la jambe|Dans le cou|Dans le pied|Il relie l’épaule au coude.
Où se trouve l’omoplate ?|Dans le haut du dos|Au genou|Au poignet|À la hanche|Son nom moderne est la scapula.
Que soigne un dentiste ?|Les dents|Les oreilles|Les os|Le ventre|L’émail des dents est la matière la plus dure du corps.
Que soigne un ORL ?|Le nez, la gorge et les oreilles|Le cœur|Les os|Les reins|Le sigle est court pour oto-rhino-laryngologiste.
Avec quel organe sent-on les odeurs ?|Le nez|La langue|La peau|L’oreille|Une grande partie du goût des aliments vient en fait de lui.
Quelle substance donne leur couleur à la peau et aux cheveux ?|La mélanine|La kératine|L’hémoglobine|Le collagène|Elle protège aussi la peau des rayons du soleil.
De quoi sont faits surtout les ongles et les cheveux ?|De kératine|De calcium|De cartilage|De graisse|C’est aussi la matière des sabots, des plumes et des cornes de rhinocéros.`,cuisine:`De quel pays vient la feta ?|La Grèce|L’Italie|La Bulgarie|Chypre|Elle est faite de lait de brebis, parfois mêlé de lait de chèvre, et se conserve en saumure.
Quel est l’ingrédient principal du guacamole ?|L’avocat|Le concombre|Le petit pois|Le poivron vert|Son nom vient d’un mot aztèque qui signifie « sauce d’avocat ».
Avec quoi fait-on le houmous ?|Des pois chiches|Des lentilles|Des fèves|Des haricots blancs|On les mixe avec du sésame, du citron et de l’ail.
Quelle épice est la plus chère du monde ?|Le safran|La vanille|La cardamome|Le curcuma|Il faut environ 150 000 fleurs, cueillies à la main, pour un kilo.
Quel fruit donne les pruneaux ?|La prune|Le raisin|La figue|La datte|Les plus célèbres, ceux d’Agen, viennent de la prune d’Ente.
Quelle pâte entoure les éclairs ?|La pâte à choux|La pâte feuilletée|La pâte sablée|La pâte à brioche|C’est aussi celle des chouquettes, des profiteroles et des religieuses.
Avec quoi fait-on traditionnellement le saké ?|Du riz|Du blé|Des pommes de terre|De l’orge|Le riz fermente un peu comme l’orge de la bière.
Quel légume donne sa couleur au bortsch ?|La betterave|La tomate|La carotte|Le chou rouge|Cette soupe est particulièrement célèbre en Ukraine.
Quel est l’ingrédient principal de la ratatouille, avec la courgette et la tomate ?|L’aubergine|La pomme de terre|Le poireau|Le navet|Le plat vient de Nice.
Quelle ville est célèbre pour la bouillabaisse ?|Marseille|Bordeaux|Lyon|Brest|Les pêcheurs y mettaient les poissons qu’ils n’avaient pas vendus.
De quelle région vient la quiche au lard ?|La Lorraine|La Bretagne|Le Pays basque|L’Auvergne|Son nom vient sans doute de l’allemand « Kuchen », le gâteau.
De quelle région vient le kouign-amann ?|La Bretagne|L’Alsace|La Provence|La Corse|En breton, « kouign » veut dire gâteau et « amann » beurre.
De quelle région vient la choucroute garnie ?|L’Alsace|La Normandie|La Savoie|Le Limousin|Le chou est coupé finement puis fermenté dans le sel.
Quel haricot entre dans le cassoulet ?|Le haricot blanc|Le haricot vert|Le haricot rouge|Le soja|Castelnaudary, Carcassonne et Toulouse se disputent la vraie recette.
Quel fromage met-on dans une vraie tartiflette ?|Le reblochon|Le camembert|Le roquefort|Le chèvre|Le plat a été popularisé dans les années 1980 pour faire vendre ce fromage.
Avec quel lait fait-on le roquefort ?|De brebis|De vache|De chèvre|De bufflonne|Il est affiné dans les caves naturelles de Roquefort-sur-Soulzon, en Aveyron.
Avec quel lait fait-on la vraie mozzarella de Campanie ?|De bufflonne|De brebis|De chèvre|De jument|Celle au lait de vache s’appelle « fior di latte » en Italie.
De quel pays vient le gouda ?|Les Pays-Bas|La Suisse|Le Danemark|L’Allemagne|Il porte le nom d’une ville hollandaise où il était vendu.
De quel pays vient la paella ?|L’Espagne|Le Portugal|L’Italie|Le Mexique|Elle est née dans la région de Valence, et son nom désigne la poêle.
Quel pays est célèbre pour son ceviche, du poisson mariné au citron vert ?|Le Pérou|Le Japon|La Grèce|Le Maroc|L’acidité du citron « cuit » le poisson sans feu.
De quel pays vient la poutine, frites et fromage en grains ?|Le Canada|La Belgique|La Russie|L’Irlande|Elle est née au Québec dans les années 1950, arrosée de sauce brune.
De quel pays viennent les sushis ?|Le Japon|La Chine|La Corée|Le Vietnam|À l’origine, le riz servait surtout à conserver le poisson.
De quel pays vient la soupe phở ?|Le Vietnam|Le Japon|La Thaïlande|L’Indonésie|Le bouillon mijote de longues heures avec des épices et des os.
De quel pays vient le kimchi ?|La Corée|La Chine|L’Inde|Le Népal|C’est le plus souvent du chou fermenté et pimenté.
De quel pays vient la moussaka la plus célèbre ?|La Grèce|L’Espagne|La Hongrie|La Pologne|Sa couche de béchamel date seulement du début du XXe siècle.
Quel plat hongrois est un ragoût au paprika ?|Le goulasch|Le bortsch|Le strudel|Le chili|Son nom vient de « gulyás », le gardien de troupeau.
Quelle herbe domine dans le pesto à la génoise ?|Le basilic|Le persil|La menthe|La coriandre|Avec du parmesan, de l’ail, des pignons et de l’huile d’olive.
Quelle herbe domine dans le taboulé libanais ?|Le persil|Le thym|L’aneth|Le romarin|Au Liban, le boulgour n’y est qu’un petit ajout.
Quel alcool parfume un mojito ?|Le rhum|La vodka|Le gin|La tequila|Ce cocktail est né à Cuba.
De quelle plante vient la tequila ?|L’agave|La canne à sucre|Le maïs|Le riz|Elle est distillée surtout autour de la ville de Tequila, au Mexique.
De quoi est faite la polenta ?|De maïs|De blé|De riz|De pois chiches|Avant l’arrivée du maïs d’Amérique, on la faisait avec d’autres céréales.
Avec quoi fait-on le tofu ?|Du soja|Du riz|Du lait|Du blé|On fait cailler le lait de soja, un peu comme un fromage.
Avec quelle graine fait-on le tahini ?|Le sésame|Le tournesol|Le lin|Le pavot|C’est un ingrédient clé du houmous.
Quel dessert italien mélange café, mascarpone et biscuits ?|Le tiramisu|La panna cotta|Le panettone|Le cannolo|Son nom signifie à peu près « remonte-moi ».
Quel dessert doit son nom à deux sœurs qui auraient raté une tarte ?|La tarte Tatin|La pavlova|Le paris-brest|La crêpe Suzette|Les sœurs Tatin tenaient un hôtel à Lamotte-Beuvron, en Sologne.
Quel gâteau en forme de roue rend hommage à une course cycliste ?|Le paris-brest|Le saint-honoré|L’opéra|Le baba|Un pâtissier de Maisons-Laffitte l’aurait créé en 1910.
Quelle spécialité bordelaise est un petit gâteau caramélisé et cannelé ?|Le canelé|La madeleine|Le calisson|Le macaron|Sa croûte brune cache un cœur tendre au rhum et à la vanille.
Quelle ville est célèbre pour ses calissons ?|Aix-en-Provence|Montélimar|Dijon|Cambrai|On y trouve des amandes, du melon confit et un glaçage blanc.
Quelle ville est célèbre pour son nougat ?|Montélimar|Aix-en-Provence|Vichy|Nancy|Il contient des amandes, du miel et des pistaches.
Quelle ville est célèbre pour sa moutarde ?|Dijon|Reims|Troyes|Tours|On la prépare avec des graines de moutarde broyées dans un liquide acide.
Quelle ville est célèbre pour ses bêtises, des bonbons à la menthe ?|Cambrai|Lille|Amiens|Arras|Selon la légende, elles seraient nées d’une erreur d’apprenti confiseur.
Quelle sauce mélange jaune d’œuf, huile et moutarde ?|La mayonnaise|La béchamel|La hollandaise|La vinaigrette|Le jaune d’œuf permet à l’huile et au reste de rester mélangés.
Quelle sauce se fait avec du beurre, de la farine et du lait ?|La béchamel|La béarnaise|La mayonnaise|L’aïoli|Elle porte le nom de Louis de Béchameil, maître d’hôtel de Louis XIV.
Que contient surtout l’aïoli ?|De l’ail|De l’oignon|Du piment|Du citron|Le mot vient du provençal : « ai », l’ail, et « òli », l’huile.
Que veut dire « al dente » pour des pâtes ?|Encore fermes|Très salées|Sans sauce|Trop cuites|Littéralement, « à la dent ».
Quel fruit sec est un raisin ?|Le raisin de Corinthe|Le pruneau|L’abricot sec|La canneberge|Il porte le nom de la ville grecque de Corinthe.
Avec quel fruit fait-on le cidre ?|La pomme|La poire|Le raisin|La cerise|Il est surtout produit en Bretagne et en Normandie.
De quel pays viennent les tapas ?|L’Espagne|Le Portugal|L’Italie|La Grèce|« Tapa » veut dire couvercle : on en aurait posé sur les verres.
De quel pays vient le parmesan ?|L’Italie|La Suisse|La France|L’Espagne|Il est affiné au moins douze mois, autour de Parme et de Reggio d’Émilie.
De quel pays vient le hot-dog tel qu’on le connaît ?|Les États-Unis|La Belgique|La Suisse|L’Angleterre|La saucisse, elle, est venue avec des immigrés allemands.
Quelle ville est célèbre pour ses macarons fourrés, vendus chez Ladurée ?|Paris|Nice|Lille|Bordeaux|Les deux coques collées par une crème datent du début du XXe siècle.
Quelle ville italienne a inventé la pizza Margherita ?|Naples|Rome|Milan|Venise|L’art de ses pizzaïolos est inscrit au patrimoine de l’Unesco.
Quel ingrédient fait lever le pain ?|La levure|Le sel|L’eau|L’huile|Elle mange les sucres de la farine et rejette du gaz.
Quel poisson trouve-t-on dans la brandade ?|La morue|Le thon|La sardine|Le saumon|La morue est du cabillaud salé et séché.
Avec quel légume fait-on la soupe vichyssoise ?|Le poireau|La carotte|Le chou-fleur|La courge|Avec de la pomme de terre et de la crème, on la sert froide.
Quelle viande met-on dans un bœuf bourguignon ?|Du bœuf|Du veau|Du porc|De l’agneau|La réponse est dans le nom ! Il mijote dans du vin rouge.
Quel fromage à croûte blanche porte le nom d’un village normand ?|Le camembert|Le munster|Le beaufort|Le cantal|La légende l’attribue à Marie Harel, pendant la Révolution.
Quelle épice jaune domine dans le curry ?|Le curcuma|Le poivre|La cannelle|Le paprika|Le curry est un mélange d’épices, pas une seule plante.
De quoi est faite la semoule du couscous ?|De blé dur|De riz|De maïs|D’avoine|C’est aussi avec lui qu’on fait les pâtes sèches.
Avec quel fruit fait-on la tapenade ?|L’olive|La figue|La prune|La datte|Elle doit son nom à « tapeno », la câpre en provençal.
Quel dessert glacé est entouré de meringue et passe au four ?|L’omelette norvégienne|La forêt-noire|Le mille-feuille|L’île flottante|La meringue isole la glace de la chaleur.`,cinema:`Qui a réalisé « Titanic » et « Avatar » ?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson|« Avatar » et « Titanic » ont chacun rapporté plus de deux milliards de dollars.
Comment s’appelle le lion héros du « Roi Lion » ?|Simba|Mufasa|Scar|Nala|Son nom signifie « lion » en swahili.
Quelle ville accueille le Festival international du film en mai ?|Cannes|Deauville|Nice|Annecy|La première édition s’est tenue en 1946.
Quel acteur joue Jack dans « Titanic » ?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Johnny Depp|Il a dû attendre 2016 pour gagner son premier Oscar.
Qui a réalisé « Les Dents de la mer » ?|Steven Spielberg|George Lucas|Alfred Hitchcock|Martin Scorsese|Le requin mécanique tombait si souvent en panne qu’on le voit peu.
Qui a réalisé « Pulp Fiction » ?|Quentin Tarantino|Joel Coen|Martin Scorsese|David Fincher|Le film a reçu la Palme d’or en 1994.
Qui a réalisé « Psychose » et « Les Oiseaux » ?|Alfred Hitchcock|Orson Welles|Stanley Kubrick|Billy Wilder|Il adorait apparaître quelques secondes dans ses propres films.
Qui a réalisé « Le Grand Bleu » et « Le Cinquième Élément » ?|Luc Besson|Jean-Jacques Annaud|Claude Lelouch|Jean-Pierre Jeunet|Il plongeait beaucoup lui-même dans sa jeunesse.
Qui joue Amélie Poulain ?|Audrey Tautou|Marion Cotillard|Mélanie Laurent|Cécile de France|Le film de Jean-Pierre Jeunet est sorti en 2001.
Dans quel quartier de Paris vit Amélie Poulain ?|Montmartre|Le Marais|Belleville|Bastille|Son café, le Café des Deux Moulins, existe vraiment rue Lepic.
Qui joue Édith Piaf dans « La Môme » ?|Marion Cotillard|Audrey Tautou|Isabelle Adjani|Vanessa Paradis|Elle a gagné l’Oscar de la meilleure actrice en 2008.
Quel duo d’acteurs mène « Intouchables » ?|Omar Sy et François Cluzet|Jean Dujardin et Gilles Lellouche|Kad Merad et Dany Boon|Gad Elmaleh et Alain Chabat|Le film s’inspire de la vraie amitié de Philippe Pozzo di Borgo et Abdel Sellou.
Quel film de Dany Boon se passe à Bergues ?|Bienvenue chez les Ch’tis|Rien à déclarer|Supercondriaque|Radin !|Avec plus de 20 millions d’entrées, c’est le film français le plus vu en France.
Dans « La Grande Vadrouille », avec qui Louis de Funès traverse-t-il la France ?|Bourvil|Fernandel|Jean Gabin|Yves Montand|Ils jouent un chef d’orchestre et un peintre en bâtiment.
Quelle comédie se passe chez SOS Détresse Amitié un soir de réveillon ?|Le père Noël est une ordure|Les Bronzés|Papy fait de la résistance|Tandem|C’était d’abord une pièce de théâtre de la troupe du Splendid.
Dans « Le Dîner de cons », avec quoi François Pignon fait-il ses maquettes ?|Des allumettes|Des bouchons|Des Lego|Des cure-dents|Il a ainsi construit la tour Eiffel, en milliers d’allumettes.
Quel film muet français a gagné l’Oscar du meilleur film en 2012 ?|The Artist|Hugo Cabret|Les Choristes|Un prophète|Jean Dujardin y a gagné l’Oscar du meilleur acteur.
Quel robot fait équipe avec R2-D2 ?|C-3PO|Wall-E|RoboCop|HAL 9000|Ce droïde doré dit parler plus de six millions de formes de communication.
Qui est le père de Luke Skywalker ?|Dark Vador|Obi-Wan Kenobi|Yoda|Han Solo|Il ne dit pas « Luke, je suis ton père », mais « Non, je suis ton père ».
Quelle voiture voyage dans le temps dans « Retour vers le futur » ?|Une DeLorean|Une Mustang|Une Cadillac|Une Coccinelle|Elle doit atteindre 88 miles à l’heure, soit environ 142 km/h.
Quel archéologue a peur des serpents ?|Indiana Jones|Benjamin Gates|Allan Quatermain|Rick O’Connell|Harrison Ford l’a incarné pour la première fois en 1981.
Quel numéro porte James Bond ?|007|001|009|700|Les deux zéros signifient qu’il a le droit de tuer.
Dans « Matrix », quelle pilule Neo choisit-il ?|La rouge|La bleue|La verte|La noire|La bleue l’aurait laissé dans son illusion.
Quel objet Frodon doit-il détruire ?|Un anneau|Une épée|Une couronne|Un livre|Il doit le jeter dans la lave de la montagne du Destin.
Quel ogre vert est ami avec un âne ?|Shrek|Hulk|Grinch|Fiona|Le premier film a reçu le tout premier Oscar du film d’animation.
Quel animal est le héros de « Babe » ?|Un cochon|Un chien|Un mouton|Un canard|Il devient champion des concours de chiens de berger.
Quel gorille grimpe sur l’Empire State Building ?|King Kong|Donkey Kong|César|Mighty Joe|Le film date de 1933, deux ans après l’ouverture du gratte-ciel.
Que voit l’enfant de « Sixième Sens » ?|Des morts|L’avenir|Des couleurs|Des extraterrestres|« Je vois des gens qui sont morts » est la réplique la plus célèbre du film.
Quel acteur joue le Joker dans « The Dark Knight » ?|Heath Ledger|Joaquin Phoenix|Jack Nicholson|Jared Leto|Il a reçu l’Oscar après sa mort, en 2009.
Quel acteur joue le capitaine Jack Sparrow ?|Johnny Depp|Orlando Bloom|Javier Bardem|Geoffrey Rush|Il s’est inspiré du guitariste Keith Richards.
Quel acteur joue Terminator ?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Jean-Claude Van Damme|Il a ensuite été gouverneur de Californie.
Quel boxeur monte les marches du musée de Philadelphie ?|Rocky|Creed|Raging Bull|Ali|Sylvester Stallone a écrit lui-même le scénario.
Dans quel café se retrouvent les amis de « Friends » ?|Au Central Perk|Au MacLaren’s|Au Luke’s|Au Bada Bing|Rachel y travaille comme serveuse au début de la série.
Quelle série se déroule dans le royaume de Westeros ?|Game of Thrones|Vikings|The Witcher|Kaamelott|Elle adapte les romans de George R. R. Martin.
Quel métier exerce Walter White au début de « Breaking Bad » ?|Professeur de chimie|Pharmacien|Policier|Avocat|Il fabrique de la drogue après avoir appris qu’il a un cancer.
Dans « Kaamelott », qui joue le roi Arthur ?|Alexandre Astier|Lionel Astier|Franck Pitiot|Thomas Cousseau|Il a aussi créé la série, et son propre père y joue son beau-père.
Quel masque portent les braqueurs de « La Casa de papel » ?|Salvador Dalí|Guy Fawkes|Un clown|Pablo Picasso|Les braqueurs portent aussi des combinaisons rouges.
Dans « Stranger Things », quel nombre sert de prénom à l’héroïne ?|Onze|Sept|Treize|Neuf|Ce numéro est tatoué sur son poignet.
Quel trophée récompense le cinéma français ?|Le César|Le Molière|L’Ours|Le Lion|Il porte le nom du sculpteur César Baldaccini, qui l’a créé.
Quel trophée remet le Festival de Cannes ?|La Palme d’or|Le Lion d’or|L’Ours d’or|Le Léopard d’or|Elle a été remise pour la première fois en 1955.
Qui a réalisé « Jurassic Park » ?|Steven Spielberg|George Lucas|James Cameron|Ridley Scott|Les dinosaures n’apparaissent à l’écran qu’une quinzaine de minutes.
Qui a réalisé « Inception » ?|Christopher Nolan|David Fincher|Martin Scorsese|Denis Villeneuve|On ne sait pas si la toupie de la dernière image tombe ou non.
Qui a réalisé « Le Seigneur des anneaux » au cinéma ?|Peter Jackson|Tim Burton|Guillermo del Toro|Ridley Scott|Les trois films ont été tournés ensemble en Nouvelle-Zélande.
Quel acteur joue OSS 117 dans les parodies ?|Jean Dujardin|Gad Elmaleh|Alain Chabat|Franck Dubosc|Michel Hazanavicius a réalisé les deux premiers films, et « The Artist ».
Quel acteur joue Obélix dans plusieurs films ?|Gérard Depardieu|Christian Clavier|Jamel Debbouze|Jean Reno|Christian Clavier jouait Astérix à ses côtés dans les deux premiers.
Dans « Les Visiteurs », comment s’appelle l’écuyer ?|Jacquouille|Godefroy|Béranger|Merlin|Jean Reno joue son seigneur, Godefroy de Montmirail.
Quelle comédie met en scène un taxi marseillais ultra-rapide ?|Taxi|Le Convoyeur|Fast and Furious|Drive|Le chauffeur s’appelle Daniel, et la voiture est une Peugeot 406.
Quelle actrice joue Hermione dans « Harry Potter » ?|Emma Watson|Emma Stone|Keira Knightley|Natalie Portman|Elle n’avait que dix ans quand le premier tournage a commencé.
Quel acteur joue Indiana Jones ?|Harrison Ford|Mel Gibson|Tom Cruise|Sean Connery|Sean Connery y joue son père dans le troisième film.
Quel film suit des chasseurs de fantômes à New York ?|SOS Fantômes|Gremlins|Beetlejuice|Casper|Leur caserne existe vraiment, dans le quartier de Tribeca.
Quelle série suit des médecins au Seattle Grace Hospital ?|Grey’s Anatomy|Urgences|Dr House|Scrubs|Le titre joue sur « Gray’s Anatomy », un célèbre livre de médecine.
Quelle série suit trois sœurs sorcières, les Halliwell ?|Charmed|Buffy|Sabrina|The Witcher|Le « pouvoir des trois » les unit à San Francisco.
Quel métier fait Sherlock dans la série de la BBC ?|Détective|Médecin|Avocat|Journaliste|Benedict Cumberbatch l’incarne dans le Londres d’aujourd’hui.`,dessins:`Dans « Astérix », comment s’appelle le chien d’Obélix ?|Idéfix|Milou|Rantanplan|Pif|Il pleure dès qu’on déracine un arbre.
Quel est le métier de Tintin ?|Reporter|Détective|Marin|Professeur|On ne le voit pourtant presque jamais écrire un article.
Quel personnage vit dans un ananas sous la mer ?|Bob l’éponge|Nemo|Ariel|Popeye|Il travaille au restaurant Le Crabe croustillant.
Comment s’appelle le druide du village d’Astérix ?|Panoramix|Abraracourcix|Assurancetourix|Ordralfabétix|Il est le seul à connaître la recette de la potion magique.
Que transporte Obélix sur son dos ?|Un menhir|Un tonneau|Un sanglier vivant|Une enclume|Il est livreur de menhirs de son métier.
Comment s’appelle le barde du village d’Astérix ?|Assurancetourix|Cétautomatix|Agecanonix|Panoramix|Tout le village redoute ses chansons.
Comment s’appelle le chien de Tintin ?|Milou|Idéfix|Rantanplan|Snoopy|C’est un fox-terrier blanc.
Dans quel château vit le capitaine Haddock ?|Moulinsart|Cheverny|Chambord|Hautecombe|Le dessin s’inspire du château de Cheverny.
Quel savant distrait est l’ami de Tintin ?|Tournesol|Mortimer|Champignac|Géo Trouvetou|Il a un air de famille avec le savant suisse Auguste Piccard.
De quelle couleur sont les Schtroumpfs ?|Bleus|Verts|Rouges|Jaunes|Le dessinateur Peyo les a créés en 1958.
Qui poursuit les Schtroumpfs ?|Gargamel|Gaston|Olrik|Rastapopoulos|Il rêve de les transformer en or ou de les manger.
Comment s’appelle le chat de Gargamel ?|Azraël|Lucifer|Garfield|Figaro|C’est un chat roux au caractère aussi mauvais que son maître.
Quel cow-boy tire plus vite que son ombre ?|Lucky Luke|Blueberry|Buffalo Bill|Woody|Morris l’a créé en 1946.
Comment s’appelle le cheval de Lucky Luke ?|Jolly Jumper|Tornado|Petit Tonnerre|Pégase|C’est le cheval le plus intelligent de l’Ouest, et il joue aux échecs.
Combien sont les frères Dalton ?|Quatre|Trois|Cinq|Deux|Joe, William, Jack et Averell, du plus petit au plus grand.
Quel gaffeur travaille au journal de Spirou ?|Gaston Lagaffe|Fantasio|Achille Talon|Boule|Franquin l’a créé en 1957.
Quel est le cri du Marsupilami ?|Houba !|Hourra !|Youpi !|Waouh !|Franquin l’a imaginé dans la jungle de Palombie, un pays inventé.
Comment s’appelle le chien de Boule ?|Bill|Pif|Milou|Cubitus|C’est un cocker, dessiné par Roba.
Quel chat orange adore les lasagnes ?|Garfield|Félix|Tom|Le Chat|Il est né en 1978 sous le crayon de Jim Davis.
Quel est l’oncle le plus riche de Donald ?|Picsou|Gontran|Géo|Pat|Il s’appelle Scrooge McDuck en anglais.
Comment s’appellent les trois neveux de Donald ?|Riri, Fifi et Loulou|Tic, Tac et Toc|Pif, Paf et Pouf|Athos, Porthos et Aramis|Ils s’appellent Huey, Dewey et Louie en anglais.
Dans « Toy Story », quel jouet est un ranger de l’espace ?|Buzz l’Éclair|Woody|Rex|Zigzag|Sorti en 1995, c’est le premier long métrage entièrement en images de synthèse.
Quel poisson bleu perd sans cesse la mémoire ?|Dory|Nemo|Marin|Polochon|C’est un poisson chirurgien bleu.
Quel rat rêve de devenir chef cuisinier ?|Rémy|Bernard|Splinter|Ratigan|« Ratatouille » se déroule dans un grand restaurant parisien.
Comment s’appelle la reine des neiges ?|Elsa|Anna|Aurore|Merida|Le film s’inspire très librement d’un conte d’Andersen.
Comment s’appelle le bonhomme de neige de « La Reine des neiges » ?|Olaf|Sven|Kristoff|Hans|Il rêve de connaître l’été.
Quelle princesse Disney a de très longs cheveux magiques ?|Raiponce|Belle|Tiana|Jasmine|Dans le conte des frères Grimm, le prince grimpe à ses cheveux.
Quel fruit empoisonne Blanche-Neige ?|Une pomme|Une poire|Une prune|Une fraise|C’est le premier long métrage de Disney, sorti en 1937.
Dans « La Belle et la Bête », quel objet Lumière est-il devenu ?|Un chandelier|Une horloge|Une théière|Un miroir|Son ami Big Ben, lui, est changé en horloge.
Comment s’appelle l’éléphant de Disney qui vole avec ses oreilles ?|Dumbo|Babar|Horton|Elmer|Le film de 1941 dure à peine plus d’une heure.
Quel ours adore le miel et a un ami nommé Porcinet ?|Winnie l’ourson|Baloo|Paddington|Petit Ours brun|A. A. Milne s’est inspiré des peluches de son fils.
Dans « Vice-versa », de quelle couleur est Colère ?|Rouge|Bleue|Verte|Violette|Joie est jaune, Tristesse bleue, Peur violette et Dégoût verte.
Quel est le prénom du père de Bart Simpson ?|Homer|Ned|Barney|Moe|Matt Groening a repris le prénom de son propre père.
Dans quelle ville vivent les Simpson ?|Springfield|South Park|Quahog|Bikini Bottom|C’est l’un des noms de ville les plus courants aux États-Unis.
Quel studio a produit « Le Voyage de Chihiro » ?|Ghibli|Toei|Pixar|Madhouse|Le film a reçu l’Oscar du film d’animation en 2003.
Combien de boules de cristal faut-il réunir dans « Dragon Ball » ?|Sept|Cinq|Neuf|Douze|Réunies, elles font apparaître un dragon qui exauce un vœu.
Que veut devenir Luffy dans « One Piece » ?|Le roi des pirates|Un ninja|Maître Pokémon|Champion de boxe|Il doit pour cela trouver le trésor de Gold Roger.
Quel légume donne sa force à Popeye ?|L’épinard|La carotte|Le brocoli|Le chou|On a longtemps cru, à tort, qu’il était très riche en fer.
Quel super-héros vient de la planète Krypton ?|Superman|Thor|Batman|Green Lantern|Il est apparu en 1938 dans une bande dessinée.
Quelle ville Batman protège-t-il ?|Gotham City|Metropolis|New York|Star City|Son nom était déjà un vieux surnom de New York.
Quel animal a mordu Peter Parker ?|Une araignée|Une chauve-souris|Un serpent|Une fourmi|Elle était radioactive dans la version d’origine.
Quel est le métal du bouclier de Captain America ?|Le vibranium|L’adamantium|Le mithril|Le titane|Ce métal imaginaire vient surtout du Wakanda.
Comment s’appelle le chef du village d’Astérix ?|Abraracourcix|Agecanonix|Cétautomatix|Ordralfabétix|Il n’a peur que d’une chose : que le ciel lui tombe sur la tête.
Comment s’appelle le poissonnier du village d’Astérix ?|Ordralfabétix|Cétautomatix|Assurancetourix|Panoramix|Ses poissons, pas toujours frais, déclenchent beaucoup de bagarres.
Comment s’appelle la cantatrice dans « Tintin » ?|Bianca Castafiore|Irma|Peggy|Carmen|Elle chante sans cesse l’« Air des bijoux », de l’opéra « Faust ».
Quels policiers presque jumeaux accompagnent Tintin ?|Dupond et Dupont|Tic et Tac|Laurel et Hardy|Quick et Flupke|On les distingue par la forme de leur moustache.
Quel poisson-clown est recherché par son père ?|Nemo|Dory|Marin|Polochon|Le père s’appelle Marin, et traverse l’océan pour le retrouver.
Comment s’appelle le cow-boy de « Toy Story » ?|Woody|Buzz|Rex|Zigzag|Le nom de son propriétaire, Andy, est écrit sous sa botte.
Dans « Le Roi lion », comment s’appelle l’oncle méchant ?|Scar|Mufasa|Zazu|Rafiki|Son nom veut dire « cicatrice » en anglais.
Quel héros Disney trouve une lampe magique ?|Aladdin|Hercule|Tarzan|Peter Pan|Robin Williams a improvisé beaucoup de répliques du Génie en anglais.
Quelle petite sirène Disney rêve de devenir humaine ?|Ariel|Ondine|Mulan|Jasmine|Elle échange sa voix contre des jambes.
Quel dragon noir est l’ami d’Harold ?|Krokmou|Mushu|Smaug|Falkor|Il s’appelle « Toothless », sans dents, en version originale.
Quels petits personnages jaunes adorent les bananes ?|Les Minions|Les Lapins crétins|Les Schtroumpfs|Les Barbapapa|Ils sont nés dans « Moi, moche et méchant », fait en partie en France.
Quel ninja blond rêve de devenir Hokage ?|Naruto|Sasuke|Goku|Luffy|Il porte en lui un renard à neuf queues.
Quel chat bleu venu du futur est célèbre au Japon ?|Doraemon|Hello Kitty|Totoro|Meowth|Il sort des gadgets d’une poche sur son ventre.`,sport:`Combien de joueurs une équipe de football aligne-t-elle ?|Onze|Dix|Douze|Treize|Dont un gardien de but.
Combien de joueurs une équipe de rugby à XV aligne-t-elle ?|Quinze|Treize|Onze|Dix-sept|Le rugby à sept, lui, est devenu olympique en 2016.
Quel tournoi du Grand Chelem se joue sur terre battue ?|Roland-Garros|Wimbledon|L’US Open|L’Open d’Australie|Son nom rend hommage à un aviateur, héros de la Première Guerre mondiale.
Quelle couleur a le maillot du leader du Tour de France ?|Jaune|Vert|Blanc|Rouge|C’était la couleur du papier du journal organisateur, « L’Auto ».
Combien de minutes dure un match de football, hors prolongation ?|90|80|60|100|Deux mi-temps de 45 minutes, plus le temps additionnel.
Dans quel sport marque-t-on un « strike » en renversant dix quilles ?|Le bowling|La pétanque|Le curling|Le croquet|Il faut les renverser dès la première boule.
Combien de joueurs compte une équipe de basket sur le terrain ?|Cinq|Six|Sept|Quatre|Le Canadien James Naismith a inventé le sport en 1891, avec des paniers de pêches.
Combien de joueurs compte une équipe de handball sur le terrain ?|Sept|Six|Huit|Cinq|Six joueurs de champ et un gardien.
Combien de joueurs compte une équipe de volley sur le terrain ?|Six|Cinq|Sept|Huit|Ils tournent d’un poste chaque fois qu’ils reprennent le service.
Combien de points vaut un essai au rugby à XV ?|Cinq|Trois|Sept|Quatre|La transformation en rapporte deux de plus.
Combien d’anneaux compte le drapeau olympique ?|Cinq|Quatre|Six|Sept|Ils représentent les cinq continents réunis.
Tous les combien d’années ont lieu les Jeux d’été ?|Quatre ans|Deux ans|Cinq ans|Trois ans|Les Grecs de l’Antiquité suivaient déjà ce rythme.
Quelle ville a accueilli les Jeux d’été 2016 ?|Rio de Janeiro|Londres|Tokyo|Athènes|C’étaient les premiers Jeux organisés en Amérique du Sud.
Quelle ville a accueilli les Jeux d’été 2012 ?|Londres|Pékin|Sydney|Madrid|C’était la troisième fois, après 1908 et 1948.
Quel pays a gagné la Coupe du monde de football 2022 ?|L’Argentine|La France|Le Brésil|La Croatie|Elle a battu la France aux tirs au but, après un 3 à 3.
Quel pays a gagné la Coupe du monde de football 2018 ?|La France|La Croatie|L’Allemagne|La Belgique|Elle a battu la Croatie 4 à 2 en finale, à Moscou.
Quel pays a remporté cinq Coupes du monde de football entre 1958 et 2002 ?|Le Brésil|L’Allemagne|L’Italie|L’Argentine|En 1958, 1962, 1970, 1994 et 2002.
Quel joueur a marqué deux buts de la tête en finale du Mondial 1998 ?|Zinédine Zidane|Thierry Henry|Youri Djorkaeff|Didier Deschamps|La France a battu le Brésil 3 à 0.
Quel sprinteur jamaïcain a couru le 100 mètres en 9 s 58 ?|Usain Bolt|Yohan Blake|Asafa Powell|Carl Lewis|Il a établi ce record à Berlin en 2009.
Quel nageur a gagné huit médailles d’or à Pékin en 2008 ?|Michael Phelps|Ian Thorpe|Mark Spitz|Alain Bernard|Il a battu les sept médailles d’or de Mark Spitz en 1972.
Quel judoka français détient le record de titres mondiaux ?|Teddy Riner|David Douillet|Lucie Décosse|Djamel Bouras|Il a aussi remporté plusieurs titres olympiques chez les lourds.
Quel tennisman espagnol a gagné quatorze fois Roland-Garros ?|Rafael Nadal|Carlos Alcaraz|Sergi Bruguera|Carlos Moyà|Son premier titre date de 2005, le dernier de 2022.
Sur quelle surface joue-t-on Wimbledon ?|Le gazon|La terre battue|Le parquet|La moquette|Les joueurs doivent y porter du blanc.
Quel score suit 30 au tennis ?|40|45|50|35|On compte 15, 30, 40, puis jeu.
Comment dit-on zéro au tennis en anglais ?|Love|Zero|Duck|Nil|Le mot viendrait peut-être de « l’œuf », mais rien n’est prouvé.
Quel basketteur portait le 23 aux Chicago Bulls ?|Michael Jordan|Larry Bird|Magic Johnson|Scottie Pippen|Il a remporté six titres de champion NBA avec cette équipe.
Quel boxeur se comparait à un papillon et à une abeille ?|Mohamed Ali|Mike Tyson|Joe Frazier|Rocky Marciano|« Flotter comme un papillon, piquer comme une abeille », disait-il.
Quelle distance court-on sur un tour de piste d’athlétisme ?|400 m|200 m|500 m|800 m|C’est la distance dans le couloir intérieur.
Sur quelle distance se court le steeple olympique ?|3 000 m|5 000 m|1 500 m|800 m|Les coureurs franchissent des barrières et une rivière.
Combien d’épreuves compte le décathlon ?|Dix|Sept|Cinq|Douze|Elles se déroulent sur deux jours.
Quels sports composent le triathlon ?|Natation, vélo, course|Ski, tir, course|Escrime, tir, équitation|Aviron, vélo, natation|Il est olympique depuis Sydney, en 2000.
Quels sports composent le biathlon ?|Ski de fond et tir|Ski alpin et luge|Natation et course|Patinage et tir|Chaque tir manqué coûte un tour de pénalité ou du temps.
Quel sport pratique-t-on avec un fleuret ?|L’escrime|Le golf|La pêche|Le tir à l’arc|Au fleuret, seules les touches portées avec la pointe comptent.
Dans quel sport fait-on un « birdie » ?|Le golf|Le badminton|Le cricket|Le baseball|C’est un trou réussi avec un coup de moins que prévu.
Dans quel sport parle-t-on de mêlée ?|Le rugby|Le handball|Le hockey|Le water-polo|Huit joueurs de chaque équipe poussent face à face.
Dans quel sport balaie-t-on la glace ?|Le curling|Le hockey|Le patinage|Le bobsleigh|Balayer fait légèrement fondre la glace, et la pierre va plus loin.
Quelle ceinture est au-dessus de la marron au judo ?|La noire|La bleue|La verte|La violette|Viennent avant blanche, jaune, orange, verte, bleue et marron.
De quel pays vient le sumo ?|Le Japon|La Mongolie|La Chine|La Corée|Il suffit de sortir l’adversaire du cercle ou de lui faire toucher le sol.
Quelle course automobile dure 24 heures dans la Sarthe ?|Les 24 Heures du Mans|Le Rallye de Monte-Carlo|Le Dakar|Le Bol d’or|La première édition a eu lieu en 1923.
Quel pilote allemand a gagné sept titres en Formule 1 ?|Michael Schumacher|Sebastian Vettel|Nico Rosberg|Niki Lauda|Deux avec Benetton, puis cinq avec Ferrari.
Quel maillot récompense le meilleur grimpeur du Tour de France ?|Le maillot à pois|Le maillot vert|Le maillot blanc|Le maillot arc-en-ciel|Il a été porté pour la première fois en 1975.
Quelle course à la voile en solitaire part des Sables-d’Olonne ?|Le Vendée Globe|La Route du Rhum|La Transat Jacques Vabre|La Coupe de l’America|C’est un tour du monde sans escale et sans assistance.
De quelle ville part la Route du Rhum ?|Saint-Malo|Brest|La Rochelle|Le Havre|Elle arrive à Pointe-à-Pitre, en Guadeloupe.
À la pétanque, comment s’appelle la petite boule visée ?|Le cochonnet|Le bouchon rouge|Le palet|Le mille|On l’appelle aussi le bouchon ou le petit.
Que veut dire un carton rouge au football ?|L’expulsion|Un avertissement|Un but refusé|La mi-temps|Son équipe termine le match avec un joueur de moins.
Quel pays a gagné la Coupe du monde de football 2014 ?|L’Allemagne|Le Brésil|L’Argentine|L’Espagne|Elle avait battu le Brésil 7 à 1 en demi-finale.
Quel pays a gagné la Coupe du monde de football 2010 ?|L’Espagne|Les Pays-Bas|L’Italie|L’Allemagne|La finale en Afrique du Sud s’est jouée sur un but d’Iniesta.
Quelle ville a accueilli les Jeux d’été 2008 ?|Pékin|Tokyo|Séoul|Sydney|Son stade est surnommé le Nid d’oiseau.
Quelle ville a accueilli les Jeux d’été 2024 ?|Paris|Los Angeles|Londres|Rome|La cérémonie d’ouverture s’est déroulée sur la Seine, sous la pluie.
Quel pays joue au rugby sous le nom des All Blacks ?|La Nouvelle-Zélande|L’Australie|L’Afrique du Sud|L’Angleterre|Leur maillot noir porte une fougère argentée.
Quel pays joue au rugby sous le nom des Springboks ?|L’Afrique du Sud|L’Australie|L’Argentine|Le Pays de Galles|Le springbok est une petite antilope qui saute très haut.
Combien de joueurs compte une équipe de hockey sur glace sur la patinoire, gardien compris ?|Six|Cinq|Huit|Onze|Ils se relaient en moins d’une minute, tant l’effort est intense.
Dans quel sport utilise-t-on un cheval d’arçons ?|La gymnastique|L’équitation|Le judo|Le polo|Il servait autrefois aux soldats pour s’entraîner à monter à cheval.
Dans quel sport fait-on un « ace » ?|Le tennis|Le rugby|Le golf|Le handball|C’est un service gagnant que l’adversaire ne touche pas.
Quel sport se pratique avec un arc et des flèches ?|Le tir à l’arc|L’escrime|Le javelot|Le biathlon|Aux Jeux, la cible est placée à 70 mètres.
Dans quel pays est né le basket-ball ?|Les États-Unis|Le Canada|L’Angleterre|La Lituanie|Son inventeur était canadien, mais il enseignait dans le Massachusetts.
Quel cycliste belge était surnommé le Cannibale ?|Eddy Merckx|Bernard Hinault|Jacques Anquetil|Miguel Indurain|Il a remporté cinq Tours de France et ne laissait rien aux autres.`,jeux:`Combien y a-t-il de cases sur un échiquier ?|64|81|100|49|Huit rangées de huit, moitié claires, moitié foncées.
Au Scrabble, quelle lettre vaut dix points en français ?|Le Z|Le J|Le Q|Le H|K, W, X et Y valent aussi dix points.
Quel jeu vidéo met en scène un plombier moustachu ?|Super Mario|Sonic|Zelda|Pac-Man|À ses débuts, dans « Donkey Kong », il était charpentier.
Quelle entreprise a créé la PlayStation ?|Sony|Nintendo|Sega|Microsoft|La première est sortie au Japon en 1994.
Quelle est la rue la plus chère du Monopoly français classique ?|La rue de la Paix|Les Champs-Élysées|Le boulevard de Belleville|L’avenue Foch|Elle est bleu foncé, comme les Champs-Élysées.
Combien reçoit-on en passant par la case départ au Monopoly classique ?|200|100|400|50|200 francs ou 200 euros, selon l’édition.
Quelle pièce d’échecs se déplace en L ?|Le cavalier|Le fou|La tour|La dame|C’est la seule pièce qui peut sauter par-dessus les autres.
Quelle pièce d’échecs se déplace en diagonale seulement ?|Le fou|La tour|Le roi|Le cavalier|Il reste toute la partie sur la même couleur de cases.
Quelle pièce faut-il menacer sans issue pour gagner aux échecs ?|Le roi|La dame|Le fou|La tour|« Échec et mat » viendrait du persan, « le roi est sans défense ».
Combien de cartes compte un jeu classique sans jokers ?|52|54|32|48|Quatre couleurs de treize cartes.
Combien de cartes utilise-t-on à la belote ?|32|52|24|40|Du sept à l’as, dans quatre couleurs.
Quelle est la plus forte main au poker ?|La quinte flush royale|Le carré|Le full|La couleur|Dix, valet, dame, roi et as de la même couleur.
Combien de points font deux dés à six faces, au maximum ?|12|10|11|18|Le double six n’arrive qu’une fois sur 36 en moyenne.
Combien de points font ensemble deux faces opposées d’un dé ?|7|6|8|5|1 est face à 6, 2 face à 5, et 3 face à 4.
Dans quel jeu dit-on « touché, coulé » ?|La bataille navale|Les dames|Le mikado|Les petits chevaux|On y jouait déjà sur papier avant la version en plastique.
Dans quel jeu cherche-t-on le colonel Moutarde ?|Le Cluedo|La Bonne Paye|Le Risk|Le Mille Bornes|Le jeu a été inventé par un Anglais pendant la Seconde Guerre mondiale.
Dans quel jeu conquiert-on le monde avec des armées ?|Le Risk|Le Scrabble|Le Uno|Le Trivial Pursuit|Son inventeur est le réalisateur français Albert Lamorisse.
Dans quel jeu dit-on son nom quand il reste une carte ?|Le Uno|Le tarot|La belote|Le rami|Si on oublie de le dire, on doit piocher.
Dans quel jeu faut-il retirer des baguettes sans bouger les autres ?|Le mikado|Le Jenga|Le puissance 4|Le morpion|« Mikado » est un ancien titre de l’empereur du Japon.
Combien de jetons faut-il aligner au Puissance 4 ?|Quatre|Trois|Cinq|Six|En ligne, en colonne ou en diagonale.
Quel jeu utilise la crevaison et la botte de l’increvable ?|Le Mille Bornes|Le Risk|Le Monopoly|Le Docteur Maboul|Ce jeu français a été créé par Edmond Dujardin en 1954.
Combien de couleurs a un Rubik’s Cube classique ?|Six|Quatre|Huit|Neuf|Il existe plus de 43 milliards de milliards de positions possibles.
Combien de cases a une grille de sudoku classique ?|81|64|100|49|Neuf lignes de neuf cases.
Quel jeu utilise des pierres noires et blanches sur un plateau quadrillé, en Asie ?|Le go|Le mah-jong|Le shogi|Le backgammon|Il est né en Chine il y a plus de 2 500 ans.
De quel pays vient le mah-jong ?|La Chine|L’Inde|La Thaïlande|Le Vietnam|Il se joue avec des tuiles, le plus souvent à quatre.
Que vaut le roi au tarot français ?|4,5 points|1 point|10 points|3 points|La dame vaut 3,5, le cavalier 2,5 et le valet 1,5.
Comment s’appelle le frère de Mario ?|Luigi|Wario|Toad|Yoshi|Au départ, il était identique à Mario, mais en vert.
Quelle princesse Mario sauve-t-il le plus souvent ?|Peach|Zelda|Daisy|Harmonie|Elle est capturée par Bowser, le roi des Koopas.
Quel héros porte une tunique verte et sauve Zelda ?|Link|Ganon|Kirby|Epona|Beaucoup le confondent avec Zelda, qui est la princesse.
Quel hérisson bleu court très vite ?|Sonic|Tails|Knuckles|Crash|Il est devenu la mascotte de Sega en 1991.
Quel Pokémon jaune accompagne Sacha ?|Pikachu|Salamèche|Bulbizarre|Psykokwak|Son type est électrique, et ses joues lancent des éclairs.
En quoi évolue Salamèche ?|Reptincel|Dracaufeu|Carapuce|Herbizarre|Il évolue ensuite en Dracaufeu.
Dans quel jeu mange-t-on des points en fuyant des fantômes ?|Pac-Man|Tetris|Space Invaders|Pong|Son nom vient d’un mot japonais qui imite le bruit de la bouche.
De quel pays vient le jeu Tetris ?|L’Union soviétique|Le Japon|Les États-Unis|La Finlande|Alekseï Pajitnov l’a créé à Moscou en 1984.
Dans quel jeu creuse-t-on et construit-on avec des cubes ?|Minecraft|Fortnite|Fifa|Candy Crush|C’est le jeu vidéo le plus vendu de tous les temps.
Quelle créature verte explose dans Minecraft ?|Le creeper|L’enderman|Le zombie|Le ghast|Il est né d’un modèle de cochon raté.
Dans « Les Sims », de quelle couleur est le losange au-dessus des têtes ?|Vert|Bleu|Rose|Blanc|Il change de couleur selon l’humeur du personnage.
Quelle entreprise a créé la Game Boy ?|Nintendo|Sega|Sony|Atari|Elle est sortie au Japon en 1989, et tenait des heures avec quatre piles.
Quelle entreprise fabrique la Xbox ?|Microsoft|Sony|Apple|Nintendo|La première est sortie en 2001.
De quel pays vient Lego ?|Le Danemark|La Suède|L’Allemagne|Les Pays-Bas|Le nom vient de « leg godt », « joue bien » en danois.
Quel objet rend invincible dans Mario Kart ?|L’étoile|La banane|La carapace verte|L’encre|Elle rend aussi plus rapide pendant quelques secondes.
Dans « Among Us », comment appelle-t-on le traître ?|L’imposteur|Le fantôme|Le mutant|Le capitaine|Le jeu date de 2018 mais a explosé en 2020.
Dans quel jeu construit-on une tour en bois pièce par pièce sans la faire tomber ?|Le Jenga|Le Mikado|Les dominos|Le Kapla|Son nom vient d’un mot swahili qui veut dire « construire ».
Dans quel jeu fait-on deviner un mot sans dire les mots interdits ?|Le Taboo|Le Pictionary|Le Time’s Up|Le Scrabble|L’adversaire surveille et buzze à la moindre erreur.
Dans quel jeu échange-t-on du blé, du bois et des moutons ?|Catan|Le Risk|Le Monopoly|Carcassonne|Klaus Teuber, un prothésiste dentaire allemand, l’a créé en 1995.
Dans quel jeu devine-t-on des mots dessinés ?|Le Pictionary|Le Cluedo|Le Uno|Le Trivial Pursuit|Comme dans Croquis, mais sans téléphone !
Quel jeu pose des questions par camemberts de couleur ?|Le Trivial Pursuit|Le Scrabble|Le Risk|Le Mille Bornes|Deux journalistes canadiens l’ont imaginé en 1979.
Quelle pièce d’échecs peut se déplacer dans toutes les directions aussi loin qu’elle veut ?|La dame|Le roi|La tour|Le cavalier|Au Moyen Âge, elle n’avançait que d’une case.
Combien de pions a chaque joueur au début d’une partie d’échecs ?|Huit|Six|Dix|Douze|Un pion arrivé au bout peut devenir une dame.
Combien de cartes reçoit chaque joueur à la belote à quatre, au total ?|Huit|Cinq|Sept|Treize|Cinq d’abord, puis trois après le choix de l’atout.
Quel jeu vidéo fait courir un marsupial orange qui casse des caisses ?|Crash Bandicoot|Sonic|Spyro|Rayman|Le bandicoot est un vrai petit animal australien.
Quelle aventurière explore des tombeaux ?|Lara Croft|Samus Aran|Peach|Zelda|Elle est apparue en 1996 dans « Tomb Raider ».
Dans quel jeu vidéo cent joueurs s’affrontent-ils sur une île en construisant ?|Fortnite|Minecraft|FIFA|Overwatch|On y arrive en sautant d’un bus volant.
Quel jeu vidéo de vie tranquille se passe sur une île d’animaux ?|Animal Crossing|Les Sims|Zelda|Splatoon|Il a connu un succès immense pendant le confinement de 2020.
Quel jeu fait tomber des briques de couleur, à ranger en lignes ?|Tetris|Pong|Snake|Bejeweled|Son nom mêle « tétra », quatre en grec, et « tennis ».`,langue:`Quelle langue compte le plus de locuteurs natifs ?|Le mandarin|L’anglais|L’espagnol|L’hindi|L’anglais passe devant si l’on compte ceux qui l’ont appris ensuite.
Qu’étudie un ornithologue ?|Les oiseaux|Les insectes|Les poissons|Les serpents|« Ornis » signifie oiseau en grec.
Quel est le pluriel de « cheval » ?|Chevaux|Chevals|Chevauls|Cheveaux|La plupart des mots en -al font leur pluriel en -aux.
Quel est le pluriel de « festival » ?|Festivals|Festivaux|Festivaus|Festival|Comme bal, carnaval, chacal, régal et récital.
Quel mot est bien orthographié ?|Accueil|Acceuil|Acueil|Accueuil|Le u se place avant le e, pour garder le son dur du c.
Quel mot est bien écrit ?|Dilemme|Dilemne|Dilème|Dillemme|Il prend deux m, comme en grec, et pas de n.
Lequel de ces mots s’écrit correctement ?|Millénaire|Milénaire|Millennaire|Millénnaire|Deux l et deux n, comme « mille » et « année ».
Quel est le féminin de « bouc » ?|Chèvre|Bouquette|Brebis|Biche|Leur petit s’appelle le chevreau.
Quel est le contraire de « prolixe » ?|Concis|Bavard|Généreux|Lent|« Prolixe » veut dire trop bavard, trop long.
Quel est le contraire de « opaque » ?|Transparent|Sombre|Épais|Lourd|Un verre dépoli, entre les deux, est translucide.
Quel mot est un synonyme de « véloce » ?|Rapide|Courageux|Doux|Bruyant|On retrouve la même racine dans « vélocité » et « vélo ».
Quel mot est un synonyme de « pusillanime » ?|Craintif|Minuscule|Orgueilleux|Bavard|Le mot vient du latin et signifie « petite âme ».
Quel mot est un synonyme de « cocasse » ?|Drôle|Cassé|Sucré|Triste|On l’emploie pour une situation drôle et un peu étrange.
Que veut dire « procrastiner » ?|Remettre à plus tard|Manger trop vite|Parler tout seul|Répéter sans cesse|« Cras » veut dire demain en latin.
Que veut dire « avoir un chat dans la gorge » ?|Être enroué|Être jaloux|Mentir|Avoir faim|Les Anglais, eux, ont une grenouille dans la gorge.
Que veut dire « poser un lapin » ?|Ne pas venir au rendez-vous|Offrir un cadeau|Courir très vite|Gagner au jeu|Autrefois, l’expression voulait dire ne pas payer ce qu’on doit.
Que veut dire « tomber dans les pommes » ?|S’évanouir|Avoir de la chance|Se tromper|Tomber amoureux|On la trouve dans une lettre de George Sand, sous la forme « dans les pommes cuites ».
Que veut dire « avoir le cafard » ?|Être triste|Être sale|Avoir peur|Être fauché|Baudelaire a contribué à répandre cette expression.
Que veut dire « mettre la charrue avant les bœufs » ?|Brûler les étapes|Travailler dur|Être têtu|Partir en voyage|Les bœufs doivent tirer la charrue, donc marcher devant.
Que veut dire « coûter les yeux de la tête » ?|Coûter très cher|Être invisible|Faire pleurer|Être gratuit|Les yeux représentent ici ce que l’on a de plus précieux.
Que veut dire « avoir la main verte » ?|Savoir jardiner|Être jaloux|Être malade|Dépenser vite|En anglais, on dit avoir « le pouce vert ».
Complète : « Pierre qui roule… »|n’amasse pas mousse|gagne le gros lot|finit en sable|ne dort jamais|À force de bouger sans cesse, on n’amasse rien.
Complète : « Qui vole un œuf… »|vole un bœuf|mange l’omelette|craint la poule|finit au four|Les petites fautes en annoncent de plus grandes.
Complète : « Tant va la cruche à l’eau… »|qu’à la fin elle se casse|qu’elle finit pleine|qu’elle apprend à nager|qu’elle en a soif|À force de prendre des risques, on finit par avoir un accident.
Complète : « Quand le chat n’est pas là… »|les souris dansent|le chien dort|le lait déborde|les oiseaux chantent|Sans surveillance, chacun en profite.
Complète : « L’habit… »|ne fait pas le moine|cache la misère|vaut un sourire|fait le roi|Il ne faut pas juger les gens sur leur apparence.
Complète : « Les cordonniers… »|sont les plus mal chaussés|marchent toujours pieds nus|courent les plus vite|ne perdent pas le nord|On néglige souvent pour soi ce qu’on fait pour les autres.
De quelle langue vient le mot « tsunami » ?|Du japonais|Du chinois|De l’arabe|Du hawaïen|Il signifie « vague du port ».
De quelle langue vient le mot « algèbre » ?|De l’arabe|Du grec|Du latin|De l’hébreu|« Al-jabr » figurait dans le titre d’un livre du savant al-Khwarizmi.
De quelle langue vient le mot « paparazzi » ?|De l’italien|De l’espagnol|Du portugais|Du roumain|Paparazzo est un photographe dans « La Dolce Vita » de Fellini.
De quelle langue vient le mot « sauna » ?|Du finnois|Du suédois|Du russe|Du danois|C’est l’un des très rares mots français venus de cette langue.
De quelle langue vient le mot « chocolat » ?|Du nahuatl|Du portugais|Du swahili|Du turc|C’était la langue des Aztèques.
Combien de voyelles, y compris le y, compte l’alphabet français ?|Six|Cinq|Sept|Huit|A, e, i, o, u et y.
Quel mot se lit dans les deux sens ?|Kayak|Radis|Canot|Tapis|Comme « radar », « rotor » et « ressasser ».
Comment appelle-t-on un mot qui se lit dans les deux sens ?|Un palindrome|Une anagramme|Un oxymore|Un acronyme|« Palindromos » signifie « qui revient sur ses pas » en grec.
Quelle figure de style est « une obscure clarté » ?|Un oxymore|Une métaphore|Une litote|Un pléonasme|Elle vient du « Cid » de Corneille et réunit deux mots contraires.
Quelle lettre est la plus fréquente en français ?|Le E|Le A|Le S|Le T|Georges Perec a pourtant écrit un roman entier sans elle, « La Disparition ».
Quel signe place-t-on sous le C de « garçon » ?|Une cédille|Un tréma|Un tilde|Une virgule|Son nom vient de l’espagnol et signifie « petit z ».
Qu’étudie un entomologiste ?|Les insectes|Les mots|Les volcans|Les étoiles|« Entomon » signifie insecte en grec.
Qu’étudie un paléontologue ?|Les fossiles|Les écritures|Les champignons|Les nuages|Il ne faut pas le confondre avec l’archéologue, qui étudie les traces humaines.
Que collectionne un philatéliste ?|Les timbres|Les pièces|Les papillons|Les cartes postales|Le premier timbre, le Penny Black, date de 1840.
Que collectionne un numismate ?|Les pièces de monnaie|Les timbres|Les clés|Les montres|« Nomisma » signifie monnaie en grec.
Qu’étudie un œnologue ?|Le vin|Les œufs|Les nuages|Les abeilles|« Oinos » signifie vin en grec.
Quel est le pluriel de « œil » ?|Yeux|Œils|Oeux|Yeuls|On dit pourtant « des œils-de-bœuf » pour les petites fenêtres rondes.
Quel est le pluriel de « bijou » ?|Bijoux|Bijous|Bijoues|Bijouts|Comme caillou, chou, genou, hibou, joujou et pou.
Quel est le contraire de « éphémère » ?|Durable|Fragile|Rapide|Rare|L’insecte du même nom ne vit parfois que quelques heures une fois adulte.
Quel est le contraire de « altruiste » ?|Égoïste|Généreux|Joyeux|Courageux|« Alter » signifie l’autre en latin.
Quel mot est un synonyme de « loquace » ?|Bavard|Muet|Méchant|Lent|« Loqui » signifie parler en latin.
Que veut dire « donner sa langue au chat » ?|Renoncer à deviner|Dire un secret|Avoir très faim|Mentir|On disait autrefois « jeter sa langue aux chiens ».
Que veut dire « avoir un poil dans la main » ?|Être paresseux|Être bricoleur|Être chanceux|Être sale|Une main qui ne travaille jamais aurait le temps d’en faire pousser.
Que veut dire « il pleut des cordes » ?|Il pleut très fort|Il pleut un peu|Il fait froid|Il y a du vent|Les Anglais, eux, disent qu’il pleut des chats et des chiens.
Que veut dire « casser les pieds » à quelqu’un ?|L’ennuyer|Le blesser|Le faire danser|L’aider|C’est de là que vient l’adjectif « casse-pieds ».
Que veut dire « noyer le poisson » ?|Embrouiller pour éviter une réponse|Pêcher à la ligne|Boire beaucoup|Tout rater|Les pêcheurs fatiguent ainsi une prise avant de la sortir de l’eau.
Complète : « Mieux vaut tard… »|que jamais|que trop tôt|demain|et sans hâte|L’historien romain Tite-Live l’écrivait déjà en latin.
Complète : « À bon chat… »|bon rat|bon chien|bon lait|bon toit|Chaque adversaire trouve quelqu’un à sa hauteur.
De quelle langue vient le mot « kiosque » ?|Du turc|De l’anglais|Du russe|Du chinois|« Köşk » y désignait un pavillon de jardin.
De quelle langue vient le mot « ski » ?|Du norvégien|De l’allemand|Du russe|De l’italien|Le mot désignait à l’origine un morceau de bois fendu.`,mythes:`Qui était la déesse grecque de la sagesse ?|Athéna|Aphrodite|Héra|Artémis|La chouette est son animal, et Athènes porte son nom.
Quel dieu grec règne sur les mers ?|Poséidon|Hadès|Apollon|Arès|Il est armé d’un trident.
Quel est le roi des dieux grecs ?|Zeus|Cronos|Apollon|Hermès|Il lance la foudre depuis le mont Olympe.
Quel est le nom romain de Zeus ?|Jupiter|Mars|Neptune|Vulcain|La plus grande planète porte son nom.
Quel est le nom romain d’Aphrodite ?|Vénus|Junon|Diane|Minerve|Déesse de l’amour, elle a aussi donné son nom à une planète.
Quel est le dieu grec des enfers ?|Hadès|Arès|Héphaïstos|Dionysos|Il n’est pas un méchant, mais le gardien du royaume des morts.
Quel est le dieu grec de la guerre ?|Arès|Hermès|Apollon|Pan|Les Romains l’appelaient Mars.
Quel est le dieu grec du vin ?|Dionysos|Hermès|Éole|Héphaïstos|Les Romains l’appelaient Bacchus.
Quel dieu porte des sandales ailées ?|Hermès|Zeus|Poséidon|Hadès|C’est le messager des dieux, et le protecteur des voyageurs et des voleurs.
Quelle créature a des serpents à la place des cheveux ?|Méduse|La Chimère|Le Sphinx|Circé|Son regard changeait en pierre ceux qui le croisaient.
Quel monstre vit dans le Labyrinthe ?|Le Minotaure|Le Cyclope|L’Hydre|Le Centaure|Il a un corps d’homme et une tête de taureau.
Qui a tué le Minotaure ?|Thésée|Persée|Héraclès|Achille|Ce prince d’Athènes a été aidé par la fille du roi Minos.
Qui a donné un fil à Thésée ?|Ariane|Pénélope|Phèdre|Hélène|Il l’a déroulé pour retrouver la sortie du Labyrinthe.
Combien de travaux Hercule a-t-il accomplis ?|Douze|Dix|Sept|Neuf|Le premier consistait à vaincre le lion de Némée.
Quel chien garde l’entrée des enfers ?|Cerbère|Argos|Anubis|Fenrir|Il laisse entrer les morts, mais ne les laisse pas sortir.
Combien de têtes a Cerbère, le plus souvent ?|Trois|Deux|Sept|Neuf|Le poète Hésiode lui en donnait cinquante.
Quel héros est faible du talon ?|Achille|Hector|Ajax|Ulysse|Sa mère l’aurait tenu par là en le plongeant dans le Styx.
Combien d’yeux a un cyclope ?|Un|Deux|Trois|Aucun|Ulysse crève celui de Polyphème pour s’échapper.
Quel cheval ailé est né du sang de Méduse ?|Pégase|Bucéphale|Sleipnir|Incitatus|Son père est le dieu Poséidon.
Quel animal a une tête d’homme et un corps de cheval ?|Le centaure|Le satyre|Le griffon|Le sphinx|Le plus sage, Chiron, a élevé Achille.
Qui s’est approché trop près du Soleil avec des ailes de cire ?|Icare|Dédale|Phaéton|Orphée|La cire a fondu, et il est tombé dans la mer.
Qui est tombé amoureux de son propre reflet ?|Narcisse|Adonis|Apollon|Pâris|Une fleur porte son nom depuis.
Qui a ouvert une boîte pleine de malheurs ?|Pandore|Cassandre|Psyché|Médée|Seul l’espoir est resté au fond. À l’origine, c’était une jarre.
Par quelle ruse les Grecs sont-ils entrés dans Troie ?|Un cheval de bois|Un tunnel|Un faux mariage|Un pont flottant|L’idée venait d’Ulysse.
Quelle épouse d’Ulysse défaisait son tissage la nuit ?|Pénélope|Calypso|Circé|Nausicaa|Elle avait promis de choisir un nouveau mari une fois l’ouvrage fini.
Quel oiseau renaît de ses cendres ?|Le phénix|Le griffon|L’aigle|Le corbeau|Selon la légende, il n’en existe qu’un seul à la fois.
Quel dieu nordique manie un marteau ?|Thor|Odin|Loki|Baldr|Son marteau s’appelle Mjöllnir.
Quel dieu nordique est célèbre pour ses ruses ?|Loki|Thor|Tyr|Freyr|Il peut changer de forme, et même de sexe.
Où vont les guerriers vikings morts au combat ?|Au Valhalla|À l’Olympe|À Avalon|Aux champs Élysées|Le dieu Odin les y accueille pour des festins sans fin.
Quel dieu égyptien a une tête de chacal ?|Anubis|Horus|Thot|Sobek|Il protégeait les morts et présidait à l’embaumement.
Quel dieu égyptien a une tête de faucon ?|Horus|Anubis|Sobek|Bès|Le pharaon était considéré comme son représentant sur terre.
Quel est le dieu égyptien du Soleil ?|Rê|Seth|Osiris|Anubis|Il traversait le ciel en barque chaque jour.
Qui a retiré l’épée du rocher ?|Arthur|Lancelot|Merlin|Perceval|Ce geste prouvait qu’il était le roi légitime.
Comment s’appelle l’épée du roi Arthur ?|Excalibur|Durandal|Joyeuse|Narsil|Dans certains récits, il la reçoit de la Dame du lac.
Comment s’appelle l’épée de Roland ?|Durandal|Excalibur|Tizona|Joyeuse|Il aurait tenté de la briser à Roncevaux pour qu’on ne la prenne pas.
Que cherchent les chevaliers de la Table ronde ?|Le Graal|La Toison d’or|L’Atlantide|La pierre philosophale|Dans la tradition chrétienne, c’est la coupe du dernier repas du Christ.
Quel monstre vivrait dans un lac écossais ?|Nessie|Le Kraken|Le Yéti|La Tarasque|La photo la plus célèbre, de 1934, était un canular.
Quels jumeaux une louve a-t-elle nourris, selon la légende ?|Romulus et Rémus|Castor et Pollux|Énée et Anchise|César et Brutus|Romulus aurait fondé Rome en 753 avant notre ère.
Quel héros a conduit les Argonautes ?|Jason|Persée|Ulysse|Énée|Ils partaient chercher la Toison d’or.
Quel est le nom romain de Poséidon ?|Neptune|Mars|Pluton|Vulcain|La planète la plus lointaine, bleue, porte son nom.
Quelle est l’épouse de Zeus ?|Héra|Athéna|Aphrodite|Déméter|Elle est aussi sa sœur, et très jalouse de ses aventures.
Quel dieu grec est le forgeron de l’Olympe ?|Héphaïstos|Arès|Hermès|Apollon|Il est le mari d’Aphrodite. Les Romains l’appelaient Vulcain.
Quelle déesse grecque est la chasseuse, sœur d’Apollon ?|Artémis|Athéna|Héra|Hestia|Les Romains l’appelaient Diane.
Quel Titan a volé le feu pour le donner aux hommes ?|Prométhée|Atlas|Cronos|Épiméthée|Zeus l’a puni : un aigle venait chaque jour lui manger le foie.
Quel Titan porte le ciel sur ses épaules ?|Atlas|Prométhée|Hercule|Sisyphe|Son nom désigne aujourd’hui un livre de cartes.
Qui doit pousser un rocher en haut d’une colline pour toujours ?|Sisyphe|Tantale|Atlas|Icare|Le rocher retombe à chaque fois juste avant le sommet.
Qui a résolu l’énigme du Sphinx ?|Œdipe|Ulysse|Thésée|Jason|La réponse était l’homme : quatre pattes, puis deux, puis trois avec une canne.
Qui est descendu aux enfers chercher Eurydice ?|Orphée|Hercule|Persée|Achille|Il s’est retourné trop tôt et l’a perdue pour toujours.
Qui a coupé la tête de Méduse ?|Persée|Thésée|Hercule|Jason|Il la regardait dans le reflet de son bouclier.
Quel est le père des dieux nordiques, borgne ?|Odin|Thor|Loki|Freyr|Il a donné un œil pour boire à la source de la sagesse.
Quelle déesse égyptienne est l’épouse d’Osiris ?|Isis|Bastet|Hathor|Nout|Elle a rassemblé les morceaux de son mari pour le ramener à la vie.
Quel enchanteur conseille le roi Arthur ?|Merlin|Lancelot|Perceval|Gauvain|La légende dit que la fée Viviane l’a enfermé en forêt de Brocéliande.
Quelle créature mi-femme mi-poisson attire les marins ?|La sirène|La sphinge|La nymphe|La harpie|Chez les Grecs, elle était plutôt mi-femme mi-oiseau.`,quotidien:`Combien de jours compte le mois de février une année ordinaire ?|28|29|30|27|Il en compte 29 les années bissextiles.
Combien de semaines compte une année, environ ?|52|48|60|45|Plus un jour, ou deux les années bissextiles.
Combien de zéros faut-il pour écrire un milliard ?|Neuf|Six|Douze|Huit|Un milliard, c’est mille millions.
Quelle fleur offre-t-on en France le 1er mai ?|Le muguet|La rose|Le mimosa|Le coquelicot|La fête du Travail est fériée en France.
Quel cadeau symbolise dix ans de mariage ?|L’étain|L’or|Le papier|Le coton|C’est un métal souple et résistant, comme un couple qui dure.
Combien d’années de mariage fête-t-on pour les noces d’or ?|50|25|60|40|Après viennent les noces de diamant, à 60 ans.
Combien d’années de mariage fête-t-on pour les noces d’argent ?|25|50|10|40|C’est la moitié du chemin vers les noces d’or.
Quel jour fête-t-on les amoureux ?|Le 14 février|Le 14 mars|Le 1er février|Le 24 juin|C’est la Saint-Valentin.
Quel indicatif téléphonique est celui de la France ?|+33|+32|+34|+44|Il remplace le premier zéro du numéro.
Quel numéro d’urgence fonctionne dans toute l’Union européenne ?|112|911|999|118|L’appel est gratuit, même depuis un téléphone sans forfait.
Quel numéro appelle les pompiers en France ?|18|15|17|19|Le 112 fonctionne aussi.
Quel numéro appelle le SAMU en France ?|15|17|18|12|SAMU veut dire « service d’aide médicale urgente ».
Dans quel meuble dort-on ?|Un clic-clac|Un bahut|Un vaisselier|Un guéridon|C’est un canapé dont le dossier se rabat.
Quel nœud porte-t-on au cou avec un smoking ?|Le nœud papillon|Le nœud marin|Le nœud coulant|Le nœud plat|On le noue à la main ou on l’achète déjà noué.
Que signifie le « S » d’un vêtement ?|Small|Super|Standard|Slim|Il veut dire « petit » en anglais. M est « medium » et L « large ».
Quel outil sert à enfoncer un clou ?|Le marteau|La lime|Le rabot|L’équerre|Son autre côté sert souvent à arracher les clous.
Quel outil sert à vérifier qu’une étagère est droite ?|Le niveau à bulle|Le pied-de-biche|La perceuse|Le compas|La bulle se place au milieu quand la surface est bien horizontale.
Quel objet protège le doigt en couture ?|Le dé|L’ourlet|La bobine|L’épingle|Il évite de se piquer en poussant l’aiguille.
Que mesure-t-on avec un pèse-lettre ?|Un poids|Une longueur|Une température|Une vitesse|Il servait à calculer le prix du timbre.
Que veut dire un panneau triangulaire à bord rouge sur la route ?|Un danger|Une interdiction|Une obligation|Un parking|Un panneau rond à bord rouge indique une interdiction.
Quelle forme a le panneau stop ?|Un octogone|Un triangle|Un rond|Un carré|Sa forme unique le rend reconnaissable même couvert de neige.
Quelle couleur vient après l’orange sur un feu tricolore français ?|Le rouge|Le vert|Le bleu|Le jaune|Puis il repasse directement au vert, sans orange.
De quelle couleur est la bande centrale du drapeau français ?|Blanche|Bleue|Rouge|Jaune|Le bleu est du côté de la hampe.
Quelle femme symbolise la République française ?|Marianne|Jeanne|Madelon|Bécassine|Elle porte un bonnet phrygien, symbole de liberté.
Quel est l’hymne national français ?|La Marseillaise|Le Chant du départ|La Madelon|Le Chant des partisans|Rouget de Lisle l’a écrite à Strasbourg en 1792.
Quel animal est un symbole de la France ?|Le coq|L’aigle|Le lion|Le taureau|En latin, « gallus » désignait à la fois le coq et le Gaulois.
Combien de signes compte l’horoscope chinois ?|Douze|Dix|Treize|Sept|Chaque année porte le nom d’un animal, du Rat au Cochon.
Quel signe du zodiaque suit le Bélier ?|Le Taureau|Les Gémeaux|Les Poissons|Le Lion|Il va du 20 avril au 20 mai environ.
Quel signe du zodiaque a deux jumeaux ?|Les Gémeaux|Les Poissons|Le Bélier|Le Cancer|Ce sont Castor et Pollux, dans la mythologie.
Dans quel sens tournent les aiguilles d’une montre, vues de face ?|Vers la droite depuis midi|Vers la gauche depuis midi|Au hasard|Dans les deux sens|Elles imitent l’ombre des cadrans solaires dans l’hémisphère Nord.
Quelle heure est-il à New York quand il est midi à Paris, en hiver ?|6 heures du matin|18 heures|Minuit|9 heures du matin|Il y a six heures de décalage.
Combien de feuilles a un trèfle porte-bonheur ?|Quatre|Trois|Cinq|Six|On en trouve environ un sur plusieurs milliers.
Combien d’années de malheur promet un miroir brisé ?|Sept|Trois|Dix|Treize|Les Romains pensaient que la vie se renouvelait tous les sept ans.
Que trouve-t-on caché dans une galette des Rois ?|Une fève|Une pièce de 2 euros|Un raisin|Un message|C’était d’abord une vraie fève, le légume sec.
Que chasse-t-on dans le jardin à Pâques ?|Les œufs en chocolat|Les papillons|Les trèfles|Les escargots|On dit que les cloches les ont rapportés de Rome.
Combien de bougies compte une couronne de l’Avent traditionnelle ?|Quatre|Douze|Vingt-quatre|Six|On en allume une chaque dimanche avant Noël.
Quel jour vient deux jours avant samedi ?|Jeudi|Vendredi|Mercredi|Dimanche|Son nom vient de « jour de Jupiter ».
Combien de jours compte le mois de juillet ?|31|30|28|29|Astuce : les bosses du poing sont les mois longs, les creux les courts.
Combien de saisons compte une année en France ?|Quatre|Deux|Trois|Six|Elles viennent de l’inclinaison de la Terre, pas de sa distance au Soleil.
Que veut dire « RSVP » sur une invitation ?|Répondez s’il vous plaît|Rendez-vous sur place|Rien sans votre présence|Retour sans valise possible|Les Anglais utilisent aussi ce sigle français.
Quel numéro appelle la police en France ?|17|15|18|114|Le 114, lui, est réservé aux urgences par SMS, notamment pour les sourds.
Quel cadeau symbolise un an de mariage ?|Le coton|Le bois|Le cuir|L’or|Viennent ensuite le cuir, puis le froment.
Combien d’années de mariage fête-t-on pour les noces de diamant ?|60|40|50|70|À 70 ans de mariage, ce sont les noces de platine.
Quel outil sert à visser ?|Le tournevis|La scie|Le rabot|La lime|On visse vers la droite et on dévisse vers la gauche, presque toujours.
Que signifie un logo avec trois flèches en triangle ?|Recyclable|Dangereux|Fragile|Inflammable|Cela ne veut pas dire que l’objet est fait en matière recyclée.
Quel jour tombe le poisson d’avril ?|Le 1er avril|Le 30 avril|Le 15 avril|Le lundi de Pâques|En Écosse, la farce durait autrefois deux jours.
Quelle devise figure sur les mairies de France ?|Liberté, Égalité, Fraternité|Travail, Famille, Patrie|Honneur et Patrie|Un pour tous|Elle est née pendant la Révolution de 1789.
Que voit-on sur le côté français des pièces de deux euros, à l’origine ?|Un arbre|La tour Eiffel|Le Louvre|Notre-Dame|Il est entouré de la devise de la République.`,inventions:`Qui a mis au point l’imprimerie à caractères mobiles en Europe ?|Gutenberg|Léonard de Vinci|Érasme|Galilée|Sa Bible fut imprimée vers 1455, à Mayence.
Qui a popularisé l’ampoule électrique à la fin du XIXe siècle ?|Thomas Edison|Alexander Graham Bell|Benjamin Franklin|Samuel Morse|D’autres y avaient travaillé avant lui, comme l’Anglais Joseph Swan.
Qui a inventé la dynamite ?|Alfred Nobel|Marie Curie|Antoine Lavoisier|Enrico Fermi|Sa fortune finance depuis 1901 les prix Nobel.
Qui a inventé le paratonnerre ?|Benjamin Franklin|Thomas Edison|Alessandro Volta|Michael Faraday|Il est aussi l’un des pères fondateurs des États-Unis.
Qui a inventé un code de points et de traits ?|Samuel Morse|Louis Braille|Alan Turing|Claude Chappe|SOS s’y écrit trois points, trois traits, trois points.
Qui a inventé l’écriture en relief pour les aveugles ?|Louis Braille|Samuel Morse|Valentin Haüy|Abbé de L’Épée|Devenu aveugle enfant, il l’a mise au point vers quinze ans.
Quels frères ont fait voler une montgolfière en 1783 ?|Les Montgolfier|Les Lumière|Les Wright|Les Michelin|Les premiers passagers furent un mouton, un canard et un coq.
Quels frères ont fait voler le premier avion à moteur, en 1903 ?|Les Wright|Les Montgolfier|Les Farman|Les Voisin|Le premier vol n’a duré que douze secondes.
Quels frères ont inventé le cinématographe ?|Les Lumière|Les Wright|Les Pathé|Les Montgolfier|Leur première séance publique payante date de décembre 1895, à Paris.
Qui a traversé la Manche en avion le premier, en 1909 ?|Louis Blériot|Clément Ader|Roland Garros|Charles Lindbergh|Il a mis moins de 40 minutes, sans boussole.
Qui a inventé la pile électrique ?|Alessandro Volta|Luigi Galvani|André-Marie Ampère|Nikola Tesla|Le « volt » porte son nom.
Quel préfet a imposé des boîtes à ordures aux Parisiens ?|Eugène Poubelle|Baron Haussmann|Joseph Fouché|Jean Chiappe|C’était en 1884. Il demandait déjà de trier une partie des déchets.
Quel médecin a donné son nom à une machine à exécuter ?|Guillotin|Charcot|Laennec|Pinel|Il ne l’a pas inventée : il voulait une mort égale pour tous et sans souffrance.
Quel instrument Laennec a-t-il inventé pour écouter le cœur ?|Le stéthoscope|Le thermomètre|Le microscope|L’oscilloscope|Le premier, en 1816, était un simple cahier roulé.
Quel Hongrois a donné son nom à un stylo ?|Bíró|Rubik|Bartók|Puskás|László Bíró a créé ce stylo à bille dans les années 1930.
Quel objet le Hongrois Ernő Rubik a-t-il inventé ?|Un cube à tourner|Un stylo|Un parapluie|Un yo-yo|Ce professeur d’architecture l’a imaginé en 1974.
Quel mathématicien a aidé à casser le code Enigma ?|Alan Turing|John von Neumann|Kurt Gödel|Henri Poincaré|On le considère comme l’un des pères de l’informatique.
Quelle comtesse anglaise est considérée comme la première programmeuse ?|Ada Lovelace|Jane Austen|Mary Shelley|Emmeline Pankhurst|Fille du poète Lord Byron, elle a écrit un programme en 1843.
Qui a cofondé Apple avec Steve Wozniak ?|Steve Jobs|Bill Gates|Larry Page|Elon Musk|Leurs débuts, en 1976, sont liés au garage de ses parents.
Qui a cofondé Microsoft ?|Bill Gates|Steve Jobs|Mark Zuckerberg|Jeff Bezos|Il l’a fondée en 1975 avec Paul Allen.
Qui a inventé le Web au CERN ?|Tim Berners-Lee|Vint Cerf|Bill Gates|Linus Torvalds|En 1989, il cherchait à partager les documents entre chercheurs.
Que veut dire « www » ?|World Wide Web|World Web Wire|Wide World Wave|Web Way World|En français, « la toile mondiale ».
Combien de bits compte un octet ?|Huit|Dix|Quatre|Seize|Un octet peut prendre 256 valeurs différentes.
Dans quel système comptent les ordinateurs ?|Le binaire|Le décimal|Le romain|Le ternaire|Il n’utilise que deux chiffres, 0 et 1.
Quel animal donne son nom à l’accessoire qui déplace le curseur ?|La souris|Le hérisson|La puce|Le ver|Le premier prototype, en bois, date des années 1960.
Que veut dire le sigle GPS ?|Système de positionnement mondial|Guide pour satellites|Grand plan des stations|Groupe de pilotage spatial|En anglais, « Global Positioning System ». Il est géré par les États-Unis.
Que veut dire « Wi-Fi » en pratique ?|Une connexion sans fil|Un fil très fin|Un fichier image|Un mot de passe|Le nom a été choisi par une agence. Il ne veut rien dire de précis.
Quel peuple a inventé la poudre à canon et la boussole ?|Les Chinois|Les Romains|Les Vikings|Les Grecs|On leur doit aussi le papier et l’imprimerie sur bois.
Quel peuple a tracé les premiers hiéroglyphes sur papyrus ?|Les Égyptiens|Les Perses|Les Celtes|Les Mayas|Ils fabriquaient ce support avec une plante des bords du Nil.
Quel train français à grande vitesse roule depuis 1981 ?|Le TGV|L’Orient-Express|Le Transilien|Le Capitole|La première ligne reliait Paris et Lyon.
Quel avion franco-britannique volait plus vite que le son ?|Le Concorde|La Caravelle|L’Airbus A380|Le Mirage|Il reliait Paris à New York en environ trois heures et demie.
Dans quelle ville se trouve le siège d’Airbus ?|Toulouse|Nantes|Bordeaux|Marseille|Des morceaux d’avion y arrivent de plusieurs pays d’Europe.
Quel constructeur a produit la 2 CV ?|Citroën|Renault|Peugeot|Simca|On disait qu’elle devait traverser un champ sans casser un panier d’œufs.
Quel constructeur a produit la 4L ?|Renault|Citroën|Peugeot|Panhard|Plus de huit millions d’exemplaires ont été vendus.
De quel pays vient la marque Ferrari ?|L’Italie|L’Allemagne|La France|Le Royaume-Uni|Son emblème est un cheval cabré.
Quel tunnel relie la France à l’Angleterre ?|Le tunnel sous la Manche|Le tunnel du Mont-Blanc|Le tunnel du Fréjus|Le tunnel de la Mersey|Il est ouvert depuis 1994 et mesure environ 50 kilomètres.
Quel inventeur serbo-américain a défendu le courant alternatif ?|Nikola Tesla|Thomas Edison|Guglielmo Marconi|Heinrich Hertz|Une célèbre marque de voitures électriques porte son nom.
Qui a fait progresser la radio sans fil et traversé l’Atlantique avec un signal ?|Guglielmo Marconi|Alexander Bell|Samuel Morse|Louis Lumière|Il a reçu le prix Nobel de physique en 1909.
Qui a fait breveter le téléphone en 1876 ?|Alexander Graham Bell|Thomas Edison|Samuel Morse|Guglielmo Marconi|L’Italien Antonio Meucci y avait travaillé avant lui.
Quel Français a donné son nom à la conservation par chauffage ?|Louis Pasteur|Nicolas Appert|Antoine Lavoisier|Pierre Curie|La pasteurisation tue les microbes du lait en le chauffant sans le faire bouillir.
Qui a inventé la conserve alimentaire ?|Nicolas Appert|Louis Pasteur|Auguste Escoffier|Antoine Parmentier|Il l’a mise au point vers 1795, pour nourrir les armées notamment.
Qui a fait accepter la pomme de terre aux Français ?|Parmentier|Vatel|Escoffier|Appert|Il faisait garder ses champs de jour pour donner envie de les piller la nuit.
Qui a inventé le premier vaccin, contre la variole ?|Edward Jenner|Louis Pasteur|Robert Koch|Alexander Fleming|Le mot vaccin vient de la vache, dont il utilisait une maladie bénigne.
Quelle marque a pour mascotte un bonhomme de pneus ?|Michelin|Goodyear|Pirelli|Dunlop|Il s’appelle Bibendum et date de 1898.
Quel objet Marcel Bich a-t-il rendu célèbre et bon marché ?|Le stylo à bille|Le briquet à essence|La montre|Le rasoir électrique|Il a retiré le h de son nom pour créer la marque Bic.
Quel tissu bleu a rendu Levi Strauss célèbre ?|Le denim|La soie|Le velours|Le lin|Le mot viendrait de « de Nîmes ».
Quel véhicule Karl Benz a-t-il fait breveter en 1886 ?|L’automobile à essence|La bicyclette|Le tramway|L’avion|Sa femme Bertha a fait le premier long trajet, sans le prévenir.
Quel moteur de recherche porte un nom proche d’un nombre immense ?|Google|Yahoo|Bing|Qwant|Un « gogol » est un 1 suivi de cent zéros.
Qui a lancé Facebook depuis Harvard ?|Mark Zuckerberg|Elon Musk|Jeff Bezos|Bill Gates|C’était en 2004, et le site était réservé aux étudiants.
Quelle entreprise Jeff Bezos a-t-il créée ?|Amazon|eBay|Google|Netflix|Au début, en 1994-1995, elle ne vendait que des livres.
Que signifie « USB », la prise des ordinateurs ?|Une connexion universelle|Une batterie|Une image|Un mot de passe|En anglais, « Universal Serial Bus ».`,nature:`Quel arbre produit des glands ?|Le chêne|Le hêtre|L’orme|Le bouleau|Les écureuils et les geais en oublient, et de nouveaux arbres poussent.
Quel arbre produit des marrons d’Inde ?|Le marronnier|Le châtaignier|Le noyer|Le platane|Ces marrons-là sont toxiques. Ceux qu’on mange sont des châtaignes.
Quel arbre a une écorce blanche ?|Le bouleau|Le chêne|L’if|Le noyer|Cette couleur le protège du soleil d’hiver.
Quel conifère perd ses aiguilles en hiver ?|Le mélèze|Le sapin|Le cèdre|L’épicéa|Ses aiguilles deviennent dorées à l’automne.
Quel arbre géant d’Afrique a un tronc énorme ?|Le baobab|Le séquoia|L’eucalyptus|Le teck|Il peut stocker de grandes quantités d’eau dans son tronc.
Quel arbre peut dépasser cent mètres de haut ?|Le séquoia|Le chêne|L’olivier|Le bouleau|Le plus haut connu, Hyperion, mesure environ 116 mètres.
De quel arbre vient le liège ?|Du chêne-liège|Du pin|Du peuplier|Du cerisier|On récolte l’écorce tous les neuf ans environ, sans couper l’arbre.
De quel arbre vient la sève du sirop canadien ?|L’érable|Le bouleau|Le hêtre|Le frêne|Il faut environ 40 litres de sève pour un litre de sirop.
Quel insecte pollinise les fleurs et fait du miel ?|L’abeille|La guêpe|Le frelon|Le taon|Une ouvrière produit moins d’une cuillère à café de miel dans sa vie.
Quel pigment rend les feuilles vertes ?|La chlorophylle|La mélanine|Le carotène|L’hémoglobine|À l’automne, elle disparaît et laisse voir les jaunes et les oranges.
Quelle fleur se tourne vers le soleil ?|Le tournesol|La tulipe|Le lilas|L’iris|Une fois adulte, il reste tourné vers l’est.
Quelle fleur est le symbole des Pays-Bas ?|La tulipe|La rose|Le lys|L’œillet|Elle vient d’Asie et est arrivée en Europe au XVIe siècle.
Quelle fleur blanche se trouve en haute montagne ?|L’edelweiss|Le nénuphar|Le lotus|Le dahlia|Ses poils blancs la protègent du froid et du soleil.
De quelle fleur extrait-on le safran ?|Le crocus|La jonquille|La pensée|Le souci|Chaque fleur ne donne que trois petits filaments rouges.
Quelle plante pique quand on la touche ?|L’ortie|La fougère|La menthe|Le trèfle|Ses poils se cassent comme du verre et injectent un liquide irritant.
Quelle plante carnivore se referme sur les insectes ?|La dionée|Le nénuphar|L’orchidée|Le cactus|Elle se ferme quand on touche ses poils deux fois de suite.
De quelle plante vient la vanille ?|D’une orchidée|D’un palmier|D’un cactus|D’un bambou|Hors du Mexique, on doit polliniser ses fleurs à la main.
Où pousse la pomme de terre ?|Sous terre|Sur un arbre|Sur une liane|Dans l’eau|C’est un tubercule, une réserve de la plante, et non une racine.
Où pousse l’arachide ?|Sous terre|Sur un arbre|Dans l’eau|Sur un cactus|Après la fleur, la tige s’enfonce dans la terre pour y former la gousse.
Quel champignon rouge à points blancs est toxique ?|L’amanite tue-mouches|Le cèpe|La girolle|La morille|C’est le champignon des contes et des jeux vidéo.
Quel champignon les cochons aidaient-ils à trouver ?|La truffe|Le pleurote|Le cèpe|Le bolet|On préfère les chiens aujourd’hui, car ils ne la mangent pas.
Quel nuage annonce l’orage ?|Le cumulonimbus|Le cirrus|Le stratus|L’altocumulus|Il peut dépasser dix kilomètres de haut.
Combien de couleurs compte l’arc-en-ciel selon la tradition ?|Sept|Cinq|Six|Neuf|Newton en a retenu sept, comme les notes de musique.
Quelle couleur est tout en haut de l’arc-en-ciel ?|Le rouge|Le violet|Le vert|Le jaune|Le violet est tout en bas.
Quel vent froid souffle dans la vallée du Rhône ?|Le mistral|Le sirocco|Le foehn|L’alizé|Il peut souffler à plus de 100 km/h.
Quel vent chaud vient du Sahara ?|Le sirocco|Le mistral|La tramontane|La bise|Il apporte parfois en Europe un sable rougeâtre.
Comment appelle-t-on la glace qui pend d’un toit ?|Une stalactite|Une stalagmite|Une congère|Un névé|C’est le même mot que dans les grottes, où elle est en calcaire.
Qu’est-ce qui monte du sol dans une grotte ?|Les stalagmites|Les stalactites|Les icebergs|Les dunes|Astuce : la stalagmite monte, la stalactite tombe.
Comment appelle-t-on une forêt de palétuviers au bord de l’eau ?|Une mangrove|Une toundra|Une garrigue|Une steppe|Ses racines protègent les côtes et abritent les jeunes poissons.
Comment appelle-t-on un anneau de corail autour d’un lagon ?|Un atoll|Un fjord|Un delta|Un isthme|Il se forme autour d’un volcan qui s’enfonce peu à peu.
Comment appelle-t-on une vallée glaciaire envahie par la mer ?|Un fjord|Un atoll|Un delta|Un canyon|La Norvège en compte plus d’un millier.
Au large de quel pays se trouve la Grande Barrière de corail ?|L’Australie|L’Indonésie|Le Mexique|Madagascar|Elle s’étend sur environ 2 300 kilomètres.
Quelle forêt est la plus grande forêt tropicale ?|L’Amazonie|La forêt du Congo|La forêt de Bornéo|La forêt noire|Elle s’étend sur neuf pays et territoires, surtout au Brésil.
Quel canyon le fleuve Colorado a-t-il creusé ?|Le Grand Canyon|Les gorges du Verdon|Bryce Canyon|Le canyon de Colca|Il descend jusqu’à environ 1 800 mètres de profondeur.
Dans quel département se trouvent surtout les gorges du Verdon, avec le Var ?|Les Alpes-de-Haute-Provence|La Drôme|L’Ardèche|La Lozère|La rivière y a creusé des falaises qui atteignent 700 mètres.
Quelle dune géante se trouve près d’Arcachon ?|La dune du Pilat|La dune de Bray|La dune Marchand|La dune de Merzouga|C’est la plus haute dune d’Europe, avec environ 100 mètres.
Quel jour est le plus long de l’année dans l’hémisphère Nord ?|Le solstice d’été|L’équinoxe de printemps|Le 15 août|Le solstice d’hiver|Il tombe vers le 21 juin.
Quel oiseau migrateur annonce le printemps ?|L’hirondelle|Le moineau|La pie|Le pigeon|Elle revient d’Afrique après un voyage de milliers de kilomètres.
Quel arbre donne des olives ?|L’olivier|Le figuier|Le palmier|Le cyprès|Certains oliviers de Méditerranée auraient plus de mille ans.
Quel arbre produit des pommes de pin ?|Le pin|Le chêne|Le hêtre|L’orme|Elles s’ouvrent quand il fait sec et se ferment à l’humidité.
Quel arbre pleureur pousse souvent au bord de l’eau ?|Le saule|Le sapin|Le hêtre|Le platane|L’aspirine vient à l’origine d’une substance de son écorce.
Quel fruit vient du châtaignier ?|La châtaigne|La noisette|La noix|Le gland|Sa coque piquante s’appelle une bogue.
Quelle fleur jaune devient une boule de graines qu’on souffle ?|Le pissenlit|Le bouton-d’or|La jonquille|Le mimosa|Son nom vient de son effet diurétique : « pisse en lit » !
Quelle fleur rouge pousse souvent dans les champs de blé ?|Le coquelicot|La tulipe|La rose|Le géranium|Les Britanniques la portent en mémoire de la Première Guerre mondiale.
Quelle fleur violette est cultivée en Provence pour son parfum ?|La lavande|La violette|L’iris|Le lilas|Les champs fleurissent surtout de fin juin à début août.
Quelle roche en fusion sort d’un volcan ?|La lave|Le granit|Le calcaire|L’argile|Sous terre, on l’appelle le magma.
Quel phénomène suit l’éclair ?|Le tonnerre|L’arc-en-ciel|La grêle|Le givre|Trois secondes d’écart font environ un kilomètre de distance.
Comment appelle-t-on une énorme vague causée par un séisme ?|Un tsunami|Un cyclone|Une marée|Un mascaret|En pleine mer, elle passe presque inaperçue mais file très vite.
Comment appelle-t-on un bloc de glace qui flotte en mer ?|Un iceberg|Un glacier|Une banquise|Un névé|Environ 90 % de sa masse se cache sous l’eau.
Comment appelle-t-on l’endroit où un fleuve prend naissance ?|La source|L’embouchure|Le confluent|Le delta|L’embouchure, elle, est l’endroit où il se jette dans la mer.
Quel animal des montagnes hiberne dans un terrier ?|La marmotte|Le renard|Le chamois|Le bouquetin|Son cœur ralentit alors à quelques battements par minute.`},QZ_CHOIX=Object.values(QZ_THEMES).join(`
`),QZ_ECLAIR=`Une araignée est un insecte.|f|Elle a huit pattes, alors qu’un insecte en a six. C’est un arachnide.
La tomate est un fruit au sens botanique.|v|Elle naît de la fleur et contient les graines. En cuisine, on la traite en légume.
La Grande Muraille de Chine se voit à l’œil nu depuis la Lune.|f|Elle est longue mais bien trop étroite. Les astronautes l’ont confirmé.
Le Groenland appartient au royaume du Danemark.|v|Il a pourtant son propre gouvernement et se trouve près du Canada.
Les chauves-souris sont des mammifères.|v|Elles ont des poils et allaitent leurs petits.
Un jour sur Vénus dure plus longtemps qu’une année sur Vénus.|v|Vénus tourne sur elle-même en 243 jours terrestres et autour du Soleil en 225.
Le son voyage plus vite que la lumière.|f|La lumière est près d’un million de fois plus rapide : on voit l’éclair avant d’entendre le tonnerre.
Napoléon est né en Corse.|v|Il est né à Ajaccio le 15 août 1769.
Les manchots vivent au pôle Nord.|f|Ils vivent dans l’hémisphère Sud. Au nord, on trouve les pingouins, qui volent.
La Suisse fait partie de l’Union européenne.|f|Elle est entourée de pays membres, mais n’a jamais adhéré.
Le miel se conserve très longtemps sans s’abîmer.|v|Il contient trop peu d’eau pour que les microbes s’y développent.
Les requins ont des os.|f|Leur squelette est en cartilage, comme le bout de notre nez.
L’Écosse a la licorne pour animal emblématique.|v|Elle figure sur les armoiries royales, face au lion anglais.
La tour Eiffel devait être démontée au bout de vingt ans.|v|Son rôle d’antenne pour la radio l’a sauvée.
Les escargots ont des dents.|v|Ils en ont des milliers, minuscules, sur une sorte de langue râpeuse.
Le cerveau humain n’utilise que 10 % de ses capacités.|f|Les images du cerveau montrent que toutes ses zones servent.
L’Islande n’a pas de forêt du tout.|f|Les forêts couvrent environ 2 % du pays, surtout des bouleaux.
La banane pousse sur un arbre au tronc de bois.|f|Le bananier est une herbe géante, et son « tronc » est fait de feuilles enroulées.
L’eau de mer gèle à une température plus basse que l’eau douce.|v|Le sel abaisse ce point à environ −2 °C.
Mozart était italien.|f|Il est né à Salzbourg, aujourd’hui en Autriche.
Le Nil coule vers le nord.|v|Il naît au cœur de l’Afrique et finit dans la Méditerranée.
Un groupe sanguin peut être AB négatif.|v|C’est l’un des groupes les plus rares.
Les crocodiles peuvent tirer la langue.|f|Une membrane la retient au fond de la gueule.
La capitale de la Nouvelle-Zélande est Auckland.|f|C’est Wellington. Auckland est la plus grande ville.
Le mot « robot » vient du tchèque.|v|Karel Čapek l’a utilisé dans une pièce de 1920. « Robota » veut dire corvée.
Les koalas sont des ours.|f|Ce sont des marsupiaux, plus proches des kangourous.
La Russie touche la Norvège.|v|Leur frontière mesure près de 200 kilomètres, tout au nord.
Une olympiade dure deux ans.|f|C’est la période de quatre ans entre deux Jeux d’été.
L’hippopotame est surtout herbivore.|v|Il broute surtout la nuit, plusieurs dizaines de kilos d’herbe.
Le diamant est fait de carbone.|v|Comme la mine d’un crayon, mais avec des atomes rangés autrement.
Les papillons goûtent avec leurs pattes.|v|Cela les aide à reconnaître la bonne plante pour pondre.
Jules César a été empereur romain.|f|Il a été dictateur. Le premier empereur fut Auguste, son fils adoptif.
Le violon est un instrument à vent.|f|C’est un instrument à cordes frottées.
La Joconde est peinte sur du bois.|v|Léonard de Vinci a choisi un panneau de peuplier.
Les flamants roses naissent roses.|f|Ils naissent gris. La couleur vient des algues et crevettes qu’ils mangent.
L’Angleterre a déjà gagné la Coupe du monde de football masculine.|v|C’était en 1966, chez elle, contre l’Allemagne de l’Ouest.
La mer Morte est en réalité un lac.|v|Elle est si salée qu’on y flotte sans effort.
Le homard a le sang bleu.|v|Il transporte l’oxygène avec du cuivre, et non avec du fer.
Le Sahara est le plus grand désert du monde, déserts froids compris.|f|C’est le plus grand désert chaud. L’Antarctique le dépasse.
L’Australie est plus large que la Lune.|v|Environ 4 000 kilomètres d’ouest en est, contre 3 474 de diamètre pour la Lune.
Le Canada compte plus de lacs que n’importe quel autre pays.|v|Il en compte bien plus d’un million en incluant les petits.
La Turquie a pour capitale Istanbul.|f|C’est Ankara, depuis 1923.
Le Vatican est un État indépendant.|v|Il l’est depuis les accords du Latran, en 1929.
Monaco est plus grand que Paris.|f|Il mesure environ 2 km², contre 105 pour Paris.
L’Alaska appartient au Canada.|f|Les États-Unis l’ont acheté à la Russie en 1867.
Le mont Blanc dépasse 4 000 mètres.|v|Il atteint environ 4 806 mètres.
L’Égypte est en Afrique.|v|Sa péninsule du Sinaï, elle, se trouve en Asie.
Le Chili et le Brésil ont une frontière commune.|f|C’est l’un des deux seuls pays d’Amérique du Sud sans frontière avec le Brésil, avec l’Équateur.
La Loire se jette dans la Méditerranée.|f|Elle rejoint l’Atlantique à Saint-Nazaire.
Le Rhin passe par Strasbourg.|v|Il y marque la frontière avec l’Allemagne.
La Réunion se trouve dans l’océan Indien.|v|Elle est à l’est de Madagascar.
La Martinique se trouve dans l’océan Pacifique.|f|Elle est entre la mer des Caraïbes et l’Atlantique.
Le Danube est plus long que la Seine.|v|Il mesure environ 2 850 kilomètres, contre 777 pour la Seine.
L’Irlande du Nord fait partie du Royaume-Uni.|v|Le reste de l’île forme un pays indépendant, membre de l’Union européenne.
La mer Caspienne communique directement avec l’océan.|f|C’est une mer fermée, souvent considérée comme le plus grand lac du monde.
Il existe une ville nommée Paris au Texas.|v|Elle a même sa petite tour Eiffel, coiffée d’un chapeau de cow-boy.
Le Japon est un archipel.|v|Il compte des milliers d’îles, dont quatre principales.
La Finlande a une frontière avec la Russie.|v|Elle mesure environ 1 300 kilomètres.
L’Autriche a un accès à la mer.|f|Elle est entourée de huit pays.
Le Luxembourg est membre de l’Union européenne.|v|C’est même l’un des six pays fondateurs.
Madagascar est la plus grande île du monde.|f|C’est le Groenland. Madagascar est la quatrième.
Le lac Titicaca se trouve entre le Pérou et la Bolivie.|v|Il se trouve à environ 3 800 mètres d’altitude.
Le drapeau de la Suisse est carré.|v|Avec celui du Vatican, c’est le seul drapeau d’État carré.
L’Équateur doit son nom à la ligne de l’équateur.|v|La ligne passe tout près de Quito, sa capitale.
Le fleuve Amazone se jette dans le Pacifique.|f|Il naît près du Pacifique, mais traverse le continent jusqu’à l’Atlantique.
Une pieuvre a trois cœurs.|v|Elle a aussi le sang bleu et neuf centres nerveux.
Une vache a un estomac à quatre poches.|v|La panse, le bonnet, le feuillet et la caillette.
Un escargot peut se déplacer sur une lame de rasoir sans se couper.|v|Son mucus et son pied souple le protègent.
Les poissons rouges ont une mémoire de trois secondes.|f|Des expériences montrent qu’ils retiennent des choses pendant des mois.
Les autruches enfouissent la tête dans le sable quand elles ont peur.|f|Elles se couchent au sol ou penchent la tête vers leurs œufs, d’où la légende.
Les chats voient dans le noir total.|f|Il leur faut un peu de lumière, mais bien moins qu’à nous.
Les taureaux sont énervés par la couleur rouge.|f|Ils la distinguent mal. C’est le mouvement de la cape qui les excite.
Les girafes ont le même nombre de vertèbres au cou que nous.|v|Sept, comme presque tous les mammifères, mais très longues.
La langue de la baleine bleue peut peser autant qu’un éléphant.|v|Elle pèse plusieurs tonnes, à peu près comme un petit éléphant d’Asie.
Les fourmis dorment.|v|Elles enchaînent des centaines de siestes d’environ une minute.
Un cafard peut vivre plusieurs jours sans tête.|v|Il respire par le corps, pas par la tête. Il finit par mourir de soif.
Le crapaud est le mâle de la grenouille.|f|Ce sont des animaux différents, et chacun a ses mâles et ses femelles.
Le hibou est le mâle de la chouette.|f|Ce sont des oiseaux différents. Le hibou a des plumes dressées en aigrettes.
Les dauphins dorment avec une moitié du cerveau éveillée.|v|Ils doivent remonter respirer sans jamais dormir tout à fait.
Le panda roux est un bébé panda géant.|f|C’est une espèce à part, plus proche du raton laveur.
Un ours polaire peut croiser un manchot dans la nature.|f|L’ours vit au nord et le manchot au sud.
Les serpents ont des paupières.|f|Une écaille transparente protège leurs yeux, toujours ouverts.
Les chevaux peuvent dormir debout.|v|Leurs articulations se verrouillent. Ils se couchent pour le sommeil profond.
Le lama crache quand il est contrarié.|v|C’est surtout un message envoyé aux autres lamas.
Le colibri peut voler sur place.|v|Il peut même voler en arrière.
Les moustiques mâles piquent les humains.|f|Seule la femelle pique, car il lui faut du sang pour ses œufs.
Le dragon de Komodo est un vrai animal.|v|C’est le plus grand lézard du monde, il peut atteindre trois mètres.
La licorne de mer, ou narval, a une longue dent.|v|Cette dent en spirale peut dépasser deux mètres.
Une coccinelle a autant de points que d’années.|f|Le nombre de points dépend de l’espèce.
Les hippocampes mâles portent les petits.|v|La femelle dépose ses œufs dans la poche du mâle.
Les éléphants savent sauter à pieds joints.|f|Ils sont trop lourds et gardent toujours une patte au sol.
Le tigre a des rayures aussi sur la peau.|v|Si on le rasait, on les verrait encore.
Les loups hurlent seulement à la pleine lune.|f|Ils hurlent pour se retrouver et marquer leur territoire.
Le castor a les dents orange.|v|Leur émail contient du fer, qui les rend très solides.
Certaines tortues vivent plus de cent ans.|v|Jonathan, une tortue de l’île de Sainte-Hélène, serait née vers 1832.
Les os d’un bébé sont plus nombreux que ceux d’un adulte.|v|Il en a près de 300. Beaucoup se soudent pour arriver à 206.
Le cœur se trouve complètement à droite.|f|Il est presque au centre, un peu décalé à gauche.
Les ongles continuent vraiment à pousser après la mort.|f|C’est la peau qui se rétracte et donne cette impression.
On peut éternuer en gardant les yeux ouverts.|v|C’est un réflexe de les fermer, mais on peut lui résister.
Le sang dans nos veines est bleu.|f|Il est toujours rouge. La peau filtre la lumière et le fait paraître bleu.
L’estomac contient de l’acide.|v|L’acide chlorhydrique y aide à digérer et tue des microbes.
Le fémur est l’os le plus long du corps.|v|Il représente environ un quart de notre taille.
Se raser rend les poils plus épais.|f|Le poil coupé net paraît plus dur, mais il n’a pas changé.
La langue est divisée en zones qui ne sentent qu’un seul goût.|f|Toutes les zones de la langue sentent tous les goûts.
Craquer ses doigts donne forcément de l’arthrose.|f|Le bruit vient d’une bulle de gaz. Aucune étude n’a montré de lien.
Le corps humain contient plus d’eau que de graisse.|v|L’eau représente environ 60 % du poids d’un adulte.
On a chacun des empreintes digitales différentes, même entre jumeaux.|v|Elles se forment avant la naissance, en partie au hasard.
On perd toute sa chaleur par la tête.|f|La tête n’en perd qu’environ 10 %, à peu près comme sa part de peau.
L’intestin grêle est plus long que le gros intestin.|v|Environ six mètres contre un mètre et demi. « Gros » parle de sa largeur.
Le foie peut se régénérer en partie.|v|Il peut retrouver sa taille après avoir été coupé en partie.
La Terre est parfaitement ronde.|f|Elle est un peu aplatie aux pôles et gonflée à l’équateur.
Saturne est moins dense que l’eau.|v|Dans une baignoire assez grande, elle flotterait !
Il y a du son dans le vide spatial.|f|Il faut de la matière, comme l’air, pour transporter le son.
Le Soleil est une étoile.|v|C’est une étoile de taille moyenne, âgée d’environ 4,6 milliards d’années.
La Lune produit sa propre lumière.|f|Elle renvoie seulement celle du Soleil.
On voit toujours la même face de la Lune depuis la Terre.|v|Elle tourne sur elle-même exactement en un tour de la Terre.
Mars a des calottes glaciaires.|v|Elles sont faites de glace d’eau et de glace carbonique.
Les empreintes de pas laissées sur la Lune y sont encore.|v|Sans vent ni pluie, elles peuvent durer des millions d’années.
Jupiter est une planète rocheuse.|f|C’est une géante faite surtout d’hydrogène et d’hélium.
La foudre peut tomber deux fois au même endroit.|v|La tour Eiffel est touchée plusieurs fois par an.
La foudre est plus chaude que la surface du Soleil.|v|L’air peut y atteindre environ 30 000 °C, contre 5 500 pour le Soleil.
Le verre est fabriqué à partir de sable.|v|Le sable est fondu à très haute température avec d’autres minéraux.
L’or rouille.|f|L’or ne s’oxyde pas. La rouille ne concerne que le fer.
L’eau chaude et l’eau froide ont toujours la même densité.|f|L’eau chaude est un peu plus légère et monte.
La glace flotte parce qu’elle est moins dense que l’eau.|v|L’eau est l’un des rares liquides à gonfler en gelant.
Un kilo de plumes pèse moins qu’un kilo de plomb.|f|Un kilo est un kilo ! Les plumes prennent juste plus de place.
Le zéro est un nombre pair.|v|Il se divise par deux sans reste.
Le chiffre 1 est un nombre premier.|f|Un nombre premier a exactement deux diviseurs. Le 1 n’en a qu’un.
Un carré est aussi un rectangle.|v|Il a bien quatre angles droits, avec en plus quatre côtés égaux.
L’acier est un alliage de fer et de carbone.|v|Il contient en général moins de 2 % de carbone.
Le bronze contient du cuivre.|v|On y ajoute surtout de l’étain.
Le platine est un gaz.|f|C’est un métal précieux, plus dense que l’or.
L’ambre est une résine fossile.|v|On y trouve parfois des insectes vieux de millions d’années.
La perle naturelle est fabriquée par un mollusque.|v|L’huître enrobe de nacre un intrus entré dans sa coquille.
Napoléon a gagné la bataille de Waterloo.|f|Il y fut battu le 18 juin 1815 par les Anglais et les Prussiens.
Napoléon a gagné la bataille d’Austerlitz.|v|C’était le 2 décembre 1805, un an jour pour jour après son sacre.
Napoléon était minuscule pour son époque.|f|Il mesurait environ 1,69 mètre, plus que la moyenne de l’époque.
Les Vikings portaient des casques à cornes au combat.|f|L’image vient surtout des opéras du XIXe siècle.
Christophe Colomb a découvert l’Australie.|f|Il a atteint l’Amérique en 1492 et n’est jamais allé en Océanie.
La guerre de Cent Ans a duré exactement cent ans.|f|Elle a duré 116 ans, de 1337 à 1453.
Louis XIV est devenu roi à quatre ans.|v|Sa mère, Anne d’Autriche, a gouverné en attendant.
Marie Curie est née en Pologne.|v|Elle a nommé un élément « polonium » en l’honneur de son pays.
Cléopâtre a vécu plus près de nous que de la construction de la pyramide de Khéops.|v|Environ 2 500 ans la séparent de Khéops, et 2 050 de nous.
Le Titanic a coulé pendant son premier voyage.|v|Il a coulé quatre jours après son départ de Southampton.
La guillotine a été utilisée en France jusqu’en 1977.|v|La peine de mort a été abolie quatre ans plus tard.
Jeanne d’Arc a été brûlée à Rouen.|v|C’était le 30 mai 1431, sur la place du Vieux-Marché.
La Bastille était une prison.|v|Il n’y restait que sept prisonniers le 14 juillet 1789.
Les Gaulois construisaient des menhirs.|f|Les menhirs ont été dressés des milliers d’années avant eux.
Charlemagne a inventé l’école.|f|Il a encouragé les écoles, mais elles existaient déjà dans l’Antiquité.
Les pyramides d’Égypte ont été bâties par les Romains.|f|Les Égyptiens les ont bâties plus de 2 000 ans avant l’arrivée des Romains.
La statue de la Liberté a d’abord été montée à Paris.|v|On l’a démontée en 350 morceaux pour lui faire traverser l’océan.
Einstein était nul en maths à l’école.|f|Il maîtrisait déjà des maths très avancées à quinze ans.
Le Royaume-Uni a eu un roi nommé George VI.|v|C’était le père d’Élisabeth II, héros du film « Le Discours d’un roi ».
Molière est mort sur scène, en plein milieu d’une réplique.|f|Il a eu un malaise pendant la pièce, mais il est mort chez lui peu après.
Christophe Colomb était un marin génois.|v|Il naviguait toutefois au service de l’Espagne.
Paris s’appelait autrefois Lutèce.|v|La ville tient son nom actuel du peuple gaulois des Parisii.
Le premier marathon moderne a eu lieu à Athènes en 1896.|v|C’est un berger grec, Spyridon Louis, qui l’a gagné.
La Première Guerre mondiale a commencé en 1914.|v|L’assassinat de l’archiduc François-Ferdinand l’a déclenchée.
John Lennon était membre des Beatles.|v|Avec Paul McCartney, George Harrison et Ringo Starr.
La trompette fait partie des cuivres.|v|Ce qui compte, c’est que le son naît de la vibration des lèvres.
Le piano a 88 touches en général.|v|Cinquante-deux blanches et trente-six noires.
Beethoven était aveugle.|f|Il était sourd et composait en entendant la musique dans sa tête.
Mozart a composé dès l’enfance.|v|Il aurait écrit ses premiers morceaux vers cinq ans.
La flûte traversière est classée parmi les bois.|v|Elle était autrefois en bois, et le classement est resté.
Une blanche dure deux fois plus longtemps qu’une noire.|v|La blanche vaut deux temps et la noire un seul.
Le violoncelle est plus petit que le violon.|f|Il est bien plus grand, et on le tient entre les genoux.
Édith Piaf était surnommée « la Môme ».|v|Ce surnom veut dire « la gamine » en argot.
Le reggae est né au Brésil.|f|Il est né en Jamaïque à la fin des années 1960.
ABBA est un groupe norvégien.|f|Il est suédois, même si la chanteuse Frida est née en Norvège.
Le ukulélé a normalement quatre cordes.|v|Il vient d’Hawaï, inspiré d’une petite guitare portugaise.
« Carmen » se passe en Espagne.|v|L’histoire se passe à Séville et dans ses environs.
Vincent van Gogh a vendu des centaines de tableaux de son vivant.|f|On n’est sûr que de quelques ventes, dont « La Vigne rouge ».
Léonard de Vinci est mort en France.|v|Il est mort à Amboise en 1519, invité par François Ier.
La Vénus de Milo a perdu ses bras.|v|On ne sait pas exactement quelle était leur position.
Le musée du Louvre était un palais royal.|v|Les rois l’ont habité jusqu’à ce que Louis XIV préfère Versailles.
Pablo Picasso était portugais.|f|Il était espagnol, né à Malaga en 1881.
Le jaune et le bleu donnent du orange.|f|Ils donnent du vert. Pour l’orange, il faut du jaune et du rouge.
Victor Hugo a écrit « Notre-Dame de Paris ».|v|Le succès du roman, en 1831, a aidé à sauver la cathédrale.
Sherlock Holmes habite au 221B Baker Street.|v|Un musée occupe aujourd’hui cette adresse à Londres.
« Les Trois Mousquetaires » a été écrit par Balzac.|f|C’est Alexandre Dumas, en 1844.
Agatha Christie a créé Miss Marple.|v|Cette vieille dame anglaise résout les crimes en observant son village.
Pinocchio est un conte italien.|v|Carlo Collodi l’a publié à partir de 1881.
Jules Verne a écrit « Le Tour du monde en quatre-vingts jours ».|v|Phileas Fogg y gagne son pari grâce au décalage horaire.
Roméo et Juliette vivent à Vérone.|v|On y visite encore un « balcon de Juliette », ajouté au XXe siècle.
Frankenstein est le nom du monstre dans le roman.|f|C’est le nom du savant. La créature n’a pas de nom.
Harry Potter a une cicatrice en forme d’éclair.|v|Elle vient du sort lancé par Voldemort quand il était bébé.
La baguette magique d’Harry Potter contient une plume de phénix.|v|Celle de Voldemort contient une plume du même oiseau.
Tintin apparaît d’abord dans un voyage au pays des Soviets.|v|L’histoire est parue à partir de janvier 1929.
Hergé était belge.|v|Son nom vient des initiales de Georges Remi inversées : R, G.
Astérix a été créé par Goscinny et Uderzo.|v|Il est apparu dans le journal « Pilote » en 1959.
Le chien d’Obélix s’appelle Milou.|f|C’est Idéfix. Milou est le chien de Tintin.
Mickey a une queue.|v|Walt Disney l’a imaginée longue et fine.
Donald porte un pantalon.|f|Il porte une vareuse et un béret de marin, mais rien en bas.
Bambi est une biche femelle.|f|C’est un mâle, qui devient un grand cerf.
Pixar a créé « Toy Story ».|v|C’est le premier long métrage du studio, sorti en 1995.
Dark Vador dit exactement « Luke, je suis ton père » dans la version anglaise.|f|Il dit « No, I am your father », « Non, je suis ton père ».
E.T. veut téléphoner à la maison.|v|Le film de Steven Spielberg est sorti en 1982.
Le film « Titanic » a gagné onze Oscars.|v|C’est le record, partagé avec « Ben-Hur » et « Le Seigneur des anneaux 3 ».
Charlie Chaplin a joué dans des films muets.|v|Son personnage de Charlot est né en 1914.
Alfred Hitchcock apparaît souvent dans ses propres films.|v|On le voit par exemple rater un bus dans « La Mort aux trousses ».
Homer Simpson travaille dans une centrale nucléaire.|v|Il y est inspecteur de la sécurité, ce qui n’est pas rassurant.
Bob l’éponge vit dans une pomme de pin.|f|Il vit dans un ananas, avec son escargot Gary.
Pikachu est de type eau.|f|Il est de type électrique.
Mario est apparu dans le jeu « Donkey Kong ».|v|C’était en 1981, et il s’appelait encore Jumpman.
Le jeu d’échecs a été inventé aux États-Unis.|f|Il vient d’Inde, puis a voyagé par la Perse.
Un échiquier compte 32 cases noires.|v|Et 32 blanches, soit 64 en tout.
Au poker, un full bat une couleur.|v|Le full réunit un brelan et une paire. Il est plus rare.
Au Monopoly classique, il y a quatre gares.|v|Dans la version française : Montparnasse, Lyon, Nord et Saint-Lazare.
Un dé classique a un total de 21 points.|v|1 + 2 + 3 + 4 + 5 + 6 = 21.
Le jeu de tarot français a 78 cartes.|v|Dont 21 atouts et l’Excuse.
Au bowling, un strike renverse toutes les quilles d’un coup.|v|Mais seulement dès la première boule. En deux boules, c’est un « spare ».
Les Jeux olympiques d’été ont lieu tous les deux ans.|f|Tous les quatre ans. Ceux d’hiver sont décalés de deux ans.
La France a gagné la Coupe du monde de football en 1998.|v|Elle a battu le Brésil 3 à 0 au Stade de France.
Un match de basket NBA se joue en quatre quarts-temps.|v|Chacun dure douze minutes.
Le golf a déjà été joué sur la Lune.|v|L’astronaute Alan Shepard y a frappé deux balles en 1971.
Au tennis, un set se gagne toujours en sept jeux.|f|Il faut en général six jeux, avec deux d’écart.
Le judo est né en Chine.|f|Jigorō Kanō l’a créé au Japon en 1882.
Le maillot vert du Tour de France récompense le meilleur grimpeur.|f|Il va au classement par points, souvent un sprinteur. Le grimpeur porte des pois.
Un ballon de rugby est ovale.|v|Il rappelle les vessies de porc utilisées à l’origine.
Le water-polo se joue à cheval.|f|Il se joue dans une piscine, à sept contre sept.
Un marathon mesure un peu plus de 42 kilomètres.|v|Exactement 42,195 kilomètres.
Le badminton se joue avec un volant.|v|Un smash peut le propulser à plus de 400 km/h.
La carotte rend les yeux capables de voir la nuit comme un chat.|f|Sa vitamine A est utile aux yeux, mais n’a rien de magique.
La cacahuète est une légumineuse, comme le haricot.|v|Sa gousse mûrit même sous terre.
La fraise est une vraie baie au sens botanique.|f|Les vrais fruits sont les petits grains à sa surface.
La banane est une baie au sens botanique.|v|Comme la tomate et le raisin, elle vient d’un seul ovaire de la fleur.
Le chocolat blanc contient du beurre de cacao.|v|Mais il ne contient pas de cacao en poudre, d’où sa couleur.
Le croissant a une lointaine origine autrichienne.|v|Il descend du « Kipferl » viennois, sans pâte feuilletée à l’époque.
Les frites ont été inventées en Chine.|f|Les Français et les Belges se disputent leur invention.
Le wasabi est une sorte de fromage.|f|C’est une plante dont on râpe la tige.
Le caviar est fait d’œufs de poisson.|v|Le vrai caviar vient de l’esturgeon.
Le piment se calme mieux avec du lait qu’avec de l’eau.|v|Une protéine du lait capture la molécule qui pique.
Le café contient de la caféine naturellement.|v|Elle protège la plante contre des insectes.
Le thé vert et le thé noir viennent de la même plante.|v|Les feuilles du thé noir sont simplement oxydées.
Le champagne est produit en Bourgogne.|f|Il vient de Champagne, autour de Reims et d’Épernay.
Les pâtes contiennent toujours des œufs.|f|Beaucoup de pâtes sèches ne contiennent que du blé dur et de l’eau.
Le sel conserve les aliments.|v|Il retire l’eau dont les microbes ont besoin.
La pizza Margherita porte les couleurs du drapeau italien.|v|Basilic vert, mozzarella blanche et tomate rouge.
Le vin rouge se fait avec du raisin blanc uniquement.|f|Il faut du raisin noir, dont la peau donne la couleur.
Le kiwi contient de la vitamine C.|v|Il en contient même plus que l’orange.
La vanille pousse sur une orchidée.|v|La gousse est le fruit de cette fleur.
La rhubarbe se mange par ses feuilles.|f|On mange les tiges. Les feuilles sont toxiques.
Le concombre est composé surtout d’eau.|v|Il en contient environ 95 %.
Les cactus ne fleurissent jamais.|f|Certains ne s’ouvrent qu’une seule nuit par an.
Le bambou peut pousser de plusieurs dizaines de centimètres par jour.|v|Certaines espèces ont été mesurées à près de 90 centimètres en un jour.
Le bambou est une herbe géante.|v|Il appartient à la même famille que le blé et le gazon.
On peut lire l’âge d’un arbre dans ses cernes.|v|Il en ajoute un par an, large ou étroit selon la météo.
Le muguet est toxique.|v|Même l’eau du vase peut être dangereuse.
Les champignons sont des plantes.|f|Ils forment un règne à part, plus proche des animaux.
La mousse pousse toujours uniquement au nord des arbres.|f|Elle pousse là où il fait humide, de tous les côtés parfois.
Un arc-en-ciel apparaît avec du soleil et de la pluie.|v|Pour le voir, il faut avoir le Soleil dans le dos.
Les nuages sont faits d’eau.|v|Ce sont de minuscules gouttes ou des cristaux de glace.
Un flocon de neige a le plus souvent six branches.|v|Cela vient de la façon dont les molécules d’eau s’assemblent.
Le mot « week-end » vient de l’anglais.|v|Les Québécois préfèrent dire « fin de semaine ».
Le mot « amour » est masculin au singulier et souvent féminin au pluriel.|v|Comme « délice » et « orgue ».
« Aujourd’hui » contient une apostrophe.|v|« Hui » voulait déjà dire « ce jour » en ancien français.
Le mot « oiseau » contient cinq voyelles différentes.|v|O, i, e, a et u. Et son s se prononce z !
L’espagnol et l’italien viennent du latin.|v|Comme le français, le portugais et le roumain.
L’arabe s’écrit de gauche à droite.|f|Il s’écrit de droite à gauche, mais les nombres se lisent de gauche à droite.
Le japonais utilise plusieurs systèmes d’écriture.|v|Les hiraganas, les katakanas et les kanjis, souvent mélangés.
L’espéranto est une langue inventée.|v|Un médecin polonais, Zamenhof, l’a publiée en 1887.
La lettre W est une voyelle en français.|f|C’est une consonne. Seules a, e, i, o, u et y sont des voyelles.
Le premier téléphone portable date des années 1970.|v|Le premier appel a été passé en 1973 à New York.
Bill Gates a cofondé Apple.|f|Il a cofondé Microsoft. Apple, c’est Steve Jobs et Steve Wozniak.
Le premier message électronique a été envoyé en 2005.|f|Il date de 1971. Ray Tomlinson y a utilisé le signe @.
Un mégaoctet est plus grand qu’un gigaoctet.|f|Un gigaoctet vaut environ mille mégaoctets.
Le code Morse utilise des points et des traits.|v|Les lettres les plus courantes ont les codes les plus courts.
La fermeture éclair existait avant la Seconde Guerre mondiale.|v|Sa forme moderne date des années 1910.
Le micro-ondes est né d’une découverte faite par hasard.|v|Une barre chocolatée aurait fondu dans la poche de l’ingénieur Percy Spencer.
La Tour de Pise penche depuis sa construction.|v|Elle a commencé à pencher avant même d’être finie, au XIIe siècle.
Le Concorde volait plus vite que le son.|v|Il volait à environ deux fois la vitesse du son.
L’autoroute française a une limite générale à 130 km/h par temps sec.|v|Elle descend à 110 km/h sous la pluie.
La boîte noire d’un avion est orange.|v|Cette couleur aide à la retrouver après un accident.
Au Royaume-Uni, on roule à gauche.|v|Environ un tiers de l’humanité vit dans un pays où l’on roule à gauche.
Au Japon, on roule à droite.|f|On y roule à gauche, comme au Royaume-Uni.
Les billets en euros sont faits en coton.|v|Le coton les rend plus solides que du papier ordinaire.
Un siècle dure cent ans.|v|Le XXIe siècle a commencé le 1er janvier 2001.
L’an 2000 était une année bissextile.|v|Il est divisible par 400.
L’année 1900 était une année bissextile.|f|Une année qui finit un siècle doit être divisible par 400.
Le vendredi 13 arrive au moins une fois par an.|v|Et au maximum trois fois.
La Saint-Valentin est le 14 février.|v|Au Japon, ce sont les femmes qui offrent du chocolat ce jour-là.
Les pharaons mettaient des momies de chats dans des tombes.|v|Les chats étaient liés à la déesse Bastet.
Cerbère est un chien à trois têtes.|v|Il garde l’entrée des enfers.
Dans la mythologie, Zeus est le fils de Poséidon.|f|Ce sont des frères, fils de Cronos.
Ulysse met vingt ans à rentrer chez lui, guerre comprise.|v|Dix ans de siège à Troie, puis dix ans de voyage.
Thor manie un marteau.|v|Il a donné son nom au jeudi anglais, « Thursday ».
Un éléphant peut attraper des coups de soleil.|v|Il se couvre de boue et de poussière pour se protéger.
Les vaches ont des dents du haut à l’avant, comme nous.|f|À la place, elles ont un bourrelet dur contre lequel elles coupent l’herbe.
Le cœur d’une crevette se trouve près de sa tête.|v|La tête et le thorax sont soudés, et le cœur est logé là.
Les abeilles meurent toujours quand elles piquent un autre insecte.|f|Leur dard reste coincé dans notre peau élastique, mais pas dans une carapace.
Les guêpes font du miel que l’on mange.|f|Elles se nourrissent de sucre et d’insectes, mais n’en font pas de réserves.
Une étoile de mer a un cerveau.|f|Elle a seulement un réseau de nerfs réparti dans ses bras.
Certains oiseaux ne savent pas voler.|v|C’est le cas de l’autruche, du manchot, du kiwi ou de l’émeu.
Le kangourou recule facilement en sautant.|f|Sa longue queue et ses grandes pattes l’en empêchent presque.
Un corbeau sait reconnaître un visage humain.|v|Il se souvient pendant des années de quelqu’un qui l’a embêté.
Les chiens voient seulement en noir et blanc.|f|Ils voient surtout les bleus et les jaunes, mais confondent rouge et vert.
Les chats retombent toujours sur leurs pattes, quelle que soit la hauteur.|f|Ils ont un très bon réflexe, mais se blessent souvent en tombant.
Le requin est un poisson.|v|Certaines espèces donnent pourtant naissance à des petits déjà formés.
La baleine est un poisson.|f|C’est un mammifère, qui respire avec des poumons.
Le plus petit pays du monde est Monaco.|f|C’est le Vatican. Monaco est le deuxième.
Le Portugal est à l’heure de Paris.|f|Il y est toujours une heure plus tôt.
La Corse est plus grande que la Sicile.|f|La Sicile est environ trois fois plus grande.
L’Afrique du Sud a trois capitales.|v|Pretoria, Le Cap et Bloemfontein se partagent les pouvoirs.
La France et les Pays-Bas ont une frontière terrestre commune.|v|Sur l’île de Saint-Martin, aux Antilles !
La France est le pays qui compte le plus de fuseaux horaires, avec l’outre-mer.|v|Elle en compte douze, un de plus que la Russie.
L’Australie a déjà perdu une guerre contre des oiseaux.|v|En 1932, l’armée a chassé des émeus, sans vraiment réussir.
Rome est plus au nord que New York.|v|New York est environ à la latitude de Naples, mais ses hivers sont bien plus froids.
La mer Rouge est rouge toute l’année.|f|Elle est bleue. Son nom vient peut-être d’algues qui rougissent parfois.
L’Antarctique appartient aux États-Unis.|f|Un traité signé en 1959 le réserve à la paix et à la science.
Un adulte a plus de 40 dents.|f|Il en a 32 avec les dents de sagesse.
Nos oreilles et notre nez paraissent plus grands avec l’âge.|v|Le cartilage et la peau s’affaissent avec la gravité.
Le cœur s’arrête quand on éternue.|f|Son rythme peut changer un peu, mais il ne s’arrête pas.
Le corps humain brille très faiblement dans le noir.|v|Cette lumière est environ mille fois trop faible pour nos yeux.
Un être humain peut vivre avec un seul rein.|v|Beaucoup de donneurs vivent ainsi en bonne santé.
Avaler un chewing-gum le garde sept ans dans le ventre.|f|Il n’est pas digéré, mais il ressort en quelques jours.
Lire dans le noir abîme définitivement les yeux.|f|Cela fatigue la vue, mais ne l’abîme pas pour de bon.
Il fait plus chaud l’été parce que la Terre est plus près du Soleil.|f|Elle en est même plus loin début juillet. C’est son inclinaison qui compte.
Un jour sur Mars dure presque autant que sur Terre.|v|Il dure environ 24 heures et 40 minutes.
Dans l’espace, les astronautes grandissent un peu.|v|Leur colonne s’étire de quelques centimètres, puis se tasse au retour.
Le Soleil est vert quand on le voit depuis l’espace.|f|Il paraît blanc, car il émet toutes les couleurs mélangées.
Il neige parfois dans le Sahara.|v|C’est rare, mais c’est arrivé plusieurs fois à Aïn Sefra, en Algérie.
L’eau pure conduit très bien l’électricité.|f|Ce sont les sels dissous dedans qui la rendent conductrice.
Le diamant peut brûler.|v|C’est du carbone : à plus de 700 °C dans l’air, il devient du gaz.
Le nombre pi s’arrête après un million de décimales.|f|Ses décimales ne finissent jamais et ne se répètent pas.
Il y a plus de façons de mélanger 52 cartes que d’atomes sur Terre.|v|C’est un nombre à 68 chiffres : votre mélange n’a sans doute jamais existé.
Dans un groupe de 23 personnes, deux ont une chance sur deux d’avoir le même anniversaire.|v|C’est le « paradoxe des anniversaires » : il y a 253 paires possibles.
Les derniers mammouths vivaient encore à l’époque des pharaons.|v|Des mammouths vivaient encore sur une île russe il y a 4 000 ans.
Les dinosaures et les humains ont vécu à la même époque.|f|Environ 65 millions d’années les séparent. Les oiseaux en descendent.
Vercingétorix a vaincu César à Gergovie.|v|Il a ensuite perdu à Alésia, la même année.
Marie-Antoinette a vraiment dit « qu’ils mangent de la brioche ».|f|Rousseau attribuait déjà la phrase à une princesse quand elle était enfant.
L’université d’Oxford est plus vieille que l’Empire aztèque.|v|On y enseignait déjà vers 1096. La capitale aztèque date de 1325.
Louis XVI a été le dernier roi de France.|f|Il y eut encore Louis XVIII, Charles X et Louis-Philippe.
Nintendo existait déjà au XIXe siècle.|v|Fondée en 1889, l’entreprise fabriquait des cartes à jouer.
La carotte a toujours été orange.|f|Les premières carottes cultivées étaient surtout violettes ou jaunes.
La noix de cajou pousse accrochée sous un fruit.|v|Ce fruit coloré s’appelle la pomme de cajou et se mange aussi.
Le poivron vert et le poivron rouge peuvent venir de la même plante.|v|Le vert est souvent un poivron cueilli avant d’être mûr.
Le café décaféiné ne contient plus du tout de caféine.|f|Il en reste toujours une toute petite quantité.
Le ketchup a d’abord été une sauce au poisson.|v|Il viendrait d’une sauce fermentée d’Asie. La tomate n’est arrivée qu’ensuite.
L’ananas pousse sur un grand arbre.|f|Il pousse au ras du sol, au milieu d’une plante basse.
Le mot le plus long du dictionnaire français courant est « anticonstitutionnellement ».|f|« Intergouvernementalisations », par exemple, le dépasse de deux lettres.
La lettre « ù » ne sert que dans un seul mot français.|v|C’est le mot « où », et elle a sa propre touche de clavier !
Le mot « vasistas » vient d’une question en allemand.|v|« Was ist das ? » veut dire « qu’est-ce que c’est ? ».
Au football, on peut marquer un but directement sur corner.|v|On appelle cela un corner olympique.
Le tir à la corde a été un sport olympique.|v|Il était au programme de 1900 à 1920.
Une balle de tennis a toujours été jaune.|f|Elle était souvent blanche. Le jaune se voit mieux à la télévision.
Aux échecs, les noirs commencent.|f|Les blancs jouent toujours en premier.
Le Scrabble existe dans plusieurs dizaines de langues.|v|La valeur des lettres change selon leur fréquence dans chaque langue.`,QZ_ESTIME=`Combien de marches faut-il pour monter à pied du sol au 2e étage de la tour Eiffel ?|674|200|1500|marches|La tour compte 674 marches ouvertes au public. Au-dessus, il faut prendre l’ascenseur.
En quelle année la tour Eiffel a-t-elle été inaugurée ?|1889|1800|1950||Elle fêtait les cent ans de la Révolution française.
Combien d’os compte un squelette humain adulte ?|206|100|400|os|Plus de la moitié se trouvent dans les mains et les pieds.
Quelle est l’altitude de l’Everest ?|8849|5000|12000|m|La Chine et le Népal ont annoncé ensemble cette mesure en 2020.
Combien de pays compte l’Union européenne ?|27|10|50|pays|Le Royaume-Uni est parti en 2020.
Quelle est la distance moyenne entre la Terre et la Lune ?|384000|100000|900000|km|On pourrait y aligner toutes les autres planètes, ou presque.
Combien de touches compte un piano classique ?|88|40|140|touches|Cinquante-deux blanches et trente-six noires.
Combien de départements compte la France, outre-mer compris ?|101|60|140|départements|Dont cinq outre-mer. La Corse compte pour deux.
Quelle est la longueur officielle d’un marathon ?|42195|30000|55000|m|La distance a été fixée aux Jeux de Londres, en 1908.
Combien de cartes compte un jeu de tarot français ?|78|40|120|cartes|Dont 21 atouts et l’Excuse.
Combien d’États membres compte l’ONU ?|193|120|250|États|Le Soudan du Sud est le dernier arrivé, en 2011.
Combien de dents a un adulte, dents de sagesse comprises ?|32|20|48|dents|Dont quatre dents de sagesse, que tout le monde n’a pas.
Combien de dalmatiens dans le célèbre dessin animé de Disney ?|101|50|200|chiens|Cruella veut en faire des manteaux.
En quelle année l’homme a-t-il marché sur la Lune pour la première fois ?|1969|1940|1990||Neil Armstrong et Buzz Aldrin y sont restés un peu plus de 21 heures.
Combien de jours compte une année bissextile ?|366|300|400|jours|Le jour ajouté est le 29 février.
À quelle vitesse va la lumière dans le vide, environ ?|300000|100000|600000|km/s|Elle ferait plus de sept fois le tour de la Terre en une seconde.
Combien de points vaut la mouche au centre d’une cible de fléchettes ?|50|10|100|points|L’anneau autour vaut 25 points.
Combien de kilomètres mesure la Loire, environ ?|1006|400|1800|km|C’est le plus long fleuve de France.
Quelle hauteur fait la tour Eiffel, antennes comprises ?|330|150|600|m|Une nouvelle antenne, posée en 2022, l’a fait gagner six mètres.
Combien d’heures compte une semaine ?|168|100|250|heures|Sept fois vingt-quatre.
Combien de secondes dans une heure ?|3600|1000|8000|secondes|Soixante fois soixante.
Quelle température fait-il à la surface du Soleil, environ ?|5500|1000|15000|°C|Son cœur, lui, atteint environ 15 millions de degrés.
Combien de cases compte un plateau de Monopoly ?|40|20|80|cases|Dix par côté, en comptant chaque coin une fois.
Combien de lettres compte le jeu de Scrabble français, jokers compris ?|102|60|160|lettres|Dont 15 fois la lettre E.
En quelle année est sorti le premier film « Star Wars » ?|1977|1950|2000||Il s’appelle aujourd’hui « Un nouvel espoir ».
Quelle est la hauteur d’un panier de basket ?|305|200|400|cm|Cela correspond à dix pieds.
Combien d’étoiles sur le drapeau des États-Unis ?|50|10|90|étoiles|Une par État. Les 13 bandes rappellent les premières colonies.
En quelle année le mur de Berlin est-il tombé ?|1989|1950|2010||C’était dans la nuit du 9 novembre.
Combien de pièces y a-t-il au début d’une partie d’échecs ?|32|16|64|pièces|Seize par joueur, dont huit pions.
Combien de minutes dans une journée ?|1440|600|3000|minutes|24 fois 60.
Quelle est l’altitude du mont Blanc, environ ?|4806|2500|7000|m|Sa hauteur change un peu selon la neige, on la remesure régulièrement.
Combien de kilomètres mesure la Seine, environ ?|777|300|1500|km|Elle naît en Bourgogne et finit au Havre.
Combien de kilomètres mesure la Grande Muraille de Chine, toutes sections comprises ?|21000|3000|40000|km|Elle a été bâtie par plusieurs dynasties, et beaucoup de murs ont disparu.
Combien de kilomètres mesure le tunnel sous la Manche ?|50|15|120|km|Dont environ 38 sous la mer.
Quelle est la circonférence de la Terre à l’équateur ?|40075|15000|80000|km|Le Grec Ératosthène l’avait déjà estimée dans l’Antiquité.
Quelle est la profondeur de la fosse des Mariannes, environ ?|11000|3000|20000|m|L’Everest y disparaîtrait entièrement.
Quelle est l’altitude du Kilimandjaro ?|5895|3000|8500|m|C’est le plus haut sommet d’Afrique.
Quelle hauteur fait la tour Burj Khalifa à Dubaï ?|828|300|1300|m|C’est le plus haut bâtiment du monde depuis 2010.
Quelle hauteur fait la statue de la Liberté, socle compris ?|93|30|200|m|La statue seule mesure environ 46 mètres.
Quelle hauteur fait la tour Montparnasse ?|210|80|400|m|C’était longtemps le plus haut gratte-ciel de France.
Quelle hauteur fait la dune du Pilat, environ ?|100|20|300|m|Elle avance un peu chaque année vers la forêt.
De combien de degrés penche la tour de Pise, environ ?|4|1|20|degrés|Des travaux l’ont redressée d’environ 40 centimètres vers l’an 2000.
Combien de pays y a-t-il en Afrique, selon l’ONU ?|54|25|80|pays|C’est le continent qui compte le plus de pays.
Combien de régions compte la France, outre-mer compris ?|18|8|40|régions|Treize en métropole et cinq outre-mer, depuis 2016.
Combien de cantons compte la Suisse ?|26|8|50|cantons|Le dernier créé est le Jura, en 1979.
Combien d’arrondissements compte Paris ?|20|8|40|arrondissements|Ils s’enroulent en escargot à partir du Louvre.
Combien de stations compte le métro de Paris, environ ?|320|100|700|stations|Ce nombre augmente avec chaque prolongement de ligne.
Combien de ponts traversent la Seine dans Paris ?|37|10|80|ponts|Le plus vieux s’appelle, curieusement, le Pont-Neuf.
Combien de marches mènent au sommet de l’Arc de triomphe ?|284|100|600|marches|Il mesure environ 50 mètres de haut.
Combien de communes compte la France, environ ?|35000|5000|70000|communes|C’est plus que dans n’importe quel autre pays de l’Union européenne.
En quelle année a été fondé Québec ?|1608|1450|1850||La ville a été fondée par Samuel de Champlain.
En quelle année a eu lieu la bataille de Marignan ?|1515|1300|1750||François Ier y a battu les Suisses, près de Milan.
En quelle année Christophe Colomb a-t-il atteint l’Amérique ?|1492|1350|1650||Il croyait avoir atteint l’Asie.
En quelle année a été signée la Déclaration d’indépendance américaine ?|1776|1650|1900||Thomas Jefferson en est le principal auteur.
En quelle année a eu lieu la bataille de Waterloo ?|1815|1750|1900||Elle met fin au règne de Napoléon.
En quelle année le Titanic a-t-il coulé ?|1912|1880|1950||Il transportait plus de 2 200 personnes.
En quelle année est mort Louis XIV ?|1715|1600|1800||Il est mort quelques jours avant ses 77 ans.
En quelle année les Françaises ont-elles obtenu le droit de vote ?|1944|1880|1975||Elles ont voté pour la première fois en avril 1945.
En quelle année la peine de mort a-t-elle été abolie en France ?|1981|1920|2005||Robert Badinter a défendu la loi devant les députés.
En quelle année a été inauguré Disneyland Paris ?|1992|1975|2010||Il s’appelait alors Euro Disney.
En quelle année les pièces en euros sont-elles arrivées dans nos poches ?|2002|1985|2015||L’euro existait déjà pour les banques depuis 1999.
En quelle année est sorti le premier iPhone ?|2007|1995|2018||Steve Jobs l’a présenté en janvier de cette année-là.
En quelle année a été lancée la première Game Boy ?|1989|1975|2005||Elle était vendue avec Tetris en Europe et en Amérique.
En quelle année Google a-t-il été fondé ?|1998|1985|2010||Larry Page et Sergey Brin étaient étudiants à Stanford.
En quelle année YouTube a-t-il été lancé ?|2005|1995|2015||La première vidéo montre un de ses créateurs au zoo.
En quelle année est sorti « Titanic » de James Cameron, aux États-Unis ?|1997|1980|2010||Il est sorti en France en janvier 1998.
En quelle année est sorti « Le Roi lion » en dessin animé ?|1994|1975|2010||L’histoire rappelle beaucoup celle de « Hamlet ».
En quelle année est sorti « Blanche-Neige » de Disney ?|1937|1915|1970||C’est le premier long métrage de Disney.
En quelle année les Beatles se sont-ils séparés ?|1970|1955|1990||Leur dernier album sorti, « Let It Be », date de la même année.
En quelle année est mort Michael Jackson ?|2009|1995|2020||Il préparait une série de concerts à Londres.
En quelle année a eu lieu le premier Tour de France ?|1903|1870|1950||Maurice Garin a gagné cette première édition.
En quelle année a eu lieu la première Coupe du monde de football ?|1930|1890|1970||L’Uruguay l’a organisée et gagnée.
En quelle année ont eu lieu les premiers Jeux olympiques modernes ?|1896|1850|1940||Ils se sont tenus à Athènes, avec environ 14 pays.
En quelle année a commencé le métro parisien ?|1900|1850|1960||La première ligne reliait la porte de Vincennes à la porte Maillot.
En quelle année a volé pour la première fois le Concorde ?|1969|1945|1990||Il a décollé de Toulouse le 2 mars.
En quelle année le premier TGV Paris-Lyon a-t-il roulé avec des voyageurs ?|1981|1955|2000||Le voyage durait alors environ 2 h 40.
À quel âge est mort Mozart ?|35|20|80|ans|Il a pourtant laissé plus de 600 œuvres.
À quel âge est mort Napoléon ?|51|30|90|ans|Il est mort à Sainte-Hélène en 1821.
À quel âge est mort Victor Hugo ?|83|40|100|ans|Plus d’un million de personnes auraient suivi ses funérailles.
À quel âge Louis XIV est-il devenu roi ?|4|1|30|ans|Son père, Louis XIII, est mort en 1643.
Combien d’années Louis XIV a-t-il régné, environ ?|72|20|90|ans|C’est le plus long règne connu d’un grand pays d’Europe.
À quel âge est morte Jeanne Calment, doyenne de l’humanité ?|122|95|140|ans|Elle est morte à Arles en 1997, et avait connu Van Gogh enfant, disait-elle.
Combien d’années a duré la guerre de Cent Ans ?|116|50|200|ans|De 1337 à 1453, avec de longues trêves.
Combien de tomes compte la série de livres « Harry Potter » ?|7|3|15|tomes|Le premier est sorti en 1997 au Royaume-Uni.
Combien de fables a écrites Jean de La Fontaine, environ ?|240|50|600|fables|Elles sont réparties dans douze livres.
Combien de pièces a écrites Shakespeare, environ ?|38|10|120|pièces|Il a aussi écrit 154 sonnets.
Combien de symphonies a composées Beethoven ?|9|3|40|symphonies|Il préparait une dixième quand il est mort.
Combien d’albums de Tintin sont terminés ?|23|10|60|albums|Le 24e, « Tintin et l’Alph-Art », est resté inachevé.
Combien de Schtroumpfs vivent au village au début de la série ?|100|20|400|Schtroumpfs|La Schtroumpfette n’est arrivée qu’ensuite.
Combien de Pokémon comptait la première génération ?|151|50|400|Pokémon|Le dernier, Mew, avait été ajouté en secret.
Combien de rayons a la couronne de la statue de la Liberté ?|7|3|20|rayons|On dit souvent qu’ils représentent les continents ou les mers.
Combien d’oscars a gagnés « Titanic » ?|11|3|20|oscars|Il était nommé quatorze fois.
Combien pèse un éléphant d’Afrique mâle, environ ?|6000|1000|15000|kg|C’est le plus lourd des animaux terrestres.
Combien pèse une baleine bleue adulte, environ ?|150|20|400|tonnes|C’est l’équivalent d’environ 25 éléphants d’Afrique.
Combien pèse le cerveau humain adulte, environ ?|1400|500|3000|g|Il ne pèse que 2 % du corps, mais consomme environ 20 % de son énergie.
Combien pèse un œuf d’autruche, environ ?|1500|300|4000|g|Il faudrait plus d’une heure pour le faire cuire dur.
À quelle vitesse peut courir un guépard ?|110|50|180|km/h|Il ne tient cette vitesse que quelques secondes.
À quelle vitesse peut courir une autruche ?|70|25|120|km/h|C’est l’oiseau le plus rapide à la course.
À quelle vitesse plonge un faucon pèlerin, au maximum ?|390|100|600|km/h|Ce record a été mesuré avec un faucon dressé, lâché d’un avion.
Combien de temps dure la gestation d’une éléphante, environ ?|22|6|36|mois|C’est la plus longue de tous les mammifères terrestres.
Combien de temps dure la gestation d’une chatte, environ ?|63|20|150|jours|Soit environ neuf semaines.
Combien d’heures par jour dort un koala, environ ?|20|6|24|heures|L’eucalyptus donne très peu d’énergie.
Combien de dents a un chien adulte ?|42|20|70|dents|C’est dix de plus que nous. Le chiot, lui, n’en a que 28.
Combien de vertèbres a le cou d’une girafe ?|7|3|30|vertèbres|Chacune peut mesurer plus de vingt centimètres.
Combien d’œufs pond une poule par an, environ, en élevage ?|300|80|600|œufs|Soit presque un par jour. Une poule sauvage en pond bien moins.
Combien de litres de lait produit une vache par jour, environ ?|28|5|80|litres|Une vache laitière de race très productive peut en donner bien plus.
Combien de fleurs visite une abeille pour faire un kilo de miel, en millions ?|4|1|20|millions|Les estimations varient beaucoup : certaines parlent plutôt d’un million.
Combien de muscles compte le corps humain, environ ?|640|150|1200|muscles|Le compte varie un peu selon la façon de les séparer.
Combien de litres de sang a un adulte, environ ?|5|1|15|litres|Cela représente environ 7 à 8 % du poids du corps.
Combien de fois bat un cœur au repos en une minute, environ ?|70|30|150|battements|Celui d’un grand sportif peut descendre à 40.
Combien de cheveux a-t-on sur la tête, environ ?|120000|20000|400000|cheveux|On en perd entre 50 et 100 par jour.
Combien de mètres mesure l’intestin grêle, environ ?|6|1|20|m|Il est replié dans le ventre.
Combien de vertèbres a un être humain à la naissance ?|33|12|60|vertèbres|Les dernières se soudent ensuite pour former le sacrum et le coccyx.
Combien d’éléments compte le tableau périodique ?|118|60|200|éléments|Le dernier, l’oganesson, n’existe qu’en laboratoire.
À quelle vitesse va le son dans l’air, environ ?|340|100|1000|m/s|Soit environ 1 200 km/h. Dans l’eau, il va plus de quatre fois plus vite.
À quelle température fond l’or, environ ?|1064|300|3000|°C|Une flamme de bougie est assez chaude, mais trop petite pour en fondre beaucoup.
À quelle température fond le fer, environ ?|1538|500|4000|°C|C’est nettement plus que l’or ou le cuivre.
Quel record de froid a été mesuré en Antarctique, en dessous de zéro ?|89|40|150|°C|C’était en 1983, à la base russe de Vostok.
Combien de jours met la Lune pour faire le tour de la Terre, environ ?|27|10|60|jours|Entre deux pleines lunes, il s’écoule un peu plus : 29 jours et demi.
Combien de jours dure une année sur Mars, en jours terrestres ?|687|200|1500|jours|On y fêterait son anniversaire presque deux fois moins souvent.
Combien de lunes a Mars ?|2|0|20|lunes|Phobos et Déimos, toutes petites et cabossées.
Quel est le diamètre de la Terre, environ ?|12742|5000|30000|km|C’est presque quatre fois celui de la Lune.
Combien de degrés compte un cercle ?|360|100|600|degrés|L’idée vient des Babyloniens, qui comptaient en base soixante.
Combien font 12 fois 12 ?|144|100|200||On appelle ce nombre une « grosse », soit douze douzaines.
Combien font 17 fois 6 ?|102|60|160||10 fois 6 font 60, et 7 fois 6 font 42.
Quelle est la somme des nombres de 1 à 20 ?|210|80|400||L’astuce : 10 paires qui font chacune 21.
Combien de grammes dans une livre anglaise, environ ?|454|200|900|g|En France, une « livre » au marché désigne plutôt 500 grammes.
Combien de centimètres mesure un pied anglais, environ ?|30|10|80|cm|Il vaut douze pouces, soit 30,48 cm exactement.
Combien de mètres mesure un mile, environ ?|1609|800|3000|m|Il vient des « mille pas » des soldats romains.
Combien de litres contient un baril de pétrole, environ ?|159|50|400|litres|Il correspond à 42 gallons américains.
Combien de bouteilles classiques dans un nabuchodonosor de champagne ?|20|4|60|bouteilles|Elle contient 15 litres et porte le nom d’un roi de Babylone.
Combien de grains de café faut-il pour un expresso, environ ?|50|10|200|grains|Cela représente environ 7 grammes de café.
Combien de litres de lait faut-il pour un kilo de comté, environ ?|10|2|40|litres|Une seule meule en demande donc environ 400.
Combien de fleurs de crocus faut-il pour un gramme de safran, environ ?|150|20|500|fleurs|Chaque fleur ne donne que trois filaments.
Combien de grammes pèse une baguette classique ?|250|80|600|g|Depuis 2022, son savoir-faire est inscrit au patrimoine de l’Unesco.
Combien de trous compte un parcours de golf complet ?|18|6|40|trous|L’usage vient du parcours de Saint Andrews, en Écosse.
Combien de mètres mesure une piscine olympique ?|50|20|120|m|Elle compte en général dix couloirs.
Quelle est la largeur d’un but de football ?|732|300|1200|cm|Et 2,44 mètres de haut. Ces mesures sont anglaises : 8 yards sur 8 pieds.
Combien de minutes dure un match de rugby, hors arrêts de jeu ?|80|40|150|minutes|Deux mi-temps de 40 minutes.
Combien de fois Rafael Nadal a-t-il gagné Roland-Garros ?|14|3|25|fois|Une statue de lui se trouve à l’entrée du stade.
Combien de cordes a une harpe de concert ?|47|15|100|cordes|Certaines sont rouges ou noires, pour s’y repérer.
Combien de musiciens compte un grand orchestre symphonique, environ ?|90|20|250|musiciens|Les cordes en représentent plus de la moitié.
Combien de dominos compte un jeu classique ?|28|12|60|dominos|Du double zéro au double six.
Combien de cartes compte un jeu de Uno classique ?|108|50|200|cartes|Les versions récentes y ajoutent quelques cartes spéciales.
Combien de points marque un jeu complet au bowling, au maximum ?|300|100|600|points|Il faut réussir douze strikes de suite.
Combien de cases compte un damier international ?|100|36|200|cases|Dix sur dix. Le damier anglais n’en a que 64.
Combien de points contient au total un jeu de belote, avec le dix de der ?|162|80|300|points|Les cartes en valent 152, et le dernier pli 10 de plus.
Combien de jours dure la grossesse humaine à partir de la conception, environ ?|266|150|400|jours|Soit 38 semaines. Les médecins comptent souvent 40 semaines depuis les dernières règles.
Combien de kilomètres séparent Paris et Marseille à vol d’oiseau, environ ?|660|250|1300|km|Par la route, il faut compter environ 775 kilomètres.
Combien de kilomètres séparent Paris et New York à vol d’oiseau, environ ?|5840|2000|12000|km|L’avion met environ huit heures dans ce sens.
Combien de kilomètres séparent Paris et Tokyo à vol d’oiseau, environ ?|9700|4000|18000|km|Les avions font parfois de grands détours, et le trajet est alors plus long.
À quelle vitesse roule un TGV en service commercial, au maximum ?|320|150|600|km/h|Un TGV spécial a atteint 574,8 km/h en 2007.
Combien de passagers peut transporter un Airbus A380, au maximum ?|853|300|1500|passagers|Les compagnies en installent plutôt autour de 500.
Combien de jours durait le voyage d’Apollo 11, aller et retour ?|8|2|40|jours|Il est parti le 16 juillet 1969 et a amerri le 24.
Combien de tours du monde boucle l’ISS en une journée, environ ?|16|2|50|tours|Ses occupants voient donc un lever de soleil toutes les 90 minutes.
À quelle altitude vole l’ISS, environ ?|400|50|2000|km|On peut la voir passer à l’œil nu, comme une étoile qui file.
Combien de marches compte l’escalier de la place d’Espagne à Rome, environ ?|135|40|300|marches|Il mène à l’église de la Trinité-des-Monts.
Combien d’hectares compte Central Park, environ ?|341|50|900|hectares|C’est plus grand que Monaco.
Combien de cheminées compte le château de Chambord ?|282|50|600|cheminées|Le château compte aussi plus de 400 pièces.
Combien d’années séparent la mort de Louis XVI de la prise de la Bastille ?|4|1|20|ans|La Bastille tombe en juillet 1789, et le roi est guillotiné en janvier 1793.
Quelle est la circonférence de la Lune, environ ?|10900|3000|30000|km|C’est presque quatre fois moins que le tour de la Terre.
En quelle année a été construit le premier métro du monde, à Londres ?|1863|1800|1920||Les trains roulaient à la vapeur, dans une épaisse fumée.
En quelle année le premier homme est-il allé dans l’espace ?|1961|1940|1980||Youri Gagarine a fait un tour de la Terre en 108 minutes.
En quelle année est né Napoléon ?|1769|1700|1830||La Corse n’était française que depuis un an.
En quelle année est mort Molière ?|1673|1580|1750||Il venait de jouer « Le Malade imaginaire ».
En quelle année Facebook a-t-il été créé ?|2004|1995|2012||Il était d’abord réservé aux étudiants de Harvard.
En quelle année est sorti le premier « Shrek » ?|2001|1988|2014||Il a été présenté en compétition au Festival de Cannes.
En quelle année est sorti « Les Visiteurs » ?|1993|1975|2010||Près de 14 millions de spectateurs l’ont vu en France.
En quelle année est sorti « Le Père Noël est une ordure » au cinéma ?|1982|1965|2000||La pièce avait été créée trois ans plus tôt.
En quelle année la France a-t-elle gagné l’Euro de football pour la première fois ?|1984|1960|2005||Michel Platini a marqué neuf buts en cinq matchs.
Combien de médailles a gagnées la France aux Jeux de Paris 2024 ?|64|20|130|médailles|Dont seize en or, son meilleur total depuis 1900.
Combien de points vaut le mot « jeu » au Scrabble français, sans bonus ?|10|3|30|points|J vaut 8 points, E un seul et U un seul.
Combien de zéros a un gogol, le nombre qui a inspiré Google ?|100|10|400|zéros|C’est bien plus que le nombre d’atomes dans l’univers visible.
Combien de faces a un ballon de football classique, blanc et noir ?|32|12|80|faces|Vingt hexagones blancs et douze pentagones noirs.
Combien de temps met la lumière pour aller de la Terre à la Lune, en millisecondes ?|1280|200|5000|ms|Soit un peu plus d’une seconde.
Quel est le record de pattes pour un mille-pattes ?|1306|200|3000|pattes|L’espèce, décrite en 2021 en Australie, est la première à dépasser vraiment mille.
Quelle est la longueur du Nil, environ ?|6650|2000|12000|km|Il se dispute le titre de plus long fleuve du monde avec l’Amazone.
Quelle est l’altitude de la ville de La Paz, en Bolivie, environ ?|3600|1000|6000|m|Les visiteurs y sont souvent essoufflés, car l’air est pauvre en oxygène.
Quelle hauteur fait le viaduc de Millau, au plus haut ?|343|100|700|m|C’est un peu plus que la tour Eiffel.
Combien de marches mènent à la plateforme de la cathédrale de Strasbourg ?|330|100|800|marches|La plateforme se trouve à 66 mètres de haut.
Combien de km² mesure la Corse, environ ?|8700|2000|25000|km²|C’est la quatrième plus grande île de la Méditerranée.
À quelle température l’eau bout-elle au sommet de l’Everest, environ ?|70|40|95|°C|La pression y est trois fois plus faible : impossible d’y faire un bon thé.
Combien de calories contient une banane moyenne, environ ?|100|20|400|kcal|Elle apporte aussi du potassium.
Combien de bourgeons du goût a la langue, en milliers, environ ?|10|1|40|milliers|Ils se renouvellent tous les dix jours environ.
Combien de touches a un clavier d’ordinateur français avec pavé numérique ?|105|60|160|touches|Le clavier américain en a une de moins.
Combien de boules y a-t-il sur une table de billard américain, blanche comprise ?|16|8|30|boules|Sept pleines, sept rayées, la noire et la blanche.
Combien de numéros a une roulette de casino française ?|37|20|60|numéros|De 0 à 36. L’américaine ajoute un double zéro.
Combien de numéros compte la grille principale du Loto français ?|49|20|90|numéros|Il faut en trouver cinq, plus le numéro chance entre 1 et 10.
Combien d’étages compte la tour Montparnasse ?|59|20|100|étages|Son ascenseur rapide montait au 56e en 38 secondes.
Quelle est la longueur de l’avenue des Champs-Élysées ?|1910|500|5000|m|Elle relie la place de la Concorde à l’Arc de triomphe.
Combien d’épisodes compte la série « Friends » ?|236|80|500|épisodes|Elle a duré dix saisons, de 1994 à 2004.
Combien de films compte la saga « Harry Potter » ?|8|3|15|films|Le septième livre a été coupé en deux films.
Combien de temps dure « Le Boléro » de Ravel, environ ?|15|4|60|minutes|Le même rythme de tambour y est répété 169 fois.`,DATES=`Construction de la pyramide de Khéops|-2560
Premiers Jeux olympiques antiques|-776
Assassinat de Jules César|-44
Éruption du Vésuve sur Pompéi|79
Chute de l’Empire romain d’Occident|476
Couronnement impérial de Charlemagne|800
Bataille de Hastings|1066
Début du chantier de Notre-Dame de Paris|1163
Signature de la Magna Carta|1215
Mort de Jeanne d’Arc|1431
Chute de Constantinople|1453
Arrivée de Christophe Colomb en Amérique|1492
Bataille de Marignan|1515
Massacre de la Saint-Barthélemy|1572
Édit de Nantes|1598
Première de « Roméo et Juliette », environ|1595
Arrivée du Mayflower en Amérique|1620
Début du règne de Louis XIV|1643
Grand incendie de Londres|1666
Naissance de Mozart|1756
Indépendance des États-Unis|1776
Premier vol habité en montgolfière|1783
Prise de la Bastille|1789
Sacre de Napoléon|1804
Bataille de Waterloo|1815
Première photographie conservée, environ|1827
Abolition définitive de l’esclavage par la France|1848
Ouverture du canal de Suez|1869
Brevet du téléphone de Graham Bell|1876
Inauguration de la statue de la Liberté|1886
Inauguration de la tour Eiffel|1889
Première projection publique des frères Lumière|1895
Premiers Jeux olympiques modernes|1896
Ouverture du métro de Paris|1900
Premier Tour de France|1903
Naufrage du Titanic|1912
Début de la Première Guerre mondiale|1914
Armistice de la Grande Guerre|1918
Traversée de l’Atlantique par Lindbergh|1927
Première Coupe du monde de football|1930
Premiers congés payés en France|1936
Sortie de « Blanche-Neige » de Disney|1937
Débarquement de Normandie|1944
Invention du bikini|1946
Première ascension de l’Everest|1953
Lancement de Spoutnik|1957
Sortie du premier album d’Astérix|1961
Construction du mur de Berlin|1961
Assassinat de John F. Kennedy|1963
Premiers pas sur la Lune|1969
Mise en vente du premier Rubik’s Cube en Hongrie|1977
Premier vol commercial du Concorde|1976
Abolition de la peine de mort en France|1981
Catastrophe de Tchernobyl|1986
Chute du mur de Berlin|1989
Libération de Nelson Mandela|1990
Ouverture de Disneyland Paris|1992
Ouverture du tunnel sous la Manche|1994
Clonage de la brebis Dolly|1996
Première victoire de la France en Coupe du monde de football|1998
Sortie du premier film « Harry Potter »|2001
Mise en circulation des pièces en euros|2002
Création de Facebook|2004
Mise en ligne de la première vidéo YouTube|2005
Sortie du premier iPhone|2007
Première élection de Barack Obama|2008
Sortie de Minecraft en version complète|2011
Incendie de Notre-Dame de Paris|2019
Jeux olympiques de Paris avec épreuve de breaking|2024
Apparition de l’écriture en Mésopotamie, environ|-3300
Règne de Toutânkhamon, environ|-1330
Fondation légendaire de Rome|-753
Bataille de Marathon|-490
Achèvement du Parthénon, environ|-432
Mort de Socrate|-399
Mort d’Alexandre le Grand|-323
Unification de la Chine par Qin Shi Huang|-221
Hannibal traverse les Alpes|-218
Siège d’Alésia|-52
Mort de Cléopâtre|-30
Grand incendie de Rome sous Néron|64
Inauguration du Colisée|80
Début du mur d’Hadrien|122
Fondation de Constantinople comme capitale|330
Mort d’Attila|453
Fin des travaux de Sainte-Sophie|537
Départ de Mahomet pour Médine|622
Bataille de Poitiers menée par Charles Martel|732
Partage de l’empire de Charlemagne à Verdun|843
Siège de Paris par les Vikings|885
Hugues Capet devient roi des Francs|987
Appel à la première croisade|1095
Début du règne de Saladin en Égypte|1171
Richard Cœur de Lion devient roi|1189
Gengis Khan devient chef de tous les Mongols|1206
Bataille de Bouvines|1214
Départ de Marco Polo pour la Chine|1271
Arrestation des Templiers en France|1307
Arrivée de la peste noire à Marseille|1347
Bataille d’Azincourt|1415
Fin de la guerre de Cent Ans|1453
Impression de la Bible de Gutenberg, environ|1455
Naissance de Léonard de Vinci|1452
Vasco de Gama atteint l’Inde|1498
Michel-Ange termine le « David »|1504
Luther publie ses 95 thèses|1517
Départ de l’expédition de Magellan|1519
Début du chantier de Chambord|1519
Jacques Cartier arrive au Canada|1534
Copernic publie sa théorie du système solaire|1543
Bataille de Lépante|1571
Défaite de l’Invincible Armada|1588
Assassinat d’Henri IV|1610
Galilée observe les lunes de Jupiter|1610
Première représentation du « Cid »|1637
Achèvement du Taj Mahal, environ|1653
Mort de Molière|1673
Newton publie la loi de la gravitation|1687
Mort de Louis XIV|1715
Fondation de Saint-Pétersbourg|1703
Tremblement de terre de Lisbonne|1755
Première version connue du sandwich, environ|1762
James Cook aborde la côte est de l’Australie|1770
Mort de Louis XVI|1793
Découverte de la pierre de Rosette|1799
Bataille d’Austerlitz|1805
Première ligne de train de voyageurs à vapeur, en Angleterre|1825
Champollion déchiffre les hiéroglyphes|1822
Les Trois Glorieuses à Paris|1830
Début du règne de la reine Victoria|1837
Publication des « Trois Mousquetaires »|1844
Première exposition universelle, à Londres|1851
Publication de « Madame Bovary »|1857
Darwin publie « L’Origine des espèces »|1859
Parution des « Misérables »|1862
Début de la guerre de Sécession|1861
Création de la Croix-Rouge|1863
Assassinat d’Abraham Lincoln|1865
Mendeleïev publie son tableau des éléments|1869
Proclamation de la Troisième République|1870
Première exposition des impressionnistes|1874
Première de « Carmen » à Paris|1875
Edison présente son phonographe|1877
Lois de Jules Ferry sur l’école obligatoire|1882
Pasteur vaccine un enfant contre la rage|1885
Première apparition de Sherlock Holmes|1887
Van Gogh peint « La Nuit étoilée »|1889
Ouverture de l’Olympia à Paris|1893
« J’accuse… ! » d’Émile Zola|1898
Premier vol motorisé des frères Wright|1903
Loi de séparation des Églises et de l’État|1905
Séisme et incendie de San Francisco|1906
Traversée de la Manche par Louis Blériot|1909
Vol de « La Joconde » au Louvre|1911
Amundsen atteint le pôle Sud|1911
Révolution russe|1917
Ouverture du tombeau de Toutânkhamon|1922
Premières 24 Heures du Mans|1923
Premiers Jeux olympiques d’hiver, à Chamonix|1924
Première aventure de Tintin|1929
Découverte de la pénicilline|1928
Premier film avec Mickey et du son|1928
Krach de Wall Street|1929
Inauguration de l’Empire State Building|1931
Sortie de « King Kong »|1933
Première édition du Monopoly par Parker|1935
Sortie du film « Autant en emporte le vent »|1939
Appel du 18 juin|1940
Attaque de Pearl Harbor|1941
Publication du « Petit Prince »|1943
Premier vote des Françaises|1945
Création de la Sécurité sociale française|1945
Premier Festival de Cannes|1946
Indépendance de l’Inde|1947
Lancement de la 2 CV au Salon de Paris|1948
Déclaration universelle des droits de l’homme|1948
Naissance du championnat du monde de Formule 1|1950
Couronnement d’Élisabeth II|1953
Ouverture du premier Disneyland, en Californie|1955
Sortie de la Citroën DS|1955
Traité de Rome, début du Marché commun|1957
Naissance de la brique Lego moderne|1958
Naissance de la poupée Barbie|1959
Début de la Cinquième République|1958
Première apparition d’Astérix dans « Pilote »|1959
Lancement du paquebot France|1960
Youri Gagarine dans l’espace|1961
Fin de la guerre d’Algérie|1962
Premier album des Beatles|1963
Première greffe du cœur|1967
Barricades de Mai 68|1968
Festival de Woodstock|1969
Premier numéro de Charlie Hebdo|1970
Mort de Jim Morrison à Paris|1971
Sortie du jeu vidéo Pong|1972
Inauguration de la tour Montparnasse|1973
Victoire d’ABBA à l’Eurovision|1974
Fin de la guerre du Viêt Nam|1975
Sortie des « Dents de la mer »|1975
Fondation d’Apple|1976
Sortie du premier « Star Wars »|1977
Mort d’Elvis Presley|1977
Ouverture du Centre Pompidou|1977
Sortie du Walkman|1979
Sortie du jeu Pac-Man|1980
Premier TGV entre Paris et Lyon|1981
Sortie d’« E.T., l’extra-terrestre »|1982
Première Fête de la musique|1982
Sortie de l’album « Thriller »|1982
Lancement de Canal+|1984
Sortie de Tetris|1984
Sortie de « Super Mario Bros. » au Japon|1985
Découverte de l’épave du Titanic|1985
Accident de la navette Challenger|1986
Ouverture du musée d’Orsay|1986
Sortie du « Grand Bleu »|1988
Inauguration de la pyramide du Louvre|1989
Proposition du Web par Tim Berners-Lee|1989
Lancement du télescope Hubble|1990
Fin de l’Union soviétique|1991
Jeux olympiques d’hiver d’Albertville|1992
Sortie de « Jurassic Park »|1993
Élection de Nelson Mandela à la présidence|1994
Sortie de la première PlayStation au Japon|1994
Première diffusion de « Friends »|1994
Sortie de « Toy Story »|1995
Naissance des Pokémon au Japon|1996
Mort de la princesse Diana|1997
Sortie de « Titanic » aux États-Unis|1997
Fondation de Google|1998
Tempêtes Lothar et Martin en France|1999
Naufrage du pétrolier Erika|1999
Première saison de « Loft Story »|2001
Lancement de Wikipédia|2001
Sortie du « Fabuleux Destin d’Amélie Poulain »|2001
Premier « Star Academy » en France|2001
Dernier vol commercial du Concorde|2003
Canicule historique en France|2003
Ouverture du viaduc de Millau|2004
Coup de tête de Zidane en finale du Mondial|2006
Naissance de Twitter|2006
Interdiction de fumer dans les bars français|2008
Sortie de « Bienvenue chez les Ch’tis »|2008
Mort de Michael Jackson|2009
Sortie du premier « Avatar »|2009
Lancement d’Instagram|2010
Ouverture du Burj Khalifa|2010
Sortie d’« Intouchables »|2011
Première de la série « Game of Thrones »|2011
Curiosity se pose sur Mars|2012
Sortie de « La Reine des neiges »|2013
Loi sur le mariage pour tous en France|2013
Première photo rapprochée de Pluton|2015
Premier envol de Thomas Pesquet vers l’ISS|2016
Sortie de Pokémon Go|2016
Lancement de la Nintendo Switch|2017
Deuxième étoile de l’équipe de France de football|2018
Première image d’un trou noir|2019
Premier confinement en France|2020
Lancement du télescope James-Webb|2021
Finale de Coupe du monde Argentine-France au Qatar|2022
Couronnement de Charles III|2023
Réouverture de Notre-Dame de Paris|2024
Peintures de la grotte de Lascaux, environ|-19000
Invention de la roue, environ|-3500
Achèvement de la tapisserie de Bayeux, environ|1077
Fondation de l’université de la Sorbonne|1257
Début de la guerre de Cent Ans|1337
Naissance de Jeanne d’Arc, environ|1412
Sacre de François Ier|1515
Ordonnance de Villers-Cotterêts sur le français|1539
Le calendrier grégorien remplace le julien|1582
Création de l’Académie française|1635
Ouverture du premier café parisien, le Procope|1686
Publication du premier volume de l’Encyclopédie|1751
Bataille de Trafalgar|1805
Création du baccalauréat|1808
Révolution de Février à Paris|1848
Début des grands travaux d’Haussmann|1853
Ouverture du premier métro du monde, à Londres|1863
Création du Coca-Cola|1886
Fondation de Nintendo|1889
Découverte de la radioactivité par Becquerel|1896
Premier prix Nobel|1901
Einstein publie la relativité restreinte|1905
Bataille de Verdun|1916
Ouverture de la première liaison autoroutière en Italie|1924
Libération de Paris|1944
Première émission du journal télévisé français|1949
Dernière exécution en France|1977
Création du Minitel|1980
Ouverture du premier McDonald’s en Californie|1940
Première de « Plus belle la vie »|2004
Mort de Johnny Hallyday|2017
Passage de la limite à 80 km/h sur les routes secondaires|2018
Lancement de ChatGPT|2022
Lancement de TikTok hors de Chine|2017
Arrivée du premier iPad|2010
Mort d’Élisabeth II|2022
Sortie de « Barbie » au cinéma|2023
Mort de Charles Aznavour|2018`,Q_INTRUS=`Café|Thé
Plage|Piscine
Chat|Tigre
Pizza|Tarte
Avion|Hélicoptère
Guitare|Violon
Boulangerie|Pâtisserie
Noël|Anniversaire
Roi|Président
Médecin|Infirmier
Cinéma|Théâtre
Moto|Vélo
Château|Palais
Vampire|Zombie
Montagne|Colline
Neige|Pluie
Croissant|Brioche
Lunettes|Jumelles
Train|Métro
Fourchette|Cuillère
Loup|Renard
Pirate|Viking
Orange|Citron
Clown|Magicien
Lit|Canapé
Sirène|Dauphin
École|Bureau
Bière|Champagne
Tennis|Badminton
Cuisinier|Serveur
Parapluie|Parasol
Livre|Journal
Fantôme|Ange
Fromage|Yaourt
Ski|Luge
Chaussette|Gant
Mariage|Baptême
Football|Rugby
Volcan|Geyser
Miel|Confiture
Dentiste|Coiffeur
Camping|Hôtel
Sorcière|Fée
Fusée|Satellite
Hamburger|Hot-dog
Lune|Soleil
Bougie|Lampe
Rivière|Lac
Espion|Détective
Poupée|Peluche
Shampoing|Dentifrice
Zoo|Cirque
Chocolat|Caramel
Pomme|Poire
Fraise|Framboise
Banane|Ananas
Pastèque|Melon
Tomate|Poivron
Carotte|Navet
Oignon|Ail
Riz|Semoule
Pâtes|Pommes de terre
Crêpe|Gaufre
Glace|Sorbet
Soupe|Ragoût
Beurre|Margarine
Sel|Poivre
Sucre|Farine
Moutarde|Ketchup
Raclette|Fondue
Kebab|Tacos
Sushi|Nem
Macaron|Madeleine
Bonbon|Chewing-gum
Lait|Eau
Jus d’orange|Limonade
Vin|Cidre
Whisky|Rhum
Pique-nique|Barbecue
Restaurant|Cantine
Apéritif|Dessert
Petit-déjeuner|Goûter
Couteau|Hache
Casserole|Poêle
Four|Micro-ondes
Réfrigérateur|Congélateur
Lave-vaisselle|Lave-linge
Verre|Tasse
Bouteille|Gourde
Balai|Aspirateur
Éponge|Serviette
Savon|Lessive
Brosse à dents|Peigne
Douche|Baignoire
Miroir|Fenêtre
Porte|Portail
Escalier|Ascenseur
Cave|Grenier
Garage|Parking
Balcon|Terrasse
Jardin|Parc
Potager|Verger
Mur|Clôture
Toit|Plafond
Tapis|Moquette
Rideau|Volet
Oreiller|Coussin
Couverture|Couette
Chaise|Tabouret
Table|Bureau
Armoire|Commode
Étagère|Bibliothèque
Horloge|Réveil
Montre|Bracelet
Bague|Collier
Chapeau|Casquette
Bonnet|Cagoule
Écharpe|Cravate
Manteau|Imperméable
Chemise|Tee-shirt
Pantalon|Short
Jupe|Robe
Pyjama|Peignoir
Bottes|Sandales
Baskets|Chaussons
Ceinture|Bretelles
Sac à dos|Valise
Portefeuille|Tirelire
Clé|Cadenas
Téléphone|Ordinateur
Télévision|Radio
Appareil photo|Caméra
Tablette|Console de jeux
Clavier|Souris d’ordinateur
Casque audio|Enceinte
Mail|Lettre
Timbre|Carte postale
Dictionnaire|Encyclopédie
Roman|Bande dessinée
Magazine|Catalogue
Stylo|Crayon
Gomme|Correcteur
Cahier|Agenda
Ciseaux|Cutter
Colle|Scotch
Marteau|Tournevis
Perceuse|Tronçonneuse
Échelle|Escabeau
Pelle|Râteau
Brouette|Chariot
Arrosoir|Tuyau d’arrosage
Rose|Tulipe
Cactus|Palmier
Sapin|Chêne
Forêt|Jungle
Champignon|Trèfle
Herbe|Mousse
Désert|Savane
Grotte|Tunnel
Montagnes russes|Grande roue
Cascade|Fontaine
Océan|Mer
Île|Presqu’île
Orage|Tempête
Grêle|Verglas
Brouillard|Fumée
Arc-en-ciel|Aurore boréale
Printemps|Automne
Été|Vacances
Matin|Soir
Nuit|Éclipse
Étoile filante|Comète
Planète|Étoile
Astronaute|Pilote
Extraterrestre|Robot
Chien|Loup
Lapin|Écureuil
Souris|Hamster
Cheval|Âne
Vache|Mouton
Cochon|Sanglier
Poule|Canard
Coq|Paon
Pigeon|Mouette
Aigle|Vautour
Hibou|Chauve-souris
Perroquet|Pie
Lion|Panthère
Ours|Panda
Éléphant|Rhinocéros
Girafe|Zèbre
Singe|Gorille
Kangourou|Lièvre
Crocodile|Lézard
Serpent|Ver de terre
Grenouille|Crapaud
Tortue|Escargot
Requin|Baleine
Pieuvre|Méduse
Crabe|Homard
Abeille|Guêpe
Papillon|Libellule
Fourmi|Termite
Mouche|Moustique
Araignée|Scorpion
Dragon|Dinosaure
Licorne|Poney
Aquarium|Terrarium
Cirque|Fête foraine
Manège|Autos tamponneuses
Discothèque|Karaoké
Concert|Festival
Opéra|Ballet
Musée|Galerie
Église|Cathédrale
Cimetière|Crypte
Prison|Couvent
Hôpital|Pharmacie
Commissariat|Tribunal
Mairie|Ambassade
Banque|Casino
Supermarché|Marché
Librairie|Papeterie
Gare|Aéroport
Bus|Tramway
Taxi|Ambulance
Camion|Tracteur
Voiture|Camping-car
Trottinette|Skateboard
Bateau|Sous-marin
Voilier|Radeau
Montgolfière|Dirigeable
Parachute|Parapente
Pont|Passerelle
Autoroute|Piste cyclable
Feu rouge|Panneau stop
Essence|Électricité
Policier|Gendarme
Pompier|Secouriste
Facteur|Livreur
Professeur|Entraîneur
Avocat|Juge
Boulanger|Boucher
Fermier|Jardinier
Peintre|Sculpteur
Photographe|Cinéaste
Acteur|Mannequin
Chanteur|Rappeur
Danseur|Patineur
Journaliste|Écrivain
Architecte|Maçon
Plombier|Électricien
Vétérinaire|Chirurgien
Psychologue|Voyant
Bébé|Adolescent
Grand-mère|Tante
Frère|Cousin
Voisin|Colocataire
Ami|Collègue
Reine|Princesse
Chevalier|Mousquetaire
Ninja|Samouraï
Cow-boy|Shérif
Voleur|Pickpocket
Momie|Squelette
Lutin|Nain
Génie|Sorcier
Père Noël|Père Fouettard
Halloween|Carnaval
Réveillon|Soirée pyjama
Cadeau|Surprise
Feu d’artifice|Pétard
Ballon|Bulle de savon
Puzzle|Mots croisés
Échecs|Dames
Poker|Belote
Dé|Toupie
Cache-cache|Chat perché
Corde à sauter|Trampoline
Toboggan|Balançoire
Cerf-volant|Drone
Lego|Pâte à modeler
Marionnette|Déguisement
Piano|Accordéon
Batterie|Tambour
Trompette|Saxophone
Flûte|Harmonica
Micro|Mégaphone
Rock|Jazz
Valse|Tango
Basket|Handball
Volley|Ping-pong
Boxe|Judo
Natation|Plongée
Surf|Planche à voile
Escalade|Randonnée
Golf|Pétanque
Bowling|Billard
Course à pied|Marche
Yoga|Sieste
Médaille|Trophée
Arbitre|Capitaine
Rire|Sourire
Bisou|Câlin
Chatouille|Massage
Larme|Sueur
Rêve|Cauchemar
Secret|Mensonge
Blague|Devinette
Dispute|Débat
Peur|Stress
Amour|Amitié
Jalousie|Colère
Fatigue|Paresse
Chance|Destin
Nez|Oreille
Main|Pied
Coude|Genou
Barbe|Moustache
Cheveux|Sourcils
Tatouage|Cicatrice
Maquillage|Vernis à ongles
Parfum|Déodorant
Coup de soleil|Bronzage
Rhume|Allergie
Piqûre|Vaccin
Pansement|Plâtre
Hoquet|Éternuement
Tour Eiffel|Arc de triomphe
Paris|Londres
Italie|Espagne
Pôle Nord|Sibérie
Pyramide|Temple
Rome antique|Moyen Âge
Diamant|Or
Trésor|Butin
Pièce de monnaie|Billet de banque
Loterie|Tombola
Impôt|Amende
Examen|Entretien d’embauche
Diplôme|Permis de conduire
Récréation|Pause café
Devoirs|Corvée
Embouteillage|File d’attente
Déménagement|Grand ménage
Panne|Accident
Passeport|Carte d’identité
Carte routière|GPS
Souvenir|Photo
Selfie|Autoportrait
Mot de passe|Code secret
Réseau social|Site de rencontre
Série|Film
Dessin animé|Film muet
Superman|Batman
Harry Potter|Merlin
Astérix|Obélix
Blanche-Neige|Cendrillon`,Q_DICO=`Nycthémère|Durée d’un jour et d’une nuit, soit vingt-quatre heures
Zythologie|Étude de la bière et de sa fabrication
Callipyge|Qui a de belles fesses
Coquecigrue|Créature imaginaire et burlesque
Borborygme|Gargouillis du ventre
Vexillologie|Étude des drapeaux
Immarcescible|Qui ne peut pas se faner
Sycophante|Délateur, dans la Grèce antique
Smaragdin|D’un vert émeraude
Pandiculation|Action de s’étirer en bâillant
Sternutation|Le fait d’éternuer
Horripilation|Le fait d’avoir la chair de poule
Tyrosémiophile|Collectionneur d’étiquettes de fromage
Copocléphile|Collectionneur de porte-clés
Glycophile|Collectionneur d’emballages de sucre
Fibulanomiste|Collectionneur de boutons
Conchyliologie|Étude des coquillages
Molinologie|Étude des moulins
Campanologie|Étude des cloches
Rhinotillexomanie|Manie de se mettre les doigts dans le nez
Onychophagie|Habitude de se ronger les ongles
Coulrophobie|Peur des clowns
Triskaïdékaphobie|Peur du nombre treize
Estivation|Engourdissement de certains animaux pendant l’été
Chantepleure|Entonnoir à long tuyau percé de trous
Octothorpe|Le signe #
Esperluette|Le signe &
Philtrum|Petit creux entre le nez et la lèvre supérieure
Lunule|Tache blanche en croissant à la base de l’ongle
Glabelle|Espace situé entre les deux sourcils
Ferret|Petit embout rigide au bout d’un lacet
Muselet|Armature en fil de fer d’un bouchon de champagne
Pétrichor|Odeur de la terre après la pluie
Psithurisme|Bruit du vent dans les feuilles
Phosphène|Tache lumineuse perçue les yeux fermés
Nidoreux|Qui a une odeur d’œuf pourri
Hircin|Qui sent le bouc
Zinzinuler|Chanter, pour une mésange
Blatérer|Crier, pour un chameau
Palinodie|Changement complet d’opinion
Thuriféraire|Porteur d’encensoir, et donc flatteur
Déréliction|Sentiment d’abandon total
Odonyme|Nom d’une rue ou d’une place
Pangramme|Phrase qui contient toutes les lettres de l’alphabet
Hapax|Mot que l’on ne trouve qu’une seule fois
Zain|Se dit d’un cheval sans aucun poil blanc
Pertuisane|Arme ancienne proche de la hallebarde
Abstème|Qui ne boit pas d’alcool
Abscons|Difficile à comprendre
Acrimonie|Mauvaise humeur qui s’exprime par des propos blessants
Alopécie|Chute des cheveux
Amphigouri|Discours embrouillé et incompréhensible
Anosmie|Perte de l’odorat
Aporie|Difficulté logique sans issue
Aptère|Qui n’a pas d’ailes
Atrabilaire|Qui est facilement irritable
Barguigner|Hésiter longtemps avant de se décider
Bathyscaphe|Engin qui explore les grands fonds marins
Bélître|Homme de rien, en vieux français
Bélinographe|Ancien appareil pour envoyer des photos à distance
Billevesée|Parole vide de sens
Bistouille|Café mélangé à de l’alcool, dans le Nord
Bobèche|Petit disque qui recueille la cire d’une bougie
Boustrophédon|Écriture qui change de sens à chaque ligne
Brimborion|Petit objet sans valeur
Cacochyme|De santé fragile, en parlant d’une personne âgée
Calame|Roseau taillé pour écrire
Canthus|Coin de l’œil
Capiteux|Qui monte à la tête, comme un parfum ou un vin
Caquelon|Poêlon dans lequel on prépare la fondue
Carminatif|Qui aide à chasser les gaz de l’intestin
Céladon|Vert pâle tirant sur le bleu
Cérumen|Matière jaune produite dans l’oreille
Chafouin|Qui a un air rusé et sournois
Chryséléphantin|Fait d’or et d’ivoire
Clepsydre|Horloge à eau
Clinomanie|Envie excessive de rester couché
Colophane|Résine que l’on frotte sur l’archet d’un violon
Compendieusement|En peu de mots
Concupiscent|Qui désire vivement les plaisirs
Contrepèterie|Inversion de lettres ou de sons à effet comique
Coruscant|Qui brille d’un vif éclat
Cynorhodon|Fruit de l’églantier
Dactylonomie|Art de compter sur ses doigts
Débonder|Retirer le bouchon d’un tonneau ou d’un évier
Dipsomane|Qui a des crises d’envie irrésistible de boire
Dirimant|Qui annule ou rend impossible
Drosophile|Petite mouche attirée par les fruits
Ecchymose|Bleu sur la peau
Égrotant|Qui est souvent malade
Émonctoire|Organe qui élimine les déchets du corps
Engoulevent|Oiseau nocturne au bec largement fendu
Épectase|Élan de l’âme vers Dieu
Épigastre|Creux de l’estomac
Épistaxis|Saignement de nez
Ergastule|Prison souterraine pour esclaves romains
Escarcelle|Grande bourse portée à la ceinture
Escogriffe|Homme grand et mal bâti
Faconde|Grande facilité à parler
Faquin|Homme méprisable et prétentieux
Fesse-mathieu|Personne très avare
Flavescent|Qui tire sur le jaune
Flagorneur|Flatteur bas et intéressé
Fuligineux|Qui a la couleur de la suie
Galéjade|Histoire exagérée, en Provence
Galimatias|Discours confus
Gargote|Restaurant bon marché où l’on mange mal
Gibbeux|Qui a une bosse
Gnomonique|Art de fabriquer des cadrans solaires
Gougnafier|Personne qui travaille mal ou se conduit mal
Haruspice|Devin romain qui lisait dans les entrailles
Héliotrope|Plante dont la fleur suit le soleil
Hebdomadier|Religieux de service pendant une semaine
Homoncule|Petit être humain fabriqué par un alchimiste
Houppelande|Long manteau ample et ouvert devant
Ichtyologie|Étude des poissons
Impéritie|Manque de capacité dans son métier
Inénarrable|Trop drôle ou étrange pour être raconté
Ipséité|Ce qui fait qu’une personne est elle-même
Jaboter|Bavarder en parlant des oiseaux ou des gens
Jaculatoire|Se dit d’une prière courte et ardente
Janotisme|Construction maladroite qui rend une phrase ridicule
Jocrisse|Benêt qui se laisse mener
Kakémono|Peinture japonaise suspendue verticalement
Kleptomane|Qui vole sans pouvoir se retenir
Lallation|Babillage d’un bébé
Lapalissade|Vérité évidente
Lapidaire|Artisan qui taille les pierres précieuses
Libation|Offrande d’un liquide versé pour un dieu
Lipogramme|Texte écrit en évitant une lettre
Logorrhée|Flot de paroles interminable
Lycanthrope|Homme qui se change en loup
Malandrin|Voleur ou brigand
Maroufler|Coller une toile sur un mur ou un panneau
Mascaron|Tête sculptée qui décore une façade
Matutinal|Qui a lieu le matin
Mirliflore|Jeune élégant très content de lui
Misonéiste|Qui déteste la nouveauté
Myrmécologie|Étude des fourmis
Nasarde|Chiquenaude sur le nez
Nitescence|Lueur ou clarté
Nomophobie|Peur d’être séparé de son téléphone
Nullipare|Qui n’a jamais accouché
Nyctalope|Qui voit bien la nuit
Obombrer|Couvrir d’ombre
Obsidional|Qui concerne le siège d’une ville
Œnophile|Amateur de vin
Oïdium|Maladie de la vigne due à un champignon
Omphalos|Nombril, ou pierre sacrée marquant le centre du monde
Oniromancie|Divination par les rêves
Orpailleur|Chercheur d’or dans les rivières
Panurgisme|Tendance à suivre le groupe sans réfléchir
Paréidolie|Fait de voir un visage dans un nuage ou un objet
Parangon|Modèle parfait
Patibulaire|Qui a une tête à faire peur
Pédiluve|Bain de pieds
Pétaudière|Lieu où règne le désordre
Phasme|Insecte qui ressemble à une brindille
Philtre|Boisson censée rendre amoureux
Phylactère|Bulle où parlent les personnages de bande dessinée
Pléthore|Très grande abondance
Podagre|Qui souffre de la goutte au pied
Pogonophobie|Peur des barbes
Pogonotomie|Action de se raser soi-même
Polatouche|Écureuil volant
Pusillanime|Qui manque de courage
Quérulence|Tendance à se plaindre sans cesse en justice
Quidam|Personne dont on ignore le nom
Remugle|Odeur de renfermé
Ripaille|Repas où l’on mange énormément
Rodomontade|Vantardise ridicule
Rubigineux|Couvert de rouille
Salmigondis|Mélange de choses très diverses
Saturnales|Fêtes romaines où les esclaves prenaient la place des maîtres
Sérendipité|Art de trouver ce que l’on ne cherchait pas
Sigillographie|Étude des sceaux
Sigisbée|Chevalier servant d’une dame mariée, en Italie
Spéculoos|Biscuit belge à la cannelle
Spumeux|Qui est couvert d’écume
Stochastique|Qui dépend du hasard
Strabisme|Défaut de parallélisme des yeux
Stylite|Ermite qui vivait en haut d’une colonne
Sybarite|Personne qui aime le luxe et le confort
Tarabiscoté|Trop compliqué ou trop chargé
Tautogramme|Texte dont tous les mots commencent par la même lettre
Thaumaturge|Qui fait des miracles
Torchère|Grand chandelier sur pied
Trébuchet|Petite balance pour peser l’or, ou machine de siège
Tribologie|Science des frottements et de l’usure
Ubuesque|Absurde et cruel jusqu’au grotesque
Urticant|Qui provoque des démangeaisons
Valétudinaire|De santé toujours fragile
Vésanie|Folie
Vespéral|Qui concerne le soir
Vulpin|Qui se rapporte au renard
Xérophile|Qui aime les milieux secs
Xylophage|Qui mange du bois
Zeugme|Tournure qui relie des mots mal assortis à un même verbe
Zinzolin|D’un violet rougeâtre
Zoïle|Critique méchant et jaloux
Zythum|Bière de l’Égypte antique`,Q_CROQUIS="abeille,ananas,ancre,araignée,arc-en-ciel,arrosoir,aspirateur,avion,baleine,ballon,banane,barbecue,bateau,biberon,bonhomme de neige,bougie,boussole,brosse à dents,cactus,cadenas,camion,canard,carotte,casque,castor,cerf-volant,cerise,chaise,champignon,chapeau,château,chat,chaussette,cheminée,cheval,chouette,ciseaux,citrouille,clé,cloche,clown,coccinelle,cochon,couronne,crabe,crocodile,cœur,dauphin,dentiste,diamant,dinosaure,dragon,échelle,éclair,église,éléphant,épée,escalier,escargot,étoile,extraterrestre,fantôme,fenêtre,feu d’artifice,flamant rose,fleur,forêt,fourchette,fourmi,fraise,frites,fromage,fusée,gâteau,girafe,glace,guitare,hamac,hamburger,hélicoptère,hérisson,horloge,igloo,île,jongleur,journal,kangourou,koala,lampe,lapin,licorne,lion,livre,loup,lunettes,lune,maison,manège,marteau,méduse,micro,momie,montagne,montgolfière,moto,moulin,mouton,nid,ninja,nuage,œuf,ours,palmier,panda,papillon,parachute,parapluie,parasol,peigne,perroquet,phare,piano,pieuvre,pingouin,pirate,piscine,pizza,plage,poisson,pomme,pont,poubelle,princesse,pyramide,raquette,renard,requin,réveil,robot,roi,roue,sandwich,sapin de Noël,scie,serpent,sirène,skateboard,soleil,sorcière,souris,sous-marin,squelette,stylo,sushi,tambour,tasse,téléphone,tente,thermomètre,tigre,toboggan,tortue,tour Eiffel,tracteur,train,trampoline,trompette,vache,valise,vampire,vélo,violon,volcan,voiture,zèbre,aigle,aimant,allumette,ambulance,ampoule,anniversaire,antenne,apiculteur,appareil photo,aquarium,arbre,arc,archer,armoire,armure,artichaut,ascenseur,asperge,assiette,astronaute,aubergine,autobus,autoroute,autruche,avocat,bague,baignoire,balai,balançoire,balcon,balle de tennis,bandeau,banc,banque,barbe,barrage,basket,batterie,béquille,berceau,bébé,bibliothèque,bijou,billard,blaireau,bol,bombe,bonnet,botte,bouche,bouclier,boulanger,bouquet,bouteille,bouton,bowling,bracelet,bretelles,brique,brocoli,brouette,bulle,cabane,cadeau,café,cage,cahier,caisse,calculatrice,calendrier,caméra,caméléon,camping,canapé,canne à pêche,canoë,caravane,carte au trésor,cascade,casserole,cathédrale,ceinture,centaure,cerf,cerveau,chameau,chandelier,chanteur,chariot,charrue,chauve-souris,chemise,chenille,chevalier,chien,cible,cigogne,cirque,citron,clavier,clou,coffre-fort,colibri,collier,colombe,comète,compas,concombre,coq,coquillage,corbeau,corde à sauter,cor de chasse,cornichon,costume,coude,coussin,couteau,cow-boy,crayon,crêpe,croissant,croix,cuillère,cuisinier,cube,cupcake,cycliste,cygne,danseuse,dé,dent,désert,détective,diable,dindon,diplôme,domino,donut,douche,drapeau,dromadaire,drone,écharpe,échiquier,école,écureuil,élastique,électricité,engrenage,enveloppe,épouvantail,éponge,escalade,escrime,espion,esquimau,éventail,extincteur,facteur,fauteuil,fée,fer à cheval,fer à repasser,ferme,feu de camp,feu rouge,feuille,flèche,flocon,flûte,football,fossile,foudre,four,funambule,gant,garage,gare,génie,genou,geyser,gilet,gladiateur,glaçon,globe terrestre,golf,gomme,gorille,goutte,grenouille,griffe,grille-pain,grotte,grue,guépard,guêpe,guirlande,hache,haltère,hameçon,haricot,harpe,hibou,hippocampe,hippopotame,homard,hot-dog,hôpital,huître,iceberg,iguane,immeuble,imprimante,insecte,invitation,jardin,jet d’eau,jonquille,judoka,jumelles,jungle,jupe,jus d’orange,kayak,ketchup,labyrinthe,lac,laisse,lama,lance-pierre,langue,lanterne,larme,lasso,lézard,libellule,ligne d’arrivée,lit,loupe,luge,lustre,lutin,machine à laver,magicien,maillot de bain,maïs,main,mammouth,marche,mariage,marin,marionnette,marmite,masque,matelas,médaille,mégaphone,melon,menottes,métro,microscope,miel,minotaure,miroir,moineau,montagnes russes,montre,morse,mouche,moufle,moustache,moustique,mur,muscle,musée,natation,navette spatiale,neige,nénuphar,nez,nœud papillon,noix de coco,nuit,œil,oignon,oiseau,olive,oreille,oreiller,orgue,os,otarie,ouragan,oursin,paille,pain,palette de peinture,panier,panneau,pantalon,paon,papier toilette,paquebot,parapente,parfum,passeport,pastèque,patinage,patte,peinture,pélican,pelle,pelote de laine,pendule,perle,phoque,photo,pied,pilote,piment,pinceau,pique-nique,plante,planète,plongeoir,plongeur,pluie,plume,poire,pop-corn,porte,portefeuille,poule,poulet rôti,poupée,poussette,poussin,prison,professeur,puits,puzzle,pyjama,quille,radeau,radio,radis,raie,raisin,rameur,rat,rayon laser,réfrigérateur,reine,ressort,rhinocéros,rideau,robinet,rocher,rose,ruche,sablier,sac à dos,salade,sanglier,sapeur-pompier,saucisse,saumon,savon,saxophone,scarabée,scorpion,seau,sel,selle,serrure,sifflet,singe,ski,smartphone,soucoupe volante,spaghettis,sphinx,stade,statue de la Liberté,steak,stéthoscope,sucette,sumo,surf,tableau,table,taille-crayon,talon aiguille,tapis volant,taureau,taxi,télescope,télévision,tempête,théière,ticket,timbre,tire-bouchon,tiroir,toit,tomate,tondeuse,tonneau,tornade,totem,toucan,tour de Pise,tournesol,tournevis,traîneau,trèfle,trésor,triangle,tricycle,trident,tronçonneuse,trophée,trottinette,tunnel,tuyau d’arrosage,usine,vaisselle,vague,vautour,ventilateur,ver de terre,verre,veste,viking,village,visage,voilier,xylophone,yaourt,yéti,yo-yo,zombie,dormir,pleurer,nager,éternuer,pêcher,danser,cuisiner,téléphoner,tomber,courir,le Petit Chaperon rouge,les Trois Petits Cochons,la Joconde,cheval de Troie,avoir la tête dans les nuages,poser un lapin,cadran solaire,boule à neige,boîte aux lettres,boule de cristal,barbe à papa,bouée,arrêt de bus,passage piéton,rond-point,station-service,château de sable,saut à l’élastique,lancer de javelot,course en sac,tir à la corde,chaise à bascule,fermeture éclair,poupée russe,machine à café,baguette magique,chapeau de paille,chat noir,poisson rouge,pomme de pin".split(","),SON=(()=>{var _a;const a=new Audio;a.preload="auto",a.volume=(_a=ld("bt-vol"))!=null?_a:.8;let url="",veut=!1,bloque=!1;const MUET="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";document.addEventListener("pointerdown",function f(){document.removeEventListener("pointerdown",f,!0),url||(a.src=MUET,a.play().catch(()=>{}))},!0);const jouer=()=>a.play().then(()=>{bloque&&(bloque=!1,APP.render())}).catch(e=>{e.name==="NotAllowedError"&&veut&&(bloque=!0,APP.render())});return{get bloque(){return bloque},get volume(){return a.volume},regler(u,on){u&&u!==url&&(url=u,a.src=u,a.load(),veut=!1),on!==veut&&(veut=on,on?jouer():a.pause())},stop(){url&&(a.pause(),url="",veut=!1,bloque=!1)},debloquer(){bloque=!1,jouer()},vol(x){a.volume=x,sv("bt-vol",x)}}})(),DZ=(()=>{let n=0;const appel=q=>new Promise(res=>{const cb="dz"+ ++n+rid(4),e=document.createElement("script"),fin=r=>{clearTimeout(t),window[cb]=()=>{},e.remove(),res(r)},t=setTimeout(()=>fin(null),8e3);window[cb]=r=>fin(r&&!r.error&&Array.isArray(r.data)?r.data:null),e.onerror=()=>fin(null),e.src="https://api.deezer.com/search?limit=15&output=jsonp&callback="+cb+"&q="+encodeURIComponent(q),document.head.appendChild(e)}),ok=u=>typeof u=="string"&&/^https:\/\/[a-z0-9.-]+\.(dzcdn\.net|deezer\.com)\//.test(u)?u:"",bof=x=>/\b(live|alive|remix|mix|acoustic|acoustique|instrumental|reprise|demo)\b/i.test(x.title),choisir=(L,t,ar)=>{const T=BT.norm(t),A=BT.norm(ar).split(" ")[0],c=(L||[]).filter(x=>ok(x.preview)&&!/karaok|tribute|made famous|originally|cover|8.?bit|lullab|lo-?fi|nightcore|sped up|music box|ringtone/i.test(x.title+" "+x.artist.name+" "+(x.album&&x.album.title))),s=x=>{const xt=BT.norm(x.title_short||x.title),xa=BT.norm(x.artist.name);return(xt===T?4:xt.startsWith(T+" ")||T.length>7&&xt.includes(T)||T.startsWith(xt+" ")&&xt.length>3?2:-9)+(xa===BT.norm(ar)?3:xa.includes(A)||BT.norm(x.title).includes(A)?1:-9)-(bof(x)?4:0)},b=c.map(x=>[s(x),x]).sort((p,q)=>q[0]-p[0])[0];return b&&b[0]>0?b[1]:null};return{ok,async chercher(t,ar){let L=await appel(`artist:"${ar}" track:"${t}"`),x=choisir(L,t,ar);if(!x||bof(x)){const M=await appel(ar+" "+t);if(!L&&!M)return{panne:!0};x=choisir([...L||[],...M||[]],t,ar)}return x?{url:x.preview,img:ok(x.album&&x.album.cover_medium),lien:/^https:\/\/www\.deezer\.com\//.test(x.link)?x.link:"https://www.deezer.com/"}:null}}})(),maj1=s=>s[0].toUpperCase()+s.slice(1),BT={norm:s=>String(s).toLowerCase().replace(/œ/g,"oe").replace(/\([^)]*\)/g," ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," et ").replace(/[^a-z0-9]+/g," ").trim(),pareil(a,b){const f=s=>BT.norm(s).replace(/^(le|la|les|l|the|un|une|a) /,"").replace(/ /g,""),x=f(a),y=f(b);if(!x||!y)return!1;if(x===y||x.length>=5&&x.length>=y.length*.6&&y.includes(x)||y.length>=4&&x.includes(y)&&x.length<=y.length*1.6)return!0;if(Math.abs(x.length-y.length)>2)return!1;let d=Array.from({length:y.length+1},(_,i)=>i);for(let i=1;i<=x.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=y.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(x[i-1]!==y[j-1])),p=t}}return d[y.length]<=(y.length<5?0:y.length<9?1:2)},liste(k){const T=TITRES[k];return T.l.split(`
`).map(l=>{const[a,b,c]=l.split("|");return T.film?{t:a,ar:"",qt:c,qa:b}:{t:a,ar:b,qt:c||a,qa:b}})},cle:x=>x.k+"|"+x.qa+"|"+x.qt};JEUX.blindtest={n:"Blind test",qui:"Dès 1 joueur · 5 à 15 min",min:1,solo:!0,tous:"ecoute",d:"Reconnais le morceau avant les autres.",regles:"Un extrait démarre sur tous les écrans. Trouve le titre avant les autres : 100 points pour la bonne réponse, et jusqu’à 100 de plus pour la vitesse.",opts:{theme:"tout",n:10,mode:"choix",son:"tous"},champs:(o,h)=>champ("theme","Thème",o.theme,[["tout","Tout mélangé"],...Object.entries(TITRES).map(([k,t])=>[k,t.n])],h)+champ("n","Morceaux",o.n,[[5,"5"],[10,"10"],[15,"15"],[20,"20"]],h)+champ("mode","Réponses",o.mode,[["choix","Quatre propositions"],["libre","À taper au clavier"]],h)+(S.view.tele?"":champ("son","Le son sort",o.son,[["tous","Sur tous les écrans"],["hote","Seulement chez l’hôte"]],h)),start(h,o){const themes=TITRES[o.theme]?[o.theme]:Object.keys(TITRES),vus=ld("bt-vus")||[],T=themes.flatMap(k=>BT.liste(k).map(x=>Object.assign(x,{k}))),rang=x=>vus.indexOf(BT.cle(x)),vieux=T.filter(x=>rang(x)>=0).sort((a,b)=>rang(a)-rang(b)),L=[...shuffle(T.filter(x=>rang(x)<0)),...shuffle(vieux.slice(0,o.n+5)),...vieux.slice(o.n+5)];h.g={L,n:Math.min(o.n,L.length),i:0,mode:o.mode,son:o.son,panne:0,id:rid(6)},phase("prepa"),this.charger(h)},async charger(h){const g=h.g;if(!(g.cherche||g.suite)){for(g.cherche=!0;H===h&&h.g===g&&g.L.length;){const x=g.L.shift(),r=await DZ.chercher(x.qt,x.qa);if(r&&r.panne){if(++g.panne>=3)break;continue}if(r){g.panne=0;const F=BT.liste(x.k).filter(y=>y.t!==x.t&&(x.ar?y.ar!==x.ar:!0)),noms=new Set([x.ar||x.t]),faux=[];for(const y of shuffle(F)){if(faux.length>2)break;const q=y.ar||y.t;noms.has(q)||(noms.add(q),faux.push(y))}g.suite=Object.assign(r,{t:x.t,ar:x.ar,k:x.k,c:BT.cle(x),choix:shuffle([x,...faux]).map(y=>[y.t,y.ar])});break}}g.cherche=!1,!(H!==h||h.g!==g)&&(g.suite||(g.vide=!0),g.ph==="prepa"&&(this.tour(h),push()))}},tour(h){const g=h.g;if(g.i>=g.n)return phase("fin");if(!g.suite){if(g.vide)return g.erreur=g.i===0,phase("fin");phase("prepa"),this.charger(h);return}g.m=g.suite,g.suite=null,g.i++;{const c=g.m.c,V=(ld("bt-vus")||[]).filter(x=>x!==c);V.push(c),sv("bt-vus",V.slice(-2e3))}g.rep={},phase("pret",3e3),g.i<g.n&&this.charger(h)},next(h){const g=h.g;if(g.ph==="pret")phase("ecoute",g.mode==="libre"?28e3:2e4);else if(g.ph==="ecoute"){for(const id in g.rep)points(hj(id),g.rep[id].pts);phase("reveal",8e3)}else g.ph==="reveal"&&this.tour(h)},pret(h,id){const g=h.g,r=g.rep&&g.rep[id];return g.ph!=="ecoute"||!!r&&(g.mode==="choix"||r.t&&(r.a||!g.m.ar))},act(h,p,a){const g=h.g;if(a.t!=="rep"||g.ph!=="ecoute")return!1;const vite=Math.round(Math.max(0,(g.end-Date.now())/g.dur)*10)*10;if(g.mode==="choix"){if(g.rep[p.id]||!g.m.choix[+a.v])return!1;const bon=g.m.choix[+a.v][0]===g.m.t;g.rep[p.id]={v:+a.v,t:bon,pts:bon?100+vite:0};return}const r=g.rep[p.id]=g.rep[p.id]||{t:!1,a:!1,pts:0,n:0},x=String(a.v||"").slice(0,80);r.n++,r.dit=x;const ta=!r.t&&BT.pareil(x,g.m.t),aa=!r.a&&g.m.ar&&g.m.ar.split(/ & | et | and /).concat(g.m.ar).some(y=>BT.pareil(x,y)),deux=!ta&&!aa&&g.m.ar&&(BT.norm(x).includes(BT.norm(g.m.t))||BT.norm(x).includes(BT.norm(g.m.ar))),nt=ta||deux&&!r.t&&BT.norm(x).includes(BT.norm(g.m.t)),na=aa||deux&&!r.a&&BT.norm(x).includes(BT.norm(g.m.ar));nt&&(r.t=!0,r.pts+=100+vite),na&&(r.a=!0,r.pts+=50),r.rate=!nt&&!na},bot(h){const g=h.g;return g.ph!=="ecoute"?null:g.mode==="choix"?{t:"rep",v:Math.random()<.45?g.m.choix.findIndex(c=>c[0]===g.m.t):ri(4)}:Math.random()<.2?{t:"rep",v:g.m.t}:null},view(h,pid){const g=h.g,m=g.m,o={i:g.i,n:g.n,mode:g.mode};if(g.ph==="fin")return o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0])),o.erreur=!!g.erreur,o;if(g.ph==="prepa"||(o.son=h.tele?pid===h.hostId:g.son==="tous"||pid===h.hostId,o.son&&(o.url=m.url),g.ph==="pret"))return o;o.film=TITRES[m.k].film,g.mode==="choix"&&(o.choix=m.choix);const r=g.rep[pid];return r&&(o.ma={v:r.v,t:g.mode==="libre"||g.ph==="reveal"?r.t:void 0,a:r.a,rate:r.rate,dit:r.dit,pts:g.ph==="reveal"?r.pts:void 0}),o.ok=Object.keys(g.rep).filter(id=>this.pret(h,id)),g.ph==="reveal"&&Object.assign(o,{t:m.t,ar:m.ar,img:m.img,lien:m.lien,ok:[],gain:Object.fromEntries(h.players.filter(p=>g.rep[p.id]&&g.rep[p.id].pts).map(p=>[p.id,g.rep[p.id].pts]))}),o},son(v){const g=v&&v.phase==="jeu"&&v.jeu==="blindtest"?v.g:null;MUSIC.hold(!!g&&g.ph!=="fin"),g&&g.url&&DZ.ok(g.url)?SON.regler(g.url,g.ph==="ecoute"||g.ph==="reveal"):SON.stop()},render(v){const g=v.g,rv=g.ph==="reveal",titre=`Morceau ${g.i}`;if(g.ph==="fin"&&g.erreur)return`<div class="plateau"><div class="jeuz"><h1>La musique ne répond pas</h1><p>Impossible de charger les extraits depuis Deezer. Vérifie la connexion de l’hôte, ou un bloqueur de publicité qui arrêterait deezer.com.</p><div class="row fin">${hote("again","Réessayer")}${hote("lobby","Choisir un autre jeu","btn b2")}</div></div></div>`;if(g.ph==="fin"){let rec="";if(v.players.length===1){const b=ld("bt-best")||{},k=g.n+g.mode,s=g.scores[v.moi];(!b[k]||s>b[k])&&(b[k]=s,sv("bt-best",b)),rec=`<section class="pan"><h3>Ton record</h3><p class="gros">${b[k]}</p><p>sur ${g.n} morceaux</p></section>`}return finPartie(v,rec)}if(g.ph==="prepa")return plateau("Blind test",'<h1 class="q">On cherche le bon disque…</h1>'+disque(!1));const son=SON.bloque&&g.son?'<button class="btn" data-a="son">Activer le son</button>':"",vol=`<p class="pied">${g.son?`<label class="volume">Volume <input type="range" id="btvol" min="0" max="1" step="0.05" value="${SON.volume}"></label>`:S.view.tele?"Le son sort de la télé.":"Le son sort chez l’hôte."} <span>Extraits fournis par Deezer</span></p>`;if(g.ph==="pret")return plateau(titre,`<h1 class="q">Tends l’oreille…</h1>${disque(!1)}${son}${vol}`);let c="";return rv?c=`<div class="pochette">${DZ.ok(g.img)?`<img src="${esc(g.img)}" alt="" width="180" height="180">`:""}<div><h1>${esc(g.t)}</h1>${g.ar?`<p>${esc(g.ar)}</p>`:""}${/^https:\/\/www\.deezer\.com\//.test(g.lien)?`<a href="${esc(g.lien)}" target="_blank" rel="noopener">Écouter sur Deezer</a>`:""}</div></div>`:c=`<h1 class="q">${g.film?g.film[1]:g.mode==="libre"?"Quel est ce titre, et par qui ?":"Quel est ce titre ?"}</h1>${disque(!0)}`,g.mode==="choix"?c+=reponses(g.choix.map(([t,a])=>({t,s:a})),{ma:g.ma?g.ma.v:null,bon:rv?g.choix.findIndex(x=>x[0]===g.t):null,fige:!!g.ma}):rv||(c+=saisie("btin",g.film?maj1(g.film[0]):"Titre ou artiste",80)+`<p class="trouve" role="status"><span class="${g.ma&&g.ma.t?"ok":""}">${g.film?maj1(g.film[0]):"Titre"}</span>${g.film?"":`<span class="${g.ma&&g.ma.a?"ok":""}">Artiste</span>`}${g.ma&&g.ma.rate?`<em>« ${esc(g.ma.dit)} » ? Non.</em>`:""}</p>`),rv&&(c+=verdict(g.ma&&g.ma.pts?"Bien entendu !":g.ma?"Fausse note…":"Trop tard !",g.ma&&g.ma.pts,hote("next",g.i<g.n?"Morceau suivant":"Voir les résultats"))),plateau(titre,c+son+vol,{ok:g.ok,gain:g.gain})}};const SIGNES=['<circle cx="100" cy="100" r="46"/><path d="M92 38L100 2 108 38zM136 52L161 25 148 60zM162 92L198 100 162 108zM148 140L175 161 140 148zM108 162L100 198 92 162zM64 148L39 175 52 140zM38 108L2 100 38 92zM52 60L25 39 60 52z"/>','<path d="M120 0L40 112H92L70 200 164 80H108Z"/>','<path d="M100 4L126 72 198 76 142 122 161 192 100 152 39 192 58 122 2 76 74 72Z"/>','<path d="M130 10A92 92 0 1 0 190 140 78 78 0 0 1 130 10Z"/>'].map(s=>`<svg class="signe" viewBox="0 0 200 200" aria-hidden="true">${s}</svg>`),reponses=(L,o)=>`<div class="reps ${o.bon!=null?"fini":""}">${L.map((x,i)=>`<button data-a="rep" data-v="${i}" ${o.bon!=null||o.fige?"disabled":""} class="${o.bon===i?"bon":""} ${o.ma===i?"on":""}" aria-pressed="${o.ma===i}">${SIGNES[i%4]}<span>${esc(x.t)}${x.s?`<small>${esc(x.s)}</small>`:""}</span>${x.qui?`<span class="qui">${x.qui.map(p=>pav(p,30)).join("")}</span>`:""}</button>`).join("")}</div>`,saisie=(id,ph,max,btn="Valider")=>`<form class="saisie" data-f="rep"><input id="${id}" maxlength="${max}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ph}" aria-label="${ph}"><button class="btn">${btn}</button></form>`,disque=on=>`<div class="disque ${on?"on":""}" aria-hidden="true"><svg viewBox="0 0 200 200"><g ${on?`style="${lag(4)}"`:""} class="tourne"><circle cx="100" cy="100" r="98" fill="#1c1b22"/>${[84,68,52].map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="#4a4a55" stroke-width="2"/>`).join("")}<circle cx="100" cy="100" r="36" fill="#e4472b"/><path d="M100 64A36 36 0 0 1 136 100H100Z" fill="#f2b49c"/><circle cx="100" cy="100" r="6" fill="#f2e6cd"/></g></svg></div>`;(()=>{const lire=l=>{const[q,...r]=l.split("|");return{q,r}},dire=(q,n)=>q.replace(/\{de\}/g,de(n)).replace(/\{n\}/g,n);JEUX.connais={n:"Tu me connais ?",qui:"Dès 2 joueurs · 10 min",min:2,tous:"question",d:"L’un répond en secret, les autres devinent.",regles:"Chacun passe à son tour sur la sellette et répond en secret à une question sur lui. Les autres devinent sa réponse : 100 points s’ils tombent juste, et 50 pour lui à chaque ami qui le connaît bien.",opts:{tours:2,temps:45},champs:(o,h)=>champ("tours","Passages par joueur",o.tours,[[1,"1"],[2,"2"],[3,"3"],[5,"5"]],h)+champ("temps","Temps par question",o.temps,[[20,"20 secondes"],[45,"45 secondes"],[90,"1 min 30"]],h),start(h,o){const J=joueurs(h).map(p=>p.id),file=[];for(let i=0;i<o.tours;i++)file.push(...shuffle(J.slice()));for(let i=1;i<file.length;i++)file[i]===file[i-1]&&i+1<file.length&&([file[i],file[i+1]]=[file[i+1],file[i]]);const L=Q_CONNAIS.split(`
`),Q=VUS.trier("connais",L.map((_,i)=>i),i=>L[i]);h.g={file,Q,i:-1,duo:{},temps:o.temps},this.tour(h)},vu:g=>[["connais",Q_CONNAIS.split(`
`)[g.q]]],tour(h){const g=h.g;do g.i++;while(g.i<g.file.length&&!(hj(g.file[g.i])&&online(g.file[g.i])));if(g.i>=g.file.length)return phase("fin");g.q=g.Q[g.i%g.Q.length],g.rep={},phase("question",g.temps*1e3)},next(h){const g=h.g;if(g.ph==="question"){const s=g.file[g.i],vrai=g.rep[s];if(g.gain={},vrai!=null&&hj(s)){for(const p of h.players)if(p.id!==s&&g.rep[p.id]!=null){const k=[p.id,s].sort().join("+"),d=g.duo[k]=g.duo[k]||[0,0];d[1]++,g.rep[p.id]===vrai&&(d[0]++,points(p,100),points(hj(s),50),g.gain[p.id]=100,g.gain[s]=(g.gain[s]||0)+50)}}phase("reveal",12e3)}else g.ph==="reveal"&&this.tour(h)},pret:(h,id)=>h.g.ph!=="question"||h.g.rep[id]!=null,act(h,p,a){const g=h.g,v=+a.v;if(a.t!=="rep"||g.ph!=="question"||!(v>=0&&v<4))return!1;g.rep[p.id]=v},bot:()=>({t:"rep",v:ri(4)}),view(h,pid){var _a;const g=h.g,o={i:g.i+1,n:g.file.length};return g.ph==="fin"?(o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0])),o.duos=Object.entries(g.duo).map(([k,[a,b]])=>({k:k.split("+"),a,b})).filter(d=>d.k.every(x=>hj(x))).sort((x,y)=>y.a/y.b-x.a/x.b||y.a-x.a),o):(Object.assign(o,{s:g.file[g.i],q:g.q,ma:(_a=g.rep[pid])!=null?_a:null,ok:Object.keys(g.rep)}),g.ph==="reveal"&&(o.rep=g.rep,o.gain=g.gain),o)},render(v){const g=v.g;if(g.ph==="fin"){const b=g.duos[0];return finPartie(v,b&&b.a?`<section class="pan duo"><h3>${g.duos.length>1?"Le duo le plus complice":"Votre complicité"}</h3><div class="deux">${pav(jp(b.k[0]),92)}${pav(jp(b.k[1]),92)}</div><p class="gros">${esc(jp(b.k[0]).name)} et ${esc(jp(b.k[1]).name)}</p><p>${b.a} bonne${b.a>1?"s":""} réponse${b.a>1?"s":""} sur ${b.b}</p></section>`:"")}const c=lire(Q_CONNAIS.split(`
`)[g.q]),s=jp(g.s),toi=g.s===v.moi,rv=g.ph==="reveal",vrai=rv?g.rep[g.s]:null;return plateau(`Question ${g.i}`,`<div class="sellette">${pav(s,96)}<p>${toi?"À toi ! Réponds sincèrement, les autres vont deviner.":`${esc(s.name)} répond en secret. ${v.ecran?"À vous":"À toi"} de deviner.`}</p></div>
     <h1 class="q">${esc(dire(c.q,s.name))}</h1>
     ${reponses(c.r.map((t,i)=>({t,qui:rv?v.players.filter(p=>p.id!==g.s&&g.rep[p.id]===i):null})),{ma:g.ma,bon:rv?vrai!=null?vrai:-1:null})}
     ${rv?verdict(vrai==null?`${esc(s.name)} n’a pas répondu à temps, la question ne compte pas.`:toi?g.gain[v.moi]?"On te connaît bien.":"Personne n’a trouvé. Quel mystère !":g.gain[v.moi]?"Rien ne t’échappe.":"Raté ! Il faut vous revoir plus souvent.",g.gain[v.moi],hote("next","Suivant")):`<p class="aide">${g.ma!=null?"C’est noté. Tu peux encore changer.":"&nbsp;"}</p>`}`,{ok:g.ok,gain:rv?g.gain:null,actif:g.s})}},JEUX.quidenous={n:"Qui de nous ?",qui:"Dès 3 joueurs · 10 min",min:3,tous:"question",d:"Tout le monde vote, et il faut assumer.",regles:"Une question, et chacun désigne en secret un joueur (toi compris). Ceux qui ont voté comme la majorité gagnent 100 points. À la fin, chacun repart avec ses titres de gloire.",opts:{n:10,qui:"oui"},champs:(o,h)=>champ("n","Questions",o.n,[[6,"6"],[10,"10"],[15,"15"],[20,"20"]],h)+champ("qui","Montrer qui a voté pour qui",o.qui,[["oui","Oui"],["non","Non, garder le secret"]],h),start(h,o){const L=Q_QUI.split(`
`);h.g={Q:VUS.trier("qui",L.map((_,i)=>i),i=>L[i]).slice(0,o.n),i:-1,montre:o.qui==="oui",titres:{}},this.tour(h)},vu:g=>[["qui",Q_QUI.split(`
`)[g.q]]],tour(h){const g=h.g;if(++g.i>=g.Q.length)return phase("fin");g.rep={},phase("question",4e4)},next(h){const g=h.g;if(g.ph==="question"){const c={};Object.values(g.rep).forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(0,...Object.values(c));g.c=c,g.elus=m>=2?Object.keys(c).filter(k=>c[k]===m):[],g.gain=Object.keys(g.rep).filter(p=>g.elus.includes(g.rep[p])),g.gain.forEach(p=>points(hj(p),100)),g.elus.length===1&&(g.titres[g.elus[0]]=g.titres[g.elus[0]]||[]).push(g.Q[g.i]),phase("reveal",12e3)}else g.ph==="reveal"&&this.tour(h)},pret:(h,id)=>h.g.ph!=="question"||!!h.g.rep[id],act(h,p,a){const g=h.g;if(a.t!=="rep"||g.ph!=="question"||!hj(a.v))return!1;g.rep[p.id]=a.v},bot:h=>({t:"rep",v:rnd(h.players).id}),view(h,pid){const g=h.g,o={i:g.i+1,n:g.Q.length};return g.ph==="fin"?(o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0])),o.titres=g.titres,o):(Object.assign(o,{q:g.Q[g.i],ma:g.rep[pid]||null,ok:Object.keys(g.rep)}),g.ph==="reveal"&&(o.c=g.c,o.elus=g.elus,o.gagne=g.gain.includes(pid),o.gain=Object.fromEntries(g.gain.map(p=>[p,100])),g.montre&&(o.rep=g.rep)),o)},render(v){const g=v.g,Q=Q_QUI.split(`
`),rv=g.ph==="reveal";if(g.ph==="fin"){const T=Object.entries(g.titres).filter(([k])=>v.players.some(p=>p.id===k));return finPartie(v,T.length?`<section class="pan"><h3>Titres de gloire</h3><ul class="titres">${T.map(([k,q])=>`<li>${pav(jp(k),40)}<span><b>${esc(jp(k).name)}</b>${q.map(i=>`<small>${esc(Q[i].replace(/ \?$/,""))}</small>`).join("")}</span></li>`).join("")}</ul></section>`:"")}const E=rv?g.elus:[];return plateau(`Question ${g.i}`,`<h1 class="q"><small>Qui de nous</small> ${esc(Q[g.q])}</h1>
     <div class="gens ${rv?"fini":""}">${v.players.map(p=>{const n=rv&&g.c[p.id]||0,par=rv&&g.rep?v.players.filter(q=>g.rep[q.id]===p.id):[];return`<button ${rv?"disabled":""} data-a="rep" data-v="${esc(p.id)}" class="${E.includes(p.id)?"bon":""} ${g.ma===p.id?"on":""}" aria-pressed="${g.ma===p.id}">${pav(p,72)}<b>${esc(p.name)}</b>${rv?`<span class="nv">${n?n+" voix":"–"}</span><span class="qui">${par.map(q=>pav(q,26)).join("")}</span>`:""}</button>`}).join("")}</div>
     ${rv?verdict(E.length===1?E[0]===v.moi?"C’est toi, à la majorité !":`C’est ${esc(jp(E[0]).name)}, à la majorité.`:E.length?"Égalité : le débat est ouvert.":"Aucune majorité, chacun son avis.",g.gagne?100:0,hote("next","Suivant")):`<p class="aide">${g.ma?"C’est noté. Tu peux encore changer.":"&nbsp;"}</p>`}`,{ok:g.ok,gain:rv?g.gain:null})}}})();const DATER=DATES.split(`
`).map(l=>{const[t,a]=l.split("|");return{t,a:+a}}),enAnnee=a=>a<0?`${-a} av. J.-C.`:String(a);JEUX.quiz={n:"Le grand quiz",qui:"Dès 1 joueur · 5 à 15 min",min:1,solo:!0,tous:"question",d:"Quatre types de manches, un final qui compte double.",regles:"Culture générale en rafale : quatre réponses, vrai ou faux éclair, estimation au plus près et événements à remettre dans l’ordre. Les rapides marquent plus, et la dernière question compte double.",opts:{n:12,niveau:"mix"},champs:(o,h)=>champ("n","Questions",o.n,[[8,"8, format court"],[12,"12"],[20,"20, grande soirée"]],h)+champ("niveau","Manches",o.niveau,[["mix","Toutes les manches"],["choix","Seulement quatre réponses"],["eclair","Seulement vrai ou faux"]],h),start(h,o){const tirer=(k,B,n)=>VUS.trier(k,B.split(`
`).map(l=>l.split("|")),l=>l[0]).slice(0,n),themes=n=>{const T2=Object.entries(QZ_THEMES).flatMap(([k,l])=>l.split(`
`).map(x=>[k,x.split("|")])),L=VUS.trier("choix",T2,x=>x[1][0]),c={},R=[];for(;R.length<n;){const P2=L.slice(0,60),m=Math.min(...P2.map(x2=>c[x2[0]]||0)),x=P2.find(y=>(c[y[0]]||0)===m);c[x[0]]=m+1,L.splice(L.indexOf(x),1),R.push(x[1])}return R},D=VUS.trier("dates",DATER,x=>x.t),trois=()=>{const E=[];for(let i=0;i<D.length&&E.length<3;)E.every(y=>Math.abs(D[i].a-y.a)>=12)?E.push(D.splice(i,1)[0]):i++;return shuffle(E)},T=[];for(let i=0;i<o.n;i++)T.push(o.niveau!=="mix"?o.niveau:i===o.n-1?"choix":["choix","choix","eclair","estime","choix","ordre","eclair"][i%7]);const nb=t=>T.filter(x=>x===t).length,P={choix:themes(nb("choix")),eclair:tirer("eclair",QZ_ECLAIR,nb("eclair")),estime:tirer("estime",QZ_ESTIME,nb("estime"))},Q=T.map(t=>{if(t==="ordre"){const E=trois();return{t,q:"Du plus ancien au plus récent",r:E.map(x=>x.t),a:E.map(x=>x.a)}}const l=P[t].pop();if(t==="choix"){const r=shuffle(l.slice(1,5));return{t,q:l[0],r,bon:r.indexOf(l[1]),e:l[5]}}return t==="eclair"?{t,q:l[0],bon:l[1]==="v"?0:1,e:l[2]}:{t,q:l[0],bon:+l[1],min:+l[2],max:+l[3],u:l[4],e:l[5]}});h.g={Q,i:0},this.tour(h)},vu:g=>g.q?[g.t==="ordre"?["dates",...g.r]:[g.t,g.q]]:[],tour(h){const g=h.g;if(g.i>=g.Q.length)return phase("fin");g.q=g.Q[g.i++],g.rep={};const t=g.q.t,der=g.i===g.Q.length&&g.i>1;if(g.vuT=g.vuT||{},der||!g.vuT[t]&&new Set(g.Q.map(q=>q.t)).size>1)return g.vuT[t]=1,phase("annonce",der?5600:3400);this.poser(h)},poser(h){phase("question",{choix:22e3,eclair:11e3,estime:3e4,ordre:3e4}[h.g.q.t])},next(h){const g=h.g;if(g.ph==="reveal")return this.tour(h);if(g.ph==="annonce")return this.poser(h);if(g.ph!=="question")return;const q=g.q,k=g.i===g.Q.length&&g.i>1?2:1,vite=r=>Math.round(r.r*10)*10;g.gain={};const R=Object.entries(g.rep);if(q.t==="estime"){const pr=R.map(([id,r])=>[id,Math.abs(r.v-q.bon)]).sort((a,b)=>a[1]-b[1]);pr.forEach(([id,d])=>{let n=Math.round(Math.max(0,1-d/(q.max-q.min)*4)*15)*10;d===pr[0][1]&&pr.length>1&&(n+=50),d||(n+=50),n&&(g.gain[id]=n*k)})}else q.t==="ordre"?R.forEach(([id,r])=>{const A=r.v.map(i=>q.a[i]);A[0]<=A[1]&&A[1]<=A[2]&&(g.gain[id]=(150+vite(r))*k)}):R.forEach(([id,r])=>{r.v===q.bon&&(g.gain[id]=((q.t==="eclair"?60:100)+vite(r))*k)});for(const id in g.gain)points(hj(id),g.gain[id]);phase("reveal",q.t==="ordre"?10500:14e3)},pret:(h,id)=>h.g.ph!=="question"||!!h.g.rep[id],act(h,p,a){const g=h.g,q=g.q;if(a.t!=="rep"||g.ph!=="question"||g.rep[p.id])return!1;let v=a.v;if(q.t==="ordre"){if(!Array.isArray(v)||v.length!==3||[0,1,2].some(i=>!v.includes(i)))return!1}else{if(v=Number(v),!Number.isFinite(v))return!1;q.t==="estime"&&(v=Math.max(q.min,Math.min(q.max,Math.round(v))))}g.rep[p.id]={v,r:Math.max(0,(g.end-Date.now())/g.dur)}},bot(h){const q=h.g.q,b=Math.random()<.5;return{t:"rep",v:q.t==="choix"?b?q.bon:ri(4):q.t==="eclair"?b?q.bon:ri(2):q.t==="estime"?Math.round(q.bon+(Math.random()-.5)*(q.max-q.min)*.5):shuffle([0,1,2])}},view(h,pid){const g=h.g,o={i:g.i,n:g.Q.length};if(g.ph==="fin")return o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0])),o;if(g.ph==="annonce")return Object.assign(o,{t:g.q.t,dbl:g.i===g.Q.length&&g.i>1});const q=g.q,m=g.rep[pid];return Object.assign(o,{t:q.t,q:q.q,r:q.r,min:q.min,max:q.max,u:q.u,ma:m?m.v:null,ok:Object.keys(g.rep),dbl:g.i===g.Q.length&&g.i>1}),g.ph==="reveal"&&(o.gain=g.gain,o.bon=q.bon,o.a=q.a,o.e=q.e,o.ok=[],o.rep=Object.fromEntries(Object.entries(g.rep).map(([k,r])=>[k,r.v]))),o},render(v){var _a;const g=v.g,rv=g.ph==="reveal";if(g.ph==="fin"){let rec="";if(v.players.length===1){const s=g.scores[v.moi],k=[v.opts.n,v.opts.niveau].join("-"),b=ld("qz-best")||{};b[k]>=s||(b[k]=s,sv("qz-best",b)),rec=`<section class="pan"><h3>Ton record</h3><p class="gros">${b[k]}</p></section>`}return finPartie(v,rec)}if(g.ph==="annonce")return`<div class="annonce ${g.dbl?"der":""}"><div><p>${g.dbl?"Les points sont doublés":`Question ${g.i} sur ${g.n}`}</p><h1>${g.dbl?"Dernière question":{choix:"Quatre réponses",eclair:"Vrai ou faux",estime:"Au plus près",ordre:"Dans l’ordre"}[g.t]}</h1>${hote("next","On y va")}</div>${duo("large")}</div>`;const nom=g.dbl?"Dernière question, points doublés":{choix:"Quatre réponses",eclair:"Vrai ou faux, vite !",estime:"Au plus près",ordre:"Dans l’ordre"}[g.t],qui=i=>rv?v.players.filter(p=>g.rep[p.id]===i):null;let c=`<h1 class="q ${g.q.length>70?"long":""}">${esc(insec(g.q))}</h1>`,n=rv&&g.gain[v.moi];const ex=rv&&g.e?`<p class="explique">${g.t==="estime"?"":`<b>${esc(insec(((g.t==="choix"?g.r[g.bon]:g.bon?"Faux":"Vrai")+".").replace(/([.!?])\.$/,"$1")))}</b> `}${esc(insec(g.e))}</p>`:"";if(g.t==="choix")c+=reponses(g.r.map((t,i)=>({t,qui:qui(i)})),{ma:g.ma,bon:rv?g.bon:null,fige:g.ma!=null});else if(g.t==="eclair")c+=`<div class="vf ${rv?"fini":""}">${["Vrai","Faux"].map((t,i)=>`<button data-a="rep" data-v="${i}" ${rv||g.ma!=null?"disabled":""} class="${rv&&g.bon===i?"bon":""} ${g.ma===i?"on":""}">${t}${rv?`<span class="qui">${qui(i).map(p=>pav(p,30)).join("")}</span>`:""}</button>`).join("")}</div>`;else if(g.t==="estime"){const f=x=>g.min>=1e3&&g.max<=2100&&!g.u?String(x):x.toLocaleString("fr-FR"),pc=x=>(x-g.min)/(g.max-g.min)*100;if(rv)c+=`<p class="gros reponse revele">${f(g.bon)} ${g.u}</p>${ex}<div class="regle"><i class="juste" style="left:${pc(g.bon)}%"></i>${v.players.filter(p=>g.rep[p.id]!=null).map((p,i)=>`<span style="left:${pc(g.rep[p.id])}%;--h:${i%3}">${pav(p,38)}<small>${f(g.rep[p.id])}</small></span>`).join("")}</div>`;else if(v.ecran)c+=TV.echelle(g,f);else{const x=(_a=g.ma)!=null?_a:Math.round((g.min+g.max)/2);c+=`<p class="gros reponse"><output id="esto">${f(x)}</output> ${g.u}</p><input type="range" class="curseur" id="estim" min="${g.min}" max="${g.max}" step="1" value="${x}" ${g.ma!=null?"disabled":""} aria-label="Ton estimation"><div class="bornes"><button class="rond" data-a="estpm" data-v="-1" aria-label="Moins">−</button><button class="btn" data-a="estok" ${g.ma!=null?"disabled":""}>${g.ma!=null?"C’est noté":"Je valide"}</button><button class="rond" data-a="estpm" data-v="1" aria-label="Plus">+</button></div>`}}else{const O=g.ma||U.ordre||[],tri=[0,1,2].sort((a,b)=>rv?g.a[a]-g.a[b]:a-b);c+=`<div class="ordre ${rv?"fini":""}">${tri.map((i,z)=>{const pos=O.indexOf(i);return`<button data-a="ordre" data-v="${i}" ${rv||g.ma?"disabled":""} class="${pos>=0?"on":""} ${rv&&pos===z?"bon":""}"><i>${rv?z+1:pos>=0?pos+1:"?"}</i><span>${esc(g.r[i])}</span>${rv?`<strong>${enAnnee(g.a[i])}</strong>`:""}</button>`}).join("")}</div>`}return c+=rv?(g.t==="estime"?"":ex)+verdict(n?g.t==="estime"?"Joli flair !":"Bonne réponse !":g.ma==null?"Trop tard !":"Eh non…",n,hote("next",g.i<g.n?"Question suivante":"Voir les résultats")):`<p class="aide">${g.t==="ordre"&&g.ma==null?"Touche les événements dans l’ordre.":g.ma!=null&&v.players.length>1?"Réponse verrouillée. On attend les autres.":"&nbsp;"}</p>`,plateau(nom,c,{ok:g.ok,gain:g.gain,cl:g.dbl?"double":""})}},Object.assign(ACTIONS,{ordre:x=>{const O=U.ordre=U.ordre||[],i=+x;O.includes(i)?O.splice(O.indexOf(i),1):O.push(i),SFX.jouer("valide"),O.length===3?envoyer({t:"rep",v:O.slice()}):render()},estok:()=>{const e=$("#estim");e&&envoyer({t:"rep",v:+e.value})},estpm:x=>{const e=$("#estim");!e||e.disabled||(e.value=+e.value+ +x*Math.max(1,Math.round((e.max-e.min)/200)),e.dispatchEvent(new Event("input",{bubbles:!0})))}}),document.addEventListener("input",e=>{e.target.id==="estim"&&estAff()});function estAff(){const e=$("#estim"),o=$("#esto"),g=S.view&&S.view.g;!e||!o||!g||(o.textContent=g.min>=1e3&&g.max<=2100&&!g.u?e.value:(+e.value).toLocaleString("fr-FR"),e.style.setProperty("--p",(e.value-e.min)/(e.max-e.min)*100+"%"))}const CROQ=(()=>{const PAPIER="#fffdf6",COL=["#1c1730","#ff5a3c","#2f7cf6","#18a56b","#ffc21a","#a24bd6","#a4673c",PAPIER],TAI=[5,14,34];let cv=null,cx=null,H2=560,obs=null,T=[],id="",col=COL[0],tai=TAI[0],trace=null,file=[],env=0;const toile=()=>(cv||(cv=document.createElement("canvas"),cv.width=800,cv.className="toile",cx=cv.getContext("2d"),cadrer(),cv.addEventListener("pointerdown",bas)),cv),cadrer=()=>{cv.height=H2,cv.style.setProperty("--fh",H2),cx.lineCap=cx.lineJoin="round"},PLEIN=matchMedia("(max-width:820px),(max-height:520px)"),format=n=>{n=+n||560,n!==H2&&(H2=n,cv&&(cadrer(),tout()))},mesurer=()=>{const z=$("#toile");if(!z||!peut()||!PLEIN.matches||T.length||trace)return;const l=z.clientWidth,h=z.clientHeight;if(l<50||h<50)return;const n=Math.round(Math.max(.4,Math.min(1400/800,h/l))*800);Math.abs(n-H2)<8||(format(n),envoyer({t:"feuille",h:n}))},seg=t=>{const p=t.p;if(cx.strokeStyle=t.c,cx.fillStyle=t.c,cx.lineWidth=t.w,p.length===2){cx.beginPath(),cx.arc(p[0],p[1],t.w/2,0,7),cx.fill();return}cx.beginPath(),cx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)cx.lineTo(p[i],p[i+1]);cx.stroke()},tout=()=>{toile(),cx.fillStyle=PAPIER,cx.fillRect(0,0,800,H2),T.forEach(seg)},peut=()=>{const v=S.view;return v&&v.jeu==="croquis"&&v.g&&v.g.ph==="dessin"&&v.g.s===v.moi},pos=e=>{const r=cv.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*800),Math.round((e.clientY-r.top)/r.height*H2)].map((x,i)=>Math.max(0,Math.min(i?H2:800,x)))};function bas(e){if(!peut()||e.button>0)return;e.preventDefault();const p=pos(e);trace={n:rid(4),pid:e.pointerId,d:p},pousser(p)}function pousser(p){file.push(...p);const l=T[T.length-1];seg({c:col,w:tai,p:l&&trace.vu?[...trace.d,...p]:p}),trace.vu=!0,trace.d=p,!l||l.n!==trace.n||l.fini?T.push({n:trace.n,c:col,w:tai,p:[...p]}):l.p.push(...p),env||(env=setTimeout(vider,110))}function vider(){if(env=0,!file.length||!trace&&!T.length)return;const n=(trace||T[T.length-1]).n;envoyer({t:"trait",n,c:col,w:tai,p:file}),file=[]}document.addEventListener("pointermove",e=>{if(!(!trace||e.pointerId!==trace.pid)){if(!peut()){trace=null;return}(e.getCoalescedEvents?e.getCoalescedEvents():[e]).concat(e).forEach(q=>{const p=pos(q);Math.hypot(p[0]-trace.d[0],p[1]-trace.d[1])>3&&pousser(p)})}});const haut=e=>{trace&&e.pointerId===trace.pid&&(clearTimeout(env),vider(),trace=null)};document.addEventListener("pointerup",haut),document.addEventListener("pointercancel",haut);const ajoute=(L,t)=>{const l=L.find(x=>x.n===t.n);l?l.p.push(...t.p):L.push({n:t.n,c:t.c,w:t.w,p:t.p.slice()})};return{W:800,H0:560,HMAX:1400,COL,TAI,ajoute,format,recu(m){if(!S.view||S.view.jeu!=="croquis"||peut()&&!m.force)return;if(m.tout){T=m.tout,tout();return}if(m.k!==T.reduce((s,t)=>s+t.p.length,0)){envoyer({t:"tout"});return}const l=T.find(x=>x.n===m.d.n);seg({c:m.d.c,w:m.d.w,p:l?[...l.p.slice(-2),...m.d.p]:m.d.p}),ajoute(T,m.d)},poser(v){const z=$("#toile");if(!z)return;const k=v.code+v.g.i+v.g.s;k!==id?(id=k,T=[],H2=v.g.h||560,toile(),cadrer(),tout(),(v.g.ph!=="dessin"||v.g.k)&&envoyer({t:"tout"})):cv||tout(),z.appendChild(toile()),format(v.g.h),cv.classList.toggle("actif",peut()),obs&&obs.disconnect(),peut()&&window.ResizeObserver&&(obs=new ResizeObserver(mesurer),obs.observe(z))},couleur(c){col=c,this.outils()},taille(t){tai=+t,this.outils()},outils(){document.querySelectorAll("[data-a=ccol]").forEach(b=>b.classList.toggle("on",b.dataset.v===col)),document.querySelectorAll("[data-a=ctai]").forEach(b=>b.classList.toggle("on",+b.dataset.v===tai))},palette:()=>`<div class="outils"><div>${COL.map((c,i)=>`<button data-a="ccol" data-v="${c}" style="--c:${c}" class="${c===col?"on":""}" aria-label="${["Noir","Rouge","Bleu","Vert","Jaune","Violet","Marron","Gomme"][i]}">${i===7?'<svg viewBox="0 0 24 24"><path d="M8 20h12M5 15l9-10 6 5-9 10H8z" fill="none" stroke="#1c1730" stroke-width="2" stroke-linejoin="round"/></svg>':""}</button>`).join("")}</div><div>${TAI.map((t,i)=>`<button data-a="ctai" data-v="${t}" class="tai ${t===tai?"on":""}" aria-label="${["Fin","Moyen","Épais"][i]}"><i style="width:${6+i*7}px;height:${6+i*7}px"></i></button>`).join("")}<button class="mot" data-a="cop" data-v="annule">Annuler</button><button class="mot" data-a="cop" data-v="efface">Tout effacer</button></div></div>`}})();JEUX.croquis={n:"Croquis",qui:"Dès 2 joueurs · 10 min",min:2,robots:!1,tous:null,d:"L’un dessine, les autres devinent.",regles:"Chacun dessine à son tour un mot secret, au doigt ou à la souris. Plus tu devines vite, plus tu marques, et le dessinateur gagne 50 points par ami qui trouve.",opts:{tours:1,temps:80},champs:(o,h)=>champ("tours","Dessins par joueur",o.tours,[[1,"1"],[2,"2"],[3,"3"]],h)+champ("temps","Temps de dessin",o.temps,[[60,"1 min"],[80,"1 min 20"],[120,"2 min"]],h),start(h,o){const J=joueurs(h).map(p=>p.id),L=[];for(let i=0;i<o.tours;i++)L.push(...J);h.g={L,M:VUS.trier("croquis",Q_CROQUIS).slice(0,L.length*3),i:0,temps:o.temps},this.tour(h)},tour(h){const g=h.g;for(;g.i<g.L.length&&!(hj(g.L[g.i])&&online(g.L[g.i]));)g.i++;if(g.i>=g.L.length)return phase("fin");g.s=g.L[g.i++],g.c=g.M.splice(0,3),g.mot=null,g.T=[],g.h=CROQ.H0,g.k=0,g.fil=[],g.rep={},g.gain={},phase("choix",15e3)},vu:g=>g.ph==="choix"?[["croquis",...g.c||[]]]:g.mot?[["croquis",g.mot]]:[],next(h){const g=h.g;g.ph==="choix"?this.va(h,rnd(g.c)):g.ph==="dessin"?phase("reveal",8e3):g.ph==="reveal"&&this.tour(h)},va(h,m){h.g.mot=m,VUS.noter("croquis",...h.g.c),phase("dessin",h.g.temps*1e3)},pret:()=>!1,relais(h,m,sauf){for(const id in conns)id!==sauf&&conns[id].send(m);sauf!==h.hostId&&CROQ.recu(m)},act(h,p,a){const g=h.g;if(a.t==="tout"){const m={t:"dessin",tout:g.T||[],force:!0};return p.id===h.hostId?CROQ.recu({t:"dessin",tout:JSON.parse(JSON.stringify(m.tout)),force:!0}):conns[p.id]&&conns[p.id].send(m),!1}if(a.t==="mot"&&g.ph==="choix"&&p.id===g.s&&g.c.includes(a.v)){this.va(h,a.v);return}if(a.t==="feuille"&&g.ph==="dessin"&&p.id===g.s&&!g.T.length){g.h=Math.max(320,Math.min(CROQ.HMAX,Math.round(+a.h)||CROQ.H0));return}if(a.t==="trait"&&g.ph==="dessin"&&p.id===g.s){if(!Array.isArray(a.p)||a.p.length>600||!CROQ.COL.includes(a.c)||!CROQ.TAI.includes(a.w)||g.k>4e4)return!1;const d={n:String(a.n).slice(0,6),c:a.c,w:a.w,p:a.p.map((x,i)=>Math.max(0,Math.min(i%2?CROQ.HMAX:CROQ.W,Math.round(+x)||0)))};return this.relais(h,{t:"dessin",k:g.k,d},p.id),CROQ.ajoute(g.T,d),g.k+=d.p.length,!1}if(a.t==="cop"&&g.ph==="dessin"&&p.id===g.s)return a.v==="efface"?g.T=[]:g.T.pop(),g.k=g.T.reduce((s,t)=>s+t.p.length,0),this.relais(h,{t:"dessin",tout:JSON.parse(JSON.stringify(g.T)),force:!0}),!1;if(a.t==="rep"&&g.ph==="dessin"&&p.id!==g.s&&!g.rep[p.id]){const x=String(a.v||"").trim().slice(0,40);if(!x)return!1;if(BT.norm(x)===BT.norm(g.mot)||BT.pareil(x,g.mot)&&BT.norm(x).length>=BT.norm(g.mot).length-1){const n=50+Math.round(Math.max(0,g.end-Date.now())/g.dur*10)*10;g.rep[p.id]=n,points(p,n),points(hj(g.s),50),g.gain[p.id]=n,g.gain[g.s]=(g.gain[g.s]||0)+50,g.fil.push({p:p.id,ok:1}),joueurs(h).every(q=>q.id===g.s||g.rep[q.id])&&phase("reveal",8e3)}else g.fil.push({p:p.id,x});g.fil=g.fil.slice(-30);return}return!1},view(h,pid){const g=h.g,o={i:g.i,n:g.L.length,s:g.s};if(g.ph==="fin")return o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0])),o;if(g.ph==="choix")return pid===g.s&&(o.c=g.c),o;o.k=g.k,o.h=g.h,o.fil=g.fil,o.ok=Object.keys(g.rep),o.trouve=!!g.rep[pid],(pid===g.s||g.ph==="reveal"||o.trouve)&&(o.mot=g.mot);const L=g.mot.split("");return o.trous=L.map((c,i)=>/[ '’-]/.test(c)||i===0&&Date.now()>g.end-g.dur/2?c:"_").join(""),g.ph==="reveal"&&(o.gain=g.gain),o},tete(g,moi2){return g.ph==="reveal"?`<h1 class="q">C’était « ${esc(g.mot)} »</h1>`:g.s===moi2?`<h1 class="q">Dessine « ${esc(g.mot)} »</h1>`:g.trouve?`<h1 class="q">Trouvé : ${esc(g.mot)} !</h1>`:`<h1 class="q trous" style="--l:${g.trous.length}" aria-label="${g.trous.length} lettres">${[...g.trous].map(c=>c===" "?"<s></s>":`<i class="${/[’'-]/.test(c)?"fixe":""}">${c==="_"?"":esc(c)}</i>`).join("")}</h1>`},fil:g=>g.fil.slice().reverse().map(m=>`<p class="${m.ok?"ok":""}">${pav(jp(m.p),26)}<span><b>${esc(jp(m.p).name)}</b> ${m.ok?"a trouvé !":esc(m.x)}</span></p>`).join("")||'<p class="vide">Les propositions s’affichent ici.</p>',maj(v){const g=v.g;if(g.ph!=="dessin"||!$("#fil")||v.tele&&!v.ecran&&g.trouve)return!1;CROQ.format(g.h),$("#ctete").innerHTML=this.tete(g,v.moi),$("#fil").innerHTML=this.fil(g);const f=$(".saisie");f&&(f.hidden=!!g.trouve);const p=$("#pup");return p&&(p.outerHTML=pupitres(v,{ok:g.ok,actif:g.s})),!0},render(v){const g=v.g;if(g.ph==="fin")return finPartie(v);const s=jp(g.s),toi=g.s===v.moi,rv=g.ph==="reveal";return g.ph==="choix"?plateau(`Dessin ${g.i}`,toi?`<h1 class="q">Que veux-tu dessiner ?</h1><div class="mots3">${g.c.map(m=>`<button data-a="mot3" data-v="${esc(m)}">${esc(m)}</button>`).join("")}</div>`:`<div class="sellette">${pav(s,120)}</div><h1 class="q">${esc(s.name)} choisit son mot…</h1>`,{actif:g.s}):plateau(`Dessin ${g.i}`,`<div id="ctete">${this.tete(g,v.moi)}</div><div class="atelierd"><div><div id="toile"></div>${toi&&!rv?CROQ.palette():""}${!toi&&!rv?saisie("croqin","Ta proposition",40,"Proposer").replace('class="saisie"',`class="saisie" ${g.trouve?"hidden":""}`):""}</div><div class="fil" id="fil" aria-live="polite">${this.fil(g)}</div></div>
      ${rv?verdict(toi?g.gain[v.moi]?"Quel coup de crayon !":"Personne n’a trouvé. L’art moderne est incompris.":g.gain[v.moi]?"Bien vu !":"Pas cette fois.",g.gain[v.moi],hote("next",g.i<g.n?"Dessin suivant":"Voir les résultats")):""}`,{ok:g.ok,gain:g.gain,actif:g.s,cl:"large"})},apres(v){(v.g.ph==="dessin"||v.g.ph==="reveal")&&CROQ.poser(v)}},Object.assign(ACTIONS,{ccol:c=>CROQ.couleur(c),ctai:t=>CROQ.taille(t),cop:v=>envoyer({t:"cop",v}),mot3:v=>envoyer({t:"mot",v})}),JEUX.intrus={n:"L’intrus",qui:"Dès 3 joueurs · 10 min",min:3,robots:!1,tous:"vote",d:"Un mot secret, un joueur qui n’a pas le même.",regles:"Tout le monde reçoit le même mot, sauf l’intrus, qui en a un voisin et ne le sait pas. Donnez chacun des indices d’un mot, puis votez. L’intrus démasqué peut encore se sauver en devinant votre mot.",opts:{manches:3,tours:2},champs:(o,h)=>champ("manches","Manches",o.manches,[[2,"2"],[3,"3"],[5,"5"]],h)+champ("tours","Indices par joueur",o.tours,[[1,"1"],[2,"2"],[3,"3"]],h),start(h,o){h.g={P:VUS.trier("intrus",Q_INTRUS.split(`
`)).slice(0,o.manches),i:0,tours:o.tours},this.tour(h)},vu:g=>g.ph==="reveal"?[["intrus",g.vrai+"|"+g.faux,g.faux+"|"+g.vrai]]:[],tour(h){const g=h.g;if(g.i>=g.P.length||joueurs(h).length<3)return phase("fin");const x=g.P[g.i++];VUS.noter("intrus",x);const m=shuffle(x.split("|")),J=shuffle(joueurs(h).map(p=>p.id));Object.assign(g,{mot:m[0],faux:m[1],J,x:rnd(J),ind:[],rep:{},gain:{},elu:null,sauve:null}),g.file=Array.from({length:g.tours},()=>J).flat(),g.z=-1,this.pas(h)},pas(h){const g=h.g;do g.z++;while(g.z<g.file.length&&!online(g.file[g.z]));g.z>=g.file.length?(g.rep={},phase("vote",6e4)):phase("indice",4e4)},next(h){const g=h.g;if(g.ph==="indice")g.ind.push({p:g.file[g.z],x:"…"}),this.pas(h);else if(g.ph==="vote"){const c={};Object.values(g.rep).forEach(v=>c[v]=(c[v]||0)+1);const m=Math.max(0,...Object.values(c)),E=Object.keys(c).filter(k=>c[k]===m);g.elu=m&&E.length===1?E[0]:null,g.elu===g.x&&online(g.x)?phase("sauve",25e3):this.bilan(h)}else g.ph==="sauve"?this.bilan(h):g.ph==="reveal"&&this.tour(h)},bilan(h){const g=h.g,plus=(id,n)=>{points(hj(id),n),g.gain[id]=(g.gain[id]||0)+n};g.elu===g.x?g.J.forEach(id=>{id!==g.x&&g.rep[id]===g.x&&plus(id,100)}):plus(g.x,200),g.sauve&&g.sauve.ok&&plus(g.x,100),phase("reveal",16e3)},pret:(h,id)=>!h.g.J.includes(id)||!!h.g.rep[id],act(h,p,a){const g=h.g,x=String(a.v||"").trim();if(a.t!=="rep")return!1;if(g.ph==="indice"){const m=x.split(/\s+/)[0].slice(0,24);if(p.id!==g.file[g.z]||!m)return!1;g.ind.push({p:p.id,x:BT.pareil(m,p.id===g.x?g.faux:g.mot)?"(mot interdit)":m}),this.pas(h);return}if(g.ph==="vote"){if(!g.J.includes(p.id)||!g.J.includes(x)||x===p.id)return!1;g.rep[p.id]=x;return}if(g.ph==="sauve"&&p.id===g.x&&x){g.sauve={x:x.slice(0,40),ok:BT.pareil(x,g.mot)},this.bilan(h);return}return!1},view(h,pid){const g=h.g,o={i:g.i,n:g.P.length};return g.ph==="fin"?(o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0])),o):(Object.assign(o,{J:g.J,ind:g.ind,mot:g.J.includes(pid)?pid===g.x?g.faux:g.mot:null,s:g.ph==="indice"?g.file[g.z]:null,ma:g.rep[pid]||null,ok:g.ph==="vote"?Object.keys(g.rep):[]}),(g.ph==="sauve"||g.ph==="reveal")&&(o.x=g.x),g.ph==="reveal"&&Object.assign(o,{vrai:g.mot,faux:g.faux,elu:g.elu,sauve:g.sauve,rep:g.rep,gain:g.gain}),o)},render(v){const g=v.g;if(g.ph==="fin")return finPartie(v);const vote=g.ph==="vote",rv=g.ph==="reveal",toi=g.s===v.moi,cartes=`<div class="gens indices ${rv?"fini":""}">${g.J.map(id=>{const p=jp(id),I=g.ind.filter(x=>x.p===id),dans=`${pav(p,58)}<b>${esc(p.name)}</b><span class="ind">${I.map(x=>`<q>${esc(x.x)}</q>`).join("")||'<q class="vide">…</q>'}</span>${rv?`<span class="qui">${g.J.filter(q=>g.rep[q]===id).map(q=>pav(jp(q),24)).join("")}</span>`:""}`,cl=`${g.s===id?"parle":""} ${g.ma===id?"on":""} ${g.x===id?"bon":""}`;return vote&&id!==v.moi&&g.J.includes(v.moi)?`<button data-a="rep" data-v="${esc(id)}" class="${cl}" aria-pressed="${g.ma===id}">${dans}</button>`:`<div class="${cl}">${dans}</div>`}).join("")}</div>`,carte2=g.mot&&!rv?`<p class="secret">Ton mot secret <strong>${esc(g.mot)}</strong></p>`:"";let t,bas="";if(g.ph==="indice")t=toi?"À toi : un indice, un seul mot":`${esc(jp(g.s).name)} cherche un indice…`,toi&&(bas=saisie("indin","Ton indice",24,"Dire"));else if(vote)t="Qui est l’intrus ?",bas=`<p class="aide">${g.ma?"C’est noté. Tu peux encore changer.":"Touche la personne qui n’a pas le même mot que toi."}</p>`;else if(g.ph==="sauve"){const m=g.x===v.moi;t=m?"Démasqué ! Quel était leur mot ?":`Démasqué ! ${esc(jp(g.x).name)} tente de deviner votre mot…`,m&&(bas=saisie("sauvin","Le mot des autres",40))}else t=`L’intrus, c’était ${g.x===v.moi?"toi":esc(jp(g.x).name)} !`,bas=`<p class="secret">Le mot : <strong>${esc(g.vrai)}</strong> L’intrus avait : <strong>${esc(g.faux)}</strong></p>`+verdict(g.sauve?g.sauve.ok?"L’intrus a deviné le mot et se rattrape.":`« ${esc(g.sauve.x)} » ? Bien tenté.`:g.elu===g.x?"Le compte est bon.":g.elu?`Vous avez accusé ${esc(jp(g.elu).name)} à tort.`:"Les votes se sont éparpillés.",g.gain[v.moi],hote("next",g.i<g.n?"Manche suivante":"Voir les résultats"));return plateau(`Manche ${g.i}`,`<h1 class="q">${t}</h1>${carte2}${cartes}${bas}`,{ok:g.ok,gain:g.gain,actif:g.s})}},JEUX.menteurs={n:"Le dico des menteurs",qui:"Dès 3 joueurs · 15 min",min:3,d:"Invente la définition la plus crédible.",regles:"Un mot rare mais bien réel s’affiche. Chacun invente une définition, puis tout le monde cherche la vraie. 100 points si tu la trouves, 75 par joueur qui tombe dans ton piège.",opts:{n:5},champs:(o,h)=>champ("n","Mots",o.n,[[3,"3"],[5,"5"],[8,"8"]],h),start(h,o){h.g={L:VUS.trier("dico",Q_DICO.split(`
`).map((_,i)=>i),i=>this.D(i)[0]).slice(0,o.n),i:0},this.tour(h)},tour(h){const g=h.g;if(g.i>=g.L.length)return phase("fin");g.q=g.L[g.i++],g.def={},g.rep={},g.gain={},g.C=null,phase("ecrire",9e4)},vu:g=>[["dico",g.mot]],D:i=>Q_DICO.split(`
`)[i].split("|"),next(h){const g=h.g,vrai=this.D(g.q)[1];if(g.ph==="ecrire"){const C=[{d:vrai,v:1}];for(const id in g.def){const n=BT.norm(g.def[id]),m=C.find(c=>BT.norm(c.d)===n);m?m.v||m.p.push(id):C.push({d:g.def[id],p:[id]})}const F=shuffle(Q_DICO.split(`
`).map((_,i)=>i).filter(i=>i!==g.q));for(;C.length<4;)C.push({d:this.D(F.pop())[1],p:[]});g.C=shuffle(C),phase("vote",5e4)}else if(g.ph==="vote"){const plus=(id,n)=>{points(hj(id),n),g.gain[id]=(g.gain[id]||0)+n};for(const id in g.rep){const c=g.C[g.rep[id]];c.v?plus(id,100):c.p.forEach(a=>a!==id&&plus(a,75))}phase("reveal",16e3)}else g.ph==="reveal"&&this.tour(h)},avance(h){const g=h.g,o=g.ph==="ecrire"?g.def:g.ph==="vote"?g.rep:null;o&&joueurs(h).every(p=>o[p.id]!=null)&&this.next(h)},pret:(h,id)=>{const g=h.g;return g.ph==="ecrire"?g.def[id]!=null:g.ph==="vote"?g.rep[id]!=null:!0},act(h,p,a){const g=h.g;if(a.t!=="rep")return!1;if(g.ph==="ecrire"){let x=String(a.v||"").trim().replace(/\s+/g," ").replace(/\.$/,"").slice(0,110);if(!x)return!1;g.def[p.id]=x[0].toUpperCase()+x.slice(1)}else if(g.ph==="vote"){const c=g.C[+a.v];if(!c||!c.v&&c.p.includes(p.id)||g.rep[p.id]!=null)return!1;g.rep[p.id]=+a.v}else return!1;this.avance(h)},bot(h,b){const g=h.g;if(g.ph==="ecrire"){let i;do i=ri(Q_DICO.split(`
`).length);while(i===g.q);return{t:"rep",v:this.D(i)[1]}}if(g.ph==="vote"){const L=g.C.map((c,i)=>i).filter(i=>g.C[i].v||!g.C[i].p.includes(b.id));return{t:"rep",v:rnd(L)}}return null},view(h,pid){var _a;const g=h.g,o={i:g.i,n:g.L.length};return g.ph==="fin"?(o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0])),o):(o.mot=this.D(g.q)[0],g.ph==="ecrire"?(o.ma=g.def[pid]||null,o.ok=Object.keys(g.def),o):(o.C=g.C.map(c=>Object.assign({d:c.d,moi:!c.v&&c.p.includes(pid)},g.ph==="reveal"?{v:!!c.v,p:c.p||[]}:{})),o.ma=(_a=g.rep[pid])!=null?_a:null,o.ok=g.ph==="vote"?Object.keys(g.rep):[],g.ph==="reveal"&&(o.rep=g.rep,o.gain=g.gain),o))},render(v){const g=v.g;if(g.ph==="fin")return finPartie(v);const rv=g.ph==="reveal",mot=`<h1 class="q motrare">${esc(g.mot)}</h1>`;return g.ph==="ecrire"?plateau(`Mot ${g.i}`,`${mot}${g.ma?`<p class="secret">Ta définition <strong>${esc(g.ma)}</strong></p><p class="aide">Les autres écrivent encore…</p>`:v.ecran?'<p class="consigne">Que veut dire ce mot ? Inventez une définition crédible.</p>':'<p class="aide">Que veut dire ce mot ? Invente une définition crédible.</p>'+saisie("defin","Ta fausse définition",110)}`,{ok:g.ok}):plateau(`Mot ${g.i}`,`${mot}<div class="defs ${rv?"fini":""}">${g.C.map((c,i)=>`<button data-a="rep" data-v="${i}" ${rv||g.ma!=null||c.moi?"disabled":""} class="${rv&&c.v?"bon":""} ${g.ma===i?"on":""} ${c.moi?"mien":""}"><span>${esc(c.d)}</span>${c.moi&&!rv?"<small>la tienne</small>":""}${rv?`<small>${c.v?"La vraie définition":c.p.length?"Inventée par "+c.p.map(p=>esc(jp(p).name)).join(" et "):"Un piège du dico"}</small><span class="qui">${v.players.filter(p=>g.rep[p.id]===i).map(p=>pav(p,30)).join("")}</span>`:""}</button>`).join("")}</div>
      ${rv?verdict(g.gain[v.moi]>=100?"On ne te la fait pas.":g.gain[v.moi]?"Beau mensonge !":"Tu t’es fait avoir.",g.gain[v.moi],hote("next",g.i<g.n?"Mot suivant":"Voir les résultats")):`<p class="aide">${g.ma!=null?"C’est noté. On attend les autres.":"Laquelle est la vraie ?"}</p>`}`,{ok:g.ok,gain:g.gain})}};const FRISE=(()=>{let P=null;const neuf=()=>{const L=VUS.trier("dates",DATER,x=>x.t).reverse();P={L,F:[L.pop()],c:null,v:3,s:0,msg:""},VUS.noter("dates",P.F[0].t),suivant()},suivant=()=>{P.c=P.L.pop()||null,P.c&&VUS.noter("dates",P.c.t)},best=()=>ld("frise-best")||0;function placer(i){if(!P||!P.c||!P.v)return;const F=P.F,a=P.c.a,ok=(!i||F[i-1].a<=a)&&(i===F.length||a<=F[i].a);let z=i;ok?P.s++:(z=F.findIndex(x=>x.a>a),z<0&&(z=F.length),P.v--),F.splice(z,0,Object.assign({},P.c,{ok,neuf:!0})),F.forEach((x,k)=>{k!==z&&(x.neuf=!1)}),P.msg=ok?"Bien placé !":`Raté : c’était en ${enAnnee(a)}.`,SFX.jouer(ok?"bon":"rate"),P.v?suivant():P.c=null,P.c||(P.rec=P.s>best(),P.rec&&sv("frise-best",P.s),setTimeout(()=>SFX.jouer("fin"),600)),render();const n=$(".ev.neuf");n&&n.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}function vue2(){const fin=!P.c;return`<div class="plateau friseg"><div class="avance"><b>La frise</b><span class="vies" aria-label="${P.v} vies">${[0,1,2].map(i=>`<i class="${i<P.v?"":"non"}">♥</i>`).join("")}</span><b>${P.s} placé${P.s>1?"s":""}</b></div>
     <div class="acaser">${fin?`<h1 class="q">${P.v?"Toute l’histoire est placée !":"La partie est finie"}</h1><p>${P.s} événement${P.s>1?"s":""} bien placé${P.s>1?"s":""}. ${P.rec?"Nouveau record !":`Ton record : ${best()}.`}</p><button class="btn" data-a="friseneuf">Rejouer</button>`:`<p role="status">${P.msg||"Où placer cet événement ?"}</p><h1 class="q">${esc(P.c.t)}</h1>`}</div>
     <div class="ligne"><small>Plus ancien</small>${P.F.map((e,i)=>`${fin?"":`<button class="fente" data-a="friser" data-v="${i}">Placer ici</button>`}<div class="ev ${e.neuf?"neuf":""} ${e.ok===!1?"non":""}"><strong>${enAnnee(e.a)}</strong><span>${esc(e.t)}</span></div>`).join("")}${fin?"":`<button class="fente" data-a="friser" data-v="${P.F.length}">Placer ici</button>`}<small>Plus récent</small></div></div>`}return Object.assign(ACTIONS,{friser:v=>placer(+v),friseneuf:()=>{neuf(),render()}}),{vue:vue2,aller(){(!P||!P.c)&&neuf(),S.page="frise",render()},_p:()=>P}})(),MOT=(()=>{const sans=w=>w.toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[\u0300-\u036f]/g,""),J0=Date.UTC(2026,11,23),jour=()=>{const d=new Date;return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-J0)/864e5)};let P=null,msg="",secoue=!1,neuf=-1;const existe=w=>{const b=DICO[w.length];if(!b)return!1;let lo=0,hi=b.length/w.length-1;for(;lo<=hi;){const m=lo+hi>>1,x=b.substr(m*w.length,w.length);if(x===w)return!0;x<w?lo=m+1:hi=m-1}return!1};function juger(e,m){const r=Array(e.length).fill(0),reste={};for(let i=0;i<m.length;i++)e[i]===m[i]?r[i]=2:reste[m[i]]=(reste[m[i]]||0)+1;for(let i=0;i<e.length;i++)!r[i]&&reste[e[i]]&&(r[i]=1,reste[e[i]]--);return r}const stats=()=>ld("mot-stats")||{joues:0,gagnes:0,serie:0,max:0,dernier:null,rep:[0,0,0,0,0,0]};function ouvrir(libre){const j=jour(),n=MOTS.length;if(libre)P={libre:!0,mot:VUS.trier("mot",MOTS)[0],e:[],s:""};else{const s=ld("mot-jour");P=s&&s.j===j?s:{j,mot:MOTS[(j%n+n)%n],e:[],s:""}}VUS.noter("mot",P.mot),msg="",neuf=-1,render()}const but=()=>sans(P.mot),fini=()=>P.e.includes(but())?"gagne":P.e.length>=6?"perdu":"";function touche(k){if(!P||fini())return;const N=but().length;if(neuf=-1,secoue=!1,msg="",k==="eff")P.s=P.s.slice(0,-1);else if(k==="ok")if(P.s.length<N)msg=`Il faut ${N} lettres.`,secoue=!0;else if(!existe(P.s))msg="Ce mot n’est pas dans le dictionnaire.",secoue=!0;else if(P.e.includes(P.s))msg="Déjà essayé.",secoue=!0;else{P.e.push(P.s),P.s="",neuf=P.e.length-1;const f=fini();if(f&&!P.libre){const s=stats();s.joues++,f==="gagne"?(s.gagnes++,s.rep[P.e.length-1]++,s.serie=s.dernier===P.j-1?s.serie+1:1,s.max=Math.max(s.max,s.serie),s.dernier=P.j):s.serie=0,sv("mot-stats",s)}f&&setTimeout(()=>SFX.jouer(f==="gagne"?"fin":"rate"),700)}else/^[a-z]$/.test(k)&&P.s.length<N&&(P.s+=k);P.libre||sv("mot-jour",P),render(),secoue=!1,neuf=-1}function partage(){const f=fini(),t=`Le mot du soir n° ${P.j+1} : ${f==="gagne"?P.e.length:"X"}/6
`+P.e.map(e=>juger(e,but()).map(x=>["⬛","🟨","🟩"][x]).join("")).join(`
`);copier(t,"Résultat copié")}function vue2(){if(!P)return'<div class="plateau"><div class="jeuz"><h1 class="q">On ouvre le dictionnaire…</h1></div></div>';const m=but(),N=m.length,f=fini(),et={};P.e.forEach(e=>juger(e,m).forEach((r,i)=>{var _a;return et[e[i]]=Math.max((_a=et[e[i]])!=null?_a:-1,r)}));const L=[];for(let i=0;i<6;i++){const e=P.e[i],r=e&&juger(e,m),w=e||(i===P.e.length?P.s:"");L.push(`<div class="lg ${i===P.e.length&&secoue?"non":""} ${i===neuf?"neuf":""}" style="--n:${N}">${Array.from({length:N},(_,k)=>`<i style="--k:${k}" class="${r?["c0","c1","c2"][r[k]]:w[k]?"c":""}" ${r?`aria-label="${w[k]} : ${["absente","mal placée","bien placée"][r[k]]}"`:""}>${w[k]||""}</i>`).join("")}</div>`)}const s=stats(),fin=f?`<section class="pan finmot"><p>${f==="gagne"?["Du premier coup !","En deux essais, brillant","Trouvé en trois essais","Trouvé en quatre essais","Trouvé en cinq essais","Au tout dernier essai"][P.e.length-1]:"Perdu cette fois"}</p><h2>${esc(P.mot)}</h2>
      ${P.libre?"":`<dl class="stats"><div><dt>Parties</dt><dd>${s.joues}</dd></div><div><dt>Trouvés</dt><dd>${s.joues?Math.round(100*s.gagnes/s.joues):0} %</dd></div><div><dt>Série</dt><dd>${s.serie}</dd></div><div><dt>Record</dt><dd>${s.max}</dd></div></dl><p>Le prochain mot arrive à minuit.</p>`}
      <div class="row" >${P.libre?"":`<button class="btn" data-a="motpart">${S.copie||"Partager mon résultat"}</button>`}<button class="btn ${P.libre?"":"b2"}" data-a="motlibre">${P.libre?"Un autre mot":"Continuer en jeu libre"}</button></div></section>`:"";return`<div class="plateau mot"><div class="avance"><b>Le mot du soir</b><span>${P.libre?"Jeu libre":new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}</span></div><p class="aide">${N} lettres, six essais. <span class="lgd c2"></span> bien placée <span class="lgd c1"></span> mal placée</p>
      <div class="grille" style="--n:${N}">${L.join("")}</div><p class="motmsg" role="status">${msg}</p>
      ${fin||`<div class="clavier">${["azertyuiop","qsdfghjklm","wxcvbn"].map((l,i)=>`<div>${i===2?'<button class="large" data-a="motk" data-v="ok">Valider</button>':""}${[...l].map(c=>`<button data-a="motk" data-v="${c}" class="${c in et?"c"+et[c]:""}">${c}</button>`).join("")}${i===2?'<button class="large" data-a="motk" data-v="eff" aria-label="Effacer">⌫</button>':""}</div>`).join("")}</div>`}</div>`}return document.addEventListener("keydown",e=>{if(!(S.page!=="mot"||S.role||e.ctrlKey||e.metaKey||e.altKey||e.target.matches("input,select")))if(e.key==="Enter"){if(e.target.closest("button")&&!e.target.closest(".clavier"))return;e.preventDefault(),touche("ok")}else if(e.key==="Backspace")touche("eff");else{const k=sans(e.key);/^[a-z]$/.test(k)&&touche(k)}}),{vue:vue2,touche,partage,libre:()=>ouvrir(!0),async aller(){if(S.page="mot",render(),!await loadLib("jeux/mots.js?v=24",()=>typeof MOTS<"u"))return S.page="accueil",S.err="Impossible de charger le dictionnaire. Vérifie ta connexion.",render();!P||!P.libre&&P.j!==jour()?ouvrir():render()},etat(){const s=ld("mot-jour");return s&&s.j===jour()?s.e.length>=6||s.fini?"fini":s.e.length?"encours":"":""},_t:{juger,existe:w=>existe(w),but:()=>P&&but()}}})(),TV=(()=>{const PC=!/TV|Tizen|Web0S|WebOS|BRAVIA|AFT[A-Z]/i.test(navigator.userAgent)&&!!document.fullscreenEnabled&&matchMedia("(hover:hover) and (pointer:fine)").matches,manche={choix:"Quatre réponses",eclair:"Vrai ou faux",estime:"Au plus près",ordre:"Dans l’ordre"},attend=v=>{const g=v.g,j=JEUX[v.jeu];return g&&g.ok&&(g.ph===j.tous||["question","vote","ecrire"].includes(g.ph))},presents=v=>v.players.filter(p=>p.on&&(JEUX[v.jeu].robots!==!1||!p.bot));function verdict2(t){const v=S.view,g=v.g;if(["quidenous","intrus"].includes(v.jeu)||v.jeu==="connais"&&g.rep[g.s]==null)return t;const N=v.players.filter(p=>g.gain&&g.gain[p.id]&&p.id!==g.s).map(p=>esc(p.name)),n=presents(v).filter(p=>p.id!==g.s).length;return N.length?N.length>1&&N.length===n?"Tout le monde marque !":N.length>3?`${N.length} joueurs sur ${n} marquent.`:`${N.length>1?N.slice(0,-1).join(", ")+" et ":""}${N[N.length-1]} ${N.length>1?"marquent":"marque"} !`:v.jeu==="connais"?"Personne n’a trouvé. Quel mystère !":"Personne n’a trouvé."}const compte=v=>{if(!attend(v))return"";const n=v.g.ok.length,t=presents(v).length;return`<p class="compte" id="compte"><strong>${n}/${t}</strong> ${n===t?"Tout le monde a répondu !":n?(n>1?"réponses":"réponse")+" sur vos téléphones":"Répondez sur vos téléphones"}</p>`};let nOk=0;function maj(v){const c=$("#compte");if(!c||!attend(v)||S.status)return!1;const g=v.g,s=v.players.map(p=>p.id+p.on+(g.ok.includes(p.id)?1:0)).join();if(s!==U.tvs){U.tvs=s;const p=$("#pup");p&&(p.outerHTML=pupitres(v,{ok:g.ok,actif:g.s})),c.outerHTML=compte(v),g.ok.length>nOk&&SFX.jouer("valide")}return nOk=g.ok.length,!0}function ajuster(){const z=$(".jeuz");if(nOk=S.view&&S.view.g&&S.view.g.ok?S.view.g.ok.length:0,!z)return;z.style.zoom="";const max=720-z.offsetTop;for(let k=1;k>.5&&(z.scrollHeight*k>max+2||z.scrollWidth>z.clientWidth+2);)z.style.zoom=k-=.06;const r=$(".reps,.vf,.defs");if(r){const n=Math.ceil(r.children.length/2),h=Math.floor(r.clientHeight/n);h>r.children[0].offsetHeight+4&&(r.style.gridAutoRows=h+"px")}}const lienJoindre=v=>new URL(lien("./",{rejoindre:v.code}),location.href).href;function qr(t){const q=qrcode(0,"M");q.addData(t),q.make();const n=q.getModuleCount();let d="";for(let y=0;y<n;y++)for(let x=0;x<n;x++)q.isDark(y,x)&&(d+=`M${x} ${y}h1v1h-1z`);return`<svg class="qr" viewBox="-3 -3 ${n+6} ${n+6}" shape-rendering="crispEdges" role="img" aria-label="QR code pour rejoindre"><path fill="#fff" d="M-3-3h${n+6}v${n+6}h-${n+6}z"/><path fill="#1c1b22" d="${d}"/></svg>`}function salonTele(v){const j=JEUX[v.jeu],c=v.chef&&jp(v.chef),ids=ORDRE.filter(k=>!JEUX[k].lien),n=presents(v).length,manque=Math.max(0,j.min-n);return`<div class="tvs"><section class="tvq"><h1>Prends ton téléphone</h1>${qr(lienJoindre(v))}<p>Vise ce carré avec l’appareil photo, ou tape le code sur <b>${esc(location.host+new URL("./",location.href).pathname.replace(/\/$/,""))}</b></p><strong>${esc(v.code)}</strong></section>
    <section class="tvp"><div class="tvm">${ids.map(k=>`<div class="mini ${k===v.jeu?"on":""}" data-v="${k}">${affiche(k)}</div>`).join("")}</div>
     <div class="tvj"><h2>${j.n}</h2><p>${c?manque?`Il manque ${pl(manque,"joueur")} pour ce jeu.`:`${esc(c.name)} choisit le jeu et lance la partie.`:"Le premier arrivé commande la soirée."}</p></div>
     <div class="tvt">${v.players.length?`<ul style="--w:${Math.min(210,Math.round(800/v.players.length))}px">${v.players.map(p=>`<li class="${(U.vus=U.vus||{})[p.id]?"":(U.vus[p.id]=1,"nouveau")}">${buste(p,`<b>${esc(p.name)}</b><span>${p.score||(p.id===v.chef?"chef":p.on?"prêt":"parti")}</span>`,p.on?"":"off")}</li>`).join("")}</ul>`:duo()}</div></section></div>`}const rond=(a,on,l,i)=>`<button class="pastille ico ${on?"":"coupe"}" data-a="${a}" aria-pressed="${on}" aria-label="${l}">${i}</button>`,barre=v=>`<header class="haut"><span class="vide"></span>${v&&v.g?`<span class="pastille codeh">${esc(v.code)}</span>`:""}${PC&&!(v&&v.g)?rond("plein",!0,"Plein écran",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>'):""}${v&&!v.g?rond("voix",SFX.voix,"Voix de Midi et Minuit",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h18v12H11l-5 5v-5H3z"/></svg>')+rond("sfx",SFX.on,"Bruitages",ICO.voice)+rond("music",MUSIC.on,"Musique",ICO.music):""}</header>`;function accueilTele(){const s=ld(GARDE);return`<main class="tva"><i class="soleil"></i><i class="lune"></i>${duo()}<div class="tvh"><h1 class="logo">${["La","grande","soirée"].map(m=>`<span>${m}</span>`).join("")}</h1><p>${PC?"Cet écran":"La télé"} montre le jeu, vos téléphones servent de manettes.</p>
     <button class="btn b2 grand" data-a="tvouvre">Commencer la soirée</button>${s&&s.code&&s.players.length?`<button class="btn" data-a="tvreprend">Reprendre le salon ${esc(s.code)}</button>`:""}<small>${PC?"Clique ici, ou appuie sur Entrée.":"Appuie sur OK avec la télécommande."}</small></div></main>`}const echelle=(g,f)=>`<p class="reponse tvest">? <small>${g.u}</small></p><div class="regle"><b>${f(g.min)}</b><b>${f(g.max)}</b></div>`,rang=(v,t)=>1+v.players.filter(p=>t(p)>t(jp(v.moi))).length,ieme=n=>n===1?"1<sup>er</sup>":n+"<sup>e</sup>",ecranM=(cl,h,suite2="")=>`<div class="man ${cl}"><div class="manc">${h}</div>${suite2?`<div class="mans">${suite2}</div>`:""}</div>`,GAGNE={quiz:"Bonne réponse !",blindtest:"Bien entendu !",connais:"Rien ne t’échappe !",quidenous:"Tu as voté comme les autres !",menteurs:"Bien joué !",croquis:"Bien vu !",intrus:"Bien joué !"};function resultat(v){const g=v.g,n=g.gain&&g.gain[v.moi]||0,p=jp(v.moi),r=rang(v,q=>q.partie),j=JEUX[v.jeu],rien=g.ma==null&&["quiz","blindtest","quidenous"].includes(v.jeu),mot=v.jeu==="connais"&&g.s===v.moi?n?"On te connaît bien !":"Tu restes un mystère.":v.jeu==="croquis"&&g.s===v.moi?n?"Quel coup de crayon !":"Personne n’a trouvé.":v.jeu==="intrus"&&g.x===v.moi?n?"L’intrus, c’était toi !":"Démasqué !":n?GAGNE[v.jeu]:rien?"Trop tard !":"Pas cette fois.";return ecranM(`res ${n?"oui":"non"}`,`${buste(p,`<b>${esc(p.name)}</b><span>${p.partie}</span>`,n?"gagne":"perdu")}<div>${n?`<strong>+${n}</strong>`:""}<h1>${mot}</h1><p>${v.players.length>1?`Tu es ${ieme(r)} avec ${p.partie} points`:`${p.partie} points`}</p></div>`,hote("next",g.i<g.n?"Continuer":"Voir les résultats"))}function attente(v,titre,texte,suite2){return ecranM("att",`<svg class="ecr" viewBox="0 0 300 200" aria-hidden="true"><path fill="#1c1b22" d="M10 8H290V168H170V184H214V196H86V184H130V168H10Z"/></svg><h1>${titre}</h1><p>${texte}</p>`,suite2)}function manette(v){const g=v.g,j=JEUX[v.jeu],p=jp(v.moi),c=v.chef?esc(jp(v.chef).name):"";if(!g)return v.host?vSalon():ecranM("pretm",`${buste(p,`<b>${esc(p.name)}</b><span>${p.score||"prêt"}</span>`)}<div><h1>Tu es dans la partie</h1><p>Regarde la télé. ${c?c+" choisit le jeu.":""}</p></div>`,'<button class="btn b2" data-a="perso">Changer ma tête</button>');if(g.ph==="intro")return attente(v,j.n,"Regarde la télé, ça commence.",hote("next","C’est parti"));if(g.ph==="annonce")return attente(v,g.dbl?"Dernière question":manche[g.t],g.dbl?"Les points sont doublés.":"Prépare tes doigts.",hote("next","On y va"));if(g.ph==="prepa"||g.ph==="pret")return attente(v,"Tends l’oreille","La musique sort de la télé.");if(g.ph==="fin"){if(g.erreur)return attente(v,"La musique ne répond pas","La télé n’arrive pas à charger les extraits.",hote("again","Réessayer")+hote("lobby","Autre jeu","btn b2"));const t=g.scores,r=rang(v,q=>t[q.id]);return ecranM(`res ${r===1&&t[v.moi]?"oui":"fin"}`,`${buste(p,`<b>${esc(p.name)}</b><span>${t[v.moi]}</span>`,r===1&&t[v.moi]?"gagne":"")}<div>${v.players.length>1?`<strong>${ieme(r)}</strong>`:""}<h1>${v.players.length>1&&r===1&&t[v.moi]?"Tu gagnes la partie !":"C’est fini !"}</h1><p>${t[v.moi]} points${v.host?"":`. ${c||"Le chef"} choisit la suite.`}</p></div>`,hote("again","Rejouer")+hote("lobby","Autre jeu","btn b2"))}if(g.ph==="reveal")return resultat(v);if(v.jeu==="quiz"&&g.ma!=null){const x=g.t==="choix"?g.r[g.ma]:g.t==="eclair"?["Vrai","Faux"][g.ma]:g.t==="estime"?`${g.ma.toLocaleString("fr-FR")} ${g.u}`:g.ma.map(i=>g.r[i]).join(", puis ");return envoye(v,x,g.t==="choix"?g.ma:-1)}return v.jeu==="blindtest"&&g.mode==="choix"&&g.ma?envoye(v,g.choix[g.ma.v][0],g.ma.v):v.jeu==="menteurs"&&g.ma!=null?envoye(v,g.ph==="ecrire"?g.ma:g.C[g.ma].d,-1):v.jeu==="croquis"&&g.trouve?envoye(v,g.mot,-1,"Trouvé !"):v.jeu==="intrus"&&!g.J.includes(v.moi)||v.jeu==="intrus"&&g.ph==="sauve"&&g.x!==v.moi?attente(v,"Regarde la télé",g.ph==="sauve"?"L’intrus tente de deviner votre mot.":"Tu joueras à la prochaine manche."):v.jeu==="intrus"&&g.ph==="indice"&&g.s!==v.moi?ecranM("mots",`<p>Ton mot secret</p><h1>${esc(g.mot)}</h1><p>${esc(jp(g.s).name)} donne un indice. Écoute bien, ton tour vient.</p>`):j.render(v)}const envoye=(v,x,i,t="C’est envoyé")=>ecranM(`env ${i>=0?"r"+i:""}`,`${i>=0?SIGNES[i%4]:""}<p>${t}</p><h1 class="${String(x).length>40?"long":""}">${esc(x)}</h1><p>Regarde la télé.</p>`);let sortie=0;function mettreAEchelle(){const k=Math.min(innerWidth/1280,innerHeight/720),b=document.body.style;b.transform=`scale(${k})`,b.left=(innerWidth-1280*k)/2+"px",b.top=(innerHeight-720*k)/2+"px"}function touches(e){const k=e.key||"",c=e.keyCode,v=S.view,B=[...document.querySelectorAll("button[data-a]")].filter(b=>!b.disabled&&b.offsetWidth),i=B.indexOf(document.activeElement),sens=k==="ArrowRight"||k==="ArrowDown"||c===39||c===40?1:k==="ArrowLeft"||k==="ArrowUp"||c===37||c===38?-1:0;if(sens&&B.length)e.preventDefault(),B[i<0?sens>0?0:B.length-1:(i+sens+B.length)%B.length].focus();else if(k==="Enter"||c===13){if(e.preventDefault(),e.repeat)return;if(i>=0)return B[i].click();if(!v)return B[0]&&B[0].click();v.g?["intro","annonce","reveal"].includes(v.g.ph)?envoyer({t:"next"}):B[0]&&B[0].click():v.chef&&envoyer({t:"start"})}}function demarrer(){mettreAEchelle(),addEventListener("resize",mettreAEchelle),document.addEventListener("keydown",touches);let repos;const bouge=()=>{document.documentElement.classList.remove("immobile"),clearTimeout(repos),repos=setTimeout(()=>document.documentElement.classList.add("immobile"),2500)};addEventListener("mousemove",bouge),bouge(),history.pushState({},""),addEventListener("popstate",()=>{if(!S.view||Date.now()-sortie<4e3)return history.back();sortie=Date.now(),history.pushState({},""),notify("Appuie encore sur Retour pour quitter",!0,!0)}),render();const b=$(".tvh .btn");b&&b.focus()}const allume=f=>()=>{f(),MUSIC.lancer()};return Object.assign(ACTIONS,{tvouvre:allume(ouvrirTele),tvreprend:allume(reprendreSalon),plein(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>notify("Appuie sur F11 pour le plein écran",!0,!0))}}),{verdict:verdict2,echelle,compte,maj,ajuster,barre,accueil:accueilTele,demarrer,vue:v=>v.ecran?v.g?v.g.ph==="intro"?generique(v):JEUX[v.jeu].render(v):salonTele(v):manette(v)}})();JEUX.loupgarou={n:"Loup-garou",qui:"Dès 4 joueurs · 30 min",min:4,lien:!0,opts:{},d:"Des rôles secrets, et des loups parmi vous.",regles:"Tout le salon part pour le village de Brumeval avec le même code. L’appli mène le jeu, on peut ajouter des robots, et l’hôte ramène tout le monde au salon ensuite."};function copier(t,ok){const f=()=>{S.copie=ok,render(),setTimeout(()=>{S.copie=!1,render()},2200)};navigator.share&&matchMedia("(pointer:coarse)").matches?navigator.share({text:t}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(t).then(f,()=>{S.err="La copie a échoué.",render()})}const inviteLien=()=>new URL(lien("./",{rejoindre:S.view.code}),location.href).href;function barreHaut(){const v=S.view;return`<header class="haut">${S.role||S.page!=="accueil"?`<button class="pastille" data-a="${v&&v.host&&v.phase==="jeu"&&!v.seul?"lobby":S.role?"quitter":"accueil"}">‹ ${v&&v.host&&v.phase==="jeu"&&!v.seul?"Arrêter ce jeu":S.role?"Quitter":"Tous les jeux"}</button>`:`<button class="pastille profil" data-a="perso">${maTete(34)}<span>${esc(ME.name||"Ta tête")}</span></button>`}<span class="vide"></span>${v&&v.code?`<span class="pastille codeh">${esc(v.code)}</span>`:""}${S.inst&&!S.role?'<button class="pastille" data-a="install">Installer</button>':""}${v&&v.tele?"</header>":`<button class="pastille ico ${SFX.on?"":"coupe"}" data-a="sfx" aria-pressed="${SFX.on}" aria-label="Bruitages" title="Bruitages">${ICO.voice}</button><button class="pastille ico ${SFX.voix?"":"coupe"}" data-a="voix" aria-pressed="${SFX.voix}" aria-label="Voix de Midi et Minuit" title="Voix de Midi et Minuit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h18v12H11l-5 5v-5H3z"/><path d="M8 10h.01M12 10h.01M16 10h.01" stroke-linecap="round" stroke-width="2.6"/></svg></button><button class="pastille ico ${MUSIC.on?"":"coupe"}" data-a="music" aria-pressed="${MUSIC.on}" aria-label="Musique d’ambiance" title="Musique d’ambiance">${ICO.music}</button></header>`}`}const insec=t=>t.replace(/ ([?!:;])/g," $1");function carte(k,o={}){const j=JEUX[k]||{},n=insec(o.n||j.n),dans=`<span class="cad">${affiche(o.af||k,o.large)}<b>${n}</b></span><span class="sous"><strong>${o.qui||j.qui}</strong> ${o.d||j.d}</span>`;return o.href?`<a class="jeu ${o.cl||""}" href="${o.href}">${dans}</a>`:`<button class="jeu ${o.cl||""}" data-a="${o.a||"ouvrir"}" data-v="${k}">${dans}</button>`}function vAccueil(){const join=ld("sl-join"),sauve=ld("sl-host"),e=MOT.etat(),r=ld("frise-best");return`<main class="accueil"><section class="entree"><i class="soleil"></i><i class="lune" style="--r:.62"></i><div class="foule" aria-hidden="true">${[[1,1],[3,3],[4,4],null,[2,2]].map(x=>buste(x?{av:{m:x[0],q:x[1]}}:{av:ME.av,photo:ME.usePhoto?ME.photo:null})).join("")}</div><div class="titre"><h1 class="logo" aria-label="La grande soirée">${["La","grande","soirée"].map((m,i)=>`<span>${[...m].map((c,j)=>`<i style="--k:${i*3+j}">${c}</i>`).join("")}</span>`).join("")}</h1>
    <div class="portes"><form id="joinf"><label for="code">On t’a donné un code ?</label><div><input id="code" maxlength="4" placeholder="CODE" autocomplete="off" value="${esc(S.invite||join&&join.code||"")}"><button class="btn" type="submit">Rejoindre</button></div></form>
    <div class="ouvre"><p>C’est toi qui reçois ?</p><button class="btn b2 grand" data-a="ouvrir" data-v="quiz">Ouvrir un salon</button>${sauve&&sauve.code?`<button class="lienb" data-a="reprendre">Reprendre le salon ${esc(sauve.code)}</button>`:""}</div>
    ${S.err?`<p class="err" role="alert">${esc(S.err)}</p>`:""}</div></div></section>
  <section class="avec">${duo()}<div><h2>Ce soir, avec Midi et Minuit</h2><p>Ils lancent les jeux, posent les questions et commentent vos réponses. L’un s’emballe pour tout, l’autre pour rien.</p><button class="btn" data-a="ecouter">Écouter le duo</button></div></section>
  <section class="surtele"><svg viewBox="0 0 300 200" aria-hidden="true"><path fill="#1c1b22" d="M10 8H290V168H170V184H214V196H86V184H130V168H10Z"/><path fill="#1d4e89" d="M24 22H276V154H24Z"/><circle cx="118" cy="88" r="46" fill="#f3b32a"/><circle cx="182" cy="88" r="46" fill="#b5d6dc"/></svg><div><h2>Jouer sur la télé</h2><p>Ouvre ce site dans le navigateur de ta télé. Elle affiche le spectacle et un QR code, et chacun répond avec son téléphone.</p><a class="btn" href="${lien("tv.html")}">Ouvrir l’écran télé ici</a></div></section>
  <div class="progr"><h2>À plusieurs, chacun son écran</h2>
  <div class="jeux">${carte("quiz",{cl:"large",large:!0})}${["croquis","blindtest","intrus","menteurs"].map(k=>carte(k)).join("")}${carte("loupgarou",{cl:"large",large:!0})}${["connais","quidenous"].map(k=>carte(k)).join("")}</div>
  <h2>Seul ce soir</h2>
  <div class="jeux solo">${carte("mot",{a:"mot",n:"Le mot du soir",qui:e==="fini"?"Joué aujourd’hui":"3 min",d:e==="fini"?"Revois ton résultat, ou continue en jeu libre.":e==="encours"?"Ta partie du jour t’attend.":"Un mot secret par jour, six essais."})}${carte("frise",{a:"frise",n:"La frise",qui:r?`Ton record : ${r}`:"5 min",d:"Replace les événements dans l’histoire."})}${carte("quiz",{a:"solo",n:"Quiz en solo",qui:"5 min",d:"Le grand quiz, face à toi-même."})}${carte("blindtest",{a:"solo",n:"Blind test en solo",qui:"5 min",d:"Les mêmes extraits, contre la montre."})}</div>
  <footer><p>Sur téléphone, ajoute l’appli à ton écran d’accueil. Android : « Installer l’appli ». iPhone : Partager, puis « Sur l’écran d’accueil ».</p>${CREDIT}<p class="credit">Bruitages : instruments de la VCSL et public de freesound.org (CC0), <a href="sons/CREDITS.txt">détail</a>. Voix de Midi et Minuit : synthèse vocale Kokoro.</p></footer></div></main>`}const fenetre=(t,c)=>`<div class="voile"><div class="fen" role="dialog" aria-modal="true" aria-label="${t}">${c}</div></div>`;function render(){const v=S.view,g=v&&v.g;let et=$("#etat");et||(et=document.createElement("div"),et.id="etat",et.setAttribute("role","status"),document.body.appendChild(et)),et.innerHTML=(v&&S.status?`<p class="alerte">${esc(S.status)}</p>`:"")+S.toasts.map(n=>`<p class="${n.out?"out":""} ${n.cle?"cle":""} ${Date.now()-n.ts<400?"new":""}">${esc(n.t)}</p>`).join(""),JEUX.blindtest.son(v),SFX.muet=!!v&&v.tele&&!v.ecran;const k=[S.role,!!v,S.page,v&&v.phase,g&&g.ph,g&&g.i,g&&g.s].join("|"),neuf=k!==uKey,dessus=S.sur||S.atelier||S.nom;if(!neuf&&v&&v.ecran&&TV.maj(v)||!neuf&&!dessus&&!S.dessus&&g&&JEUX[v.jeu].maj&&JEUX[v.jeu].maj(v))return;S.dessus=dessus,uKey=k,neuf&&(U={});let h,monde="plateau0";S.role&&!v?h=`<div class="plateau simple"><div class="jeuz"><h1 class="q">Un instant…</h1><p role="status">${esc(S.status)}</p></div></div>`:v?(monde=v.jeu,h=v.tele?TV.vue(v):g?g.ph==="intro"?generique(v):JEUX[v.jeu].render(v):vSalon()):S.page==="mot"?(monde="mot",h=MOT.vue()):S.page==="frise"?(monde="frise",h=FRISE.vue()):h=window.TELE?TV.accueil():vAccueil(),h=(window.TELE?TV.barre(v):barreHaut())+h,S.sur&&v?h+=fenetre("Fermer le salon",'<h2>Fermer le salon ?</h2><p>Il se ferme pour tout le monde, et les scores de la soirée sont perdus.</p><div class="row"><button class="btn" data-a="quitter">Fermer le salon</button><button class="btn b2" data-a="rester">Rester</button></div>'):S.nom?h+=fenetre("Ton prénom",`<h2>Comment tu t’appelles ?</h2><form id="nomf"><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Ton prénom" autocomplete="given-name" aria-label="Ton prénom"><button class="btn">En piste</button></form><button class="lienb" data-a="nomnon">Annuler</button>`):S.atelier&&(h+=`<div class="voile"><div class="fen at" role="dialog" aria-modal="true" aria-label="Ton personnage">${S.portrait?atelier():vTete()}<button class="btn" data-a="${S.portrait?"portrait":"perso"}">${S.portrait?"Revenir à ma tête":"C’est moi !"}</button></div></div>`);const rac=document.documentElement,avant=rac.dataset.scene;rac.dataset.tele=!v||!v.tele?"":v.ecran?"ecran":"manette",rac.dataset.ph=g?g.ph+(g.s===v.moi?" moi":""):"",rac.dataset.monde=monde,rac.dataset.scene=v?g?g.ph==="intro"?"intro":g.ph==="fin"?"fin":g.ph==="annonce"?"annonce":"jeu":"salon":S.page==="accueil"&&!S.role?"accueil":S.page==="accueil"?"attente":"solo";const a=document.activeElement,id=a&&a.id,champs={},f0=$(".fen"),ft=f0&&f0.scrollTop;let sel=null;neuf||document.querySelectorAll("#app input:not([type=checkbox]):not([type=file])").forEach(x=>{x.id&&(champs[x.id]=x.value)});try{id&&a.selectionStart!=null&&(sel=[a.selectionStart,a.selectionEnd])}catch(e){}const bt=a&&a.dataset&&a.dataset.a?`[data-a="${a.dataset.a}"]${a.dataset.v!=null?`[data-v="${CSS.escape(a.dataset.v)}"]`:""}`:"";$("#app").innerHTML=h;for(const c in champs){const x=document.getElementById(c);x&&c!=="ttl"&&(c!=="nm"||S.nom)&&(x.value=champs[c])}if(id&&$("#"+id)){const x=$("#"+id);x.focus({preventScroll:!0});try{sel&&x.setSelectionRange(...sel)}catch(e){}}else bt&&!neuf&&$(bt)&&$(bt).focus({preventScroll:!0});if($(".fen")&&f0&&($(".fen").scrollTop=ft),estAff(),window.TELE&&TV.ajuster(),g&&g.ph!=="intro"&&JEUX[v.jeu].apres&&JEUX[v.jeu].apres(v),neuf){finSuspense(),scrollTo(0,0);const f=$(".saisie:not([hidden]) input");f&&matchMedia("(pointer:fine)").matches&&f.focus(),document.body.classList.remove("neuf"),document.body.offsetWidth,document.body.classList.add("neuf"),clearTimeout(S.fT),S.fT=setTimeout(()=>document.body.classList.remove("neuf"),1400);const change=avant&&avant!==rac.dataset.scene,att=g&&g.ph==="reveal"&&SUSPENSE[v.jeu]&&!calme()?SUSPENSE[v.jeu]:0;g?(att?suspense(v,g,att):SFX.jouer(sonDe(v,g)),SFX.muet?MUSIC.hold(!0):DUO.ecran(v,g,att)):(SFX.fond(!1),DUO.silence(),v&&!SFX.muet?DUO.accueil(v):MUSIC.hold(!1)),att||mouvement(v,g,change)}if(v&&!g){MUSIC.hold(!1);const n=v.players.filter(p=>p.on).length;!neuf&&S.nbj&&n>S.nbj&&(SFX.jouer("arrive"),SFX.muet||DUO.arrivee(v)),S.nbj=n}else v||(S.nbj=0);drawCrop(),veille()}const sonDe=(v,g)=>{var _a;return(_a={intro:"intro",annonce:"annonce",fin:g.erreur?"neutre":"fin",pret:"question",ecoute:"",prepa:""}[g.ph])!=null?_a:g.ph==="reveal"?v.ecran?Object.keys(g.gain||{}).length?"bon":"rate":g.gain&&g.gain[v.moi]?"bon":g.ma!=null||v.jeu==="blindtest"?"rate":"neutre":"question"},SUSPENSE={quiz:1600,connais:1600,quidenous:1600,menteurs:1600,intrus:1600};let suT=[];function finSuspense(){suT.forEach(clearTimeout),suT=[],document.body.classList.remove("suspense","bis")}function suspense(v,g,ms){const c=document.body.classList;c.add("suspense"),SFX.jouer("roulement"),document.querySelectorAll("[data-de]").forEach(z=>{z.dataset.a=z.textContent,z.textContent=z.dataset.de});const F=[...document.querySelectorAll(".reps.fini button,.defs.fini button")].map((b,i)=>b.classList.contains("bon")?-1:i).filter(i=>i>=0).sort((a,b)=>(a*7+(g.i||0)*3)%5-(b*7+(g.i||0)*3)%5),pas=Math.min(330,1e3/F.length);F.forEach((i,k)=>suT.push(setTimeout(()=>{const b=document.querySelectorAll(".reps.fini button,.defs.fini button")[i];b&&b.classList.add("out"),SFX.jouer("elimine")},420+k*pas))),suT.push(setTimeout(()=>{c.remove("suspense","neuf"),document.querySelectorAll("[data-a][data-de]").forEach(z=>z.textContent=z.dataset.a),document.body.offsetWidth,c.add("neuf","bis"),clearTimeout(S.fT),S.fT=setTimeout(()=>c.remove("neuf","bis"),1400),SFX.jouer(sonDe(v,g)),mouvement(v,g,!1)},ms))}const calme=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function eclat(cl,html,ms){const z=document.createElement("div");z.className=cl,z.setAttribute("aria-hidden","true"),z.innerHTML=html,document.body.appendChild(z),setTimeout(()=>z.remove(),ms)}function mouvement(v,g,change){if(calme())return;change&&(eclat("rideau","",900),SFX.jouer("rideau"));const L=[...document.querySelectorAll("[data-de]")].map(z=>({z,a:+z.dataset.de,b:+z.textContent})),t0=performance.now()+(g&&g.ph==="fin"?900:250);if(L.length){const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/900)),e=1-(1-k)**3;L.forEach(o=>o.z.textContent=Math.round(o.a+(o.b-o.a)*e)),k<1&&L[0].z.isConnected&&requestAnimationFrame(f)};f(performance.now())}const n=g?v.ecran?g.ph==="fin"?36:g.ph==="reveal"&&Object.keys(g.gain||{}).length?14:0:g.ph==="fin"?70:g.ph==="reveal"&&g.gain&&g.gain[v.moi]?26:0:0;n&&eclat("confettis",Array.from({length:n},(_,i)=>`<i style="left:${(Math.random()*100).toFixed(1)}%;--c:${["#e4472b","#f3b32a","#1d4e89","#1f7a5c","#f2b49c","#1c1b22"][i%6]};--x:${Math.round(Math.random()*160-80)}px;--s:${(.7+Math.random()).toFixed(2)};animation-delay:${(Math.random()*(n>30?1.6:.4)).toFixed(2)}s" class="f${i%4}"></i>`).join(""),n>30?5200:3600)}function veille(){S.wl||!navigator.wakeLock||!S.view||(S.wl=1,navigator.wakeLock.request("screen").then(l=>{S.wl=l,l.addEventListener("release",()=>{S.wl=null})}).catch(()=>{S.wl=null}))}document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&veille()});const avecNom=f=>{var _a;if(ME.name)return f();S.nom=f,render(),(_a=$("#nm"))==null||_a.focus()},UI={...ATUI,...ACTIONS,perso:()=>{S.atelier&&saveName(),S.atelier=!S.atelier,S.portrait=!1,render(),!S.atelier&&S.role==="client"&&S.send&&S.send(bonjour())},ouvrir:v=>avecNom(()=>ouvrirSalon(v)),solo:v=>avecNom(()=>ouvrirSalon(v,!0)),nomnon:()=>{S.nom=null,render()},frise:()=>{history.replaceState(null,"","#frise"),FRISE.aller()},sfx:()=>{SFX.basculer(),render()},voix:()=>{SFX.basculerVoix(),SFX.voix||DUO.silence(),render()},ecouter:()=>{var _a;return DUO.dire(REPLIQUES.bienvenue[S.duoN=(((_a=S.duoN)!=null?_a:-1)+1)%3])},reprendre:()=>avecNom(reprendreSalon),mot:()=>{history.replaceState(null,"","#mot"),MOT.aller()},accueil:()=>{history.replaceState(null,"",lien("./")),S.page="accueil",render()},motk:v=>MOT.touche(v),motlibre:()=>MOT.libre(),motpart:()=>MOT.partage(),inviter:()=>copier(inviteLien(),"Lien copié"),quitter:()=>{if(S.role==="host"&&H&&!H.seul){if(!S.sur&&H.players.some(p=>p.id!==ME.id&&!isBot(p.id)))return S.sur=!0,render();for(const id in conns)conns[id].send({t:"ferme"});sv(GARDE,null)}S.role==="client"&&sv("sl-join",null),S.role=null,setTimeout(()=>location.replace(lien("./")),300)},rester:()=>{S.sur=!1,render()},music:()=>{MUSIC.toggle(),render()},son:()=>SON.debloquer(),install:()=>{const e=S.inst;S.inst=null,e&&e.prompt(),render()}};["start","again","lobby","next","bot","zero","loup"].forEach(a=>UI[a]=()=>envoyer({t:a})),["jeu","kick","rep"].forEach(a=>UI[a]=v=>{a==="rep"&&SFX.jouer("valide"),envoyer({t:a,v})}),document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");b&&!b.disabled&&UI[b.dataset.a]&&UI[b.dataset.a](b.dataset.v)}),document.addEventListener("submit",e=>{if(e.preventDefault(),e.target.id==="joinf"){const c=$("#code").value.trim().toUpperCase();if(!okC(c))return S.err="Le code fait 4 caractères.",render();avecNom(()=>rejoindre(c))}if(e.target.id==="nomf"){const f=S.nom;saveName()&&f&&(S.nom=null,f())}if(e.target.dataset.f==="rep"){const x=e.target.querySelector("input"),t=x.value.trim();x.value="",t&&envoyer({t:"rep",v:t}),x.focus()}}),document.addEventListener("change",e=>{const o=e.target.dataset.opt;o&&envoyer({t:"opt",k:o,v:e.target.value})}),document.addEventListener("input",e=>{e.target.id==="btvol"&&SON.vol(+e.target.value)}),addEventListener("beforeinstallprompt",e=>{e.preventDefault(),S.inst=e,render()}),addEventListener("beforeunload",e=>{!window.TELE&&S.role==="host"&&H&&!H.seul&&H.phase==="jeu"&&H.g.ph!=="fin"&&(e.preventDefault(),e.returnValue="")}),!window.TELE&&"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{}),LOCAL&&(window.__sl={get H(){return H},S,act,DZ,BT,MOT,FRISE}),(()=>{if(window.TELE)return TV.demarrer();const o=(QS.get("ouvrir")||"").toUpperCase(),r=(QS.get("rejoindre")||"").toUpperCase(),s=ld("sl-host"),j=ld("sl-join");if((o||r)&&history.replaceState(null,"",lien("./")),okC(o)&&s&&s.code===o&&ME.name)return reprendreSalon();if(okC(r))return S.invite=r,ME.name?(S.patience=Date.now()+(QS.get("retour")?9e4:12e3),rejoindre(r)):avecNom(()=>rejoindre(r));if(j&&j.code&&ME.name)return rejoindre(j.code);if(location.hash==="#mot")return MOT.aller();if(location.hash==="#frise")return FRISE.aller();render()})();
