(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Tf=.86,bo=58,Ag={hit:.04,pulse:.052,tesla:.07,rail:.09,mortar:.1,cryo:.06,prism:.055,boom:.07,shatter:.08,kill:.05,hqhit:.08,overload:.18,wiresnap:.08};function Rg(){const n=window;return window.AudioContext??n.webkitAudioContext??null}function Af(){const n=navigator;try{n.audioSession&&(n.audioSession.type="playback")}catch{}}function Cg(n){return n<=0?0:n>=1?1:n}function Ig(n){const e=Math.floor(n.sampleRate*1.5),t=n.createBuffer(1,e,n.sampleRate),i=t.getChannelData(0);let r=0;for(let s=0;s<e;s++){const o=Math.random()*2-1;r=r*.86+o*.14,i[s]=o*.72+r*.28}return t}function dl(n){for(const e of n)try{e.disconnect()}catch{}}function Pg(){let n=null,e=null,t=null,i=!1,r=null,s=null,o=null,a=null,c=null,l=null,u=null,d=null,f=!1,h=0,p=!1,v=0,m=0,g=!1,b=!1;const S={};function y(){return n?n.currentTime:0}function A(){!e||!n||e.gain.setValueAtTime(i?0:Tf,n.currentTime)}function R(){return n!==null&&e!==null&&t!==null}function x(_){const G=_.createBuffer(1,1,22050),B=_.createBufferSource();B.buffer=G;const ee=_.createGain();ee.gain.value=1e-4,B.connect(ee),ee.connect(e??_.destination),B.start(0)}function E(){if(!R()||i)return;const _=y();k("square",1480,920,.05,.16,.002,_),k("triangle",1860,1240,.08,.2,.003,_+.03),k("sine",2480,1760,.11,.12,.004,_+.07),k("square",740,520,.06,.08,.002,_+.02)}function P(){if(!R()||i)return;const _=y();k("sine",660,660,.09,.28,.004,_),k("triangle",990,990,.12,.22,.005,_+.07),k("sine",1320,1180,.14,.16,.006,_+.14)}function L(){H(),j(),b&&(b=!1,P())}function F(_){if(Af(),n)x(n);else{const B=Rg();if(!B)return;n=new B,e=n.createGain(),e.gain.value=i?0:Tf;const ee=n.createDynamicsCompressor();ee.threshold.value=-16,ee.knee.value=10,ee.ratio.value=3.4,ee.attack.value=.003,ee.release.value=.14,e.connect(ee),ee.connect(n.destination),t=Ig(n),x(n)}const G=!g||!!(_?.chime&&!g);g=!0,G&&!i&&(b=!0),n.state!=="running"?n.resume().then(()=>L()).catch(()=>{}):L()}function H(){!n||!e||!t||f||(r=n.createGain(),r.gain.value=0,r.connect(e),s=n.createOscillator(),s.type="sine",s.frequency.value=bo,o=n.createGain(),o.gain.value=.42,s.connect(o),o.connect(r),s.start(),a=n.createOscillator(),a.type="square",a.frequency.value=bo*2,c=n.createGain(),c.gain.value=0,a.connect(c),c.connect(r),a.start(),l=n.createBufferSource(),l.buffer=t,l.loop=!0,u=n.createBiquadFilter(),u.type="lowpass",u.frequency.value=200,u.Q.value=.7,d=n.createGain(),d.gain.value=0,l.connect(u),u.connect(d),d.connect(r),l.start(),f=!0)}function j(){if(!n||!f||!r||!s||!a||!c||!u||!d)return;const _=n.currentTime,G=h,B=p,ee=G*(B?.5:.28);r.gain.setTargetAtTime(ee,_,.08),c.gain.setTargetAtTime(B?.08+G*.12:0,_,.06),d.gain.setTargetAtTime(G*(B?.28:.07),_,.08),u.frequency.setTargetAtTime(B?980:210,_,.1),s.frequency.setTargetAtTime(B?46:bo+G*10,_,.12),a.frequency.setTargetAtTime(B?92+G*18:bo*2,_,.12)}function U(_,G,B,ee){const oe=n.createGain(),de=Math.max(.003,G),Me=Math.max(.01,B);return oe.gain.setValueAtTime(1e-4,ee),oe.gain.exponentialRampToValueAtTime(Math.max(2e-4,_),ee+de),oe.gain.exponentialRampToValueAtTime(1e-4,ee+de+Me),oe.connect(e),oe}function K(_,G,B,ee,oe){const de=n.createGain(),Me=Math.max(.003,G),Pe=Math.max(.01,B),ae=Math.max(.02,ee),Ce=Math.max(2e-4,_);return de.gain.setValueAtTime(1e-4,oe),de.gain.exponentialRampToValueAtTime(Ce,oe+Me),de.gain.setValueAtTime(Ce,oe+Me+Pe),de.gain.exponentialRampToValueAtTime(1e-4,oe+Me+Pe+ae),de.connect(e),de}function k(_,G,B,ee,oe,de=.004,Me=y()){if(!n)return;const Pe=n.createOscillator();Pe.type=_,Pe.frequency.setValueAtTime(Math.max(20,G),Me),B!==null&&Pe.frequency.exponentialRampToValueAtTime(Math.max(20,B),Me+ee);const ae=U(oe,de,ee,Me);Pe.connect(ae),Pe.start(Me),Pe.stop(Me+de+ee+.02),Pe.onended=()=>dl([Pe,ae])}function W(_,G,B,ee,oe,de,Me=.012,Pe=y()){if(!n)return;const ae=n.createOscillator();ae.type=_;const Ce=Me+ee+oe;ae.frequency.setValueAtTime(Math.max(20,G),Pe),B!==null&&ae.frequency.exponentialRampToValueAtTime(Math.max(20,B),Pe+Ce);const qe=K(de,Me,ee,oe,Pe);ae.connect(qe),ae.start(Pe),ae.stop(Pe+Ce+.03),ae.onended=()=>dl([ae,qe])}function ne(_,G,B,ee,oe=1,de=y()){J(_,G,B,ee,ee,oe,de)}function J(_,G,B,ee,oe,de=1,Me=y(),Pe=.003){if(!n||!t)return;const ae=n.createBufferSource();ae.buffer=t,ae.loop=!0;const Ce=n.createBiquadFilter();Ce.type=B,Ce.frequency.setValueAtTime(Math.max(40,ee),Me),oe!==ee&&Ce.frequency.exponentialRampToValueAtTime(Math.max(40,oe),Me+_),Ce.Q.value=de;const qe=U(G,Pe,_,Me);ae.connect(Ce),Ce.connect(qe),ae.start(Me),ae.stop(Me+_+.03),ae.onended=()=>dl([ae,Ce,qe])}function ce(){k("sine",920,640,.05,.28),k("triangle",1380,980,.035,.12)}function fe(){const _=y();k("square",1480,2100,.028,.11,.002,_),k("sine",740,980,.04,.08,.003,_+.012)}function Ne(){const _=y();k("triangle",620,1240,.05,.16,.004,_),k("sine",1240,1860,.07,.12,.003,_+.03),ne(.018,.12,"highpass",2800,.7,_)}function $e(){const _=y();ne(.055,.22,"highpass",1800,.8,_),k("sawtooth",380,2100,.07,.12,.003,_),k("square",1400,2400,.035,.06,.002,_+.02)}function re(){const _=y();ne(.028,.28,"highpass",2800,.7,_),k("square",1680,420,.045,.14,.002,_),k("sawtooth",740,180,.12,.12,.003,_+.012),k("triangle",220,90,.09,.08,.004,_+.02)}function ye(){const _=y();k("sine",180,90,.12,.34,.004,_),k("triangle",520,380,.07,.18,.003,_),ne(.05,.18,"bandpass",900,1.2,_),k("sine",240,70,.16,.22,.006,_+.04)}function Ie(){const _=y();ne(.12,.28,"bandpass",1800,2.4,_),k("sawtooth",220,48,.22,.18,.004,_),k("square",880,140,.16,.1,.003,_+.02),J(.28,.16,"highpass",3200,400,1.6,_+.04)}function ze(){const _=y();k("sawtooth",90,42,.34,.28,.006,_),k("square",1400,220,.28,.12,.003,_),J(.32,.22,"bandpass",2400,280,2.2,_),ne(.08,.18,"highpass",4200,.7,_+.02)}function Se(){const _=y();for(let G=0;G<3;G++){const B=_+G*.09;k("sine",160,48,.16,.28,.004,B),ne(.1,.2,"lowpass",700,.8,B)}}function Ve(){const _=y();k("triangle",520,980,.18,.16,.008,_),k("sine",1040,420,.22,.12,.006,_+.04),ne(.14,.14,"bandpass",2600,1.8,_)}function Bt(){const _=y();for(let G=0;G<6;G++)ne(.02,.16,"highpass",2800,.7,_+G*.035),k("square",180,70,.03,.1,.002,_+G*.035)}function We(){const _=y();k("sine",1400,420,.22,.14,.01,_),k("triangle",880,220,.26,.12,.008,_+.03),ne(.16,.12,"highpass",3600,.8,_)}function bt(){const _=y();k("square",196,160,.07,.12,.004,_),k("square",147,120,.09,.12,.004,_+.08)}function St(){const _=y();ne(.018,.3,"highpass",3200,.6,_),ne(.038,.22,"bandpass",1400,1.6,_),k("sine",168,62,.055,.38,.002,_),k("square",92,48,.04,.1,.002,_),k("triangle",980,420,.028,.08,.002,_)}function Ze(){const _=y();ne(.07,.32,"bandpass",2800,3.2,_),ne(.05,.18,"highpass",3600,.8,_+.016),ne(.045,.16,"bandpass",1900,2.6,_+.038),ne(.04,.14,"highpass",4200,.7,_+.062),k("square",2650,1480,.038,.09,.002,_),k("sawtooth",3180,1720,.032,.07,.002,_+.022),k("square",2100,980,.028,.06,.002,_+.048),k("square",1420,640,.03,.05,.002,_+.07)}function Kt(){const _=y();k("sine",78,24,.28,.48,.004,_),k("sawtooth",2100,140,.14,.2,.002,_),k("square",420,70,.12,.1,.003,_),J(.12,.22,"bandpass",2400,700,1.8,_),ne(.06,.16,"highpass",3800,.7,_),k("sine",46,22,.22,.16,.01,_+.04)}function Gt(){const _=y();k("sine",92,38,.16,.4,.004,_),k("triangle",150,70,.1,.12,.003,_),J(.18,.2,"bandpass",380,1600,1.1,_,.008),ne(.08,.14,"lowpass",520,.8,_),k("sine",540,1280,.14,.07,.02,_+.03)}function fn(){const _=y();k("sine",2093,2480,.16,.16,.006,_),k("triangle",2637,2210,.18,.07,.008,_+.012),k("sine",3136,2790,.14,.05,.01,_+.028),k("sine",1760,1980,.12,.05,.008,_+.02),ne(.09,.12,"highpass",5200,.6,_),J(.14,.1,"bandpass",6400,2800,2.4,_+.02)}function Dt(){const _=y();W("sawtooth",740,860,.1,.12,.18,.018,_),W("square",1480,1620,.08,.1,.04,.02,_),W("sine",370,390,.12,.1,.08,.02,_),J(.2,.08,"bandpass",1800,2600,3.4,_,.02),k("sine",2200,1800,.08,.04,.01,_+.04)}function Un(){const _=y();ne(.022,.16,"highpass",2400,.7,_),k("square",1860,920,.026,.1,.002,_),k("sine",240,110,.04,.1,.002,_)}function qt(){const _=y();ne(.09,.24,"bandpass",900,1.2,_),ne(.05,.14,"highpass",2200,.7,_),k("sawtooth",380,62,.12,.16,.003,_),k("sine",140,42,.14,.18,.003,_),k("square",210,70,.07,.07,.003,_+.018)}function hn(){const _=y();ne(.08,.22,"highpass",3400,.6,_),J(.16,.14,"bandpass",5200,1800,1.6,_);const G=[2480,3120,3760,1980,4210];for(let B=0;B<G.length;B++){const ee=G[B];k("sine",ee,ee*.62,.07+B*.012,.07,.002,_+B*.016)}k("triangle",880,240,.12,.08,.003,_+.02)}function pn(){const _=y();k("sine",68,22,.42,.42,.005,_),k("triangle",110,36,.28,.16,.006,_),J(.38,.28,"lowpass",900,180,.7,_,.004),ne(.08,.2,"bandpass",700,1.1,_),k("square",180,48,.1,.08,.003,_)}function mn(){const _=y();W("square",118,96,.08,.1,.16,.006,_),W("sawtooth",236,188,.07,.1,.08,.006,_),k("square",92,78,.1,.14,.004,_+.14),k("square",84,70,.12,.12,.004,_+.28),J(.46,.14,"bandpass",280,760,2.6,_),ne(.18,.1,"highpass",1800,.8,_+.06)}function z(){const _=y();W("sawtooth",420,280,.16,.08,.22,.02,_),W("square",210,140,.16,.08,.12,.02,_),W("sawtooth",420,280,.16,.08,.22,.02,_+.22),W("square",210,140,.16,.08,.12,.02,_+.22),ne(.2,.12,"bandpass",600,1.4,_)}function an(){const _=y();W("sawtooth",185,185,.18,.1,.28,.02,_),W("square",185,185,.18,.1,.1,.02,_),W("sawtooth",233,233,.22,.12,.3,.02,_+.22),W("square",233,233,.22,.12,.12,.02,_+.22),k("sine",92,92,.2,.16,.02,_),k("sine",116,116,.24,.16,.02,_+.22)}function wt(){const _=y();k("sine",523,523,.09,.24,.004,_),k("sine",784,784,.11,.22,.004,_+.07),k("triangle",1046,988,.1,.12,.005,_+.12)}function Et(){const _=y();k("triangle",140,110,.12,.14,.01,_),ne(.1,.1,"bandpass",600,1.5,_),k("sine",660,880,.08,.08,.004,_+.06)}function ge(){const _=y();k("sine",392,392,.08,.2,.004,_),k("sine",523,523,.08,.2,.004,_+.07),k("sine",659,659,.09,.2,.004,_+.14),k("sine",784,784,.14,.22,.005,_+.21),k("triangle",1568,1568,.1,.05,.006,_+.21),k("sine",1046,1318,.12,.04,.008,_+.24)}function zt(){const _=y();k("sine",110,220,.28,.16,.02,_),ne(.22,.16,"lowpass",420,.8,_);const G=[392,523,659,784,1046,1318];for(let B=0;B<G.length;B++){const ee=G[B],oe=_+.08+B*.09;k("triangle",ee,ee,.2,.15,.008,oe),k("sine",ee*2,ee*2,.16,.05,.006,oe)}W("sine",523,523,.24,.34,.1,.02,_+.64),W("triangle",784,784,.22,.36,.1,.02,_+.64),k("sine",1568,2093,.22,.06,.01,_+.7)}function Oe(){const _=y(),G=[392,494,587,784,988];for(let B=0;B<G.length;B++){const ee=G[B],oe=_+B*.1;k("triangle",ee,ee,.18,.14,.01,oe),k("sine",ee*2,ee*2,.14,.05,.008,oe)}W("sine",392,392,.22,.28,.1,.02,_+.52),W("sine",494,494,.22,.28,.08,.02,_+.52),W("sine",587,587,.22,.28,.08,.02,_+.52),W("triangle",784,784,.2,.3,.1,.02,_+.52)}function Ge(){const _=y();k("sine",220,660,.28,.16,.01,_),k("triangle",330,880,.32,.12,.012,_+.04),W("sine",784,784,.18,.22,.08,.02,_+.22),W("sine",988,988,.16,.24,.07,.02,_+.28),ne(.08,.1,"highpass",2400,.8,_)}function C(){const _=y(),G=[392,330,262,196,147];for(let B=0;B<G.length;B++){const ee=G[B];k("sawtooth",ee,ee*.9,.22,.1,.014,_+B*.15),k("sine",ee*.5,ee*.46,.24,.08,.016,_+B*.15)}k("sine",55,32,.4,.18,.02,_+.7)}function w(){const _=y();k("sine",64,26,.34,.5,.004,_),J(.22,.24,"lowpass",700,220,.7,_),k("square",196,72,.14,.12,.003,_),k("sawtooth",110,48,.18,.1,.004,_+.02),ne(.08,.14,"bandpass",480,1.4,_)}function V(){const _=y();W("square",146,118,.1,.12,.18,.004,_),W("sawtooth",292,210,.09,.12,.1,.004,_),k("square",98,72,.12,.14,.003,_+.12),k("square",156,88,.1,.12,.003,_+.22),J(.38,.16,"bandpass",420,1400,2.8,_),ne(.14,.12,"highpass",2600,.7,_+.04),ne(.1,.1,"bandpass",780,2.2,_+.18)}function he(){const _=y();ne(.022,.38,"highpass",3600,.6,_),k("square",2100,380,.038,.24,.002,_),k("sawtooth",960,140,.11,.14,.002,_+.008),k("triangle",280,70,.1,.1,.003,_+.018),J(.09,.12,"bandpass",2400,600,1.4,_+.01)}function se(_){if(!R()||i)return;n.state!=="running"&&n.resume().then(()=>L()).catch(()=>{});const G=y(),B=Ag[_];if(B!==void 0){const ee=S[_]??-1;if(G-ee<B)return;S[_]=G}switch(_){case"tap":ce();break;case"chirp":fe();break;case"info":Ne();break;case"wire":$e();break;case"unwire":re();break;case"place":ye();break;case"deny":bt();break;case"pulse":St();break;case"tesla":Ze();break;case"rail":Kt();break;case"mortar":Gt();break;case"cryo":fn();break;case"prism":Dt();break;case"hit":Un();break;case"kill":qt();break;case"shatter":hn();break;case"boom":pn();break;case"brownout":mn();break;case"overload":V();break;case"wiresnap":he();break;case"horn":an();break;case"claim":wt();break;case"extract":Et();break;case"upgrade":ge();break;case"victory":Oe();break;case"defeat":C();break;case"hqhit":w();break;case"chime":P();break;case"emp":Ie();break;case"hyperbeam":ze();break;case"cluster":Se();break;case"flare":Ve();break;case"storm":Bt();break;case"freeze":We();break;case"basetier":zt();break;case"klaxon":z();break;case"pickup":E();break;case"fuse":Ge();break}}function pe(_){i=_,A(),!_&&R()&&P()}function ve(){return i}function te(){return n?.state??"uninitialized"}function ie(_,G){h=Cg(_),p=G,R()&&(H(),j())}function me(_){if(!R()||!f||!s||!a||!u)return;const G=_>0?_:0;if(v+=G,m+=G,m<.04)return;m=0;const B=n.currentTime,ee=p,oe=ee?8.5:2.1,de=ee?7:1.4,Me=ee?46:bo+h*10,Pe=Math.sin(v*oe)*de;s.frequency.setTargetAtTime(Math.max(28,Me+Pe),B,.04),ee&&(a.frequency.setTargetAtTime(88+Math.sin(v*13)*14,B,.03),u.frequency.setTargetAtTime(820+Math.sin(v*11)*220,B,.05))}return Af(),{unlock:F,setMuted:pe,muted:ve,contextState:te,play:se,setHum:ie,tick:me}}const Bs=.26,Yo=4.8;function Rf(n,e){return n>=2?e==="b"?"#10b981":"#f43f5e":n>=1?"#f59e0b":"#38bdf8"}const Cf=9,mt=28,Up=300,Lg=140,Dg=22,Ng=0,Io=140,kg=75,Ug=50,zs=15,Vt=3.05,Ko=2.55,Fp=4.6,xd=1800,su=[1,1.28,1.55],ou=[0,22,40],Op=[0,6,12],Vn={1:{tier:1,name:"Copper Wire",short:"Copper",capacityW:600,range:2.45,lossPerHex:.045,costIron:0,costCrystal:0},2:{tier:2,name:"HV Armored Cable",short:"HV",capacityW:1800,range:3.45,lossPerHex:.012,costIron:10,costCrystal:1},3:{tier:3,name:"Superconductor Conduit",short:"SC",capacityW:5200,range:4.85,lossPerHex:0,costIron:18,costCrystal:4}},Nn=[{q:1,r:0},{q:1,r:-1},{q:0,r:-1},{q:-1,r:0},{q:-1,r:1},{q:0,r:1}];function ue(n,e){return`${n},${e}`}function Bp(n){const[e,t]=n.split(",").map(Number);return{q:e??0,r:t??0}}function au(n,e){return{q:n.q+e.q,r:n.r+e.r}}function be(n,e){const t=n.q-e.q,i=n.r-e.r,r=-t-i;return(Math.abs(t)+Math.abs(i)+Math.abs(r))/2}function yt(n){return Nn.map(e=>au(n,e))}function is(n,e){if(e<=0)return[{...n}];const t=[];let i=au(n,{q:Nn[4].q*e,r:Nn[4].r*e});for(let r=0;r<6;r++)for(let s=0;s<e;s++)t.push(i),i=au(i,Nn[r]);return t}function Fg(n,e){const t=[{...n}];for(let i=1;i<=e;i++)t.push(...is(n,i));return t}function Je(n,e,t=mt){const i=t*(Math.sqrt(3)*n+Math.sqrt(3)/2*e),r=t*(3/2*e);return{x:i,y:r}}function Bc(n,e,t=mt){const i=(Math.sqrt(3)/3*n-.3333333333333333*e)/t,r=2/3*e/t;return Og(i,r)}function Og(n,e){const t=-n-e;let i=Math.round(n),r=Math.round(e);const s=Math.round(t),o=Math.abs(i-n),a=Math.abs(r-e),c=Math.abs(s-t);return o>a&&o>c?i=-r-s:a>c&&(r=-i-s),{q:i,r}}function _d(n,e,t=mt){const i=[];for(let r=0;r<6;r++){const s=Math.PI/180*(60*r-30);i.push({x:n+t*Math.cos(s),y:e+t*Math.sin(s)})}return i}function Xn(n,e){return be(n,{q:0,r:0})<=e}function no(n,e){return n.get(ue(e.q,e.r))}function $r(n,e,t){return Math.max(e,Math.min(t,n))}function dt(n,e,t,i){const r=n-t,s=e-i;return Math.hypot(r,s)}function _n(n){const e=n<0?"-":"",t=Math.abs(n);return t>=1e3?`${e}${(t/1e3).toFixed(2)} kW`:`${e}${Math.round(t)} W`}function $n(n){return $n.n+=1,`${n}_${$n.n}_${Math.random().toString(36).slice(2,7)}`}$n.n=1;function zc(n){let e=n>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}function dn(n,e,t){let i=t|0;return i=Math.imul(i^n*374761393,668265263),i=Math.imul(i^e*1274126177,2246822519),i^=i>>>13,(i>>>0)/4294967296}function fl(n,e,t){const i=n*.55+e*.28,r=e*.62,s=Math.floor(i),o=Math.floor(r),a=i-s,c=r-o,l=a*a*(3-2*a),u=c*c*(3-2*c),d=dn(s,o,t),f=dn(s+1,o,t),h=dn(s,o+1,t),p=dn(s+1,o+1,t),v=d+(f-d)*l,m=h+(p-h)*l;return v+(m-v)*u}function Hs(n,e,t){return fl(n,e,t)*.55+fl(n*2.1,e*2.1,t+19)*.3+fl(n*4.3,e*4.3,t+47)*.15}function br(n,e){const t=e.slice();for(let i=t.length-1;i>0;i--){const r=Math.floor(n()*(i+1)),s=t[i];t[i]=t[r],t[r]=s}return t}const Ke={q:0,r:0};function Bg(n,e){const t=zc(n>>>0),i=new Map;for(const s of Fg(Ke,e)){const o=be(s,Ke),a=o===0;i.set(ue(s.q,s.r),{q:s.q,r:s.r,biome:a?"hq":"plains",resource:null,claimed:o<=1,portal:!1,structureId:a?"hq":null,elevation:a?.35:.3,impassable:!1,visible:!1,explored:!1,landmark:"none"})}zg(i,n,t,e),qg(i,n,t,e),Zg(i,n,t,e),Df(i,n,e),t1(i,n,t,e),hl(i),If(i),pl(i,e),r1(i),pl(i,e),b1(i,n,e),pl(i,e),a1(i,n),Df(i,n,e),hl(i),If(i),c1(i,n),l1(i,n),Uf(i,n);const r=u1(i,t,e);return f1(i,r,e),h1(i,t,e),x1(i,n),M1(i,n,t,e),Uf(i,n),S1(i),hl(i),m1(i,t,e),{tiles:i,portals:r,radius:e}}function et(n,e){return n.get(ue(e.q,e.r))}function Ls(n){return!!n&&!n.impassable&&n.biome!=="ridge"}function hl(n){const e=n.get(ue(0,0));e&&(e.biome="hq",e.resource=null,e.claimed=!0,e.portal=!1,e.structureId="hq",e.elevation=.35,e.impassable=!1)}function If(n){for(const e of n.values()){const t=be(e,Ke);t!==0&&(e.claimed=t<=1,t<=1&&((e.biome==="ridge"||e.biome==="hq")&&(e.biome="plains"),e.impassable=!1,e.portal=!1,e.structureId=null))}}function Yr(n,e,t){return Hs(n,e,t+11)*.7+Hs(n,e,t+73)*.3}function _r(n,e,t){return Hs(n,e,t+211)*.65+Hs(n,e,t+307)*.35}function zg(n,e,t,i){const r=[];for(const l of n.values())be(l,Ke)>=2&&r.push({q:l.q,r:l.r});if(r.length===0)return;const s=r.map(l=>({h:l,n:Yr(l.q,l.r,e)})).sort((l,u)=>l.n-u.n),o=.18+t()*.08,a=Math.max(0,Math.min(s.length-1,Math.floor(s.length*(1-o)))),c=s[a]?.n??.58;for(const{h:l,n:u}of s)if(u>=c){const d=et(n,l);d&&(d.biome="desert")}Hg(n,e,t,i),Wg(n,i),Gg(n,e,i),Vg(n,e)}function Hg(n,e,t,i){const r=[];for(const c of n.values()){const l=be(c,Ke);l>=3&&l<=Math.max(3,i-1)&&r.push({q:c.q,r:c.r})}if(r.length===0)return;const s=br(t,r).sort((c,l)=>Yr(l.q,l.r,e+91)-Yr(c.q,c.r,e+91)),o=2+(t()<.5?1:0),a=[];for(const c of s)if(!a.some(l=>be(l,c)<4)&&(a.push(c),a.length>=o))break;for(const c of a){const l=1.5+t()*1.1;for(const u of n.values()){if(be(u,Ke)<2||u.biome==="hq")continue;const d=be(u,c);if(d>l+.5)continue;const f=Yr(u.q,u.r,e+91);(d<=l-.35||f>.48)&&(u.biome="desert")}}}function zp(n){const e=new Set;for(const t of n.values())t.biome==="desert"&&e.add(ue(t.q,t.r));return e}function Md(n,e){const t=new Set;for(const i of n.values())i.biome===e&&t.add(ue(i.q,i.r));return t}function rs(n){const e=new Set,t=[];for(const i of n){if(e.has(i))continue;const r=[],s=[i];for(e.add(i);s.length>0;){const o=s.pop();r.push(o);const[a,c]=o.split(","),l={q:Number(a),r:Number(c)};for(const u of yt(l)){const d=ue(u.q,u.r);n.has(d)&&!e.has(d)&&(e.add(d),s.push(d))}}t.push(r)}return t}function Wg(n,e){for(const t of rs(zp(n)))if(!(t.length>=3))for(const i of t){const r=n.get(i);r&&r.biome==="desert"&&(r.biome="plains")}for(const t of n.values()){if(t.biome!=="plains"||be(t,Ke)<2)continue;let i=0;for(const r of yt(t))Xn(r,e)&&et(n,r)?.biome==="desert"&&(i+=1);i>=5&&(t.biome="desert")}}function Gg(n,e,t){const i=zp(n);if((rs(i).sort((a,c)=>c.length-a.length)[0]?.length??0)>=8&&i.size>=12)return;let s=null,o=-1;for(const a of n.values()){const c=be(a,Ke);if(c<3||c>Math.max(3,t-1))continue;const l=Yr(a.q,a.r,e+91);l>o&&(o=l,s={q:a.q,r:a.r})}if(s)for(const a of n.values())be(a,Ke)<2||a.biome==="hq"||be(a,s)<=2&&(a.biome="desert")}function Vg(n,e){const t=[...n.values()].filter(o=>o.biome==="desert"),i=[...n.values()].filter(o=>be(o,Ke)>=2).length,r=Math.max(12,Math.floor(i*.32));if(t.length<=r)return;t.sort((o,a)=>Yr(o.q,o.r,e)-Yr(a.q,a.r,e));let s=t.length-r;for(const o of t){if(s<=0)break;let a=0;for(const c of yt(o))et(n,c)?.biome==="desert"&&(a+=1);a<=3&&(o.biome="plains",s-=1)}}function qg(n,e,t,i){const r=is(Ke,i);if(r.length<6)return;const s=t()<.48?2:3,o=r.length,a=Math.floor(t()*o),c=new Set,l=new Set;let u=0;for(let d=0;d<s*6&&u<s;d++){let h=(a+Math.round(u*o/s)+Math.floor((t()-.5)*3)+o)%o,p=0;for(;Pf(l,h,o,4)&&p<o;)h=(h+1)%o,p+=1;const v=r[h];if(!v)continue;const m=Math.floor((t()-.5)*Math.max(2,Math.floor(i*.7)));let g=(h+Math.floor(o/2)+m+o)%o;for(p=0;Pf(l,g,o,3)&&p<o;)g=(g+1)%o,p+=1;const b=r[g];if(!b||be(v,b)<i)continue;const S=$g(n,v,b,t,i,c),y=e+140+u*19+d,A=S?Kg(rc(v,S,i,y,c),rc(S,b,i,y+3,c)):rc(v,b,i,y,c);if(A.length<i+1||!Yg(A))continue;const R=new Set(A.map(P=>ue(P.q,P.r)));if(R.size<A.length*.9)continue;let x=0,E=0;for(const P of R){c.has(P)&&(x+=1);const[L,F]=P.split(","),H={q:Number(L),r:Number(F)};for(const j of yt(H))c.has(ue(j.q,j.r))&&!R.has(ue(j.q,j.r))&&(E+=1)}if(!(x>1||E>3)){for(const P of A){const L=et(n,P);!L||L.biome==="hq"||(L.biome="stream",c.add(ue(P.q,P.r)))}l.add(h),l.add(g),u+=1}}u<2&&Xg(n,e,i,c,u)}function Xg(n,e,t,i,r){const s=is(Ke,t),o=s.length;if(!(o<6))for(let a=r;a<2;a++){const c=s[Math.floor(a*o/3)%o],l=s[Math.floor(a*o/3+o/2)%o];if(!c||!l)continue;const u=rc(c,l,t,e+900+a,i);for(const d of u){const f=et(n,d);!f||f.biome==="hq"||(f.biome="stream",i.add(ue(d.q,d.r)))}}}function Pf(n,e,t,i){for(const r of n)if(Math.min((e-r+t)%t,(r-e+t)%t)<i)return!0;return!1}function $g(n,e,t,i,r,s=new Set){const o={q:Math.round((e.q+t.q)/2),r:Math.round((e.r+t.r)/2)},a=be(e,t),c=[],l=[];for(const d of n.values()){const f=be(d,Ke);if(f<2||f>Math.max(2,r-3)||d.biome==="hq")continue;const h={q:d.q,r:d.r};s.has(ue(h.q,h.r))||be(h,e)<3||be(h,t)<3||be(h,o)>4||(l.push(h),be(e,h)+be(h,t)>=a+2&&c.push(h))}const u=c.length>0?c:l;return u.length===0?null:u[Math.floor(i()*u.length)]??null}function Yg(n){for(let e=1;e<n.length;e++){const t=n[e-1],i=n[e];if(!t||!i||be(t,i)!==1)return!1}return n.length>0}function Kg(n,e){if(n.length===0)return e;if(e.length===0)return n;const t=n.slice(),i=n[n.length-1],r=i&&e[0]&&i.q===e[0].q&&i.r===e[0].r?1:0;for(let s=r;s<e.length;s++){const o=e[s];o&&t.push(o)}return t}function yd(n,e){if(n<0||e<0)return 0;const t=Math.min((e-n+6)%6,(n-e+6)%6);return t===0?0:t===1?.28:t===2?.85:1.6}function rc(n,e,t,i,r){const s=ue(e.q,e.r),o=`${n.q},${n.r},-1`,a=[{key:o,g:0,f:be(n,e)}],c=new Map,l=new Map;c.set(o,null),l.set(o,0);let u=null;for(;a.length>0;){let h=0;for(let b=1;b<a.length;b++)(a[b]?.f??1/0)<(a[h]?.f??1/0)&&(h=b);const p=a.splice(h,1)[0];if(!p)break;if(p.g>(l.get(p.key)??1/0))continue;const v=p.key.split(","),m={q:Number(v[0]),r:Number(v[1])},g=Number(v[2]);if(m.q===e.q&&m.r===e.r){u=p.key;break}for(let b=0;b<6;b++){const S=Nn[b];if(!S)continue;const y={q:m.q+S.q,r:m.r+S.r};if(!Xn(y,t)||y.q===0&&y.r===0)continue;const A=`${y.q},${y.r},${b}`,R=Jg(y,m,n,e,t,i,r,g,b),x=p.g+R;x>=(l.get(A)??1/0)||(c.set(A,p.key),l.set(A,x),a.push({key:A,g:x,f:x+be(y,e)}))}}if(!u)return Lf(n,e,t,i,r);const d=[];let f=u;for(;f;){const h=f.split(",");d.push({q:Number(h[0]),r:Number(h[1])}),f=c.get(f)??null}return d.reverse(),d[d.length-1]&&ue(d[d.length-1].q,d[d.length-1].r)!==s?Lf(n,e,t,i,r):d}function Jg(n,e,t,i,r,s,o,a,c){const l=be(n,Ke);let u=1+Hs(n.q,n.r,s)*1.35;u+=dn(n.q,n.r,s+5)*.22,u+=yd(a,c);const d=ue(n.q,n.r),f=n.q===t.q&&n.r===t.r||n.q===i.q&&n.r===i.r;if(!f&&l>=r&&(u+=1.45),!f&&l===r-1&&(u+=.2),o.has(d))u+=1.8;else{let v=0;for(const m of yt(n))m.q===e.q&&m.r===e.r||o.has(ue(m.q,m.r))&&(v+=1);v>0&&(u+=1.35*v)}const h=be(e,i);return be(n,i)>h&&(u+=.4),u}function Lf(n,e,t,i,r=new Set){const s=[{...n}],o=new Set([ue(n.q,n.r)]);let a=n,c=-1;for(let l=0;l<t*4&&!(a.q===e.q&&a.r===e.r);l++){let u=null,d=-1,f=1/0;for(let h=0;h<6;h++){const p=Nn[h];if(!p)continue;const v={q:a.q+p.q,r:a.r+p.r};if(!Xn(v,t)||v.q===0&&v.r===0||o.has(ue(v.q,v.r)))continue;const m=ue(v.q,v.r),g=be(v,e)+Hs(v.q,v.r,i)*.35+yd(c,h)+(r.has(m)?1.6:0);g<f&&(f=g,u=v,d=h)}if(!u)break;a=u,c=d,o.add(ue(a.q,a.r)),s.push({...a})}return s}function Zg(n,e,t,i){const r=[];for(const c of n.values()){const l=be(c,Ke);l<3||l>Math.max(3,i-1)||c.biome==="plains"&&r.push({q:c.q,r:c.r})}if(r.length===0)return;const s=br(t,r).sort((c,l)=>_r(l.q,l.r,e)-_r(c.q,c.r,e)),o=2+(t()<.55?1:0),a=[];for(const c of s)if(!a.some(l=>be(l,c)<4)&&(a.push(c),a.length>=o))break;for(const c of a){const l=1.6+t()*1.15;for(const u of n.values()){if(u.biome!=="plains"||be(u,Ke)<3)continue;const d=be(u,c);if(d>l+.45)continue;const f=_r(u.q,u.r,e);(d<=l-.4||f>.5)&&(u.biome="highland")}}Qg(n,i),jg(n,e)}function Df(n,e,t){const i=Md(n,"highland"),r=rs(i).sort((a,c)=>c.length-a.length);if(i.size>=12&&(r[0]?.length??0)>=6)return;let s=null,o=-1;for(const a of n.values()){if(a.biome!=="plains")continue;const c=be(a,Ke);if(c<3||c>Math.max(3,t-1))continue;const l=_r(a.q,a.r,e);l>o&&(o=l,s={q:a.q,r:a.r})}if(s)for(const a of n.values())a.biome==="plains"&&(be(a,Ke)<3||be(a,s)<=2&&(a.biome="highland"))}function Qg(n,e){for(const t of rs(Md(n,"highland")))if(!(t.length>=4))for(const i of t){const r=n.get(i);r&&r.biome==="highland"&&(r.biome="plains")}for(const t of n.values()){if(t.biome!=="plains"||be(t,Ke)<3)continue;let i=0;for(const r of yt(t))Xn(r,e)&&et(n,r)?.biome==="highland"&&(i+=1);i>=5&&(t.biome="highland")}}function jg(n,e){const t=[...n.values()].filter(s=>s.biome==="highland"),i=Math.max(10,Math.floor(n.size*.16));if(t.length<=i)return;t.sort((s,o)=>_r(s.q,s.r,e)-_r(o.q,o.r,e));let r=t.length-i;for(const s of t){if(r<=0)break;s.biome="plains",r-=1}}function Jo(n){return!(!n||n.biome==="hq"||n.biome==="stream"||n.biome==="ridge"||be(n,Ke)<2)}function e1(n){const e=Math.sqrt(3)*n.q+Math.sqrt(3)/2*n.r,t=1.5*n.r;return Math.atan2(t,e)}function t1(n,e,t,i){const r=2+Math.floor(t()*3),s=new Set;let o=0;for(let a=0;a<36&&o<r;a++){const c=Gp(n,e,t,i,s,o,r,a);c.length<4||Wp(c)&&Hp(n,c,s,i)&&(o+=1)}o<2&&i1(n,e,t,i,s,o)}function Hp(n,e,t,i){const r=e.map(s=>{const o=et(n,s);return{h:s,biome:o.biome,impassable:o.impassable}});for(const s of e){const o=et(n,s);o&&(o.biome="ridge",o.impassable=!0,o.resource=null,t.add(ue(s.q,s.r)))}if(!bd(n,i)){for(const s of r){const o=et(n,s.h);o&&(o.biome=s.biome,o.impassable=s.impassable,t.delete(ue(s.h.q,s.h.r)))}return!1}return!0}function Wp(n){if(n.length===0)return!1;const e=new Set(n.map(t=>ue(t.q,t.r)));return(rs(e)[0]?.length??0)===e.size}function Gp(n,e,t,i,r,s,o,a){const c=n1(n,t,i,r,s,o,a);if(!c)return Nf(n,e,i,r,s,a);const l=[{...c}],u=new Set([ue(c.q,c.r)]),d=4+Math.floor(t()*Math.min(4,Math.max(2,i-4))),f=t()<.5?1:-1;let h=c,p=-1;for(;l.length<d;){let v=null,m=-1,g=-1/0;for(let b=0;b<6;b++){const S=Nn[b];if(!S)continue;const y={q:h.q+S.q,r:h.r+S.r},A=ue(y.q,y.r);if(!Xn(y,i)||u.has(A)||r.has(A)||!Jo(et(n,y))||vc(y,r,2))continue;const x=2.4-Math.abs(be(y,Ke)-be(c,Ke))*.85-yd(p,b)+(p<0?0:f*.05)+dn(y.q,y.r,e+60+a)*.35;x>g&&(g=x,v=y,m=b)}if(!v)break;l.push(v),u.add(ue(v.q,v.r)),h=v,p=m}if(l.length>=4&&t()<.55)for(const v of l.slice()){if(t()>.4)continue;const m=yt(v).find(g=>{const b=ue(g.q,g.r);return u.has(b)||r.has(b)||!Xn(g,i)||!Jo(et(n,g))?!1:!vc(g,r,2)});m&&(l.push(m),u.add(ue(m.q,m.r)))}return l.length>=4&&Wp(l)?l:Nf(n,e,i,r,s,a)}function n1(n,e,t,i,r,s,o){const a=r/Math.max(1,s)*Math.PI*2+(e()-.5)*.7,c=[];for(const u of n.values()){const d=be(u,Ke);if(d<3||d>Math.max(3,t-1)||!Jo(u))continue;const f={q:u.q,r:u.r};if(vc(f,i,2))continue;let h=e1(f)-a;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;c.push({h:f,score:Math.abs(h)+o*.001})}if(c.length===0)return null;c.sort((u,d)=>u.score-d.score);const l=c.slice(0,Math.min(8,c.length));return l[Math.floor(e()*l.length)]?.h??c[0]?.h??null}function Nf(n,e,t,i,r,s){const o=Math.min(t-1,4+(r+s)%Math.max(1,t-4)),a=is(Ke,Math.max(3,o)),c=Math.floor(dn(r,s,e+77)*a.length);let l=null;for(let h=0;h<a.length;h++){const p=a[(c+h)%a.length];if(p&&!i.has(ue(p.q,p.r))&&Jo(et(n,p))&&!vc(p,i,2)){l=p;break}}if(!l)return[];const u=[{...l}],d=new Set([ue(l.q,l.r)]);let f=l;for(;u.length<5;){const h=yt(f).find(p=>{const v=ue(p.q,p.r);return d.has(v)||i.has(v)||!Xn(p,t)||!Jo(et(n,p))?!1:Math.abs(be(p,Ke)-be(l,Ke))<=1});if(!h)break;u.push(h),d.add(ue(h.q,h.r)),f=h}return u}function vc(n,e,t){for(const i of e){const[r,s]=i.split(",");if(be(n,{q:Number(r),r:Number(s)})<=t)return!0}return!1}function i1(n,e,t,i,r,s){for(let o=s;o<2;o++){const a=Gp(n,e,t,i,r,o,2,90+o);a.length<4||Hp(n,a,r,i)}}function r1(n){for(const e of rs(Md(n,"ridge")))if(!(e.length>=3))for(const t of e){const i=n.get(t);!i||i.biome!=="ridge"||(i.biome="plains",i.impassable=!1)}}function Vp(n){const e=is(Ke,n),t=[];for(let i=0;i<6;i++)t.push(e.slice(i*n,(i+1)*n));return t}function Zo(n,e){const t=new Set,i=n.get(ue(0,0));if(!Ls(i))return t;const r=[{q:0,r:0}];for(t.add(ue(0,0));r.length>0;){const s=r.pop();for(const o of yt(s)){if(!Xn(o,e))continue;const a=ue(o.q,o.r);t.has(a)||Ls(et(n,o))&&(t.add(a),r.push(o))}}return t}function qp(n,e,t){let i=0;for(const r of n)Ls(et(e,r))&&t.has(ue(r.q,r.r))&&(i+=1);return i}function bd(n,e){const t=Zo(n,e);if(!t.has(ue(0,0)))return!1;for(const i of Vp(e)){const r=Math.min(2,Math.max(1,i.length));if(qp(i,n,t)<r)return!1}return!0}function pl(n,e){for(let t=0;t<96;t++){if(bd(n,e))return;const i=Zo(n,e);let r=!1;for(const s of Vp(e)){const o=Math.min(2,Math.max(1,s.length));if(!(qp(s,n,i)>=o)&&Xp(n,e,s,i)){r=!0;break}}if(!r&&!o1(n))return}}function Xp(n,e,t,i){const r=t.filter(s=>{const o=et(n,s);return o&&o.biome!=="hq"});r.sort((s,o)=>{const a=Ls(et(n,s))&&i.has(ue(s.q,s.r))?1:0,c=Ls(et(n,o))&&i.has(ue(o.q,o.r))?1:0;return a-c});for(const s of r){if(Ls(et(n,s))&&i.has(ue(s.q,s.r)))continue;const o=s1(n,Ke,s,e);if(o.length===0)continue;let a=!1;for(const c of o){const l=et(n,c);l&&(l.biome==="ridge"||l.impassable)&&(l.biome=be(l,Ke)>=3&&dn(l.q,l.r,19)>.55?"highland":"plains",l.impassable=!1,a=!0)}if(a)return!0}return!1}function s1(n,e,t,i){const r=ue(e.q,e.r),s=ue(t.q,t.r),o=[{key:r,g:0,f:be(e,t)}],a=new Map,c=new Map;a.set(r,null),c.set(r,0);let l=!1;for(;o.length>0;){let f=0;for(let g=1;g<o.length;g++)(o[g]?.f??1/0)<(o[f]?.f??1/0)&&(f=g);const h=o.splice(f,1)[0];if(!h)break;if(h.g>(c.get(h.key)??1/0))continue;if(h.key===s){l=!0;break}const[p,v]=h.key.split(","),m={q:Number(p),r:Number(v)};for(const g of yt(m)){if(!Xn(g,i))continue;const b=et(n,g);if(!b)continue;const S=ue(g.q,g.r),y=b.biome==="ridge"||b.impassable?6:1,A=h.g+y;A>=(c.get(S)??1/0)||(a.set(S,h.key),c.set(S,A),o.push({key:S,g:A,f:A+be(g,t)}))}}if(!l)return[];const u=[];let d=s;for(;d;){const[f,h]=d.split(",");u.push({q:Number(f),r:Number(h)}),d=a.get(d)??null}return u.reverse(),u}function o1(n){for(const e of n.values())if(e.biome==="ridge"&&!(be(e,Ke)<2))return e.biome="plains",e.impassable=!1,!0;return!1}function a1(n,e){const t=[...n.values()].filter(a=>a.biome==="plains").length,i=Math.max(24,Math.floor(n.size*.28));if(t>=i)return;const r=[...n.values()].filter(a=>a.biome==="highland").sort((a,c)=>_r(a.q,a.r,e)-_r(c.q,c.r,e));let s=i-t,o=r.length;for(const a of r){if(s<=0||o<=12)break;a.biome="plains",o-=1,s-=1}}function c1(n,e){for(const t of n.values()){const i=dn(t.q,t.r,e+501),r=dn(t.q,t.r,e+777);switch(t.biome){case"hq":t.elevation=.35,t.impassable=!1;break;case"stream":t.elevation=.05+i*.13,t.impassable=!1;break;case"desert":t.elevation=.12+i*.16,t.impassable=!1;break;case"plains":t.elevation=.22+i*.18,t.impassable=!1;break;case"highland":t.elevation=.55+i*.3,t.impassable=!1;break;case"ridge":t.elevation=.9+i*.35+r*.15,t.impassable=!0;break}}}function l1(n,e){for(const t of n.values()){if(t.biome==="stream"||t.biome==="hq"||t.biome==="ridge")continue;let i=0;for(const s of yt(t))et(n,s)?.biome==="stream"&&(i+=1);if(i===0)continue;const r=.06+dn(t.q,t.r,e+909)*.05+Math.min(2,i)*.015;t.biome==="desert"?t.elevation=$r(t.elevation+r,.16,.34):t.biome==="plains"?t.elevation=$r(t.elevation+r,.28,.48):t.biome==="highland"&&(t.elevation=$r(t.elevation+r*.5,.58,.88))}}function u1(n,e,t){const i=[],r=is(Ke,t).filter(u=>!(u.q===0&&u.r===0));if(r.length===0)return i;const s=Math.min(r.length,e()<.5?3:4),o=r.length,a=Math.floor(e()*o),c=new Set,l=Zo(n,t);for(let u=0;u<s;u++){let d=(a+Math.round(u*o/s))%o,f=0;for(;c.has(ue(r[d].q,r[d].r))&&f<o;)d=(d+1)%o,f+=1;const h=d1(n,r,d,c,l);if(!h)continue;const p=et(n,h);!p||p.biome==="hq"||(p.portal=!0,p.claimed=!1,p.resource=null,p.impassable=!1,c.add(ue(h.q,h.r)),i.push({q:h.q,r:h.r}))}return i}function d1(n,e,t,i,r){const s=e.length;for(let o=0;o<s;o++){const a=o===0?[0]:[o,-o];for(const c of a){const l=(t+c+s*4)%s,u=e[l];if(!u)continue;const d=ue(u.q,u.r);if(i.has(d)||!r.has(d))continue;const f=et(n,u);if(!(!f||f.biome==="hq")&&!(f.biome==="ridge"||f.impassable))return u}}for(let o=0;o<s;o++){const a=e[(t+o)%s];if(!a)continue;const c=ue(a.q,a.r);if(i.has(c)||!r.has(c))continue;const l=et(n,a);if(!(!l||l.biome==="hq"))return l.biome="plains",l.impassable=!1,a}return null}function f1(n,e,t){const i=is(Ke,t);for(let r=0;r<e.length;r++){const s=e[r];if(!s)continue;let o=Zo(n,t);if(o.has(ue(s.q,s.r)))continue;const a=new Set(e.map(d=>ue(d.q,d.r)));a.delete(ue(s.q,s.r));let c=null,l=1/0;for(const d of i){const f=ue(d.q,d.r);if(a.has(f)||!o.has(f))continue;const h=et(n,d);if(!h||h.biome==="ridge"||h.impassable)continue;const p=be(d,s);p<l&&(l=p,c=d)}const u=et(n,s);if(u&&(u.portal=!1),c){const d=et(n,c);d&&(d.portal=!0,d.claimed=!1,d.resource=null,d.impassable=!1),e[r]={q:c.q,r:c.r};continue}u&&(u.portal=!0),Xp(n,t,[s],o),o=Zo(n,t),!o.has(ue(s.q,s.r))&&u&&(u.biome=u.biome==="ridge"?"plains":u.biome,u.impassable=!1)}}function h1(n,e,t){const i=3+Math.floor(e()*2),r=[];for(let l=0;l<i;l++){const u=Uo(n,e,t,"iron",r,3);if(!u)break;r.push(u);const d=2+Math.floor(e()*3),f=v1(n,u,d,e,t,"iron");for(const h of f)pi(n,h,"iron")}const s=4+Math.floor(e()*3),o=[];for(let l=0;l<s;l++){const u=Uo(n,e,t,"crystal",o,2);if(!u)break;if(o.push(u),pi(n,u,"crystal"),e()<.4){const d=br(e,yt(u)).find(f=>Ws(n,f,t,"crystal"));d&&pi(n,d,"crystal")}}const a=2+Math.floor(e()*3),c=[];for(let l=0;l<a;l++){const u=Uo(n,e,t,"rare",c,2);if(!u)break;c.push(u),pi(n,u,"rare")}ml(n,e,t,"iron",6),ml(n,e,t,"crystal",4),ml(n,e,t,"rare",2),Yp(n,e,t)}function $p(n){const e=new Set;for(const t of n.values())t.resource==="iron"&&e.add(ue(t.q,t.r));return rs(e).map(t=>t.map(i=>{const[r,s]=i.split(",");return{q:Number(r),r:Number(s)}}))}function p1(n){return $p(n).some(e=>e.length>=2&&e.some(t=>be(t,Ke)<=3&&be(t,Ke)>=2))}function kf(n,e,t){if(!Xn(e,t))return!1;const i=be(e,Ke);if(i<2||i>3)return!1;const r=et(n,e);return!(!r||r.biome==="hq"||r.biome==="ridge"||r.biome==="stream"||r.portal||r.impassable||r.resource)}function m1(n,e,t){if(p1(n))return;const i=[];for(const a of n.values()){const c={q:a.q,r:a.r};kf(n,c,t)&&be(c,Ke)===2&&i.push(c)}if(i.length===0)for(const a of n.values()){const c={q:a.q,r:a.r};kf(n,c,t)&&i.push(c)}if(i.length===0)for(const a of n.values())be(a,Ke)!==2||a.biome==="hq"||a.portal||(a.biome="plains",a.impassable=!1,a.resource=null,a.landmark="none",i.push({q:a.q,r:a.r}));br(e,i);const r=i[0];if(!r)return;const s=et(n,r);s&&(s.resource=null,s.landmark="none",(s.biome==="ridge"||s.biome==="stream")&&(s.biome="plains"),s.impassable=!1),pi(n,r,"iron");const o=br(e,yt(r)).find(a=>{const c=et(n,a);if(!c||c.biome==="hq"||c.portal)return!1;const l=be(a,Ke);return l>=2&&l<=4&&c.biome!=="ridge"&&!c.impassable&&c.biome!=="stream"});if(o){const a=et(n,o);a&&(a.resource=null,a.landmark="none",a.biome==="ridge"&&(a.biome="plains"),a.impassable=!1),pi(n,o,"iron")}Yp(n,e,t)}function Yp(n,e,t){for(const i of $p(n)){if(i.length>=2)continue;const r=i[0];if(!r)continue;const s=new Set([ue(r.q,r.r)]),o=br(e,yt(r)).find(d=>Ws(n,d,t,"iron")&&!Qo(n,d,s));if(o){pi(n,o,"iron");continue}const a=et(n,r);a&&(a.resource=null);const c=Uo(n,e,t,"iron",[],2);if(!c)continue;pi(n,c,"iron");const l=new Set([ue(c.q,c.r)]),u=yt(c).find(d=>Ws(n,d,t,"iron")&&!Qo(n,d,l));u&&pi(n,u,"iron")}}function g1(n,e){return n==="iron"?{min:3,max:Math.min(e,5)}:n==="crystal"?{min:Math.min(4,e),max:Math.min(e,7)}:{min:Math.min(e,6),max:e}}function Uo(n,e,t,i,r,s){const o=g1(i,t),a=[],c=[];for(const u of n.values()){const d={q:u.q,r:u.r};if(!Ws(n,d,t,i)||r.some(h=>be(h,d)<s)||i==="iron"&&Qo(n,d,new Set))continue;const f=be(d,Ke);c.push(d),f>=o.min&&f<=o.max&&a.push(d)}const l=a.length>0?a:c;return l.length===0?null:l[Math.floor(e()*l.length)]??null}function Ws(n,e,t,i){if(!Xn(e,t))return!1;const r=be(e,Ke);if(i==="iron"?r<2:r<3)return!1;const s=et(n,e);if(!s||s.biome==="hq"||s.biome==="ridge"||s.portal||s.impassable||s.resource||s.biome==="stream"||i==="iron"&&r>Math.min(5,t))return!1;if(i==="crystal"){const o=Math.min(4,Math.max(3,t-2)),a=Math.min(t,7);if(r<o||r>a)return!1}return!(i==="rare"&&r<Math.min(6,t))}function v1(n,e,t,i,r,s){const o=[{...e}],a=new Set([ue(e.q,e.r)]);for(;o.length<t;){const c=[];for(const u of o)for(const d of yt(u)){const f=ue(d.q,d.r);a.has(f)||Ws(n,d,r,s)&&(Qo(n,d,a)||c.push(d))}if(c.length===0)break;const l=c[Math.floor(i()*c.length)];if(!l)break;o.push(l),a.add(ue(l.q,l.r))}return o}function Qo(n,e,t){for(const i of yt(e)){const r=ue(i.q,i.r);if(!t.has(r)&&et(n,i)?.resource==="iron")return!0}return!1}function pi(n,e,t){const i=et(n,e);!i||i.biome==="hq"||i.biome==="ridge"||i.portal||(i.resource=t)}function ml(n,e,t,i,r){let s=0;for(const o of n.values())o.resource===i&&(s+=1);for(;s<r;){const o=Uo(n,e,t,i,[],0);if(!o)break;if(pi(n,o,i),s+=1,i==="iron"&&s<r){const a=yt(o).find(c=>Ws(n,c,t,"iron")&&!Qo(n,c,new Set([ue(o.q,o.r)])));a&&(pi(n,a,"iron"),s+=1)}}}function x1(n,e){for(const t of n.values()){const i=be(t,Ke);t.claimed=i<=1&&!t.portal,t.biome==="ridge"?(t.impassable=!0,t.resource=null,(t.elevation<1.6||t.elevation>2.4)&&(t.elevation=1.7+dn(t.q,t.r,e+501)*.55)):t.impassable=!1,(t.biome==="hq"||t.portal||t.biome==="ridge")&&(t.resource=null),i!==0&&(t.structureId=null),t.landmark||(t.landmark="none")}}function Uf(n,e){for(const t of n.values()){const i=dn(t.q,t.r,e+1201);t.biome==="hq"?t.elevation=.42:t.biome==="stream"?t.elevation=.03+i*.05:t.biome==="highland"?t.elevation=1.28+i*.42:t.biome==="ridge"?t.elevation=1.78+i*.52:t.biome==="desert"?t.elevation=.18+i*.12:t.biome==="plains"&&(t.elevation=.26+i*.14)}}function _1(n,e){return e.biome!=="stream"||e.portal?!1:yt(e).filter(i=>{const r=et(n,i);return r&&r.biome!=="stream"&&r.biome!=="ridge"&&!r.impassable}).length>=2}function M1(n,e,t,i){for(const l of n.values())l.landmark="none",l.biome==="desert"&&dn(l.q,l.r,e+1303)>.28&&(l.landmark="saltflat"),l.biome==="stream"&&dn(l.q,l.r,e+1409)>.52&&(l.landmark="rapids"),_1(n,l)&&dn(l.q,l.r,e+1511)>.42&&(l.landmark="bridge",l.elevation=.2);const r=[...n.values()].filter(l=>l.biome==="highland"&&be(l,Ke)>=3&&!l.portal&&!l.resource);br(t,r);let s=0;for(const l of r){if(s>=4)break;l.landmark="geothermal",s+=1}const o=[...n.values()].filter(l=>{const u=be(l,Ke);return u>=4&&u<=i-1&&!l.portal&&!l.resource&&l.biome!=="ridge"&&l.biome!=="hq"&&l.biome!=="stream"&&l.landmark==="none"});br(t,o),o.slice(0,5).forEach((l,u)=>{l.landmark=u<3?"relic":"capacitor"});const c=[...n.values()].filter(l=>be(l,Ke)>=3&&l.biome==="plains"&&l.landmark==="none"&&!l.resource&&!l.portal&&!y1(n,l)&&dn(l.q,l.r,e+1703)>.74);for(const l of c)l.landmark="thicket"}function y1(n,e){for(let t=0;t<3;t++){const i=et(n,{q:e.q+Nn[t].q,r:e.r+Nn[t].r}),r=et(n,{q:e.q+Nn[t+3].q,r:e.r+Nn[t+3].r}),s=o=>!!(o&&(o.biome==="ridge"||o.biome==="highland"));if(s(i)&&s(r))return!0}return!1}function b1(n,e,t){const i=[...n.values()].filter(s=>{const o=be(s,Ke);return o>=3&&o<=t-2&&!s.portal&&s.biome!=="hq"&&s.biome!=="ridge"&&s.biome!=="stream"&&!s.resource}).sort((s,o)=>dn(s.q,s.r,e+1811)-dn(o.q,o.r,e+1811));let r=0;for(const s of i){if(r>=4)break;for(let o=0;o<3;o++){const a=Nn[o],c=Nn[o+3],l=et(n,{q:s.q+a.q,r:s.r+a.r}),u=et(n,{q:s.q+c.q,r:s.r+c.r});if(!l||!u||l.biome==="hq"||u.biome==="hq"||l.portal||u.portal||l.resource||u.resource||be(l,Ke)<=2||be(u,Ke)<=2||l.biome==="stream"||u.biome==="stream")continue;const d=[{tile:l,biome:l.biome,impassable:l.impassable},{tile:u,biome:u.biome,impassable:u.impassable}];if(l.biome="ridge",l.impassable=!0,u.biome="ridge",u.impassable=!0,s.biome!=="ridge"){if(!bd(n,t)){for(const f of d)f.tile.biome=f.biome,f.tile.impassable=f.impassable;continue}r+=1;break}}}}function S1(n){for(const e of n.values()){if(e.biome!=="stream"||e.landmark==="bridge")continue;yt(e).some(i=>{const r=et(n,i);return!!(r&&(r.elevation>e.elevation+.32||r.biome==="ridge"||r.biome==="highland"))})&&(e.landmark="rapids")}}const w1=.2,E1={1:2500,2:5e3,3:8e3},T1={1:300,2:360,3:440,4:540},A1={1:140,2:165,3:195,4:230},R1={hq:1,waterMill:1,windTurbine:1,solarArray:1,pylon:1,extractor:1,pulse:1,tesla:1,capacitor:2,mortar:2,cryo:2,fusion:3,railgun:3,prism:3,geothermal:2,tidal:2,nuclear:4,relay:2,radar:2,refinery:2,beacon:2,emp:2,flak:2,missile:3},C1={1:1,2:2,3:3},Ff={2:[{key:"wire2",icon:"wire",name:"HV Wire",blurb:"Heavy trunk cable rated for 1800 W."},{key:"capacitor",icon:"capacitor",name:"Capacitor",blurb:"Stores surplus joules to ride out a brownout."},{key:"mortar",icon:"mortar",name:"Plasma Mortar",blurb:"Lobs splash shells into packed enemy groups."},{key:"cryo",icon:"cryo",name:"Cryo Emitter",blurb:"Freezes enemies caught inside its chill radius."},{key:"geothermal",icon:"geothermal",name:"Geothermal Well",blurb:"Steam plant that peaks on fissures and highland heat."},{key:"tidal",icon:"tidal",name:"Tidal Array",blurb:"River turbines that peak on rapids and pinched channels."},{key:"emp",icon:"emp",name:"EMP Disruptor",blurb:"Shock pulse that strips shields and stuns saboteurs."},{key:"flak",icon:"flak",name:"Flak Battery",blurb:"Airburst shells that shred drone packs."},{key:"relay",icon:"relay",name:"Overclock Relay",blurb:"Adjacent turrets fire faster."},{key:"radar",icon:"radar",name:"Scanner Array",blurb:"Pushes fog of war back around its hex."},{key:"refinery",icon:"refinery",name:"Ore Refinery",blurb:"Adjacent extractors yield more ore."},{key:"beacon",icon:"beacon",name:"Repair Beacon",blurb:"Repairs nearby structures over time."},{key:"upgrade2",icon:"upgrade",name:"Path Fork",blurb:"Turrets choose Path A or Path B on the first upgrade."}],3:[{key:"wire3",icon:"wire",name:"Superconductor",blurb:"Zero-loss backbone cable rated for 5200 W."},{key:"fusion",icon:"fusion",name:"Fusion Reactor",blurb:"High-output plant that needs six empty neighbor hexes."},{key:"railgun",icon:"railgun",name:"Hyper Railgun",blurb:"Long-range lance that punches a firing line."},{key:"prism",icon:"prism",name:"Prism Laser",blurb:"Beam turret that forks into nearby targets."},{key:"missile",icon:"missile",name:"Seeker Battery",blurb:"Homing missiles for gunships and bosses."},{key:"upgrade3",icon:"upgrade",name:"Path Mastery",blurb:"The chosen path can take its second evolution."}],4:[{key:"nuclear",icon:"nuclear",name:"Nuclear Core",blurb:"Top-tier plant that needs six empty neighbor hexes."},{key:"hq4",icon:"hq",name:"Core Overcharge",blurb:"HQ output climbs to 540 W with a tougher hull."}]};function I1(n){return n===2?["wire2","capacitor","mortar","cryo","geothermal","tidal","emp","flak","relay","radar","refinery","beacon"]:n===3?["wire3","fusion","railgun","prism","missile"]:["nuclear"]}function fa(n){return n>=4?4:n>=3?3:n>=2?2:1}function Kp(n){return T1[fa(n)]}function P1(n){return A1[fa(n)]}function L1(n){return R1[n]??1}function D1(n){return C1[n]}function Hc(n,e){return n.hqTier>=L1(e)}function Sd(n,e){return n.hqTier>=D1(e)}function ha(n){const e=fa(n);return e===1||e===2||e===3?E1[e]:null}function wd(n){const e=ha(n.hqTier);return e===null?1:Math.max(0,Math.min(1,n.hqChargeKJ/e))}function Ds(n){return Math.max(0,Math.round(n)).toLocaleString("en-US")}function Jp(n){return n>=2?3:2}function N1(n){const e=n.structures.get("hq");if(!e||!e.powered||e.powerRatio<.999)return 0;const t=Math.max(0,e.netSupplyW||0),i=Math.max(0,e.netDemandW||0);return i>t+1e-6?0:Math.max(0,t-i)}function k1(n){const e=Je(0,0);for(let t=0;t<28;t++){const i=Math.PI*2*t/28;n.particles.push({x:e.x,y:e.y,vx:Math.cos(i)*(70+t%5*18),vy:Math.sin(i)*(70+t%5*18),life:.42+t%4*.05,maxLife:.62,size:2.6,color:t%2===0?"#7af0ff":"#fde68a",kind:"spark",z:8,vz:42})}for(const t of[18,28,40])n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.55,maxLife:.55,size:t,color:t>30?"#fde68a":"#7af0ff",kind:"ring",z:1.2});n.shake=Math.max(n.shake,1.15)}function U1(n){const e=n.structures.get("hq"),t=P1(n.hqTier),i=n.hqMaxHp;n.hqMaxHp=t,n.hqHp=Math.min(t,n.hqHp+Math.max(0,t-i)),e&&(e.tier=n.hqTier-1,e.maxHp=t,e.hp=Math.min(t,e.hp+Math.max(0,t-i)),e.flash=.9,e.dropT=.46)}function Zp(n){if(n.hqTier>=4)return!1;const e=ha(n.hqTier);if(e===null||n.hqChargeKJ+1e-6<e)return!1;n.hqChargeKJ=Math.max(0,n.hqChargeKJ-e),n.hqTier=fa(n.hqTier+1),U1(n);const t=n.hqTier;Array.isArray(n.pendingUnlocks)||(n.pendingUnlocks=[]),n.pendingUnlocks.push(t),Array.isArray(n.newTech)||(n.newTech=[]);for(const i of I1(t))n.newTech.includes(i)||n.newTech.push(i);return n.toast="",n.toastT=0,Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("basetier"),n.sfx.push("chime"),k1(n),!0}function Ed(n,e){if(n.hqTier>=4){n.hqChargeKJ=0;return}for(n.hqChargeKJ=Math.max(0,n.hqChargeKJ+e);Zp(n););}function F1(n,e){if(e<=0||n.phase==="victory"||n.phase==="defeat"){n.hqChargeRateW=0;return}const t=N1(n);n.hqChargeRateW=t,!(t<=0)&&Ed(n,t*e*w1)}function O1(n,e){const t=fa(e);for(;n.hqTier<t;){const i=ha(n.hqTier);if(i===null||(n.hqChargeKJ=i,!Zp(n)))break}n.hqChargeKJ=0,n.hqChargeRateW=0}const B1=new Set(["pulse","tesla","railgun","mortar","cryo","prism","emp","flak","missile"]),z1=new Set(["waterMill","windTurbine","solarArray","fusion","geothermal","tidal","nuclear"]);function Td(n){return n?n.biome==="highland"||n.elevation>=.95:!1}function Ad(n){return!!(n&&z1.has(n))}function H1(n){return Td(n)?1.2:1}function W1(n){return Td(n)?1.15:1}function Of(n){switch(n){case"geothermal":return"Geothermal Vent";case"saltflat":return"Solar Salt Flat";case"rapids":return"Hydro Rapids";case"bridge":return"River Bridge";case"relic":return"Ruined Relay Relic";case"capacitor":return"Ancient Capacitor";case"thicket":return"Dense Thicket";default:return""}}function xc(n,e,t){const i=Nn[(t+6)%6];return n.tiles.get(ue(e.q+i.q,e.r+i.r))}function hr(n,e){return Nn.map(t=>n.tiles.get(ue(e.q+t.q,e.r+t.r))).filter(t=>!!t)}function Rd(n){return Math.abs(n|0)%6}function G1(n){return(Rd(n)+2)%6}function Ns(n){return!!(n&&(n.biome==="ridge"||n.impassable))}function Cd(n){return!!(n&&(Ns(n)||n.biome==="highland"||n.elevation>=1.15))}function cu(n,e){if(Ns(e)||e.biome==="hq"||e.biome==="stream")return!1;for(let t=0;t<3;t++)if(Ns(xc(n,e,t))&&Ns(xc(n,e,t+3)))return!0;return!1}function V1(n,e){const t=Rd(n.seed);return Cd(xc(n,e,t))}function q1(n,e){const t=G1(n.seed),i=xc(n,e,t);return i?(Ns(i)||i.biome==="highland")&&i.elevation>e.elevation+.28:!1}function Qp(n,e){return e.biome!=="stream"?!1:e.landmark==="rapids"?!0:hr(n,e).some(t=>t.elevation>e.elevation+.32||t.biome==="ridge"||t.biome==="highland")}function X1(n,e){return e.biome!=="stream"?!1:hr(n,e).filter(i=>Cd(i)||i.biome==="ridge").length>=2}function $1(n,e){return e.biome!=="stream"?!1:hr(n,e).filter(i=>i.biome==="stream").length>=4&&!Qp(n,e)}function Bf(n,e){let t=99;for(const i of n.tiles.values())i.landmark==="geothermal"&&(t=Math.min(t,be(e,i)));return t}function Gr(n){return Math.max(0,Math.min(1,n))}function pa(n,e,t){if(e==="windTurbine"){if(t.biome==="stream"||t.biome==="ridge")return .08;let i=.5;return t.biome==="plains"&&(i=.52),t.biome==="desert"&&(i=.46),(t.biome==="highland"||t.elevation>=1.15)&&(i=.86),cu(n,t)&&(i=Math.max(i,.96)),V1(n,t)&&!cu(n,t)&&(i=Math.min(i,.18)),t.landmark==="thicket"&&(i=Math.min(i,.2)),hr(n,t).filter(s=>!Cd(s)&&s.biome!=="stream").length<=2&&t.biome!=="highland"&&(i=Math.min(i,.28)),Gr(i)}if(e==="solarArray"){if(t.biome==="stream"||t.biome==="ridge")return .1;let i=.5;return t.biome==="plains"&&(i=.5),(t.biome==="desert"||t.landmark==="saltflat")&&(i=.9),(t.biome==="highland"||t.elevation>=1.15)&&(i=Math.max(i,.84)),q1(n,t)&&(i=Math.min(i,.16)),t.landmark==="thicket"&&(i=Math.min(i,.18)),hr(n,t).filter(s=>Ns(s)).length>=2&&(i=Math.min(i,.22)),Gr(i)}if(e==="waterMill"||e==="tidal")return t.biome!=="stream"?0:$1(n,t)?e==="tidal"?.18:.22:Qp(n,t)||X1(n,t)||t.landmark==="rapids"?e==="tidal"?.98:.95:e==="tidal"?.58:.52;if(e==="geothermal"){const i=Bf(n,t);let r=.28;return t.landmark==="geothermal"?r=1:i<=1?r=.78:i<=2&&(r=.58),(t.biome==="highland"||t.elevation>=1.05)&&(r=Math.max(r,.72)),t.biome==="stream"&&(r=Math.min(r,.2)),t.biome==="plains"&&i>2&&(r=Math.min(r,.26)),Gr(r)}if(e==="nuclear"){let i=.36;return(t.biome==="highland"||t.elevation>=1.1)&&(i=.78),t.landmark==="geothermal"&&(i=Math.max(i,.7)),(t.resource==="crystal"||t.resource==="rare")&&(i=Math.min(1,i+.14)),hr(n,t).some(s=>s.resource==="crystal"||s.resource==="rare")&&(i=Math.min(1,i+.1)),t.biome==="stream"&&(i=Math.min(i,.22)),t.biome==="plains"&&(i=Math.min(i,.34)),Gr(i)}if(e==="fusion"){const i=Bf(n,t);let r=.34;t.landmark==="geothermal"?r=1:i<=1?r=.74:i<=2?r=.56:t.biome==="highland"&&(r=.48),t.biome==="stream"&&(r=Math.min(r,.18)),t.biome==="plains"&&i>2&&(r=Math.min(r,.3));const s=hr(n,t).some(a=>a.biome==="stream"),o=hr(n,t).some(a=>a.resource==="crystal"||a.resource==="rare")||!!t.resource;return s&&(r=Math.min(1,r+.16)),o&&(r=Math.min(1,r+.12)),!s&&t.biome!=="highland"&&t.landmark!=="geothermal"&&i>2&&(r=Math.min(r,.24)),Gr(r)}return .5}function jp(n){const e=Gr(n);return e<=.5?.4+e/.5*.6:1+(e-.5)/.5*.9}function e0(n){const e=Gr(n),t=[{t:0,r:220,g:38,b:38},{t:.25,r:249,g:115,b:22},{t:.5,r:234,g:179,b:8},{t:.75,r:132,g:204,b:22},{t:1,r:34,g:197,b:94}];let i=0;for(;i<t.length-2&&e>t[i+1].t;)i+=1;const r=t[i],s=t[i+1],o=(e-r.t)/Math.max(1e-6,s.t-r.t);return{r:Math.round(r.r+(s.r-r.r)*o),g:Math.round(r.g+(s.g-r.g)*o),b:Math.round(r.b+(s.b-r.b)*o)}}function Y1(n){const e=e0(n);return e.r<<16|e.g<<8|e.b}function K1(n){const e=e0(n);return`rgb(${e.r} ${e.g} ${e.b})`}function J1(n,e,t,i){return Math.max(1,Math.round(i*jp(pa(n,e,t))))}function Z1(n,e){if(!e)return[];const t=[];return B1.has(n)&&Td(e)&&(t.push("HIGH GROUND +20% RNG"),t.push("HIGH GROUND +15% DMG")),n==="extractor"&&e.resource&&t.push("RESOURCE VEIN"),n==="geothermal"&&(e.landmark==="geothermal"||e.biome==="highland")&&t.push("HEAT VENT"),n==="tidal"&&(e.landmark==="rapids"||e.biome==="stream")&&t.push("FAST CURRENT"),n==="nuclear"&&(e.biome==="highland"||e.resource)&&t.push("CORE SITE"),t}function Q1(n,e){return e.landmark==="relic"?(n.iron+=28,n.crystal+=6,e.landmark="none","Relay relic salvaged · +28 Fe · +6 ◆"):e.landmark==="capacitor"?(n.relicBonusW+=40,e.landmark="none","Ancient capacitor online · +40 W HQ bus"):null}const j1={hq:ev("Command Core","HQ bus",0,0,1,1,0,99,0),pulse:{t1:pt("Pulse Autocannon","Single-barrel rapid kinetic",40,80),t2:pt("Twin-Link Shredder","Twin barrels + Armor Shred",70,150),t3a:pt("Gatling Ricochet","Rotary burst that bounces to a second enemy",110,220),t3b:pt("Heavy Gauss Repeater","Burst slugs punch through a line",130,250)},tesla:{t1:pt("Arc Tesla Coil","Single arc",90,210),t2:pt("Forked Arc","Chains +2 targets and micro-stuns",150,280),t3a:pt("Storm Spire","Leaves an electrified ground zone",200,360),t3b:pt("Siphon Coil","Slowing arcs boost nearby special charge",190,340)},railgun:{t1:pt("Hyper Railgun","Long-range sniper shot",160,390),t2:pt("Penetrator Rail","Pierces every enemy on the beam line",240,500),t3a:pt("Singularity Rail","Pulls nearby enemies toward the impact line",320,600),t3b:pt("Thermal Lance","Ignites pierced targets with plasma trails",340,640)},mortar:{t1:pt("Plasma Mortar","Splash shell",80,180),t2:pt("Cluster Shell","Splits into 3 bomblets on impact",130,250),t3a:pt("Napalm Crater","Burning plasma puddle deals DoT",180,320),t3b:pt("Concussion Siege","Shockwave knockback and slow",190,330)},cryo:{t1:pt("Cryo Stasis Emitter","Chilling pulse",70,140),t2:pt("Frost Nova","Periodic freeze ring chills the field",115,200),t3a:pt("Shatter Field","Frozen kills explode into ice shards",155,250),t3b:pt("Permafrost Beam","Locks the fastest target near a halt",160,260)},prism:{t1:pt("Prism Beam Laser","Steady beam",110,310),t2:pt("Ramp-Up Focus","Beam thickens and heats while locked",170,400),t3a:pt("Split Prism","Three simultaneous beams",230,480),t3b:pt("Solar Disintegrator","Melts armor and detonates on kill",240,500)},emp:{t1:pt("EMP Disruptor","Shield-stripping shock pulse",80,140),t2:pt("Pulse Cage","Wider shock with a short stun",110,180),t3a:pt("Arc Cage","Chains the shock and holds targets stunned",150,240),t3b:pt("Shield Breaker","Heavy pulse that collapses energy shields",160,260)},flak:{t1:pt("Flak Battery","Airburst shells",55,95),t2:pt("Twin Flak","Faster airbursts",80,130),t3a:pt("Swarm Shredder","Rapid bursts tuned for drone packs",110,170),t3b:pt("Flak Curtain","Wide bursts that slow the cloud",120,180)},missile:{t1:pt("Seeker Battery","Homing missile",120,160),t2:pt("Twin Seeker","Two missiles per volley",160,220),t3a:pt("Hunter Lance","Long-range armor and boss punch",210,300),t3b:pt("Cluster Rack","Salvo that blankets a pack",200,280)},solarArray:Fr("Solar Array","Fixed panels","Auto-tracking panels + brownout buffer","Biome boost + neighbor efficiency aura"),fusion:Fr("Fusion Reactor","Geothermal core","Containment boost + brownout buffer","Biome boost + neighbor efficiency aura"),geothermal:Fr("Geothermal Well","Steam well","Pressure boost + brownout buffer","Vent boost + neighbor efficiency aura"),tidal:Fr("Tidal Array","River turbines","Current boost + brownout buffer","Rapids boost + neighbor efficiency aura"),nuclear:Fr("Nuclear Core","Fission pile","Containment boost + brownout buffer","Highland boost + neighbor efficiency aura"),relay:{t1:en("Overclock Relay","Adjacent turrets fire faster",18,1,3),t2:en("Overclock Relay Mk II","Stronger adjacent fire-rate boost",28,1,3),t3a:en("Overclock Relay Mk III","Adjacent turrets also charge specials faster",40,1,4)},radar:{t1:en("Scanner Array","Pushes fog back",12,1,3),t2:en("Scanner Array Mk II","Wider fog reveal",18,1,3),t3a:en("Scanner Array Mk III","Reveals a broad ring and marks threats",26,1,4)},refinery:{t1:en("Ore Refinery","Adjacent mines yield more",28,1,3),t2:en("Ore Refinery Mk II","Stronger adjacent yield",40,1,3),t3a:en("Ore Refinery Mk III","Adjacent mines also refine packets",54,1,4)},beacon:{t1:en("Repair Beacon","Repairs nearby structures",16,1,3),t2:en("Repair Beacon Mk II","Faster nearby repairs",24,1,3),t3a:en("Repair Beacon Mk III","Repairs and a light shield pulse",34,1,4)},windTurbine:Fr("Wind Turbine","Single rotor","Dual rotors + brownout buffer","Biome boost + neighbor efficiency aura"),waterMill:Fr("Water Mill","Single wheel","Hydro-turbine overdrive + buffer","Biome boost + neighbor efficiency aura"),extractor:{t1:en("Ore Extractor","Single bore",40,1,3),t2:en("Dual-Bore Drill","Bonus rare/charged ore pulses",75,1.25,3),t3a:en("Refinery Head","Refined packets worth more down the pipe",120,1.45,3)},pylon:{t1:en("Relay Pylon","Links the local grid",5,1,4,0,0),t2:en("Long-Span Relay","Longer range and more simultaneous links",14,1,6,0,.35),t3a:en("Active Router","Active power routing and surge shield",26,1,8,0,.7)},capacitor:{t1:en("Capacitor Bank","Stores surplus joules",0,1,3,1800),t2:en("Discharge Bank","Faster discharge and a larger buffer",10,1,4,2600),t3a:en("Surge Shield Bank","Surge-shields the local grid",18,1,5,3400)}};function pt(n,e,t,i){return{name:n,behavior:e,drawW:t,fireDrawW:i,genMult:1,extractMult:1,rangeBonus:0,linkCap:3,storeJ:0}}function en(n,e,t,i,r,s=0,o=0){return{name:n,behavior:e,drawW:t,fireDrawW:0,genMult:1,extractMult:i,rangeBonus:o,linkCap:r,storeJ:s}}function Fr(n,e,t,i){return{t1:{name:n,behavior:e,drawW:0,fireDrawW:0,genMult:1,extractMult:1,rangeBonus:0,linkCap:4,storeJ:0},t2:{name:`${n} Mk II`,behavior:t,drawW:0,fireDrawW:0,genMult:1.35,extractMult:1,rangeBonus:0,linkCap:4,storeJ:500},t3a:{name:`${n} Mk III`,behavior:i,drawW:0,fireDrawW:0,genMult:1.75,extractMult:1,rangeBonus:0,linkCap:5,storeJ:900}}}function ev(n,e,t,i,r,s,o,a,c){const l={name:n,behavior:e,drawW:t,fireDrawW:i,genMult:r,extractMult:s,rangeBonus:o,linkCap:a,storeJ:c};return{t1:l,t2:l,t3a:l}}function Id(n){return n==="pulse"||n==="tesla"||n==="railgun"||n==="mortar"||n==="cryo"||n==="prism"||n==="emp"||n==="flak"||n==="missile"}function sn(n){const e=j1[n.kind];return n.tier<=0?e.t1:Id(n.kind)&&n.branch?n.branch==="b"&&e.t3b?e.t3b:e.t3a:n.tier===1?e.t2:n.branch==="b"&&e.t3b?e.t3b:e.t3a}function t0(n,e){if(n.kind==="hq"||n.tier>=2)return null;if(Id(n.kind)){const t=e??n.branch;return t?sn({kind:n.kind,tier:Math.min(2,n.tier+1),branch:t}):null}return n.tier<=0?sn({kind:n.kind,tier:1,branch:null}):sn({kind:n.kind,tier:2,branch:"a"})}function n0(n){const e=sn(n);return e.drawW+e.fireDrawW}function Pd(n,e){const t=t0(n,e);if(!t)return 0;const i=sn(n);return t.drawW+t.fireDrawW-(i.drawW+i.fireDrawW)}function Wc(n){return n===0?"0W":`${n>0?"+":""}${n}W`}function tv(n,e){if(n.tier>=2)return"Max tier";if(Id(n.kind)&&!e&&!n.branch){const r=sn({kind:n.kind,tier:2,branch:"a"}),s=sn({kind:n.kind,tier:2,branch:"b"});return`Specialize · ${r.name} / ${s.name}`}const t=t0(n,e);if(!t)return"Max tier";const i=Pd(n,e);return i===0&&t.drawW+t.fireDrawW===0?`${t.name} · ${t.behavior}`:`${Wc(i)} · ${t.behavior}`}function zf(n,e){const t=sn({kind:n.kind,tier:2,branch:e}),i=sn(n),r=t.drawW+t.fireDrawW-(i.drawW+i.fireDrawW);return`${Wc(r)} · ${t.behavior}`}function io(n){return Math.max(0,Math.min(1,n))}function ma(n){return sn(n).storeJ}const Hf=.6,lu=2,nv=.08,i0=10,iv=1,Wf=220,rv=500;function Sn(n,e,t,i){return{id:n,name:e,blurb:t,effect:i}}const sv={hq:{kind:"hq",name:"Headquarters",short:"HQ",blurb:"Command core. Surplus Watts charge the next Base Tier.",costIron:0,costCrystal:0,maxHp:Io,genW:Up,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:Ko,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:null,affinityMult:1,branches:null},waterMill:{kind:"waterMill",name:"Water Mill",short:"Mill",blurb:"River wheel. Output follows current, drop, and channel width.",costIron:28,costCrystal:0,maxHp:70,genW:180,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"stream",affinityMult:2.5,branches:null},windTurbine:{kind:"windTurbine",name:"Wind Turbine",short:"Wind",blurb:"Air turbine. Output follows exposure and channeled wind.",costIron:32,costCrystal:0,maxHp:65,genW:Wf,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"highland",affinityMult:rv/Wf,branches:null},solarArray:{kind:"solarArray",name:"Solar Array",short:"Solar",blurb:"Panel field. Output follows open sky and shade.",costIron:36,costCrystal:4,maxHp:60,genW:250,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"desert",affinityMult:2.6,branches:null},fusion:{kind:"fusion",name:"Fusion Reactor",short:"Fusion",blurb:"Heat plant. Output follows vents, cooling water, and crystal veins.",costIron:52,costCrystal:10,maxHp:88,genW:420,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"highland",affinityMult:780/420,branches:null},pylon:{kind:"pylon",name:"Relay Pylon",short:"Pylon",blurb:"Extends wire range. Draws 5 W to stay live.",costIron:14,costCrystal:0,maxHp:40,genW:0,drawW:5,fireDrawW:0,wireRange:Fp,pipeRange:3.4,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},capacitor:{kind:"capacitor",name:"Capacitor",short:"Cap",blurb:"Stores surplus joules to ride out a brownout.",costIron:24,costCrystal:3,maxHp:55,genW:0,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!1,affinity:null,affinityMult:1,branches:null},extractor:{kind:"extractor",name:"Extractor",short:"Mine",blurb:"Mines iron, crystal, or rare. Draws 40 W. Needs a resource hex.",costIron:26,costCrystal:0,maxHp:50,genW:0,drawW:40,fireDrawW:0,wireRange:Vt,pipeRange:Ko,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},pulse:{kind:"pulse",name:"Pulse Autocannon",short:"Pulse",blurb:"Single-barrel rapid kinetic. 40 W idle, 120 W while firing.",costIron:20,costCrystal:0,maxHp:70,genW:0,drawW:40,fireDrawW:80,wireRange:Vt,pipeRange:0,attackRange:2.6,fireInterval:.45,damage:9,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Gatling Ricochet","Spinning rotary that bounces rounds to a second nearby enemy.","Ricochet · +18% dmg"),Sn("b","Heavy Gauss Repeater","Burst-fire piercing slugs punch through enemies in a line.","Pierce line · +22% dmg")]},tesla:{kind:"tesla",name:"Arc Tesla Coil",short:"Tesla",blurb:"Single arc. 90 W idle, 300 W while firing.",costIron:34,costCrystal:3,maxHp:80,genW:0,drawW:90,fireDrawW:210,wireRange:Vt,pipeRange:0,attackRange:2.3,fireInterval:.7,damage:7,splash:0,chain:1,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Storm Spire","Leaves an electrified ground zone where the arc hits.","Shock zone · +12% range"),Sn("b","Siphon Coil","Chaining arcs slow enemies and boost nearby special charge.","Chain slow · +25% dmg")]},railgun:{kind:"railgun",name:"Hyper Railgun",short:"Rail",blurb:"Long-range lance. 160 W idle, 550 W while firing.",costIron:48,costCrystal:8,maxHp:90,genW:0,drawW:160,fireDrawW:390,wireRange:Vt,pipeRange:0,attackRange:4.2,fireInterval:1.15,damage:28,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Singularity Rail","Pulls nearby enemies slightly inward toward the impact line.","Pull-in · +18% range"),Sn("b","Thermal Lance","Ignites pierced targets with burning plasma trails.","Burn trail · +35% dmg")]},mortar:{kind:"mortar",name:"Plasma Mortar",short:"Mortar",blurb:"Splash shells. 80 W idle, 260 W while firing.",costIron:40,costCrystal:5,maxHp:75,genW:0,drawW:80,fireDrawW:180,wireRange:Vt,pipeRange:0,attackRange:3.4,fireInterval:1.35,damage:16,splash:1.15,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Napalm Crater","Leaves a burning plasma puddle that deals damage over time.","Burn puddle · +15% dmg"),Sn("b","Concussion Siege","Massive shockwave knockback plus a lingering slow.","Knockback · +10% range")]},cryo:{kind:"cryo",name:"Cryo Stasis Emitter",short:"Cryo",blurb:"Chilling pulse, modest damage. 70 W idle, 210 W while firing.",costIron:36,costCrystal:4,maxHp:72,genW:0,drawW:70,fireDrawW:140,wireRange:Vt,pipeRange:0,attackRange:2.8,fireInterval:.9,damage:5,splash:1.45,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Shatter Field","Frozen enemies take bonus shatter damage and explode on death.","Shatter burst · +28% dmg"),Sn("b","Permafrost Beam","Locks the fastest or strongest target into a near-halt.","Hard freeze · +22% range")]},prism:{kind:"prism",name:"Prism Beam Laser",short:"Prism",blurb:"Steady beam, strong vs armor. 110 W idle, 420 W while firing.",costIron:46,costCrystal:7,maxHp:78,genW:0,drawW:110,fireDrawW:310,wireRange:Vt,pipeRange:0,attackRange:3.2,fireInterval:.22,damage:6,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Split Prism","Refracts into 3 simultaneous beams hitting multiple targets.","3 beams · +10% range"),Sn("b","Solar Disintegrator","Melts armor to zero and causes targets to detonate on kill.","Armor melt · +30% dmg")]},geothermal:{kind:"geothermal",name:"Geothermal Well",short:"Geo",blurb:"Steam well. Output follows fissures, highland heat, and nearby vents.",costIron:40,costCrystal:5,maxHp:74,genW:340,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"highland",affinityMult:1.7,branches:null},tidal:{kind:"tidal",name:"Tidal Array",short:"Tidal",blurb:"River turbine row. Output follows current, rapids, and channel pinch.",costIron:34,costCrystal:3,maxHp:68,genW:260,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"stream",affinityMult:2.1,branches:null},nuclear:{kind:"nuclear",name:"Nuclear Core",short:"Core",blurb:"Top-tier plant. Needs six empty neighbor hexes. Output follows highland rock and crystal veins.",costIron:78,costCrystal:16,maxHp:110,genW:980,drawW:0,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"highland",affinityMult:1.45,branches:null},relay:{kind:"relay",name:"Overclock Relay",short:"Relay",blurb:"Boosts adjacent turrets' fire rate. Draws 18 W.",costIron:22,costCrystal:2,maxHp:48,genW:0,drawW:18,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},radar:{kind:"radar",name:"Scanner Array",short:"Radar",blurb:"Pushes fog back around its hex. Draws 12 W.",costIron:20,costCrystal:2,maxHp:46,genW:0,drawW:12,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},refinery:{kind:"refinery",name:"Ore Refinery",short:"Refine",blurb:"Adjacent extractors yield more ore. Draws 28 W.",costIron:30,costCrystal:3,maxHp:58,genW:0,drawW:28,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},beacon:{kind:"beacon",name:"Repair Beacon",short:"Beacon",blurb:"Repairs nearby structures over time. Draws 16 W.",costIron:24,costCrystal:2,maxHp:52,genW:0,drawW:16,fireDrawW:0,wireRange:Vt,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},emp:{kind:"emp",name:"EMP Disruptor",short:"EMP",blurb:"Shock pulse that strips shields and stuns leeches. 80 W idle, 220 W firing.",costIron:32,costCrystal:4,maxHp:70,genW:0,drawW:80,fireDrawW:140,wireRange:Vt,pipeRange:0,attackRange:2.5,fireInterval:.85,damage:8,splash:1.1,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Arc Cage","Chains the shock to nearby targets and holds them stunned.","Chain stun · +12% range"),Sn("b","Shield Breaker","Heavy single pulse that collapses energy shields.","Shield crush · +32% dmg")]},flak:{kind:"flak",name:"Flak Battery",short:"Flak",blurb:"Airburst shells that shred drone packs. 55 W idle, 150 W firing.",costIron:28,costCrystal:2,maxHp:68,genW:0,drawW:55,fireDrawW:95,wireRange:Vt,pipeRange:0,attackRange:2.7,fireInterval:.55,damage:7,splash:1.05,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Swarm Shredder","Rapid airbursts tuned for drone packs.","Drone shred · +12% dmg"),Sn("b","Flak Curtain","Wider bursts that slow everything caught in the cloud.","Wide slow · +18% range")]},missile:{kind:"missile",name:"Seeker Battery",short:"Seeker",blurb:"Homing missiles with heavy hits on gunships and bosses. 120 W idle, 280 W firing.",costIron:44,costCrystal:7,maxHp:76,genW:0,drawW:120,fireDrawW:160,wireRange:Vt,pipeRange:0,attackRange:3.8,fireInterval:1.25,damage:22,splash:.4,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Sn("a","Hunter Lance","Long-range seekers that punch armor and bosses.","Boss hunter · +38% dmg"),Sn("b","Cluster Rack","Splits into a salvo that blankets a pack.","Pack salvo · splash")]}},ov={hq:{},waterMill:{},windTurbine:{},solarArray:{},fusion:{},pylon:{},capacitor:{},extractor:{},pulse:{a:{damage:1.18,range:1},b:{damage:1.22,range:1.08}},tesla:{a:{damage:.92,range:1.12},b:{damage:1.25,range:1}},railgun:{a:{damage:1.12,range:1.18},b:{damage:1.35,range:1}},mortar:{a:{damage:1.15,range:1.05},b:{damage:1.08,range:1.1}},cryo:{a:{damage:1.28,range:1},b:{damage:.9,range:1.22}},prism:{a:{damage:.88,range:1.1},b:{damage:1.3,range:1}},geothermal:{},tidal:{},nuclear:{},relay:{},radar:{},refinery:{},beacon:{},emp:{a:{damage:.9,range:1.12},b:{damage:1.32,range:.96}},flak:{a:{damage:1.12,range:1},b:{damage:.92,range:1.18}},missile:{a:{damage:1.38,range:1.16},b:{damage:.86,range:1.05}}};function ut(n){return sv[n]}function Gc(n){return n<0?0:n>lu?lu:Math.floor(n)}function r0(n){return n.branch?ov[n.kind][n.branch]??{damage:1,range:1}:{damage:1,range:1}}function ga(n,e,t){const i=ut(n.kind);if(!i.isGenerator)return 0;if(n.kind==="hq")return Kp(n.tier+1);const r=sn(n),s=t?pa(t,n.kind,e):.5,o=jp(s);let a=i.genW*o*r.genMult;return n.tier>=2&&o>1&&(a*=1.18),n.kind==="solarArray"&&t&&Ld(t,n)&&(a*=1.6),Math.round(a)}function Vc(n,e){const t=n.tiles.get(ue(e.q,e.r));if(t?.structureId)return n.structures.get(t.structureId);for(const i of n.structures.values())if(i.q===e.q&&i.r===e.r)return i}function Gf(n,e){return e.kind!=="solarArray"?!1:yt(e).every(t=>Vc(n,t)?.kind==="solarArray")}function Ld(n,e){return e.kind!=="solarArray"?null:Gf(n,e)?"core":yt(e).some(i=>{const r=Vc(n,i);return r?Gf(n,r):!1})?"wing":null}function s0(n){let e=!1;for(const t of n.structures.values()){const i=Ld(n,t);i==="core"&&t.mega!=="core"&&(e=!0),t.mega=i}if(e){for(const t of n.structures.values()){if(t.mega!=="core")continue;t.flash=Math.max(t.flash,.95),t.dropT=Math.max(t.dropT,.46);const i=Je(t.q,t.r);for(let r=0;r<18;r++){const s=Math.PI*2*r/18;n.particles.push({x:i.x,y:i.y,vx:Math.cos(s)*(50+r%4*16),vy:Math.sin(s)*(50+r%4*16),life:.42,maxLife:.5,size:2.6,color:r%2===0?"#fde68a":"#fff7d6",kind:"spark",z:10,vz:36})}n.particles.push({x:i.x,y:i.y,vx:0,vy:0,life:.28,maxLife:.28,size:22,color:"#fff7d6",kind:"flash",z:12})}Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("fuse")}}function o0(n,e){return yt(e).some(t=>n.tiles.get(ue(t.q,t.r))?!!Vc(n,t):!0)}function a0(n){return n==="fusion"||n==="nuclear"}function c0(n,e){return yt(e).some(t=>{const i=Vc(n,t)?.kind;return i==="fusion"||i==="nuclear"})}function Gs(n){const e=sn(n);return ut(n.kind).isTurret&&n.firing?e.drawW+e.fireDrawW:e.drawW}function av(n,e,t){if(t.structureId)return!0;for(const i of n.structures.values())if(i.q===e.q&&i.r===e.r)return!0;return!1}function cv(n){return n.impassable||n.biome==="ridge"}function Sr(n,e,t){if(e==="hq")return"HQ cannot be placed";if(!Hc(n,e))return"Tech locked";if(!Xn(t,n.radius))return"Off the map";const i=no(n.tiles,t);if(!i)return"Off the map";if(!i.claimed)return"Hex is unclaimed";if(cv(i))return"Hex is impassable";if(av(n,t,i))return"Hex is occupied";if(c0(n,t))return"Fusion clearance";if(a0(e)&&o0(n,t))return"Needs clear neighbors";if(e==="extractor"&&!i.resource)return"Extractor needs a resource hex";if((e==="waterMill"||e==="tidal")&&i.biome!=="stream")return"Needs a river hex";const r=ut(e);return n.iron<r.costIron?"Not enough iron":n.crystal<r.costCrystal?"Not enough crystal":null}function qc(n){if(n.kind==="hq")return null;const e=n.tier+1;if(e>lu)return null;const t=ou[e];if(t===void 0)return null;if(e===1){const i=Op[1];return{iron:t,crystal:i}}return{iron:t,crystal:i0,rare:iv}}function lv(n){const e=ut(n.kind);let t=e.costIron,i=e.costCrystal;const r=Gc(n.tier);return r>=1&&(t+=ou[1],i+=Op[1]),r>=2&&(t+=ou[2],i+=i0),{iron:t,crystal:i}}function Dd(n){if(n.kind==="hq")return{iron:0,crystal:0};const e=lv(n);return{iron:Math.round(e.iron*Hf),crystal:Math.round(e.crystal*Hf)}}function l0(n,e){return e?.tiles.get(`${n.q},${n.r}`)}function u0(n,e){const t=ut(n.kind);if(!t.isTurret)return 0;const i=1+nv*Gc(n.tier);return t.attackRange*i*r0(n).range*H1(l0(n,e))}function d0(n,e){const t=ut(n.kind);if(!t.isTurret)return 0;const i=su[Gc(n.tier)]??1;return t.damage*i*r0(n).damage*W1(l0(n,e))}function Nd(n){return ut(n).branches}function _c(n){return ut(n.kind).isTurret&&!n.branch&&Gc(n.tier)<2}const uv=.15,dv=.08,f0=1.5,fv=.42,hv=.55,pv=.9,mv=Math.max(0,Fp-Vt),h0="hq";function p0(n){return ro(n.wireTier)}function ro(n){return n===2||n===3?n:1}function ss(n){return Vn[ro(n)]}function gv(n){return ut(n)??null}function vv(n,e){const t=n.tiles.get(ue(e.q,e.r));return t||{q:e.q,r:e.r,biome:e.kind==="hq"?"hq":"plains",resource:null,claimed:!0,portal:!1,structureId:e.id,elevation:0,impassable:!1,visible:!0,explored:!0,landmark:"none"}}function Zr(n){return n.kind==="hq"||n.id===h0?!0:!!gv(n.kind)?.isGenerator}function xv(n,e){if(!Zr(e))return 0;let t=0;try{t=ga(e,vv(n,e),n)}catch{t=0}return Number.isFinite(t)||(t=0),e.kind==="hq"||e.id===h0?Math.max(t+(n.relicBonusW||0),1):(e.tier>=2&&(t*=1+_v(n,e)),Math.max(0,t))}function _v(n,e){let t=0;for(const i of yt({q:e.q,r:e.r})){const r=n.tiles.get(ue(i.q,i.r));if(!r?.structureId)continue;const s=n.structures.get(r.structureId);s&&(s.tier<2||(ut(s.kind).isGenerator||s.kind==="pylon")&&(t+=.06))}return Math.min(.24,t)}function m0(n){try{const e=Gs(n),t=(n.empT??0)>0?28:0;return(Number.isFinite(e)?Math.max(0,e):0)+t}catch{return 0}}function Fo(n){const e=ma(n);return e>0?e:n.kind==="capacitor"?xd:0}function Vf(n,e){let t=0;for(const i of n.wires)(i.a===e||i.b===e)&&(t+=1);return t}function Mv(n,e,t){for(const i of n.wires)if(i.a===e&&i.b===t||i.a===t&&i.b===e)return!0;return!1}function qf(n,e){const t=n.structures.get(e);return!t||t.kind!=="pylon"?0:mv+sn(t).rangeBonus}function g0(n,e,t,i){return ss(i).range+Math.max(qf(n,e),qf(n,t))}function kd(n,e,t){const i=n.structures.get(e),r=n.structures.get(t);return!i||!r?Number.POSITIVE_INFINITY:be({q:i.q,r:i.r},{q:r.q,r:r.r})}function Ud(n,e){const t=Number.isFinite(n.iron)?n.iron:0,i=Number.isFinite(n.crystal)?n.crystal:0;return t<e.costIron?"Not enough iron":i<e.costCrystal?"Not enough crystal":null}function v0(n,e,t,i){if(e===t)return"Same node";const r=n.structures.get(e),s=n.structures.get(t);return!r||!s?"Missing structure":Mv(n,e,t)?"Already linked":kd(n,e,t)>g0(n,e,t,i)+1e-6?"Out of range":Vf(n,e)>=sn(r).linkCap||Vf(n,t)>=sn(s).linkCap?"Link capacity full":null}function yv(n,e,t,i,r,s){const o=r-t,a=s-i,c=o*o+a*a;if(c<=1e-8)return dt(n,e,t,i);const l=$r(((n-t)*o+(e-i)*a)/c,0,1);return dt(n,e,t+l*o,i+l*a)}function Fd(n){const e=ro(n.tier),t=ss(e);n.tier=e,n.capacityW=t.capacityW,(!Number.isFinite(n.flowW)||n.flowW<0)&&(n.flowW=0),(!Number.isFinite(n.load)||n.load<0)&&(n.load=0),n.overloaded=!!n.overloaded,n.id||(n.id=$n("wire"))}function bv(n,e){const t=kd(n,e.a,e.b);return Number.isFinite(t)?Math.max(0,t):0}function Sv(n,e){if(ro(e.tier)!==1)return!1;const t=n.structures.get(e.a),i=n.structures.get(e.b);if(!t||!i)return!1;const r=Je(t.q,t.r),s=Je(i.q,i.r);for(const o of n.enemies){if(o.kind!=="leech"&&o.kind!=="disruptor"&&o.kind!=="boss"||(o.empT??0)<=0&&o.kind!=="leech")continue;const a=Math.hypot(o.x-r.x,o.y-r.y),c=Math.hypot(o.x-s.x,o.y-s.y);if(a<92||c<92)return!0}return!1}function x0(n,e){const t=ss(ro(e.tier)),i=bv(n,e)*t.lossPerHex,r=Sv(n,e)?.16:0;return $r(i+r,0,pv)}function wv(n){return Math.max(1e-6,1-n)}function Ev(n){const e=new Map;for(const t of n.structures.keys())e.set(t,[]);for(const t of n.wires)!n.structures.has(t.a)||!n.structures.has(t.b)||(e.get(t.a).push(t.b),e.get(t.b).push(t.a));return e}function Tv(n){const e=new Map;for(const t of n.structures.keys())e.set(t,[]);for(const t of n.wires)!n.structures.has(t.a)||!n.structures.has(t.b)||e.get(t.a).push(t.b);return e}function Av(n,e){const t=new Set(e),i=new Map;for(const r of e)i.set(r,[]);for(const r of n.wires)!t.has(r.a)||!t.has(r.b)||!n.structures.has(r.a)||!n.structures.has(r.b)||i.get(r.b).push({wire:r,other:r.a});return i}function Rv(n,e){const t=new Set,i=[];for(const r of n.structures.keys()){if(t.has(r))continue;const s=[],o=[r];t.add(r);let a=0;for(;a<o.length;){const c=o[a];a+=1,s.push(c);const l=e.get(c);if(l)for(const u of l)t.has(u)||(t.add(u),o.push(u))}i.push(s)}return i}function Cv(n,e,t){const i=new Map,r=[];for(const o of e){const a=n.structures.get(o);!a||!Zr(a)||(i.set(o,0),r.push(o))}let s=0;for(;s<r.length;){const o=r[s];s+=1;const a=i.get(o)??0,c=t.get(o);if(c)for(const l of c)i.has(l)||(i.set(l,a+1),r.push(l))}return i}function Iv(n,e,t){if(n.length===0||e<=0||t<=0)return;let i=e;const r=n.filter(o=>o.storedJ<Fo(o));if(r.length===0)return;const s=i/r.length;for(const o of r){const a=Fo(o),c=(a-o.storedJ)/t,l=Math.min(s,c,i);l<=0||(o.storedJ=Math.min(a,o.storedJ+l*t),i-=l)}if(!(i<=1e-6))for(const o of r){if(i<=1e-6)break;const a=Fo(o);if(o.storedJ>=a)continue;const c=(a-o.storedJ)/t,l=Math.min(c,i);o.storedJ=Math.min(a,o.storedJ+l*t),i-=l}}function Pv(n,e,t){if(n.length===0||e<=0||t<=0)return 0;let i=e,r=0;const s=n.filter(a=>a.storedJ>0);if(s.length===0)return 0;const o=i/s.length;for(const a of s){const c=a.storedJ/t,l=Math.min(o,c,i);l<=0||(a.storedJ=Math.max(0,a.storedJ-l*t),i-=l,r+=l)}if(i<=1e-6)return r;for(const a of s){if(i<=1e-6)break;if(a.storedJ<=0)continue;const c=a.storedJ/t,l=Math.min(c,i);a.storedJ=Math.max(0,a.storedJ-l*t),i-=l,r+=l}return r}function Xf(n,e){for(const t of e.ids){const i=n.structures.get(t);if(i){if(i.netSupplyW=e.supplyW,i.netDemandW=e.demandW,i.powerFill==null&&(i.powerFill=0),i.specialCharge==null&&(i.specialCharge=0),i.specialReadyT==null&&(i.specialReadyT=0),i.overdriveT==null&&(i.overdriveT=0),Zr(i)){i.powered=!0,i.powerRatio=1;continue}if(!e.powered||!e.hop.has(i.id)){i.powered=!1,i.powerRatio=0;continue}i.powered=!0,i.powerRatio=(i.empT??0)>0?e.powerRatio*.48:e.powerRatio}}}function Lv(n,e){const t=e<=0?0:Math.min(1,e*2.6);for(const i of n.structures.values()){i.powerFill==null&&(i.powerFill=0);let r=0;if(Zr(i))r=1;else if(i.kind==="capacitor"){const s=Fo(i);r=s>0?Math.max(0,Math.min(1,i.storedJ/s)):0,!i.powered&&i.storedJ<=0&&(r=0)}else r=i.powered?Math.max(0,Math.min(1,i.powerRatio)):0;if(e<=0){i.powerFill<=0&&r>0?i.powerFill=Math.min(r,.08):r<=0&&(i.powerFill=0);continue}i.powerFill+=(r-i.powerFill)*t,Math.abs(r-i.powerFill)<.004&&(i.powerFill=r)}}function Dv(n){return n>=.85?3:n>=.35?2:1}function $f(n,e){return e*(fv+$r(n,0,f0)*hv)}function Nv(n){if(n.speed>=0){for(;n.t>=1;)n.t-=1;for(;n.t<0;)n.t+=1}else{for(;n.t<=0;)n.t+=1;for(;n.t>1;)n.t-=1}}function kv(n,e,t){const i=new Map;for(const a of t)for(const c of a.ids)i.set(c,a);const r=new Map;for(const a of n.wires)r.set(a.id,a);const s=[],o=new Map;for(const a of n.pulses){const c=r.get(a.wireId);if(!c)continue;const l=i.get(c.a);!l||!l.powered||(a.t+=e*a.speed,Nv(a),s.push(a),o.set(a.wireId,(o.get(a.wireId)??0)+1))}for(const a of n.wires){if(!i.get(a.a)?.powered)continue;const l=1,u=Dv(a.load);let d=o.get(a.id)??0;for(;d>u;)for(let f=s.length-1;f>=0;f--)if(s[f].wireId===a.id){s.splice(f,1),d-=1;break}for(;d<u;){const f=$f(a.load,l);s.push({wireId:a.id,t:d/u,speed:f}),d+=1}for(const f of s){if(f.wireId!==a.id)continue;const h=Math.abs($f(a.load,1));f.speed=l*h}o.set(a.id,d)}n.pulses=s.filter(a=>{const c=r.get(a.wireId);return c?!!i.get(c.a)?.powered:!1})}function Yf(n,e,t,i,r){if(e.has(n))return[n];const s=new Map,o=new Set([n]),a=[n];let c=0,l=null;for(;c<a.length;){const f=a[c];if(c+=1,e.has(f)&&f!==n){l=f;break}const h=t.get(f);if(h){for(const p of h)if(!o.has(p.other)){if(r){const v=Number.isFinite(p.wire.capacityW)?p.wire.capacityW:0;if(p.wire.flowW+i>v+1e-6)continue}o.add(p.other),s.set(p.other,{prev:f,wire:p.wire}),a.push(p.other)}}}if(!l)return null;const u=[l];let d=l;for(;d!==n;){const f=s.get(d);if(!f)return null;d=f.prev,u.push(d)}return u.reverse(),u}function Uv(n,e,t){const i=n.get(e);if(!i)return null;for(const r of i)if(r.other===t)return r.wire;return null}function Fv(n,e,t,i){if(e.length<2||t<=0)return;let r=t;for(let s=0;s<e.length-1;s++){const o=e[s],a=e[s+1],c=Uv(i,o,a);if(!c)return;const l=r/wv(x0(n,c));c.flowW+=l,r=l}}function Ov(n,e,t){const i=new Set,r=[];for(const s of e){const o=n.structures.get(s);if(!o)continue;Zr(o)&&i.add(s);const a=m0(o);a>0&&r.push({id:s,demandW:a})}if(i.size!==0){r.sort((s,o)=>o.demandW-s.demandW);for(const s of r){if(i.has(s.id))continue;const o=Yf(s.id,i,t,s.demandW,!0)??Yf(s.id,i,t,s.demandW,!1);o&&Fv(n,o,s.demandW,t)}}}function Bv(n,e){const t=new Set(e);let i=0;for(const r of n.wires)!t.has(r.a)||!t.has(r.b)||(i+=Math.max(0,r.flowW)*x0(n,r));return i}function Kf(n,e){const t=new Set(e);let i=!1,r=1;for(const s of n.wires){if(!t.has(s.a)||!t.has(s.b))continue;const o=s.capacityW>0?s.capacityW:ss(ro(s.tier)).capacityW;s.capacityW=o,s.flowW=Math.max(0,Number.isFinite(s.flowW)?s.flowW:0),s.load=o>0?s.flowW/o:s.flowW>0?f0:0,s.overloaded=s.flowW>o+1e-6,s.overloaded&&(i=!0,r=Math.min(r,o/Math.max(s.flowW,1e-6)))}return{overload:i,throttle:r}}function zv(n,e,t,i){const r=Cv(n,e,Tv(n));let s=0,o=0,a=!1;const c=[],l=Av(n,e);for(const x of e){const E=n.structures.get(x);if(!E)continue;Zr(E)&&(a=!0,s+=xv(n,E));const P=Zr(E)||r.has(x);if(P&&(E.kind==="capacitor"||ma(E)>0)){const L=Fo(E);E.storedJ=$r(Number.isFinite(E.storedJ)?E.storedJ:0,0,L),c.push(E)}P&&(o+=m0(E))}for(const x of e){const E=l.get(x);if(E)for(const P of E)P.wire.flowW=0}let u=s,d=0,f=!1,h=!1,p=!1,v=0;if(!a){Kf(n,e);const x={ids:e,supplyW:0,demandW:o,lineLossW:0,brownout:!1,overload:!1,powered:!1,powerRatio:0,hasGenerator:!1,hop:r};return Xf(n,x),x}Ov(n,e,l);let m=Bv(n,e);e.some(x=>{const E=n.structures.get(x);return!!(E&&E.kind==="pylon"&&E.tier>=2)})&&(m*=.72);const b=o+m,y=e.some(x=>{const E=n.structures.get(x);return!!(E&&E.tier>=2&&(E.kind==="pylon"||E.kind==="capacitor"))})?.38:uv;if(b<=u)Iv(c,u-b,i),d=m,u=Math.max(0,u-d),p=!0,v=1;else{const x=b-u;if(u+=Pv(c,x,i),p=!0,b<=u)d=m,u=Math.max(0,u-d),v=1;else{const E=b>1e-6?u/b:0;d=m*E;const P=Math.max(0,u-d);u=P,f=o>P+1e-6,v=o>1e-6?Math.max(y,P/o):1}}const A=Kf(n,e);A.overload&&(h=!0,v=Math.max(dv,v*A.throttle)),o>u+1e-6&&(f=!0);const R={ids:e,supplyW:u,demandW:o,lineLossW:d,brownout:f,overload:h,powered:p,powerRatio:v,hasGenerator:a,hop:r};return Xf(n,R),R}function Mc(n,e,t){const i=p0(n),r=v0(n,e,t,i);return r||Ud(n,ss(i))}function uu(n,e,t){if(Mc(n,e,t)!==null)return!1;const i=ss(p0(n));return Ud(n,i)!==null?!1:(n.iron-=i.costIron,n.crystal-=i.costCrystal,n.wires.push({id:$n("wire"),a:e,b:t,load:0,tier:i.tier,capacityW:i.capacityW,flowW:0,overloaded:!1}),!0)}function Hv(n,e){const t=n.wires.find(a=>a.id===e);if(!t)return"Missing wire";if(Fd(t),t.tier>=3)return"Already max tier";const i=t.tier+1;if(n.hqTier<i)return"Tech locked";const r=ss(i);if(!n.structures.has(t.a)||!n.structures.has(t.b))return"Missing structure";if(kd(n,t.a,t.b)>g0(n,t.a,t.b,i)+1e-6)return"Out of range";const o=Ud(n,r);return o||(n.iron-=r.costIron,n.crystal-=r.costCrystal,t.tier=i,t.capacityW=r.capacityW,t.overloaded=t.flowW>t.capacityW+1e-6,t.load=t.capacityW>0?t.flowW/t.capacityW:0,null)}function Wv(n){let e=0,t=0;for(const i of[1,2,3]){if(i>n.tier)break;e+=Vn[i].costIron,t+=Vn[i].costCrystal}return{iron:e,crystal:t}}function Gv(n,e){const t=n.wires.find(r=>r.id===e);if(!t)return!1;const i=t.a;t.a=t.b,t.b=i;for(const r of n.pulses)r.wireId===e&&(r.t=1-r.t,r.speed=Math.abs(r.speed));return!0}function Od(n,e){const t=n.wires.findIndex(i=>i.id===e);t<0||(n.wires.splice(t,1),n.pulses=n.pulses.filter(i=>i.wireId!==e))}function Vv(n,e){const t=n.wires.find(r=>r.id===e);if(!t)return null;const i=Wv(t);return Od(n,e),n.iron+=i.iron,n.crystal+=i.crystal,i}function qv(n,e,t,i){const r=n.wires.find(l=>l.id===e);if(!r)return!1;Fd(r);const s=t==="a"?r.b:r.a,o=t==="a"?r.a:r.b;if(i===s)return!1;if(i===o)return!0;if(!n.structures.has(i))return!1;const a=n.wires.findIndex(l=>l.id===e);return a<0?!1:(n.wires.splice(a,1),v0(n,s,i,r.tier)!==null?(n.wires.splice(a,0,r),!1):(t==="a"?r.a=i:r.b=i,n.wires.splice(a,0,r),!0))}function yc(n,e,t,i){let r=null;for(const s of n.wires){const o=n.structures.get(s.a),a=n.structures.get(s.b);if(!o||!a)continue;const c=Je(o.q,o.r),l=Je(a.q,a.r),u=yv(e,t,c.x,c.y,l.x,l.y);if(u>i||r&&u>=r.d)continue;const d=dt(e,t,c.x,c.y),f=dt(e,t,l.x,l.y);r={wireId:s.id,end:d<=f?"a":"b",d:u}}return r?{wireId:r.wireId,end:r.end,dist:r.d}:null}function Cn(n,e){const t=Number.isFinite(e)?Math.max(0,e):0;Array.isArray(n.wires)||(n.wires=[]),Array.isArray(n.pulses)||(n.pulses=[]);for(const d of n.wires)Fd(d),d.flowW=0,d.load=0,d.overloaded=!1;const i=Ev(n),r=Rv(n,i),s=[];let o=0,a=0,c=0,l=!1,u=!1;for(const d of r){const f=zv(n,d,i,t);s.push(f),o+=f.supplyW,a+=f.demandW,c+=f.lineLossW,f.brownout&&(l=!0),f.overload&&(u=!0)}kv(n,t,s),Lv(n,t),n.grid={supplyW:o,demandW:a,brownout:l,overload:u,networks:s.length,lineLossW:c}}const _0=36;function Xv(n){return n==="boss"?{size:"shower",amounts:[22,18,16,16,14,14,12,12,10,10]}:n==="brute"||n==="gunship"?{size:"core",amounts:[16]}:n==="shield"||n==="interceptor"?{size:"core",amounts:[12]}:n==="splitter"||n==="carrier"?{size:"core",amounts:[8]}:n==="leech"||n==="disruptor"?{size:"scrap",amounts:[5]}:n==="flanker"?{size:"scrap",amounts:[4]}:n==="shard"||n==="drone"?{size:"scrap",amounts:[2]}:{size:"scrap",amounts:[3]}}function Jf(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=36+Math.random()*70;n.particles.push({x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.28+Math.random()*.22,maxLife:.5,size:1.4+Math.random()*1.8,color:i,kind:"spark"})}}function $v(n,e){Array.isArray(n.drops)||(n.drops=[]);const t=Xv(e.kind),i=Bc(e.x,e.y),r=Je(i.q,i.r);t.amounts.forEach((s,o)=>{const a=t.amounts.length>1?11:0,c=o/Math.max(1,t.amounts.length)*Math.PI*2+.4,l={id:$n("fe"),q:i.q,r:i.r,x:r.x+Math.cos(c)*a,y:r.y+Math.sin(c)*a,amount:s,size:t.size,age:0};n.drops.push(l)})}function Yv(n,e){Array.isArray(n.drops)||(n.drops=[]);for(const t of n.drops)t.age+=e}function du(n,e,t,i=_0){if(!Array.isArray(n.drops)||n.drops.length===0)return null;let r=null,s=i;for(const o of n.drops){const a=Math.hypot(o.x-e,o.y-t);a<=s&&(s=a,r=o)}return r}function M0(n,e,t){return Array.isArray(n.drops)?n.drops.find(i=>i.q===e&&i.r===t)??null:null}function Kv(n,e){const t=n.drops.findIndex(i=>i.id===e.id);t<0||(n.drops.splice(t,1),n.iron+=e.amount,n.floats.push({x:e.x,y:e.y-8,text:`+${e.amount} Fe`,life:1.25,color:"#ffe7a8",icon:"iron"}),Jf(n,e.x,e.y,"#f6d48a",e.size==="shower"?14:e.size==="core"?10:7),Jf(n,e.x,e.y,"#f8fafc",4),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("pickup"))}function Jv(n,e,t){const i=Je(e.q,e.r),r=(t?du(n,t.x,t.y,_0):null)??du(n,i.x,i.y,22)??M0(n,e.q,e.r);return r?(Kv(n,r),!0):!1}const Xc={tesla:"EMP Chain Nova",railgun:"Orbital Hyper-Beam",mortar:"Cluster Barrage",prism:"Solar Flare",pulse:"Bullet Storm",cryo:"Flash Freeze Pulse",emp:"Grid Blackout",flak:"Sky Sweep",missile:"Hunter Salvo"};function $c(n){if(n.kind==="capacitor")return Math.max(ma(n),xd);const e=n0(n);return e>0?e:Math.max(ut(n.kind).drawW,1)}function Bd(n){if(n.kind==="capacitor")return Math.max(0,n.storedJ);const e=$c(n),t=Gs(n),i=Math.max(t,e*.35);return Math.max(0,(n.powerFill??0)*i)}function Yc(n){const e=ut(n.kind);return e.isLoad||n.kind==="capacitor"||e.isTurret}function zd(n,e,t){const i=Math.max(1,ga(e,t,n)),r=Math.max(0,e.netSupplyW||n.grid.supplyW),s=Math.max(0,e.netDemandW||0),o=r>1e-6?i/r:1,a=s*o,c=s>r+1e-6||n.grid.overload,l=a/i*100,u=c?Math.max(l,s/Math.max(1,r)*100):Math.max(0,Math.min(100,l)),d=ut(e.kind);let f=`${Math.round(i)} W output`;return e.kind==="hq"?f=`HQ core · ${Math.round(i)} W`:d.isGenerator?f=`${Math.round(i)} W · ${d.genW} W base`:d.affinity&&(f=`${d.blurb}`),{pct:u,drawnW:a,maxW:i,overload:c,affinity:f}}const Bn=mt*Math.sqrt(3),fu=260,Zv=.14,Qv=.16,er=.05,jv=7.5,Kc=1.8,Hd=300,y0=420,b0=148,S0=210,w0=160,ex=12,tx=11,Zf=13,nx=1.35,ix=nx*Bn,rx=.2,sx=.16,ox=.08,ax=.52,Qf=.55,cx=4.4,jf=.98,lx=.7,ux=.52,dx=.94,Wd="#3ee8ff",sc="#9af7ff",Vs="#c084fc",Ts="#ffe7a8",Jc="#fb923c",Zc="#ff6a2a",ei="#7dd3fc",jo="#f0abfc",fx="#e2e8f0",Gd=new Set(["pulse","tesla","railgun","mortar","cryo","prism","emp","flak","missile"]),Oo=[],oc=[],bc=new Map,Vd={pulse:{fireInterval:.45,damage:9,splash:0,chain:0,isTurret:!0},tesla:{fireInterval:.7,damage:7,splash:0,chain:1,isTurret:!0},railgun:{fireInterval:1.15,damage:28,splash:0,chain:0,isTurret:!0},mortar:{fireInterval:1.35,damage:16,splash:1.15,chain:0,isTurret:!0},cryo:{fireInterval:.34,damage:3.2,splash:0,chain:0,isTurret:!0},prism:{fireInterval:.08,damage:5.5,splash:0,chain:0,isTurret:!0},emp:{fireInterval:.85,damage:8,splash:1.1,chain:0,isTurret:!0},flak:{fireInterval:.55,damage:7,splash:1.05,chain:0,isTurret:!0},missile:{fireInterval:1.25,damage:22,splash:.4,chain:0,isTurret:!0}};function va(n,e){return u0(n,e)*mt*Math.sqrt(3)}function hx(n,e){e<=0||(px(n,e),Bx(n,e),mx(n,e),kx(n,e),Vx(n))}function px(n,e){for(const t of n.structures.values())qd(t),t.flash=Math.max(0,t.flash-e),t.flash<=0&&t.kind!=="prism"&&(t.firing=!1),t.recoil=Math.max(0,t.recoil-e*jv),Gd.has(t.kind)&&((!t.powered||t.powerRatio<=er)&&(t.firing=!1,t.charge=Math.max(0,t.charge-e*Kc)),t.overdriveT==null&&(t.overdriveT=0),t.specialCharge==null&&(t.specialCharge=0),t.overdriveT>0&&(t.overdriveT=Math.max(0,t.overdriveT-e)),(t.empT??0)>0&&(t.empT=Math.max(0,t.empT-e)));for(const t of n.enemies.slice())t.recoil==null&&(t.recoil=0),t.shred==null&&(t.shred=0),t.burn==null&&(t.burn=0),t.melt==null&&(t.melt=0),t.burn>0&&t.hp>0&&Mn(n,t,4.2*e,"napalm",0)}function qd(n){n.recoil==null&&(n.recoil=0),n.charge==null&&(n.charge=0),n.branch===void 0&&(n.branch=null),n.powerFill==null&&(n.powerFill=0),n.specialCharge==null&&(n.specialCharge=0),n.specialReadyT==null&&(n.specialReadyT=0),n.overdriveT==null&&(n.overdriveT=0),n.netSupplyW==null&&(n.netSupplyW=0),n.netDemandW==null&&(n.netDemandW=0)}function mx(n,e){for(const t of n.structures.values()){if(!Gd.has(t.kind)||t.hp<=0)continue;if(qd(t),!t.powered||t.powerRatio<=er){t.firing=!1,t.kind==="prism"&&(t.charge=Math.max(0,t.charge-e*Kc));continue}const i=Je(t.q,t.r),r=va(t,n),s=A0(n,i.x,i.y,r);if(s&&(t.angle=Math.atan2(s.y-i.y,s.x-i.x)),vx(n,t,i.x,i.y,r,e,s),t.kind==="cryo"){_x(n,t,i.x,i.y,r,e,s);continue}if(t.kind==="prism"){yx(n,t,i.x,i.y,r,e,s);continue}if(t.kind==="railgun"){wx(n,t,i.x,i.y,r,e,s);continue}const o=(t.overdriveT>0?3:1)*ea(n,t);t.cooldown>0&&(t.cooldown-=e*Math.max(er,t.powerRatio)*o),!(t.cooldown>0||!s)&&(Ex(n,t,s,i.x,i.y),t.cooldown=Xd(t)/o,Qc(t),t.overdriveT>0&&Ii(n,"pulse",i.x,i.y,s.x,s.y,.12,"#fef08a",s.id))}}function gx(n){return n.powered&&n.powerRatio>=jf&&(n.powerFill??0)>=jf}function vx(n,e,t,i,r,s,o){if(!(n.phase==="victory"||n.phase==="defeat")){if(!gx(e)){e.specialCharge=Math.max(0,(e.specialCharge??0)-s*.12);return}if(e.specialCharge=Math.min(1,(e.specialCharge??0)+s/cx),e.specialCharge<1){e.specialReadyT=0;return}e.specialReadyT=(e.specialReadyT??0)+s,!(!o||e.specialReadyT<1.8)&&(E0(n,e,t,i,r,o),e.specialCharge=0,e.specialReadyT=0)}}function xx(n,e){const t=n.structures.get(e);if(!t||!Gd.has(t.kind))return"No turret selected";if(n.phase!=="combat")return"Specials fire during waves";if((t.specialCharge??0)<.995)return"Special still charging";if(qd(t),!t.powered||t.powerRatio<=er)return"Turret unpowered";const i=Je(t.q,t.r),r=va(t,n),s=A0(n,i.x,i.y,r);return s?(E0(n,t,i.x,i.y,r,s),t.specialCharge=0,t.specialReadyT=0,null):"No target in range"}function E0(n,e,t,i,r,s){const o=Xc[e.kind]??"Overcharge";if(Qr(n,t,i-22,o,"#fde68a"),Qc(e,1.35),Array.isArray(n.sfx)||(n.sfx=[]),e.kind==="tesla"){n.sfx.push("emp"),tn(n,t,i,Vs,r*.42),tn(n,t,i,"#f5d0fe",r*.28),Wt(n,7.4);for(const a of n.enemies.slice())a.hp<=0||dt(t,i,a.x,a.y)>r||(Sc(n,t,i,a.x,a.y,a.id),rn(n,a.x,a.y,Vs,6),Mn(n,a,Zn(e,n)*1.55,"tesla",Math.atan2(a.y-i,a.x-t)),a.slow=Math.max(a.slow,1.7));return}if(e.kind==="railgun"){n.sfx.push("hyperbeam");const a=Math.atan2(s.y-i,s.x-t);e.angle=a;const c=r*1.35,l=t+Math.cos(a)*c,u=i+Math.sin(a)*c;jc(n,t,i,a,"#fff7d6"),Ii(n,"rail",t,i,l,u,.28,"#fff4c2",s.id),Ii(n,"gauss",t,i,l,u,.24,"#7af0ff",s.id),wc(n,t,i,l,u,"#fff4c2"),Wt(n,14.5);const d=Kd(n,t,i,l,u,28);d.length===0&&d.push(s);for(const f of d)Mn(n,f,Zn(e,n)*2.35,"rail",a),rn(n,f.x,f.y,"#fff4c2",7);return}if(e.kind==="mortar"){n.sfx.push("cluster"),Wt(n,11.2);const a=Vr(n,t,i,r,3,""),c=a.length>0?a:[s];for(;c.length<3;)c.push(s);for(let l=0;l<3;l++){const u=c[l]??s;Jd(n,t,i,u,Zn(e,n)*1.15,1.35,!0,!1),tn(n,u.x,u.y,Jc,10)}return}if(e.kind==="prism"){n.sfx.push("flare"),Wt(n,6.8);const a=Vr(n,t,i,r,3,"");a.length===0&&a.push(s);for(const c of a)Ii(n,"prism",t,i,c.x,c.y,.22,"#fdf4ff",c.id),Ii(n,"prism",t,i,c.x,c.y,.18,jo,c.id),wc(n,t,i,c.x,c.y,"#f0abfc"),Mn(n,c,Zn(e,n)*2.1,"prism",Math.atan2(c.y-i,c.x-t));tn(n,t,i,"#fdf4ff",16);return}if(e.kind==="emp"){n.sfx.push("emp"),Wt(n,6.4),tn(n,t,i,"#c084fc",r*.4);for(const a of n.enemies.slice())a.hp<=0||dt(t,i,a.x,a.y)>r||(a.shield>0&&(a.shield=Math.max(0,a.shield-Zn(e,n)*2.2)),a.slow=Math.max(a.slow,1.8),Mn(n,a,Zn(e,n)*1.4,"emp",Math.atan2(a.y-i,a.x-t)));return}if(e.kind==="flak"){n.sfx.push("mortar"),Wt(n,7.2);const a=Vr(n,t,i,r,4,""),c=a.length>0?a:[s];for(const l of c)T0(n,e,t,i,l,Zn(e,n)*1.1);return}if(e.kind==="missile"){n.sfx.push("rail"),Wt(n,8.4);const a=Vr(n,t,i,r,4,""),c=a.length>0?a:[s];for(const l of c)xa(n,"missile",t,i,l,Zn(e,n)*1.35,320,"#fde68a",0,2.2);return}if(e.kind==="cryo"){n.sfx.push("freeze"),Wt(n,5.6),tn(n,t,i,ei,r*.4),tn(n,t,i,"#e0f2fe",r*.26);for(const a of n.enemies.slice())a.hp<=0||dt(t,i,a.x,a.y)>r||(a.frozen=Math.max(a.frozen??0,2),a.slow=Math.max(a.slow,2),Mn(n,a,Zn(e,n)*1.2,"cryo",Math.atan2(a.y-i,a.x-t)),rn(n,a.x,a.y,ei,5));return}n.sfx.push("storm"),e.overdriveT=1.35,Wt(n,4.2),tn(n,t,i,"#fef08a",12),rn(n,t,i,Wd,10)}function _x(n,e,t,i,r,s,o){const a=io(e.powerRatio);if(e.tier>=1&&(e.charge=(e.charge??0)+s*Math.max(er,e.powerRatio),e.charge>=2.4)){e.charge=0;const l=r*(.72+.28*a);tn(n,t,i,ei,l*.42),tn(n,t,i,"#e0f2fe",l*.26);for(const u of n.enemies.slice())u.hp<=0||dt(t,i,u.x,u.y)>l||(u.slow=Math.max(u.slow,1.35+.45*a),e.branch&&e.tier>=1&&e.branch==="a"&&(u.frozen=Math.max(u.frozen??0,.35*a)),rn(n,u.x,u.y,ei,2))}if(e.branch&&e.tier>=1&&e.branch==="b"){const l=Mx(n,t,i,r);l&&(l.slow=Math.min(l.slow>0&&l.slow<=1?l.slow:1,.12+(1-a)*.3),l.frozen=Math.max(l.frozen??0,.18*a),e.angle=Math.atan2(l.y-i,l.x-t),Ii(n,"cryo",t,i,l.x,l.y,.08,ei,l.id),e.firing=!0)}if(e.cooldown>0&&(e.cooldown-=s*Math.max(er,e.powerRatio)*ea(n,e)),!o){e.branch&&e.tier>=1&&e.branch==="b"&&e.firing||(e.firing=!1);return}if(e.firing=!0,e.flash=Math.max(e.flash,.08),e.cooldown>0)return;let c=Zn(e,n);e.branch==="a"&&(o.frozen>0||o.slow>0)&&(c*=1.55+.4*a),Nx(n,t,i,o,c,e.branch==="a"),o.slow=Math.max(o.slow,1.15+.25*a),jc(n,t,i,e.angle,ei),e.cooldown=Xd(e)/ea(n,e),Qc(e,.55)}function Mx(n,e,t,i){let r=null,s=-1;for(const o of n.enemies){if(o.hp<=0||dt(e,t,o.x,o.y)>i)continue;const a=o.speed*2+o.maxHp*.04+(o.kind==="boss"?40:o.kind==="brute"||o.kind==="splitter"?18:o.kind==="leech"?14:0);a>s&&(r=o,s=a)}return r}function yx(n,e,t,i,r,s,o){if(!o){e.firing=!1,e.charge=Math.max(0,e.charge-s*Kc);return}const a=e.tier>=1,c=e.branch==="b"?Qf*1.55:Qf;a?e.charge=Math.min(1,e.charge+s*c*Math.max(er,e.powerRatio)):e.charge=Math.max(.35,Math.min(.45,e.charge+s*.2)),e.firing=!0,e.flash=Math.max(e.flash,.06),e.recoil=Math.max(e.recoil,.22+e.charge*.35);const l=Sx(n,e,t,i,r,o),u=Zn(e,n),d=a?bx(e):1,f=u*d*(e.branch==="b"?1.12:1),h=a?.35+e.charge*1.15:.28;for(const p of l){const v=l.length>1?.62:1;let m=f*v*s*Math.max(.35,e.powerRatio);(p.kind==="brute"||p.kind==="boss")&&(m*=1.35),e.branch==="b"&&(p.melt=Math.min(8,(p.melt??0)+s*3.4*io(e.powerRatio)),m*=1+e.charge*.85),Mn(n,p,m,"prism",e.angle),Ii(n,"prism",t,i,p.x,p.y,ox,jo,p.id);const g=n.projectiles[n.projectiles.length-1];g&&(g.arc=h),Math.random()<.45&&wc(n,t,i,p.x,p.y,jo)}e.charge>.72&&Math.random()<s*4&&Wt(n,.35)}function bx(n){const e=n.branch==="b"?.42:.55,t=n.branch==="b"?2.35:1.7;return e+(t-e)*n.charge}function Sx(n,e,t,i,r,s){const o=[s];if(!(e.branch&&e.tier>=1&&e.branch==="a"))return o;const a=io(e.powerRatio)>=.55?2:1,c=Vr(n,t,i,r,3,s.id);for(const l of c){if(o.length>=1+a)break;o.push(l)}return o}function wx(n,e,t,i,r,s,o){const a=ea(n,e);if(e.cooldown>0&&(e.cooldown-=s*Math.max(er,e.powerRatio)*a),!o){e.charge=Math.max(0,e.charge-s*Kc),e.firing=!1;return}if(e.cooldown>0){e.charge=Math.max(0,e.charge-s*.4);return}e.firing=!0,e.flash=Math.max(e.flash,.05);const c=Math.max(er,e.powerRatio)*a/ax;e.charge=Math.min(1,e.charge+s*c),!(e.charge<1)&&(Px(n,e,o,t,i,r),e.charge=0,e.cooldown=Xd(e)/ea(n,e),Qc(e,1))}function Ex(n,e,t,i,r){const s=Zn(e,n);switch(jc(n,i,r,e.angle,Gx(e)),e.kind){case"pulse":Rx(n,e,i,r,t,s),Wt(n,.7);break;case"tesla":Cx(n,e,t,s,i,r),Wt(n,1.15);break;case"mortar":Lx(n,e,i,r,t,s),Wt(n,6.2);break;case"emp":Tx(n,e,t,s,i,r),Wt(n,1.4);break;case"flak":T0(n,e,i,r,t,s),Wt(n,2.2);break;case"missile":Ax(n,e,i,r,t,s),Wt(n,2.8);break}}function ea(n,e){let t=1;for(const i of n.structures.values())i.kind!=="relay"||!i.powered||i.hp<=0||Math.max(Math.abs(i.q-e.q),Math.abs(i.r-e.r),Math.abs(i.q+i.r-e.q-e.r))===1&&(t+=i.tier>=2?.42:i.tier>=1?.3:.22);return t}function Tx(n,e,t,i,r,s){const o=!!e.branch&&e.tier>=1&&e.branch==="b",a=!!e.branch&&e.tier>=1&&e.branch==="a";Sc(n,r,s,t.x,t.y,t.id);const c=o?i*1.35:i;if(Mn(n,t,c,"emp",Math.atan2(t.y-s,t.x-r)),t.shield>0&&(t.shield=Math.max(0,t.shield-c*(o?2.4:1.6))),t.slow=Math.max(t.slow,a?1.6:.7),a)for(const l of Vr(n,t.x,t.y,Bn*1.35,3,t.id))Sc(n,t.x,t.y,l.x,l.y,l.id),Mn(n,l,i*.55,"emp",Math.atan2(l.y-t.y,l.x-t.x)),l.slow=Math.max(l.slow,1.2);tn(n,t.x,t.y,"#c084fc",10)}function T0(n,e,t,i,r,s){const o=!!e.branch&&e.tier>=1&&e.branch==="a",a=!!e.branch&&e.tier>=1&&e.branch==="b";Jd(n,t,i,r,s,a?1.45:o?1.05:1.15,!1,!1);const c=n.projectiles[n.projectiles.length-1];c&&(c.kind="flak",c.color="#fb923c",a&&(c.concussion=!0))}function Ax(n,e,t,i,r,s){const o=!!e.branch&&e.tier>=1&&e.branch==="a",a=!!e.branch&&e.tier>=1&&e.branch==="b",c=a?3:e.tier>=1?2:1,l=c===1?s:s*(a?.42:.62),u=a?Vr(n,t,i,va(e,n),c,""):[r];for(;u.length<c;)u.push(r);for(let d=0;d<c;d++){const f=u[d]??r;xa(n,"missile",t,i,f,l*(o?1.25:1),o?340:280,"#fde68a",0,2.1)}}function Rx(n,e,t,i,r,s){const o=io(e.powerRatio),a=!!e.branch&&e.tier>=1&&e.branch==="b",c=!!e.branch&&e.tier>=1&&e.branch==="a",l=e.tier>=1&&!c&&!a,u=a?"gauss":"pulse",d=a?sc:Wd,f=a?y0:Hd,h=c?o>=.55?4:2:a?o>=.55?3:2:l?2:1,p=h===1?s:s*(c?.34:a?.42:.58),v=c?.06:a?.03:l?.08:0;if(a){const m=Math.atan2(r.y-i,r.x-t),g=Math.min(va(e,n),dt(t,i,r.x,r.y)+Bn*1.4),b=t+Math.cos(m)*g,S=i+Math.sin(m)*g;Ii(n,"gauss",t,i,b,S,.14,sc,r.id);const y=Kd(n,t,i,b,S,12);y.length===0&&y.push(r);for(let A=0;A<y.length;A++){const R=y[A];Mn(n,R,p*Math.max(.55,1-A*.1),"gauss",m),rn(n,R.x,R.y,sc,4)}return}for(let m=0;m<h;m++){const g=h===1?0:(m-(h-1)/2)*v;xa(n,u,t,i,r,p,f,d,g,1.5);const b=n.projectiles[n.projectiles.length-1];b&&((l||c)&&(b.shred=Math.max(1,Math.round(1+o))),c&&o>=.4&&(b.ricochet=!0))}}function Cx(n,e,t,i,r,s){const o=io(e.powerRatio),a=Ix(e,o),c=new Set;let l=r,u=s,d=t,f=0;for(;d;){c.add(d.id),Sc(n,l,u,d.x,d.y,d.id),rn(n,d.x,d.y,Vs,5);const h=Math.max(.45,1-f*.08);if(Mn(n,d,i*h,"tesla",Math.atan2(d.y-u,d.x-l)),e.tier>=1&&(d.slow=Math.max(d.slow,.28+.22*o)),e.branch&&e.tier>=1&&e.branch==="b"&&(d.slow=Math.max(d.slow,1.15+.4*o)),e.branch&&e.tier>=1&&e.branch==="a"&&(Oo.push({x:d.x,y:d.y,radius:Bn*(.55+.25*o),dps:Math.max(2.2,i*.22*o),life:1.6+.6*o}),tn(n,d.x,d.y,Vs,8)),l=d.x,u=d.y,f+=1,f>a)break;d=R0(n,l,u,ix,c)}if(e.branch&&e.tier>=1&&e.branch==="b")for(const h of n.structures.values()){if(h.id===e.id||!ut(h.kind).isTurret)continue;const p=Je(h.q,h.r);dt(r,s,p.x,p.y)>Bn*2.4||(h.specialCharge=Math.min(1,(h.specialCharge??0)+.08*o))}}function Ix(n,e){return n.tier<=0?1:n.tier===1?e>=.5?3:2:n.branch==="a"?e>=.55?4:3:e>=.5?3:2}function Px(n,e,t,i,r,s){const o=Zn(e,n),a=io(e.powerRatio),c=e.tier>=1,l=Math.atan2(t.y-r,t.x-i);e.angle=l;const u=c?s*1.08:Math.min(s,dt(i,r,t.x,t.y)+Bn*.2),d=i+Math.cos(l)*u,f=r+Math.sin(l)*u,h=c?16:10;jc(n,i,r,l,Ts),Ii(n,c?"gauss":"rail",i,r,d,f,sx,Ts,t.id),wc(n,i,r,d,f,Ts),rn(n,t.x,t.y,Ts,8),Wt(n,c?8.4:7.2);const p=c?Kd(n,i,r,d,f,h):[t];p.length===0&&p.push(t);for(let v=0;v<p.length;v++){const m=p[v],g=o*Math.max(.55,1-v*(c?.08:.18));Mn(n,m,g,c?"gauss":"rail",l),e.branch&&e.tier>=1&&e.branch==="b"&&(m.burn=Math.max(m.burn??0,2.2*a),rn(n,m.x,m.y,Zc,3)),rn(n,m.x,m.y,Ts,4),m.kind==="boss"&&Wt(n,9.5)}if(e.branch&&e.tier>=1&&e.branch==="a"){const v=Bn*(1.15+.35*a);for(const m of n.enemies){if(m.hp<=0)continue;const g=C0(m.x,m.y,i,r,d,f),b=i+(d-i)*g,S=r+(f-r)*g;dt(m.x,m.y,b,S)>v||I0(m,b,S,.18*a)}tn(n,t.x,t.y,"#c4b5fd",10)}}function Lx(n,e,t,i,r,s){const o=$d(e.kind),a=Math.max(.7,o.splash||1.15)*(e.branch==="b"?1.18:1),c=!!e.branch&&e.tier>=1&&e.branch==="a";Jd(n,t,i,r,s,a,c,!1);const u=n.projectiles[n.projectiles.length-1];u&&(u.cluster=e.tier>=1,u.concussion=!!e.branch&&e.tier>=1&&e.branch==="b")}function Xd(n){const e=$d(n.kind);let t=e.fireInterval>0?e.fireInterval:Vd[Yd(n.kind)].fireInterval;return n.kind==="pulse"&&n.branch&&n.tier>=1&&n.branch==="a"&&(t*=.48),n.kind==="pulse"&&n.tier>=1&&n.branch!=="a"&&(t*=.92),n.kind==="cryo"&&n.branch==="b"&&(t*=.9),n.kind==="tesla"&&n.branch&&n.tier>=1&&n.branch==="a"&&(t*=1.08),t}function Zn(n,e){const t=d0(n,e);if(Number.isFinite(t)&&t>0)return t;const i=$d(n.kind),r=Math.max(0,Math.min(su.length-1,n.tier|0));return(i.damage>0?i.damage:Vd[Yd(n.kind)].damage)*(su[r]??1)}function $d(n){const e=ut(n);if(e&&e.isTurret)return e;const t=Yd(n),i=Vd[t];return{kind:n,name:n,short:n,blurb:"",costIron:0,costCrystal:0,maxHp:1,genW:0,drawW:0,fireDrawW:0,wireRange:0,pipeRange:0,attackRange:2.4,fireInterval:i.fireInterval,damage:i.damage,splash:i.splash,chain:i.chain,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:null}}function Yd(n){return n==="tesla"||n==="railgun"||n==="mortar"||n==="cryo"||n==="prism"||n==="emp"||n==="flak"||n==="missile"?n:"pulse"}function Qc(n,e=1){n.firing=!0,n.flash=Zv,n.recoil=e}function A0(n,e,t,i){let r=null,s=1/0,o=1/0;for(const a of n.enemies){if(a.hp<=0)continue;const c=dt(e,t,a.x,a.y);if(c>i)continue;const l=Dx(a);(l<s-1e-6||Math.abs(l-s)<=1e-6&&c<o)&&(r=a,s=l,o=c)}return r}function Dx(n){const e=Math.max(0,n.path.length-n.pathIndex),t=Je(0,0);return e*1e4+dt(n.x,n.y,t.x,t.y)}function R0(n,e,t,i,r){let s=null,o=i;for(const a of n.enemies){if(a.hp<=0||r.has(a.id))continue;const c=dt(e,t,a.x,a.y);c<=o&&(s=a,o=c)}return s}function Vr(n,e,t,i,r,s){const o=[];for(const a of n.enemies){if(a.hp<=0||a.id===s)continue;const c=dt(e,t,a.x,a.y);c<=i&&o.push({e:a,d:c})}return o.sort((a,c)=>a.d-c.d),o.slice(0,r).map(a=>a.e)}function Kd(n,e,t,i,r,s){const o=[];for(const a of n.enemies){if(a.hp<=0)continue;const c=C0(a.x,a.y,e,t,i,r),l=e+(i-e)*c,u=t+(r-t)*c;dt(a.x,a.y,l,u)<=s&&o.push({e:a,t:c})}return o.sort((a,c)=>a.t-c.t),o.map(a=>a.e)}function C0(n,e,t,i,r,s){const o=r-t,a=s-i,c=o*o+a*a;return c<=1e-6?0:Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/c))}function xa(n,e,t,i,r,s,o,a,c,l){const u=Math.atan2(r.y-i,r.x-t)+c;n.projectiles.push({id:$n(e),kind:e,x:t,y:i,tx:r.x,ty:r.y,vx:Math.cos(u)*o,vy:Math.sin(u)*o,damage:s,splash:0,life:l,targetId:r.id,color:a,arc:0})}function Nx(n,e,t,i,r,s){xa(n,"cryo",e,t,i,r,S0,ei,0,1.4);const o=n.projectiles[n.projectiles.length-1];o&&s&&(o.splash=.35)}function Jd(n,e,t,i,r,s,o,a){const c=i.x-e,l=i.y-t,u=Math.hypot(c,l)||1,d=o?w0:b0,f=u/d,h=o?"napalm":"mortar",p=$n(h),v=36+Math.min(42,u*.18);bc.set(p,{ox:e,oy:t,total:u,peak:v,well:a}),n.projectiles.push({id:p,kind:h,x:e,y:t,tx:i.x,ty:i.y,vx:c/u*d,vy:l/u*d,damage:r,splash:s,life:f+.4,targetId:i.id,color:o?Zc:Jc,arc:0})}function Ii(n,e,t,i,r,s,o,a,c){n.projectiles.push({id:$n(e),kind:e,x:t,y:i,tx:r,ty:s,vx:0,vy:0,damage:0,splash:0,life:o,targetId:c,color:a,arc:0})}function Sc(n,e,t,i,r,s){const a=i-e,c=r-t,l=Math.hypot(a,c)||1,u=-c/l,d=a/l;let f=e,h=t;for(let p=1;p<=5;p++){const v=p/5,m=p===5?0:(Math.random()-.5)*16,g=e+a*v+u*m,b=t+c*v+d*m;Ii(n,"arc",f,h,g,b,rx,Vs,s),f=g,h=b}}function kx(n,e){const t=[];for(const i of n.projectiles){if(i.arc==null&&(i.arc=0),i.kind==="rail"||i.kind==="arc"||i.kind==="prism"||i.kind==="gauss"&&i.damage<=0){i.life-=e,i.life>0&&t.push(i);continue}if(i.kind==="pulse"||i.kind==="gauss"){eh(n,i,e,i.kind==="gauss"?y0:Hd,i.kind==="gauss"?tx:ex)&&t.push(i);continue}if(i.kind==="cryo"){Ux(n,i,e)&&t.push(i);continue}if(i.kind==="mortar"||i.kind==="napalm"||i.kind==="flak"){Fx(n,i,e)&&t.push(i);continue}if(i.kind==="missile"||i.kind==="emp"){eh(n,i,e,i.kind==="missile"?300:260,13)&&t.push(i);continue}t.push(i)}n.projectiles=t}function eh(n,e,t,i,r){const s=P0(n,e.targetId);s&&(e.tx=s.x,e.ty=s.y),Zd(e,e.tx,e.ty,i),e.x+=e.vx*t,e.y+=e.vy*t,e.life-=t;const o=s&&dt(e.x,e.y,s.x,s.y)<=r?s:L0(n,e.x,e.y,r);if(o){const a=e.kind==="gauss"?"gauss":e.kind==="missile"?"missile":e.kind==="emp"?"emp":"pulse";if(Mn(n,o,e.damage,a,Math.atan2(e.vy,e.vx)),e.shred&&(o.shred=Math.min(8,(o.shred??0)+e.shred)),rn(n,o.x,o.y,e.color,5),Wt(n,e.kind==="gauss"?1.1:.45),e.ricochet){const c=R0(n,o.x,o.y,Bn*1.6,new Set([o.id]));if(c){xa(n,"pulse",o.x,o.y,c,e.damage*.55,Hd,e.color,0,1.1);const l=n.projectiles[n.projectiles.length-1];l&&(l.shred=e.shred)}}return!1}return e.life<=0?(rn(n,e.x,e.y,e.color,3),!1):!0}function Ux(n,e,t){const i=P0(n,e.targetId);i&&(e.tx=i.x,e.ty=i.y),Zd(e,e.tx,e.ty,S0),e.x+=e.vx*t,e.y+=e.vy*t,e.life-=t;const r=i&&dt(e.x,e.y,i.x,i.y)<=Zf?i:L0(n,e.x,e.y,Zf);if(r){let s=e.damage;return e.splash>0&&r.slow>0&&(s*=1.12),Mn(n,r,s,"cryo",Math.atan2(e.vy,e.vx)),r.slow=Math.max(r.slow,1.5),e.splash>0&&(r.frozen=Math.max(r.frozen??0,.45)),rn(n,r.x,r.y,ei,4),tn(n,r.x,r.y,ei,5),!1}return!(e.life<=0)}function Fx(n,e,t){const i=Math.hypot(e.tx-e.x,e.ty-e.y),r=e.kind==="napalm"?w0:b0;e.life-=t;const s=bc.get(e.id);if(s){const o=dt(e.x,e.y,e.tx,e.ty),a=Math.max(0,Math.min(1,1-o/Math.max(1,s.total)));e.arc=s.peak*4*a*(1-a)}else e.arc=Math.max(e.arc,28);return i<=r*t+4||e.life<=0?(e.x=e.tx,e.y=e.ty,e.arc=0,Ox(n,e),bc.delete(e.id),!1):(Zd(e,e.tx,e.ty,r),e.x+=e.vx*t,e.y+=e.vy*t,!0)}function Ox(n,e){const t=e.splash*Bn,i=e.kind==="napalm",r=bc.get(e.id)?.well===!0;tn(n,e.x,e.y,e.color,i?10:8),rn(n,e.x,e.y,e.color,12),N0(n,e.x,e.y,i?6:5),U0(n,e.x,e.y,i?Zc:"#c4b5a0",5),Wt(n,i?6.8:6.4),i?Oo.push({x:e.x,y:e.y,radius:t*.92,dps:Math.max(3.5,e.damage*.28),life:2.4}):r&&oc.push({x:e.x,y:e.y,radius:t*1.15,life:.55,strength:86});const s=n.enemies.filter(o=>o.hp>0&&dt(e.x,e.y,o.x,o.y)<=t);for(const o of s){if(r&&I0(o,e.x,e.y,.42),Mn(n,o,e.damage,i?"napalm":e.kind==="flak"?"flak":"mortar",Math.atan2(o.y-e.y,o.x-e.x)),i&&(o.slow=Math.max(o.slow,2.1),o.burn=Math.max(o.burn??0,2.4)),e.concussion){const a=Math.atan2(o.y-e.y,o.x-e.x);o.x+=Math.cos(a)*16,o.y+=Math.sin(a)*16,o.slow=Math.max(o.slow,1.8)}rn(n,o.x,o.y,e.color,3),o.kind==="boss"&&Wt(n,8)}if(e.cluster&&!e.concussion)for(let o=0;o<3;o++){const a=Math.PI*2*o/3+.4,c=e.x+Math.cos(a)*Bn*.42,l=e.y+Math.sin(a)*Bn*.42;tn(n,c,l,Jc,6);const u=n.enemies.filter(d=>d.hp>0&&dt(c,l,d.x,d.y)<=Bn*.55);for(const d of u)Mn(n,d,e.damage*.38,"mortar",a)}}function Bx(n,e){for(let t=Oo.length-1;t>=0;t--){const i=Oo[t];if(i.life-=e,i.life<=0){Oo.splice(t,1);continue}Math.random()<e*8&&N0(n,i.x,i.y,1);for(const r of n.enemies.slice())r.hp<=0||dt(i.x,i.y,r.x,r.y)>i.radius||(r.slow=Math.max(r.slow,1.35),Mn(n,r,i.dps*e,"napalm",0))}for(let t=oc.length-1;t>=0;t--){const i=oc[t];if(i.life-=e,i.life<=0){oc.splice(t,1);continue}tn(n,i.x,i.y,"#c4b5fd",7);for(const r of n.enemies){if(r.hp<=0)continue;const s=dt(i.x,i.y,r.x,r.y);if(s>i.radius||s<1)continue;const o=i.strength*e*(1-s/i.radius)/Math.max(18,s);r.x+=(i.x-r.x)*o,r.y+=(i.y-r.y)*o}}}function I0(n,e,t,i){n.x+=(e-n.x)*i,n.y+=(t-n.y)*i}function Zd(n,e,t,i){const r=e-n.x,s=t-n.y,o=Math.hypot(r,s)||1;n.vx=r/o*i,n.vy=s/o*i}function P0(n,e){if(e)return n.enemies.find(t=>t.id===e&&t.hp>0)}function L0(n,e,t,i){let r,s=i;for(const o of n.enemies){if(o.hp<=0)continue;const a=dt(e,t,o.x,o.y);a<=s&&(r=o,s=a)}return r}function th(n,e){if((n.melt??0)>=4)return 1;const t=e==="prism"||e==="gauss"||e==="rail";let i=1;n.kind==="brute"||n.kind==="splitter"||n.kind==="gunship"?i=t||e==="missile"?dx:lx:n.kind==="boss"&&(i=t||e==="missile"?.9:ux),n.kind==="flanker"&&e==="cryo"&&(i*=1.35),(n.kind==="swarmer"||n.kind==="shard"||n.kind==="drone")&&(e==="pulse"||e==="mortar"||e==="napalm"||e==="flak")&&(i*=1.25),(n.kind==="shield"||n.kind==="interceptor")&&e==="emp"&&(i*=1.45);const r=Math.max(0,n.shred??0);return r>0&&(i=Math.min(1,i+r*.06)),(n.melt??0)>0&&(i=Math.min(1,i+n.melt*.08)),i}function Mn(n,e,t,i,r){if(e.hp<=0||t<=0)return;let s=t*th(e,i);e.hitFlash=Qv,e.recoil=Math.min(1.4,.55+t*.012),e.lastHit=i;const o=3.2+Math.min(7,t*.08);if(e.x+=Math.cos(r)*o*.15,e.y+=Math.sin(r)*o*.15,e.shield>0){const a=i==="tesla"||i==="emp"?2.5:1,c=Math.min(e.shield,s*a);e.shield-=c,s-=c/a,e.shield<=0&&(tn(n,e.x,e.y,"#9ec4ff",11),rn(n,e.x,e.y,"#dbeafe",12),Qr(n,e.x,e.y-16,"SHIELD BREAK","#93c5fd"),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("shatter"))}s>0&&(e.hp-=s),(e.kind==="brute"||e.kind==="splitter"||e.kind==="gunship")&&(i==="rail"||i==="prism"||i==="gauss"||i==="missile")&&(e.shred=Math.min(8,(e.shred??0)+1.4),rn(n,e.x,e.y,"#fde68a",5)),t>=1.2&&Qr(n,e.x,e.y-10,`${Math.max(1,Math.round(t*th(e,i)))}`,i==="cryo"?ei:"#f8fafc"),e.kind==="boss"&&t>=8&&Wt(n,3.6),e.hp<=0&&D0(n,e)}function D0(n,e){const t=n.enemies.indexOf(e);if(t<0)return;if(n.enemies.splice(t,1),n.kills+=1,Qr(n,e.x,e.y-18,"KILL","#fde68a"),rn(n,e.x,e.y,"#f8fafc",8),tn(n,e.x,e.y,"#fde68a",e.kind==="boss"?14:8),U0(n,e.x,e.y,zx(e),e.kind==="boss"?14:e.kind==="brute"?9:6),k0(n,e.x,e.y,"#fff7d6"),$v(n,e),e.kind==="boss"?(Wt(n,14),n.crystal+=8,Ed(n,480),Qr(n,e.x,e.y-28,"+CORE BOUNTY","#7af0ff"),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("boom")):(e.kind==="brute"||e.kind==="gunship")&&Wt(n,2.4),e.kind==="splitter"&&(e.lastHit==="mortar"||e.lastHit==="napalm"||e.lastHit==="tesla"||e.lastHit==="cryo"||e.lastHit==="flak"||Wx(n,e)),e.kind==="carrier"&&(e.lastHit==="mortar"||e.lastHit==="napalm"||e.lastHit==="flak"||e.lastHit==="tesla"||Hx(n,e)),(e.frozen??0)>0||(e.slow??0)>0)for(const r of n.structures.values()){if(r.kind!=="cryo"||!r.branch||r.tier<1||r.branch!=="a")continue;const s=Je(r.q,r.r);if(!(dt(s.x,s.y,e.x,e.y)>va(r,n)+Bn)){tn(n,e.x,e.y,ei,12),rn(n,e.x,e.y,ei,10);for(const o of n.enemies.slice())o.hp<=0||dt(e.x,e.y,o.x,o.y)>Bn*1.15||Mn(n,o,7+(r.powerRatio??0)*5,"cryo",Math.atan2(o.y-e.y,o.x-e.x));break}}if((e.melt??0)>=3){tn(n,e.x,e.y,jo,14),rn(n,e.x,e.y,"#fdf4ff",12),Wt(n,4.2);for(const r of n.enemies.slice())r.hp<=0||dt(e.x,e.y,r.x,r.y)>Bn*1.05||Mn(n,r,9,"prism",Math.atan2(r.y-e.y,r.x-e.x))}}function zx(n){return n.kind==="boss"?"#fda4af":n.kind==="brute"?"#c45a4a":n.kind==="shield"?"#6a8cff":n.kind==="flanker"?"#ff8a3d":n.kind==="leech"?"#c084fc":n.kind==="splitter"||n.kind==="shard"?"#67e8f9":n.kind==="drone"?"#fb7185":n.kind==="gunship"?"#f97316":n.kind==="interceptor"?"#60a5fa":n.kind==="carrier"?"#a78bfa":n.kind==="disruptor"?"#c084fc":fx}function Hx(n,e){for(let t=0;t<4;t++){const i=Math.PI*2*t/4,r=Math.max(8,Math.round(e.maxHp*.16));n.enemies.push({id:$n("e"),kind:"drone",x:e.x+Math.cos(i)*10,y:e.y+Math.sin(i)*10,hp:r,maxHp:r,shield:0,maxShield:0,speed:70,path:e.path.slice(),pathIndex:e.pathIndex,hitFlash:0,slow:0,frozen:0,recoil:0,shred:0,burn:0,melt:0,empT:0,lastHit:"",bossId:null,abilityT:0})}Qr(n,e.x,e.y-20,"SPLIT","#a78bfa")}function Wx(n,e){for(let t=0;t<3;t++){const i=Math.PI*2*t/3,r=Math.max(10,Math.round(e.maxHp*.22));n.enemies.push({id:$n("e"),kind:"shard",x:e.x+Math.cos(i)*10,y:e.y+Math.sin(i)*10,hp:r,maxHp:r,shield:0,maxShield:0,speed:58,path:e.path.slice(),pathIndex:e.pathIndex,hitFlash:0,slow:0,frozen:0,recoil:0,shred:0,burn:0,melt:0,empT:0,lastHit:"",bossId:null,abilityT:0})}Qr(n,e.x,e.y-20,"SPLIT","#67e8f9")}function Wt(n,e){n.shake=Math.max(n.shake,e)}function Gx(n){return n.kind==="tesla"?Vs:n.kind==="railgun"?Ts:n.kind==="mortar"?n.branch==="a"?Zc:Jc:n.kind==="cryo"?ei:n.kind==="prism"?jo:n.kind==="pulse"&&n.branch&&n.tier>=1&&n.branch==="b"?sc:n.kind==="emp"?"#c084fc":n.kind==="flak"?"#fb923c":n.kind==="missile"?"#fde68a":Wd}function Qr(n,e,t,i,r){n.floats.push({x:e,y:t,text:i,life:.85,color:r})}function jc(n,e,t,i,r){rn(n,e+Math.cos(i)*10,t+Math.sin(i)*10,r,3),k0(n,e+Math.cos(i)*12,t+Math.sin(i)*12,r)}function rn(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=40+Math.random()*90;so(n,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.18+Math.random()*.16,maxLife:.34,size:1.4+Math.random()*1.6,color:i,kind:"spark",z:2+Math.random()*6,vz:20+Math.random()*40})}}function N0(n,e,t,i=4){for(let r=0;r<i;r++)so(n,{x:e+(Math.random()-.5)*8,y:t+(Math.random()-.5)*8,vx:(Math.random()-.5)*18,vy:-12-Math.random()*16,life:.35+Math.random()*.2,maxLife:.55,size:3+Math.random()*3,color:"#94a3b8",kind:"smoke",z:4+Math.random()*8,vz:10+Math.random()*18})}function tn(n,e,t,i,r=6){so(n,{x:e,y:t,vx:0,vy:0,life:.28,maxLife:.28,size:r,color:i,kind:"ring",z:.4,vz:0})}function k0(n,e,t,i){so(n,{x:e,y:t,vx:0,vy:0,life:.1,maxLife:.1,size:7,color:i,kind:"flash",z:6,vz:0})}function U0(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=30+Math.random()*110;so(n,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.45+Math.random()*.4,maxLife:.85,size:1.8+Math.random()*2.6,color:i,kind:"debris",z:3+Math.random()*10,vz:50+Math.random()*90})}}function wc(n,e,t,i,r,s){const o=Math.random();so(n,{x:e+(i-e)*o,y:t+(r-t)*o,vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,life:.12,maxLife:.12,size:2.2,color:s,kind:"beam",z:8,vz:4})}function so(n,e){n.particles.length>=fu&&n.particles.shift(),n.particles.push(e)}function Vx(n){n.particles.length>fu&&n.particles.splice(0,n.particles.length-fu)}function qx(n){for(const e of n.enemies.slice())e.hp=0,D0(n,e)}const Qd={swarmer:{kind:"swarmer",name:"Volt Swarmer",role:"Fast scout pack",traits:"Fragile drones that flood slow sniper lanes.",counter:"Pulse Autocannon and Plasma Mortar splash.",color:"#ff5d7a"},brute:{kind:"brute",name:"Aegis Juggernaut",role:"Heavy armored walker",traits:"Thick plating cuts kinetic damage until shredded or melted.",counter:"Railgun, Prism Laser, or T2 Shredder.",color:"#c45a4a"},shield:{kind:"shield",name:"Shield Strider",role:"Energy-barrier mech",traits:"Hex shield drinks heavy single hits.",counter:"Arc Tesla Coil shreds shields at 2.5×.",color:"#6a8cff"},leech:{kind:"leech",name:"Grid Leech",role:"EMP saboteur drone",traits:"Purple EMP pulses sap nearby turrets and dim Copper wires.",counter:"HV / Superconductor, Capacitors, Railgun focus fire.",color:"#c084fc"},flanker:{kind:"flanker",name:"Phase Skimmer",role:"Hover flanker",traits:"Darts open ground and slips past slow guns.",counter:"Cryo Stasis Emitter slow and freeze fields.",color:"#ff8a3d"},splitter:{kind:"splitter",name:"Fracture Core",role:"Splitter construct",traits:"Breaks into 3 fast shards unless shattered by AoE.",counter:"Plasma Mortar splash or Tesla chain.",color:"#67e8f9"},shard:{kind:"shard",name:"Fracture Shard",role:"Mini shard",traits:"Fast leftover crystal from a Fracture Core.",counter:"Pulse Autocannon and splash.",color:"#a5f3fc"},boss:{kind:"boss",name:"Boss Mech",role:"Wave boss",traits:"Weak-point core, shield recharge, EMP shockwave.",counter:"Focus the glowing core with Rail / Prism after Tesla strips the shield.",color:"#ff4d6d"},drone:{kind:"drone",name:"Swarm Drone",role:"Fast flying pack",traits:"Light drones that arrive in packs and flood slow lanes.",counter:"Flak Battery splash and Pulse Autocannon.",color:"#fb7185"},gunship:{kind:"gunship",name:"Armored Gunship",role:"Heavy flying tank",traits:"Thick hull and slow flight. Kinetic hits glance off.",counter:"Railgun, Seeker Battery, or Prism Laser.",color:"#f97316"},interceptor:{kind:"interceptor",name:"Shielded Interceptor",role:"Energy-shield flyer",traits:"A bright shield drinks heavy single hits.",counter:"EMP Disruptor or Arc Tesla Coil.",color:"#60a5fa"},carrier:{kind:"carrier",name:"Carrier Pod",role:"Splitter flyer",traits:"Breaks into mini-drones on death unless shredded by splash.",counter:"Plasma Mortar or Flak Battery splash.",color:"#a78bfa"},disruptor:{kind:"disruptor",name:"Grid Disruptor",role:"Power sapper",traits:"Saps nearby turrets and dims copper wires if ignored.",counter:"Focus fire with EMP, Railgun, or HV wires.",color:"#c084fc"}};function Xx(n){return n>=15?"dreadnought":n>=10?"leviathan":"titan"}function el(n){return n==="dreadnought"?"Grid Dreadnought":n==="leviathan"?"Blackout Leviathan":"Kilowatt Titan"}function $x(n,e){return n==="boss"?el(e):Qd[n].name}function Yx(n){return n.phase==="combat"?Math.max(1,n.wave):Math.min(zs,Math.max(1,n.wave+1))}const mi={q:0,r:0},nh=5,Kx=2.6,Jx=9,Zx={swarmer:4,brute:12,shield:7,flanker:6,leech:5,splitter:9,shard:3,boss:22,drone:3,gunship:14,interceptor:8,carrier:10,disruptor:6},F0=new Set(["pulse","tesla","railgun","mortar","cryo","prism","emp","flak","missile"]),ih=[[{kind:"swarmer",count:8},{kind:"drone",count:4}],[{kind:"swarmer",count:10},{kind:"drone",count:8},{kind:"flanker",count:2}],[{kind:"swarmer",count:8},{kind:"drone",count:6},{kind:"brute",count:2},{kind:"interceptor",count:2}],[{kind:"drone",count:10},{kind:"shield",count:2},{kind:"flanker",count:3},{kind:"disruptor",count:2}],[{kind:"swarmer",count:8},{kind:"drone",count:8},{kind:"gunship",count:1},{kind:"boss",count:1}],[{kind:"drone",count:12},{kind:"leech",count:2},{kind:"disruptor",count:3},{kind:"flanker",count:3}],[{kind:"swarmer",count:8},{kind:"carrier",count:2},{kind:"interceptor",count:3},{kind:"shield",count:2}],[{kind:"drone",count:14},{kind:"gunship",count:2},{kind:"leech",count:3},{kind:"flanker",count:4}],[{kind:"carrier",count:3},{kind:"splitter",count:2},{kind:"interceptor",count:4},{kind:"disruptor",count:3}],[{kind:"drone",count:12},{kind:"gunship",count:2},{kind:"shield",count:3},{kind:"leech",count:3},{kind:"boss",count:1}],[{kind:"drone",count:16},{kind:"flanker",count:6},{kind:"carrier",count:3},{kind:"disruptor",count:3}],[{kind:"gunship",count:3},{kind:"interceptor",count:5},{kind:"carrier",count:3},{kind:"leech",count:4}],[{kind:"drone",count:18},{kind:"flanker",count:6},{kind:"gunship",count:3},{kind:"interceptor",count:4}],[{kind:"drone",count:16},{kind:"disruptor",count:5},{kind:"carrier",count:4},{kind:"flanker",count:5},{kind:"gunship",count:3}],[{kind:"drone",count:18},{kind:"gunship",count:4},{kind:"interceptor",count:5},{kind:"disruptor",count:4},{kind:"carrier",count:4},{kind:"flanker",count:5},{kind:"boss",count:1}]];function Qx(n,e){switch(n){case"swarmer":return{hp:22+e*3,speed:52,shield:0};case"brute":return{hp:90+e*10,speed:26,shield:0};case"shield":return{hp:40+e*5,speed:32,shield:35+e*4};case"flanker":return{hp:28+e*4,speed:64,shield:0};case"leech":return{hp:36+e*5,speed:38,shield:0};case"splitter":return{hp:78+e*8,speed:28,shield:0};case"shard":return{hp:16+e*2,speed:58,shield:0};case"boss":return e>=15?{hp:1480+e*28,speed:13,shield:180}:e>=10?{hp:920+e*20,speed:15,shield:120}:{hp:420+e*16,speed:17,shield:70};case"drone":return{hp:14+e*2,speed:72,shield:0};case"gunship":return{hp:140+e*14,speed:22,shield:0};case"interceptor":return{hp:36+e*4,speed:48,shield:42+e*5};case"carrier":return{hp:88+e*9,speed:26,shield:0};case"disruptor":return{hp:42+e*5,speed:36,shield:0}}}function gi(n){return{q:n.q,r:n.r}}function os(n){return n.q===0&&n.r===0}function _a(n){return n<=0?1:n>zs?zs:n}function Ec(n){const e=n[n.length-1];return!!e&&os(e)}function jx(n){return n?n.impassable===!0||n.biome==="ridge":!0}function oo(n,e){if(!Xn(e,n.radius))return!1;const t=no(n.tiles,e);return t?os(e)||t.portal||t.biome==="hq"?!0:!jx(t):!1}function e2(n){const e=[];for(const t of n.tiles.values())t.portal&&e.push({q:t.q,r:t.r});return e.sort((t,i)=>{const r=Je(t.q,t.r),s=Je(i.q,i.r);return Math.atan2(r.y,r.x)-Math.atan2(s.y,s.x)}),e}function t2(n){return n.slice().sort((e,t)=>{const i=Je(e.q,e.r),r=Je(t.q,t.r);return Math.atan2(i.y,i.x)-Math.atan2(r.y,r.x)})}function n2(n){const e=new Set;if(!no(n.tiles,mi))return e;const i=[gi(mi)];for(e.add(ue(0,0));i.length>0;){const r=i.shift();for(const s of yt(r)){const o=ue(s.q,s.r);e.has(o)||!oo(n,s)||(e.add(o),i.push(s))}}return e}function i2(n,e){let t=null,i=-1;for(const r of n.tiles.values()){const s={q:r.q,r:r.r};if(!oo(n,s)||os(s)||!e.has(ue(s.q,s.r)))continue;const o=be(s,mi);o>i&&(i=o,t=s)}return t}function r2(n,e,t,i){let r=null,s=1/0;for(const o of n.tiles.values()){const a={q:o.q,r:o.r},c=ue(a.q,a.r);if(t.has(c)||os(a)||!oo(n,a)||!i.has(c))continue;const l=be(a,mi)>=n.radius?0:4,u=be(a,e)+l;u<s&&(s=u,r=a)}return r}function tl(n){const e=e2(n),t=n2(n),i=[],r=new Set,s=o=>{const a=ue(o.q,o.r);if(r.has(a))return;if(oo(n,o)&&t.has(a)){i.push(gi(o)),r.add(a);return}const c=r2(n,o,r,t);c&&(i.push(gi(c)),r.add(ue(c.q,c.r)))};for(const o of e)s(o);if(i.length===0){const o=i2(n,t);return o?[o]:[gi(mi)]}return t2(i)}function s2(n,e){const t=no(n.tiles,e);if(!t?.structureId)return!1;const i=n.structures.get(t.structureId);return!!i&&F0.has(i.kind)}function o2(n,e,t,i,r,s){const o=r-t,a=s-i,c=o*o+a*a;if(c<=1e-6)return dt(n,e,t,i);let l=((n-t)*o+(e-i)*a)/c;return l=Math.max(0,Math.min(1,l)),dt(n,e,t+o*l,i+a*l)}function O0(n,e,t){return t?0:no(n.tiles,e)?.claimed&&!os(e)?.38:0}function a2(n,e,t,i,r,s){let o=1;const a=os(t);o+=O0(n,t,s),!s&&s2(n,t)&&!a&&(o+=.95);const c=Je(e.q,e.r),l=Je(0,0),u=Je(t.q,t.r);return o2(u.x,u.y,c.x,c.y,l.x,l.y)<mt*1.35&&(o+=.62),((l.x-c.x)*(u.y-c.y)-(l.y-c.y)*(u.x-c.x))*i<0&&(o+=.38),o+=dn(t.q,t.r,r)*.28,o}function c2(n,e,t,i,r,s,o){const a=no(n.tiles,t);let c=0;return a?.biome==="stream"&&a.landmark!=="bridge"&&(c+=i==="flanker"?.15:1.15),a?.landmark==="bridge"&&(c-=.12),a?.biome==="highland"&&(c+=.18),i==="flanker"?a2(n,e,t,r,s,o.ignoreClaimed)+c:1+O0(n,t,o.ignoreClaimed)+c}function rh(n,e){const t=[];let i=e;for(;i;)t.push(Bp(i)),i=n.get(i);return t.reverse(),t}function sh(n,e,t,i){const r=ue(e.q,e.r),s=ue(0,0),o=_a(n.wave),c=zc(n.seed+o*9176+e.q*31+e.r*17>>>0)()<.5?-1:1,l=n.seed+o*131+(t==="flanker"?77:0)|0,u=[],d=new Map,f=new Map,h=new Set;d.set(r,0),u.push({key:r,g:0,f:be(e,mi)});let p=r,v=be(e,mi);for(;u.length>0;){let m=0;for(let A=1;A<u.length;A++){const R=u[A],x=u[m];(R.f<x.f||R.f===x.f&&R.g>x.g)&&(m=A)}const g=u.splice(m,1)[0];if(h.has(g.key))continue;const b=d.get(g.key);if(b!==void 0&&g.g>b)continue;h.add(g.key);const S=Bp(g.key),y=be(S,mi);if(y<v&&(v=y,p=g.key),g.key===s)return rh(f,s);for(const A of yt(S)){if(!oo(n,A))continue;const R=ue(A.q,A.r);if(h.has(R))continue;const x=c2(n,e,A,t,c,l,i),E=g.g+x,P=d.get(R);P!==void 0&&E>=P||(f.set(R,g.key),d.set(R,E),u.push({key:R,g:E,f:E+be(A,mi)}))}}return rh(f,p)}function qs(n,e,t){const i=gi(e);if(os(i))return[gi(mi)];const r=sh(n,i,t,{ignoreClaimed:!1});if(Ec(r))return r;const s=sh(n,i,t,{ignoreClaimed:!0});return Ec(s)||s.length>r.length?s:r.length>0?r:[i]}function B0(n){const e=_a(n)-1;return ih[e]??ih[0]}function l2(n){const e=n.phase==="combat"?Math.max(1,n.wave):Math.min(zs,Math.max(1,n.wave+1));return B0(e).map(t=>({kind:t.kind,count:t.count}))}function u2(n,e){return e.map(t=>qs(n,t,"swarmer"))}function z0(n,e){const t=_a(e),i=tl(n),r=zc(n.seed+t*4099>>>0),s=Math.floor(r()*Math.max(1,i.length)),o=[];let a=s;for(const l of B0(t)){const u=new Array(i.length).fill(0);for(let d=0;d<l.count;d++){const f=a%i.length;u[f]=(u[f]??0)+1,a+=1}for(let d=0;d<i.length;d++){const f=u[d]??0;f>0&&o.push({kind:l.kind,count:f,portal:d})}}const c=u2(n,i);return n.pathPreview=c,{index:t,enemies:o,preview:c}}function H0(n){const t=tl(n).map(i=>qs(n,i,"swarmer"));return n.pathPreview=t,t}function d2(n,e,t){if(oo(n,e)&&Ec(qs(n,e,t)))return gi(e);const i=tl(n);for(const r of i)if(Ec(qs(n,r,t)))return gi(r);return i[0]?gi(i[0]):gi(e)}function W0(n,e,t){const i=_a(n.wave),r=Qx(e,i),s=d2(n,t,e),o=Je(s.q,s.r),a=qs(n,s,e),c={id:$n("e"),kind:e,x:o.x,y:o.y,hp:r.hp,maxHp:r.hp,shield:r.shield,maxShield:r.shield,speed:r.speed,path:a,pathIndex:0,hitFlash:0,slow:0,frozen:0,recoil:0,shred:0,burn:0,melt:0,empT:0,lastHit:"",bossId:e==="boss"?Xx(i):null,abilityT:e==="boss"?2.4:e==="leech"||e==="disruptor"?1.1:0};n.enemies.push(c),e==="boss"&&(n.shake=Math.max(n.shake,8.5),n.toast=`${el(c.bossId)} inbound`,n.toastT=2.6,Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("klaxon"))}function f2(n){n.wave===0&&(n.wave=1);const e=_a(n.wave);n.wave=e;const t=z0(n,e),i=tl(n),r=zc(n.seed+e>>>0),s=[],o=[];for(const c of t.enemies){const l=i[c.portal]??i[0];for(let u=0;u<c.count;u++){const d={kind:c.kind,portal:gi(l)};c.kind==="boss"?o.push(d):s.push(d)}}for(let c=s.length-1;c>0;c--){const l=Math.floor(r()*(c+1)),u=s[c];s[c]=s[l],s[l]=u}n.spawnQueue=[];let a=.18+r()*.16;for(const c of s)n.spawnQueue.push({kind:c.kind,portal:c.portal,delay:a}),a+=.28+r()*.27;for(const c of o)a+=.55+r()*.35,n.spawnQueue.push({kind:c.kind,portal:c.portal,delay:a});n.pathPreview=t.preview,n.phase="combat"}function h2(n){return(n.frozen??0)>0?0:n.slow<=0?1:n.slow<=1?Math.max(.25,n.slow):.45}function p2(n,e){const t=Zx[e.kind];n.hqHp=Math.max(0,n.hqHp-t);const i=e.kind==="boss"?16:e.kind==="brute"?11:7;n.shake=Math.max(n.shake,i);const r=Je(0,0);n.floats.push({x:r.x+(Math.random()-.5)*18,y:r.y-22,text:`-${t}`,life:1.15,color:"#ff6b5a"})}function m2(n,e){n.hitFlash>0&&(n.hitFlash=Math.max(0,n.hitFlash-e)),n.recoil>0&&(n.recoil=Math.max(0,n.recoil-e*Jx)),n.slow>1&&(n.slow=Math.max(0,n.slow-e)),(n.frozen??0)>0&&(n.frozen=Math.max(0,n.frozen-e)),(n.shred??0)>0&&(n.shred=Math.max(0,n.shred-e*.35)),(n.burn??0)>0&&(n.burn=Math.max(0,n.burn-e)),(n.melt??0)>0&&(n.melt=Math.max(0,n.melt-e*.2)),(n.empT??0)>0&&(n.empT=Math.max(0,n.empT-e)),(n.abilityT??0)>0&&(n.abilityT=Math.max(0,n.abilityT-e))}function g2(n){const e=Math.max(0,Math.min(n.pathIndex,n.path.length-1)),t=n.path[e];return t||mi}function v2(n,e,t){e.path.length===0&&(e.path=qs(n,g2(e),e.kind),e.pathIndex=0),m2(e,t),_2(n,e);let i=e.speed*h2(e)*t;for(;i>0&&e.pathIndex<e.path.length;){const o=e.path[e.pathIndex],a=Je(o.q,o.r),c=dt(e.x,e.y,a.x,a.y);if(c<=nh||c<=i){e.x=a.x,e.y=a.y,i-=c,e.pathIndex+=1;continue}const l=1/c;e.x+=(a.x-e.x)*l*i,e.y+=(a.y-e.y)*l*i,i=0}const r=e.path[e.path.length-1];return(e.pathIndex>=e.path.length||r!==void 0&&r.q===0&&r.r===0&&e.pathIndex>=e.path.length-1&&dt(e.x,e.y,0,0)<=nh)&&r&&r.q===0&&r.r===0?(p2(n,e),!0):!1}function oh(n,e,t,i){for(const r of n.structures.values()){if(!x2(r.kind))continue;const s=Je(r.q,r.r);dt(e.x,e.y,s.x,s.y)>t||(r.empT=Math.max(r.empT??0,i),r.flash=Math.max(r.flash,.28))}}function x2(n){return F0.has(n)||n==="pylon"||n==="extractor"||n==="capacitor"||n==="relay"||n==="radar"||n==="refinery"||n==="beacon"}function _2(n,e){(e.kind==="leech"||e.kind==="disruptor")&&(e.abilityT??0)<=0&&(e.abilityT=2.15,e.empT=.55,oh(n,e,118,1.45),n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.42,maxLife:.42,size:16,color:"#c084fc",kind:"ring",z:4}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("emp")),e.kind==="boss"&&(e.abilityT??0)<=0&&(e.abilityT=6.2,e.shield<e.maxShield*.55&&(e.shield=Math.min(e.maxShield,e.shield+e.maxShield*.38),n.floats.push({x:e.x,y:e.y-18,text:"SHIELD RECHARGE",life:.9,color:"#fda4af"})),oh(n,e,150,1.7),e.empT=.7,n.shake=Math.max(n.shake,5.4),n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.5,maxLife:.5,size:22,color:"#c084fc",kind:"ring",z:5}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("emp"))}function M2(n){if(n.toast="Wave clear",n.toastT=Kx,n.wave>=zs){n.phase="victory",n.won=!0;return}n.phase="prep",n.prepLeft=Ug,H0(n)}function y2(n,e){if(n.phase!=="combat"||e<=0)return;for(const i of n.spawnQueue)i.delay-=e;for(;n.spawnQueue.length>0&&(n.spawnQueue[0]?.delay??1)<=0;){const i=n.spawnQueue.shift();W0(n,i.kind,i.portal)}const t=[];for(const i of n.enemies){if(i.hp<=0)continue;v2(n,i,e)||t.push(i)}if(n.enemies=t,n.hqHp<=0){n.phase="defeat",n.won=!1;return}n.enemies.length===0&&n.spawnQueue.length===0&&M2(n)}const b2=2;function Xs(n){const e=[];for(const i of n.tiles.values())i.visible=!1,i.claimed&&e.push(i);const t=[];for(const i of n.structures.values()){if(i.kind!=="radar"||!i.powered||i.hp<=0)continue;const r=n.tiles.get(`${i.q},${i.r}`);r&&t.push({tile:r,radius:i.tier>=2?5:i.tier>=1?4:3})}for(const i of n.tiles.values()){for(const r of e)if(be(i,r)<=b2){i.visible=!0,i.explored=!0;break}if(!i.visible){for(const r of t)if(be(i,r.tile)<=r.radius){i.visible=!0,i.explored=!0;break}}}}function jd(n){return!!n?.visible}function G0(n){return!!(n?.explored||n?.visible)}const fr="hq",S2={q:0,r:0},V0=3.4,w2=1.6,E2=.55,T2=.35,q0=.2,ah=96,A2=.6,R2=1;function ch(n){return n.kind==="pylon"?V0:Ko}function C2(n,e,t){return n.pipes.some(i=>i.a===e&&i.b===t||i.a===t&&i.b===e)}function I2(n,e){return n.kind==="pylon"||e.kind==="pylon"?V0:Math.max(ch(n),ch(e))}function P2(n,e,t,i,r,s){const o=r-t,a=s-i,c=o*o+a*a;if(c<=1e-8)return dt(n,e,t,i);const l=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/c));return dt(n,e,t+l*o,i+l*a)}function Is(n,e){if(e===fr)return[fr];if(!n.structures.has(e)||!n.structures.has(fr))return null;const t=new Map;for(const c of n.structures.keys())t.set(c,[]);for(const c of n.pipes)t.get(c.a)?.push(c.b),t.get(c.b)?.push(c.a);const i=new Map,r=[e];i.set(e,null);let s=0;for(;s<r.length;){const c=r[s++];if(c===fr)break;for(const l of t.get(c)??[])i.has(l)||!n.structures.has(l)||(i.set(l,c),r.push(l))}if(!i.has(fr))return null;const o=[];let a=fr;for(;a;)o.push(a),a=i.get(a)??null;return o.reverse(),o}function lh(n,e,t){const i=Is(n,e.id);if(!i||i.length<2)return!1;const r=[];for(const c of i){const l=n.structures.get(c);if(!l)return!1;r.push(Je(l.q,l.r))}const s=r[0],o=e.tier>=2,a={x:s.x,y:s.y,path:r,index:1,kind:t,speed:o?ah*1.18:ah,value:o?2:1,refined:o};return n.packets.push(a),!0}function L2(n){return n==="iron"?w2:n==="crystal"?E2:T2}function D2(n,e){const t=Math.max(1,e.value??1);e.kind==="iron"?n.iron+=t:e.kind==="crystal"?n.crystal+=t:n.rare+=t;const i=e.kind==="iron"?`+${t} iron`:e.kind==="crystal"?`+${t} crystal`:`+${t} rare`,r=e.kind==="iron"?"#dfe7f2":e.kind==="crystal"?"#e0b6ff":"#7dffd2";n.floats.push({x:e.x,y:e.y-12,text:i,life:.8,color:r})}function uh(n,e){const t=[];for(const i of n.packets){if(i.path.length<2)continue;let r=i.speed*e;for(;r>0&&i.index<i.path.length;){const s=i.path[i.index],o=dt(i.x,i.y,s.x,s.y);o<=r||o<.35?(i.x=s.x,i.y=s.y,r-=o,i.index+=1):(i.x+=(s.x-i.x)/o*r,i.y+=(s.y-i.y)/o*r,r=0)}i.index>=i.path.length?D2(n,i):t.push(i)}n.packets=t}function X0(n){const e=n.rare;return typeof e=="number"&&Number.isFinite(e)?e:0}function N2(n,e){const t=X0(e);return t>0?t:n.tier>=2?Math.round(R2*A2):0}function k2(n,e){const t=Number.isFinite(e)?Math.max(0,e):0;if(t<=0){uh(n,0);return}for(const i of n.structures.values()){if(i.kind!=="extractor")continue;const r=n.tiles.get(ue(i.q,i.r));if(!r?.resource)continue;const s=sn(i);i.powered&&i.powerRatio>q0&&(i.extractBuffer+=L2(r.resource)*s.extractMult*i.powerRatio*U2(n,i)*t,i.tier>=1&&i.powerRatio>=.7&&(i.charge=(i.charge??0)+t*.22*i.powerRatio,i.charge>=1&&(i.charge=0,lh(n,i,(r.resource==="rare","rare"))))),!(i.extractBuffer<1)&&lh(n,i,r.resource)&&(i.extractBuffer-=1)}uh(n,t),F2(n,t)}function U2(n,e){let t=1;for(const i of yt(e)){const r=n.tiles.get(ue(i.q,i.r)),s=r?.structureId?n.structures.get(r.structureId):void 0;!s||s.kind!=="refinery"||!s.powered||s.hp<=0||(t+=s.tier>=2?.55:s.tier>=1?.4:.28)}return t}function F2(n,e){for(const t of n.structures.values()){if(t.kind!=="beacon"||!t.powered||t.hp<=0||t.powerRatio<=q0)continue;const i=(t.tier>=2?7:t.tier>=1?5:3.4)*t.powerRatio*e;for(const r of n.structures.values())r.hp<=0||r.hp>=r.maxHp||be(t,r)>2||(r.hp=Math.min(r.maxHp,r.hp+i))}}function $0(n,e){return!!Is(n,e)}function O2(n,e){const t=n.structures.get(e);if(!t||t.kind!=="extractor")return!1;if(Is(n,e)||Ys(n,e,fr))return!0;const i=[...n.structures.values()].filter(r=>r.id!==e&&(r.kind==="hq"||r.kind==="pylon"||r.kind==="extractor"));i.sort((r,s)=>be(t,r)-be(t,s));for(const r of i)if(!(!Is(n,r.id)&&r.kind!=="hq")&&Ys(n,e,r.id))return!!Is(n,e);return!!Is(n,e)}function ta(n){return n==="hq"||n==="extractor"||n==="pylon"}function $s(n,e,t){if(e===t)return"Same node";const i=n.structures.get(e),r=n.structures.get(t);return!i||!r?"Missing structure":!ta(i.kind)||!ta(r.kind)?"Pipes link Extractors, Relays, and HQ":C2(n,e,t)?"Already piped":be({q:i.q,r:i.r},{q:r.q,r:r.r})>I2(i,r)+1e-6?"Out of pipe range":null}function Ys(n,e,t){return $s(n,e,t)!==null?!1:(n.pipes.push({id:$n("pipe"),a:e,b:t}),!0)}function ef(n,e){n.pipes=n.pipes.filter(t=>t.id!==e)}function B2(n,e,t,i){const r=n.pipes.find(l=>l.id===e);if(!r)return!1;const s=t==="a"?r.b:r.a,o=t==="a"?r.a:r.b;if(i===s)return!1;if(i===o)return!0;if(!n.structures.has(i))return!1;const a=n.pipes.findIndex(l=>l.id===e);return a<0?!1:(n.pipes.splice(a,1),$s(n,s,i)!==null?(n.pipes.splice(a,0,r),!1):(t==="a"?r.a=i:r.b=i,n.pipes.splice(a,0,r),!0))}function Tc(n,e,t,i){let r=null;for(const s of n.pipes){const o=n.structures.get(s.a),a=n.structures.get(s.b);if(!o||!a)continue;const c=Je(o.q,o.r),l=Je(a.q,a.r),u=P2(e,t,c.x,c.y,l.x,l.y);if(u>i||r&&u>=r.d)continue;const d=dt(e,t,c.x,c.y),f=dt(e,t,l.x,l.y);r={pipeId:s.id,end:d<=f?"a":"b",d:u}}return r?{pipeId:r.pipeId,end:r.end,dist:r.d}:null}function hu(n,e){const t=be(e,S2);return{iron:8+t*3,crystal:t>=6?1:0}}function Y0(n,e){if(!Xn(e,n.radius))return"Off the map";const t=n.tiles.get(ue(e.q,e.r));if(!t)return"Off the map";if(t.claimed)return"Already claimed";if(!yt(e).some(o=>n.tiles.get(ue(o.q,o.r))?.claimed))return"Must expand from claimed land";const r=hu(n,e);if(n.iron<r.iron)return"Not enough iron";if(n.crystal<r.crystal)return"Not enough crystal";n.iron-=r.iron,n.crystal-=r.crystal,t.claimed=!0,Xs(n);const s=Q1(n,t);return s&&(n.toast=s,n.toastT=2.8),null}function K0(n,e,t){const i=Sr(n,e,t);if(i)return i;const r=ut(e);if(n.iron<r.costIron)return"Not enough iron";if(n.crystal<r.costCrystal)return"Not enough crystal";const s=n.tiles.get(ue(t.q,t.r));if(!s)return"Off the map";n.iron-=r.costIron,n.crystal-=r.costCrystal;const o=$n(e),a={id:o,kind:e,q:t.q,r:t.r,hp:r.maxHp,maxHp:r.maxHp,tier:0,branch:null,powered:r.isGenerator,powerRatio:r.isGenerator?1:0,firing:!1,cooldown:0,storedJ:0,extractBuffer:0,angle:0,flash:0,recoil:0,charge:0,powerFill:0,specialCharge:0,specialReadyT:0,overdriveT:0,netSupplyW:0,netDemandW:0,dropT:.46,empT:0,mega:null};n.structures.set(o,a),s.structureId=o,n.built+=1;const c=Je(t.q,t.r);for(let l=0;l<14;l++){const u=Math.PI*2*l/14;n.particles.push({x:c.x,y:c.y,vx:Math.cos(u)*(40+l%3*18),vy:Math.sin(u)*(40+l%3*18),life:.28+l%4*.04,maxLife:.4,size:2.2,color:l%2===0?"#7af0ff":"#fde68a",kind:"spark",z:4,vz:30})}return n.particles.push({x:c.x,y:c.y,vx:0,vy:0,life:.32,maxLife:.32,size:16,color:"#7af0ff",kind:"ring",z:.6}),Xs(n),s0(n),Xs(n),null}function tf(n,e,t){const i=n.structures.get(e);if(!i)return"No structure";const r=qc(i);if(!r)return"Cannot upgrade";const s=Jp(i.tier+1);if(n.hqTier<s)return"Tech locked";const o=X0(r);if(n.iron<r.iron)return"Not enough iron";if(n.crystal<r.crystal)return"Not enough crystal";if(n.rare<o)return"Not enough rare";if(_c(i)&&!t)return n.pendingBranchId=e,"Choose Path A or Path B";n.iron-=r.iron,n.crystal-=r.crystal,n.rare-=o,_c(i)&&t?(i.branch=t,i.tier=i.tier<=0?1:2):i.tier+=1,i.flash=.7,i.dropT=.46,n.pendingBranchId===e&&(n.pendingBranchId=null);const a=Je(i.q,i.r),c=i.tier>=2?i.branch==="b"?"#10b981":"#f43f5e":"#f59e0b";for(let l=0;l<18;l++){const u=Math.PI*2*l/18;n.particles.push({x:a.x,y:a.y,vx:Math.cos(u)*(52+l%4*16),vy:Math.sin(u)*(52+l%4*16),life:.32+l%5*.04,maxLife:.48,size:2.4,color:l%2===0?c:"#f8fafc",kind:"spark",z:6,vz:42})}return n.particles.push({x:a.x,y:a.y,vx:0,vy:0,life:.38,maxLife:.38,size:20,color:c,kind:"ring",z:.8}),n.particles.push({x:a.x,y:a.y,vx:0,vy:0,life:.16,maxLife:.16,size:12,color:"#fff7d6",kind:"flash",z:8}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("upgrade"),null}function z2(n,e){if(e===fr)return;const t=n.structures.get(e);if(!t||t.kind==="hq")return;const i=Dd(t);n.iron+=i.iron,n.crystal+=i.crystal,n.rare+=N2(t,i);const r=n.wires.filter(a=>a.a===e||a.b===e).map(a=>a.id);for(const a of r)Od(n,a);const s=n.pipes.filter(a=>a.a===e||a.b===e).map(a=>a.id);for(const a of s)ef(n,a);const o=n.tiles.get(ue(t.q,t.r));o&&o.structureId===e&&(o.structureId=null),n.structures.delete(e),n.selectedStructureId===e&&(n.selectedStructureId=null),n.wireFromId===e&&(n.wireFromId=null),n.pipeFromId===e&&(n.pipeFromId=null),n.pendingBranchId===e&&(n.pendingBranchId=null),s0(n),Xs(n)}function Ac(n=Math.random()*1e9|0){const e=Bg(n,Cf),t={id:"hq",kind:"hq",q:0,r:0,hp:Io,maxHp:Io,tier:0,powered:!0,powerRatio:1,firing:!1,cooldown:0,storedJ:0,extractBuffer:0,angle:0,flash:0,branch:null,recoil:0,charge:0,powerFill:1,specialCharge:0,specialReadyT:0,overdriveT:0,netSupplyW:Up,netDemandW:0,dropT:0,empT:0,mega:null},i={seed:n,radius:Cf,tiles:e.tiles,structures:new Map([["hq",t]]),wires:[],pipes:[],enemies:[],projectiles:[],particles:[],floats:[],drops:[],packets:[],pulses:[],iron:Lg,crystal:Dg,rare:Ng,hqHp:Io,hqMaxHp:Io,hqTier:1,hqChargeKJ:0,hqChargeRateW:0,relicBonusW:0,pendingUnlocks:[],newTech:[],wave:0,maxWaves:zs,phase:"prep",prepLeft:kg,speed:1,hoverHex:null,spawnQueue:[],grid:{supplyW:Kp(1),demandW:0,brownout:!1,overload:!1,networks:1,lineLossW:0},time:0,kills:0,built:0,toast:"",toastT:0,selectedHex:null,selectedStructureId:null,wireFromId:null,pipeFromId:null,mode:"inspect",buildKind:null,wireTier:1,selectedWireId:null,selectedPipeId:null,pendingBranchId:null,pathPreview:[],shake:0,won:!1,sfx:[],pendingBuildHex:null},r=i.tiles.get(ue(0,0));return r&&(r.structureId="hq"),Xs(i),i.pathPreview=H0(i),Cn(i,0),i}function H2(n,e){if(n.phase==="victory"||n.phase==="defeat"){dh(n,e);return}if(n.pendingUnlocks.length>0)return;n.speed!==1&&n.speed!==2&&(n.speed=1);const t=e*n.speed;n.time+=t,n.phase==="prep"&&(n.prepLeft=Math.max(0,n.prepLeft-t),n.prepLeft<=0&&Z0(n)),n.toastT>0&&(n.toastT-=e),n.shake>0&&(n.shake=Math.max(0,n.shake-e*8)),hx(n,t),y2(n,t),Yv(n,t),k2(n,t),Cn(n,t),Xs(n),F1(n,t),dh(n,t),n.hqHp<=0&&(n.phase="defeat",n.toast="HQ offline",n.toastT=4)}function dh(n,e){for(const t of n.particles)t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vy+=18*e;n.particles=n.particles.filter(t=>t.life>0).slice(-240);for(const t of n.floats)t.life-=e,t.y-=22*e;n.floats=n.floats.filter(t=>t.life>0);for(const t of n.enemies)t.recoil>0&&(t.recoil=Math.max(0,t.recoil-e*5));for(const t of n.structures.values())t.flash>0&&(t.flash=Math.max(0,t.flash-e)),t.recoil>0&&(t.recoil=Math.max(0,t.recoil-e*6)),t.firing&&t.flash<=0&&(t.firing=!1),(t.dropT??0)>0&&(t.dropT=Math.max(0,t.dropT-e*2.4))}function J0(n){return!1}function pu(n,e){const t=n.tiles.get(ue(e.q,e.r));return!t||t.claimed?!1:yt(e).some(i=>n.tiles.get(ue(i.q,i.r))?.claimed)}function Z0(n){if(n.phase!=="prep")return;n.prepLeft=0,n.wave+=1;const e=z0(n,n.wave);n.pathPreview=e.preview,f2(n),n.toast=`Wave ${n.wave} inbound`,n.toastT=2.4,Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("horn")}function W2(n,e,t){const i=n.structures.get(e),r=n.structures.get(t);if(!i||!r)return"Need node";const s=i.kind==="extractor"||r.kind==="extractor",o=ta(i.kind)&&ta(r.kind),a=Mc(n,e,t),c=$s(n,e,t);if(s&&o&&!c){Ys(n,e,t);const l=i.kind==="extractor"&&r.kind!=="extractor"?t:e,u=l===e?t:e,d=Mc(n,l,u)===null&&uu(n,l,u);return n.wireFromId=null,i.flash=Math.max(i.flash,.72),r.flash=Math.max(r.flash,.72),Cn(n,0),d?"Pipe + wire locked":"Pipe locked"}return a?c?a??c:(Ys(n,e,t),n.wireFromId=null,i.flash=Math.max(i.flash,.72),r.flash=Math.max(r.flash,.72),"Pipe locked"):(uu(n,e,t),n.wireFromId=null,i.flash=Math.max(i.flash,.72),r.flash=Math.max(r.flash,.72),Cn(n,0),"Wire locked")}function Bo(n,e){n.mode=e,n.wireFromId=null,n.pipeFromId=null,e!=="build"&&(n.buildKind=null,n.pendingBuildHex=null)}function G2(n){n.speed=n.speed===1?2:1}function gl(n){n.selectedHex=null,n.selectedStructureId=null,n.selectedWireId=null,n.selectedPipeId=null,n.pendingBranchId=null}function V2(n,e){const t=n.tiles.get(ue(e.q,e.r));if(!t){n.selectedHex=null,n.selectedStructureId=null;return}n.selectedHex=e,n.selectedStructureId=t.structureId,n.selectedWireId=null,n.selectedPipeId=null}function Q0(n){if(n.mode!=="build"||!n.buildKind||!n.pendingBuildHex)return"Select a valid hex";const e=n.pendingBuildHex,t=K0(n,n.buildKind,e);if(t)return t;const i=ut(n.buildKind);return n.pendingBuildHex=null,n.buildKind=null,n.mode="inspect",Cn(n,0),`${i.name} online`}function q2(n){n.pendingBuildHex=null,n.buildKind=null,(n.mode==="build"||n.mode==="wire"||n.mode==="pipe")&&(n.mode="inspect"),n.wireFromId=null,n.pipeFromId=null}function j0(n){if(!n.selectedHex)return"Select a frontier hex";const e=Y0(n,n.selectedHex);return e||(Cn(n,0),n.toast&&/relic|capacitor/i.test(n.toast)?n.toast:"Territory claimed")}function X2(n){const e=n.selectedStructureId,t=e?n.structures.get(e):void 0;return!t||t.kind!=="extractor"?"Select an extractor":O2(n,t.id)?"Pipe locked":"No pipe route to HQ"}function $2(n,e){n.wires.find(i=>i.id===e)&&(n.selectedWireId=e,n.selectedPipeId=null,n.selectedHex=null,n.selectedStructureId=null,n.pendingBranchId=null)}function fh(n,e){n.pipes.find(i=>i.id===e)&&(n.selectedPipeId=e,n.selectedWireId=null,n.selectedHex=null,n.selectedStructureId=null,n.pendingBranchId=null)}function mu(n){if(!n.selectedPipeId)return"Select a pipe";const e=n.pipes.find(t=>t.id===n.selectedPipeId);return e?(ef(n,e.id),n.selectedPipeId=null,"Pipe deleted"):"Missing pipe"}function gu(n){if(!n.selectedWireId)return"Select a wire";const e=Vv(n,n.selectedWireId);return e?(n.selectedWireId=null,Cn(n,0),e.iron||e.crystal?`Wire deleted · +${e.iron} Fe${e.crystal?` · +${e.crystal} ◆`:""}`:"Wire deleted"):"Missing wire"}function vu(n,e,t,i,r){const s=n.tiles.get(ue(e.q,e.r));if(!s||Jv(n,e,t))return null;if(n.mode==="inspect"){const o=t??Je(e.q,e.r),a=Je(e.q,e.r);if(!(!!s.structureId&&Math.hypot(o.x-a.x,o.y-a.y)<11)){const l=yc(n,o.x,o.y,22),u=Tc(n,o.x,o.y,20);let d=null;if(i&&r?d=(r.dist??0)<=(i.dist??0)?"pipe":"wire":r?d="pipe":i?d="wire":l&&u?d=u.dist<=l.dist?"pipe":"wire":u?d="pipe":l&&(d="wire"),d==="pipe"){const f=r??u;if(f)return fh(n,f.pipeId),"Resource Pipe selected"}if(d==="wire"){const f=i??l;if(f){$2(n,f.wireId);const h=n.wires.find(v=>v.id===f.wireId),p=h?Vn[h.tier]:null;return h&&p?`${p.name} · ${Math.round(h.flowW)} / ${p.capacityW} W`:"Wire selected"}}}}if(V2(n,e),n.mode==="build"&&n.buildKind){if(!s.visible)return"Shrouded in fog";const o=Sr(n,n.buildKind,e);return o||(n.pendingBuildHex={q:e.q,r:e.r},null)}if(n.mode==="wire"){const o=t??Je(e.q,e.r),a=Je(e.q,e.r);if(!(!!s.structureId&&Math.hypot(o.x-a.x,o.y-a.y)<12)){const l=i??yc(n,o.x,o.y,18),u=r??Tc(n,o.x,o.y,16);if(l&&(!u||(l.dist??0)<=(u.dist??99)))return Gv(n,l.wireId)?(n.selectedWireId=l.wireId,n.selectedPipeId=null,n.wireFromId=null,Cn(n,0),"Flow reversed"):"Missing wire";if(u)return fh(n,u.pipeId),n.wireFromId=null,"Pipe selected"}return s.structureId?n.wireFromId?n.wireFromId===s.structureId?(n.wireFromId=null,null):W2(n,n.wireFromId,s.structureId):(n.wireFromId=s.structureId,n.selectedWireId=null,n.selectedPipeId=null,"Source set"):(n.wireFromId=null,"Tap a building")}if(n.mode==="pipe"){if(!s.structureId)return n.pipeFromId=null,"Need node";if(!n.pipeFromId){const a=n.structures.get(s.structureId);return!a||!ta(a.kind)?"Need Extractor, Relay, or HQ":(n.pipeFromId=s.structureId,"PIPE · ●")}if(n.pipeFromId===s.structureId)return n.pipeFromId=null,null;const o=$s(n,n.pipeFromId,s.structureId);return o||(Ys(n,n.pipeFromId,s.structureId),n.pipeFromId=s.structureId,"Conduit locked")}return null}function Y2(n,e){if(n.selectedWireId&&!n.selectedStructureId)return em(n,n.selectedWireId);if(!n.selectedStructureId)return"Select a structure";const t=tf(n,n.selectedStructureId,e);return t||Cn(n,0),t||(n.pendingBranchId?"Choose Path A or Path B":"Tech tier increased")}function K2(n,e){const t=n.pendingBranchId??n.selectedStructureId;if(!t)return"Select a turret";const i=tf(n,t,e);return i||(Cn(n,0),n.pendingBranchId=null,"Path locked in")}function J2(n,e){if(!Sd(n,e)){n.toast="Tech locked",n.toastT=1.8;return}n.wireTier=e}function em(n,e){const t=Hv(n,e);if(t)return t;const i=n.wires.find(r=>r.id===e);return n.selectedWireId=e,Cn(n,0),i?`${Vn[i.tier].name} online`:"Cable upgraded"}function Z2(n){return!n.selectedStructureId||n.selectedStructureId==="hq"?"Cannot sell HQ":(z2(n,n.selectedStructureId),n.selectedStructureId=null,Cn(n,0),"Structure recycled")}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nf="187",Q2=0,hh=1,j2=2,zo=1,e_=2,Po=3,wr=0,qn=1,kt=2,ks=0,Ho=1,Er=2,ph=3,mh=4,t_=5,As=100,n_=101,i_=102,r_=103,s_=104,o_=200,a_=201,c_=202,l_=203,tm=204,nm=205,u_=206,d_=207,f_=208,h_=209,p_=210,m_=211,g_=212,v_=213,x_=214,xu=0,_u=1,Mu=2,na=3,yu=4,bu=5,Su=6,wu=7,im=0,__=1,M_=2,Ji=0,rm=1,sm=2,om=3,nl=4,am=5,cm=6,lm=7,um=300,Ks=301,ia=302,vl=303,xl=304,ra=1e3,Ki=1001,Eu=1002,In=1003,y_=1004,Aa=1005,Wn=1006,_l=1007,vr=1008,jn=1009,dm=1010,fm=1011,sa=1012,rf=1013,ki=1014,Pi=1015,Ui=1016,sf=1017,of=1018,Js=1020,hm=35902,pm=35899,mm=1021,gm=1022,Li=1023,Tr=1026,xr=1027,vm=1028,af=1029,jr=1030,cf=1031,lf=1033,ac=33776,cc=33777,lc=33778,uc=33779,Tu=35840,Au=35841,Ru=35842,Cu=35843,Iu=36196,Pu=37492,Lu=37496,Du=37488,Nu=37489,Rc=37490,ku=37491,Uu=37808,Fu=37809,Ou=37810,Bu=37811,zu=37812,Hu=37813,Wu=37814,Gu=37815,Vu=37816,qu=37817,Xu=37818,$u=37819,Yu=37820,Ku=37821,Ju=36492,Zu=36494,Qu=36495,ju=36283,ed=36284,Cc=36285,td=36286,b_=3200,nd=0,S_=1,pr="",On="srgb",Ic="srgb-linear",Pc="linear",It="srgb",Ml=7680,w_=519,E_=512,T_=513,A_=514,xm=515,R_=516,C_=517,_m=518,Mm=519,I_=35044,gh="300 es",vi=2e3,oa=2001;function P_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L_(){const n=Lc("canvas");return n.style.display="block",n}const vh={};function xh(...n){const e="THREE."+n.shift();console.log(e,...n)}function ym(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=ym(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function At(...n){n=ym(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function dc(...n){const e=n.join(" ");e in vh||(vh[e]=!0,Xe(...n))}function D_(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const N_={[xu]:xu,[Mu]:Su,[yu]:yu,[na]:bu,[_u]:_u,[Su]:Mu,[wu]:wu,[bu]:na};class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _h=1234567;const Wo=Math.PI/180,aa=180/Math.PI;function ao(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function uf(n,e){return(n%e+e)%e}function k_(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function U_(n,e,t){return n!==e?(t-n)/(e-n):0}function Go(n,e,t){return(1-t)*n+t*e}function F_(n,e,t,i){return Go(n,e,1-Math.exp(-t*i))}function O_(n,e=1){return e-Math.abs(uf(n,e*2)-e)}function B_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function z_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function H_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function W_(n,e){return n+Math.random()*(e-n)}function G_(n){return n*(.5-Math.random())}function V_(n){n!==void 0&&(_h=n);let e=_h+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q_(n){return n*Wo}function X_(n){return n*aa}function $_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Y_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function K_(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),h=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*p,c*h,a*l);break;case"YXY":n.set(c*h,a*u,c*p,a*l);break;case"ZYZ":n.set(c*p,c*h,a*u,a*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function df(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sm(n,e){if(e.constructor===Float32Array)return n;const t=df(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function wm(n,e){if(e.constructor===Float32Array)return n;const t=df(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const J_={DEG2RAD:Wo,RAD2DEG:aa,generateUUID:ao,clamp:ft,euclideanModulo:uf,mapLinear:k_,inverseLerp:U_,lerp:Go,damp:F_,pingpong:O_,smoothstep:B_,smootherstep:z_,randInt:H_,randFloat:W_,randFloatSpread:G_,seededRandom:V_,degToRad:q_,radToDeg:X_,isPowerOfTwo:$_,ceilPowerOfTwo:Y_,floorPowerOfTwo:bm,setQuaternionFromProperEuler:K_,normalize:wm,denormalize:Sm};class Be{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],p=s[o+2],v=s[o+3];if(d!==v||c!==f||l!==h||u!==p){let m=c*f+l*h+u*p+d*v;m<0&&(f=-f,h=-h,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const b=Math.acos(m),S=Math.sin(b);g=Math.sin(g*b)/S,a=Math.sin(a*b)/S,c=c*g+f*a,l=l*g+h*a,u=u*g+p*a,d=d*g+v*a}else{c=c*g+f*a,l=l*g+h*a,u=u*g+p*a,d=d*g+v*a;const b=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=b,l*=b,u*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],p=s[o+3];return e[t]=a*p+u*d+c*h-l*f,e[t+1]=c*p+u*f+l*d-a*h,e[t+2]=l*p+u*h+a*f-c*d,e[t+3]=u*p-a*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),f=c(i/2),h=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"YZX":this._x=f*u*d+l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d-f*h*p;break;case"XZY":this._x=f*u*d-l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d+f*h*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(i>a&&i>d){const h=2*Math.sqrt(1+i-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>d){const h=2*Math.sqrt(1+a-i-d);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yl=new N,Mh=new cs;class Qe{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],v=r[0],m=r[3],g=r[6],b=r[1],S=r[4],y=r[7],A=r[2],R=r[5],x=r[8];return s[0]=o*v+a*b+c*A,s[3]=o*m+a*S+c*R,s[6]=o*g+a*y+c*x,s[1]=l*v+u*b+d*A,s[4]=l*m+u*S+d*R,s[7]=l*g+u*y+d*x,s[2]=f*v+h*b+p*A,s[5]=f*m+h*S+p*R,s[8]=f*g+h*y+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*s,h=l*s-o*c,p=t*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(r*l-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return dc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(e,t)),this}rotate(e){return dc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return dc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bl=new Qe,yh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z_(){const n={enabled:!0,workingColorSpace:Ic,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===It&&(r.r=Zi(r.r),r.g=Zi(r.g),r.b=Zi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(r.r=Us(r.r),r.g=Us(r.g),r.b=Us(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pr?Pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ic]:{primaries:e,whitePoint:i,transfer:Pc,toXYZ:yh,fromXYZ:bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:i,transfer:It,toXYZ:yh,fromXYZ:bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),n}const xt=Z_();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let hs;class Q_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=Lc("canvas")),hs.width=e.width,hs.height=e.height;const r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Lc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Zi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let j_=0;class ff{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sl(r[o].image)):s.push(Sl(r[o]))}else s=Sl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Q_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let eM=0;const wl=new N;class kn extends as{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,i=Ki,r=Ki,s=Wn,o=vr,a=Li,c=jn,l=kn.DEFAULT_ANISOTROPY,u=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eM++}),this.uuid=ao(),this.name="",this.source=new ff(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==um)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ra:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Eu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ra:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Eu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=um;kn.DEFAULT_ANISOTROPY=1;class nn{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,y=(h+1)/2,A=(g+1)/2,R=(u+f)/4,x=(d+v)/4,E=(p+m)/4;return S>y&&S>A?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=R/i,s=x/i):y>A?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=R/r,s=E/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=x/s,r=E/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(d-v)/b,this.z=(f-u)/b,this.w=Math.acos((l+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tM extends as{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new kn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ff(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends tM{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Em extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nM extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ft{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,d,f,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,f,h,p,v,m)}set(e,t,i,r,s,o,a,c,l,u,d,f,h,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,h=o*d,p=a*u,v=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+p*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=p+h*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,h=c*d,p=l*u,v=l*d;t[0]=f+v*a,t[4]=p*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,h=c*d,p=l*u,v=l*d;t[0]=f-v*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,h=o*d,p=a*u,v=a*d;t[0]=c*u,t[4]=p*l-h,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=h*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,h=o*l,p=a*c,v=a*l;t[0]=c*u,t[4]=v-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*d+p,t[10]=f-v*d}else if(e.order==="XZY"){const f=o*c,h=o*l,p=a*c,v=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iM,e,rM)}lookAt(e,t,i){const r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),sr.crossVectors(i,Kn),sr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),sr.crossVectors(i,Kn)),sr.normalize(),Ra.crossVectors(Kn,sr),r[0]=sr.x,r[4]=Ra.x,r[8]=Kn.x,r[1]=sr.y,r[5]=Ra.y,r[9]=Kn.y,r[2]=sr.z,r[6]=Ra.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],v=i[6],m=i[10],g=i[14],b=i[3],S=i[7],y=i[11],A=i[15],R=r[0],x=r[4],E=r[8],P=r[12],L=r[1],F=r[5],H=r[9],j=r[13],U=r[2],K=r[6],k=r[10],W=r[14],ne=r[3],J=r[7],ce=r[11],fe=r[15];return s[0]=o*R+a*L+c*U+l*ne,s[4]=o*x+a*F+c*K+l*J,s[8]=o*E+a*H+c*k+l*ce,s[12]=o*P+a*j+c*W+l*fe,s[1]=u*R+d*L+f*U+h*ne,s[5]=u*x+d*F+f*K+h*J,s[9]=u*E+d*H+f*k+h*ce,s[13]=u*P+d*j+f*W+h*fe,s[2]=p*R+v*L+m*U+g*ne,s[6]=p*x+v*F+m*K+g*J,s[10]=p*E+v*H+m*k+g*ce,s[14]=p*P+v*j+m*W+g*fe,s[3]=b*R+S*L+y*U+A*ne,s[7]=b*x+S*F+y*K+A*J,s[11]=b*E+S*H+y*k+A*ce,s[15]=b*P+S*j+y*W+A*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],v=e[7],m=e[11],g=e[15],b=c*h-l*f,S=a*h-l*d,y=a*f-c*d,A=o*h-l*u,R=o*f-c*u,x=o*d-a*u;return t*(v*b-m*S+g*y)-i*(p*b-m*A+g*R)+r*(p*S-v*A+g*x)-s*(p*y-v*R+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],v=e[13],m=e[14],g=e[15],b=t*a-i*o,S=t*c-r*o,y=t*l-s*o,A=i*c-r*a,R=i*l-s*a,x=r*l-s*c,E=u*v-d*p,P=u*m-f*p,L=u*g-h*p,F=d*m-f*v,H=d*g-h*v,j=f*g-h*m,U=b*j-S*H+y*F+A*L-R*P+x*E;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/U;return e[0]=(a*j-c*H+l*F)*K,e[1]=(r*H-i*j-s*F)*K,e[2]=(v*x-m*R+g*A)*K,e[3]=(f*R-d*x-h*A)*K,e[4]=(c*L-o*j-l*P)*K,e[5]=(t*j-r*L+s*P)*K,e[6]=(m*y-p*x-g*S)*K,e[7]=(u*x-f*y+h*S)*K,e[8]=(o*H-a*L+l*E)*K,e[9]=(i*L-t*H-s*E)*K,e[10]=(p*R-v*y+g*b)*K,e[11]=(d*y-u*R-h*b)*K,e[12]=(a*P-o*F-c*E)*K,e[13]=(t*F-i*P+r*E)*K,e[14]=(v*S-p*A-m*b)*K,e[15]=(u*A-d*S+f*b)*K,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,f=s*l,h=s*u,p=s*d,v=o*u,m=o*d,g=a*d,b=c*l,S=c*u,y=c*d,A=i.x,R=i.y,x=i.z;return r[0]=(1-(v+g))*A,r[1]=(h+y)*A,r[2]=(p-S)*A,r[3]=0,r[4]=(h-y)*R,r[5]=(1-(f+g))*R,r[6]=(m+b)*R,r[7]=0,r[8]=(p+S)*x,r[9]=(m-b)*x,r[10]=(1-(f+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ps.set(r[0],r[1],r[2]).length();const a=ps.set(r[4],r[5],r[6]).length(),c=ps.set(r[8],r[9],r[10]).length();s<0&&(o=-o),li.copy(this);const l=1/o,u=1/a,d=1/c;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=vi,c=!1){const l=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let p,v;if(c)p=s/(o-s),v=o*s/(o-s);else if(a===vi)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===oa)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=vi,c=!1){const l=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r);let p,v;if(c)p=1/(o-s),v=o/(o-s);else if(a===vi)p=-2/(o-s),v=-(o+s)/(o-s);else if(a===oa)p=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ps=new N,li=new Ft,iM=new N(0,0,0),rM=new N(1,1,1),sr=new N,Ra=new N,Kn=new N,Sh=new Ft,wh=new cs;class Ar{constructor(e=0,t=0,i=0,r=Ar.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ar.DEFAULT_ORDER="XYZ";class hf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sM=0;const Eh=new N,ms=new cs,Oi=new Ft,Ca=new N,So=new N,oM=new N,aM=new cs,Th=new N(1,0,0),Ah=new N(0,1,0),Rh=new N(0,0,1),Ch={type:"added"},cM={type:"removed"},gs={type:"childadded",child:null},El={type:"childremoved",child:null};class on extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new N,t=new Ar,i=new cs,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Qe}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ca.copy(e):Ca.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(So,Ca,this.up):Oi.lookAt(Ca,So,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Oi),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),gs.child=e,this.dispatchEvent(gs),gs.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cM),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,oM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,aM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new N(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ae extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lM={type:"move"};class Tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&f>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lM)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Al(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class lt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=uf(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Al(o,s,e+1/3),this.g=Al(o,s,e),this.b=Al(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=On){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){const i=Tm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return xt.workingToColorSpace(Dn.copy(this),e),Math.round(ft(Dn.r*255,0,255))*65536+Math.round(ft(Dn.g*255,0,255))*256+Math.round(ft(Dn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Dn.copy(this),t);const i=Dn.r,r=Dn.g,s=Dn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=On){xt.workingToColorSpace(Dn.copy(this),e);const t=Dn.r,i=Dn.g,r=Dn.b;return e!==On?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(Ia);const i=Go(or.h,Ia.h,t),r=Go(or.s,Ia.s,t),s=Go(or.l,Ia.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new lt;lt.NAMES=Tm;class pf{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new lt(e),this.near=t,this.far=i}clone(){return new pf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Am extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ar,this.environmentIntensity=1,this.environmentRotation=new Ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ui=new N,Bi=new N,Rl=new N,zi=new N,vs=new N,xs=new N,Ih=new N,Cl=new N,Il=new N,Pl=new N,Ll=new nn,Dl=new nn,Nl=new nn;class fi{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ui.subVectors(e,t),r.cross(ui);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ui.subVectors(r,t),Bi.subVectors(i,t),Rl.subVectors(e,t);const o=ui.dot(ui),a=ui.dot(Bi),c=ui.dot(Rl),l=Bi.dot(Bi),u=Bi.dot(Rl),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(l*c-a*u)*f,p=(o*u-a*c)*f;return s.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,zi.x),c.addScaledVector(o,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,i),Nl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ll,s.x),o.addScaledVector(Dl,s.y),o.addScaledVector(Nl,s.z),o}static isFrontFacing(e,t,i,r){return ui.subVectors(i,t),Bi.subVectors(e,t),ui.cross(Bi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ui.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return fi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;vs.subVectors(r,i),xs.subVectors(s,i),Cl.subVectors(e,i);const c=vs.dot(Cl),l=xs.dot(Cl);if(c<=0&&l<=0)return t.copy(i);Il.subVectors(e,r);const u=vs.dot(Il),d=xs.dot(Il);if(u>=0&&d<=u)return t.copy(r);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(vs,o);Pl.subVectors(e,s);const h=vs.dot(Pl),p=xs.dot(Pl);if(p>=0&&h<=p)return t.copy(s);const v=h*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(xs,a);const m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return Ih.subVectors(s,r),a=(d-u)/(d-u+(h-p)),t.copy(r).addScaledVector(Ih,a);const g=1/(m+v+f);return o=v*g,a=f*g,t.copy(i).addScaledVector(vs,o).addScaledVector(xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Lr{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(s,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pa.copy(i.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),La.subVectors(this.max,wo),_s.subVectors(e.a,wo),Ms.subVectors(e.b,wo),ys.subVectors(e.c,wo),ar.subVectors(Ms,_s),cr.subVectors(ys,Ms),Or.subVectors(_s,ys);let t=[0,-ar.z,ar.y,0,-cr.z,cr.y,0,-Or.z,Or.y,ar.z,0,-ar.x,cr.z,0,-cr.x,Or.z,0,-Or.x,-ar.y,ar.x,0,-cr.y,cr.x,0,-Or.y,Or.x,0];return!kl(t,_s,Ms,ys,La)||(t=[1,0,0,0,1,0,0,0,1],!kl(t,_s,Ms,ys,La))?!1:(Da.crossVectors(ar,cr),t=[Da.x,Da.y,Da.z],kl(t,_s,Ms,ys,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new N,new N,new N,new N,new N,new N,new N,new N],di=new N,Pa=new Lr,_s=new N,Ms=new N,ys=new N,ar=new N,cr=new N,Or=new N,wo=new N,La=new N,Da=new N,Br=new N;function kl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Br.fromArray(n,s);const a=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),c=e.dot(Br),l=t.dot(Br),u=i.dot(Br);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const cn=new N,Na=new Be;let uM=0;class Kr extends as{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=I_,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?df(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):wm(e,this.array)}}class Rm extends Kr{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Cm extends Kr{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Mt extends Kr{constructor(e,t,i){super(new Float32Array(e),t,i)}}const dM=new Lr,Eo=new N,Ul=new N;class il{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):dM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);const t=Eo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Eo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(Ul)),this.expandByPoint(Eo.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fM=0;const oi=new Ft,Fl=new on,bs=new N,Jn=new Lr,To=new Lr,wn=new N;class Jt extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P_(e)?Cm:Rm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new il);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];To.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(Jn.min,To.min),Jn.expandByPoint(wn),wn.addVectors(Jn.max,To.max),Jn.expandByPoint(wn)):(Jn.expandByPoint(To.min),Jn.expandByPoint(To.max))}Jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)wn.fromBufferAttribute(a,l),c&&(bs.fromBufferAttribute(e,l),wn.add(bs)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Kr(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new N,c[P]=new N;const u=new N,d=new N,f=new N,h=new Be,p=new Be,v=new Be,m=new N,g=new N;function b(P,L,F){l[P]=l[L]=l[F]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,F),h.fromBufferAttribute(s,P),p.fromBufferAttribute(s,L),v.fromBufferAttribute(s,F),d.sub(u),f.sub(u),p.sub(h),v.sub(h);const H=1/(p.x*v.y-v.x*p.y);isFinite(H)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(H),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(H),a[P].add(m),a[L].add(m),a[F].add(m),c[P].add(g),c[L].add(g),c[F].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,L=S.length;P<L;++P){const F=S[P],H=F.start,j=F.count;for(let U=H,K=H+j;U<K;U+=3)b(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const y=new N,A=new N,R=new N,x=new N;function E(P){R.fromBufferAttribute(r,P),x.copy(R);const L=a[P];y.copy(L),y.sub(R.multiplyScalar(R.dot(L))).normalize(),A.crossVectors(x,L);const H=A.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,H)}for(let P=0,L=i.count;P<L;++P)l[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new N,s=new N,o=new N,a=new N,c=new N,l=new N,u=new N,d=new N;if(e)for(let f=0,h=e.count;f<h;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u);let h=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let g=0;g<u;g++)f[p++]=l[h++]}return new Kr(f,u,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){const f=l[u],h=e(f,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ol=new N,hM=new N,pM=new Qe;class Vi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ol.subVectors(i,t).cross(hM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Ol),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||pM.getNormalMatrix(e),r=this.coplanarPoint(Ol).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mM=0;class co extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=Ho,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tm,this.blendDst=nm,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Wi=new N,Bl=new N,ka=new N,Ua=new N;class mf{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bl.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(Bl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ka),a=Ua.dot(this.direction),c=-Ua.dot(ka),l=Ua.lengthSq(),u=Math.abs(1-o*o);let d,f,h,p;if(u>0)if(d=o*c-a,f=o*a-c,p=s*u,d>=0)if(f>=-p)if(f<=p){const v=1/u;d*=v,f*=v,h=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-c),s),h=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-s,-c),s),h=f*(f+2*c)+l):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-c),s),h=-d*d+f*(f+2*c)+l);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Bl).addScaledVector(ka,f),h}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);const i=Wi.dot(this.direction),r=Wi.dot(Wi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=i.x-o.x,b=i.y-o.y,S=i.z-o.z,y=Math.abs(c),A=Math.abs(l),R=Math.abs(u);let x,E,P,L,F,H,j,U,K,k,W,ne;if(y>=A&&y>=R?(P=c,H=d,K=p,ne=g,c>=0?(x=l,E=u,L=f,F=h,j=v,U=m,k=b,W=S):(x=u,E=l,L=h,F=f,j=m,U=v,k=S,W=b)):A>=R?(P=l,H=f,K=v,ne=b,l>=0?(x=u,E=c,L=h,F=d,j=m,U=p,k=S,W=g):(x=c,E=u,L=d,F=h,j=p,U=m,k=g,W=S)):(P=u,H=h,K=m,ne=S,u>=0?(x=c,E=l,L=d,F=f,j=p,U=v,k=g,W=b):(x=l,E=c,L=f,F=d,j=v,U=p,k=b,W=g)),P===0)return null;const J=x/P,ce=E/P,fe=1/P,Ne=L-J*H,$e=F-ce*H,re=j-J*K,ye=U-ce*K,Ie=k-J*ne,ze=W-ce*ne,Se=Ie*ye-ze*re,Ve=Ne*ze-$e*Ie,Bt=re*$e-ye*Ne;if(r){if(Se<0||Ve<0||Bt<0)return null}else if((Se<0||Ve<0||Bt<0)&&(Se>0||Ve>0||Bt>0))return null;const We=Se+Ve+Bt;if(We===0)return null;const bt=fe*(Se*H+Ve*K+Bt*ne);return(We>0?bt<0:bt>0)?null:this.at(bt/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt extends co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.combine=im,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ph=new Ft,zr=new mf,Fa=new il,Lh=new N,Oa=new N,Ba=new N,za=new N,zl=new N,Ha=new N,Dh=new N,Wa=new N;class je extends on{constructor(e=new Jt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ha.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],d=s[c];u!==0&&(zl.fromBufferAttribute(d,e),o?Ha.addScaledVector(zl,u):Ha.addScaledVector(zl.sub(t),u))}t.add(Ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),zr.copy(e.ray).recast(e.near),!(Fa.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Fa,Lh)===null||zr.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Ph.copy(s).invert(),zr.copy(e.ray).applyMatrix4(Ph),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],b=Math.max(m.start,h.start),S=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=b,A=S;y<A;y+=3){const R=a.getX(y),x=a.getX(y+1),E=a.getX(y+2);r=Ga(this,g,e,i,l,u,d,R,x,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const b=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);r=Ga(this,o,e,i,l,u,d,b,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],b=Math.max(m.start,h.start),S=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=b,A=S;y<A;y+=3){const R=y,x=y+1,E=y+2;r=Ga(this,g,e,i,l,u,d,R,x,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const b=m,S=m+1,y=m+2;r=Ga(this,o,e,i,l,u,d,b,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function gM(n,e,t,i,r,s,o,a){let c;if(e.side===qn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===wr,a),c===null)return null;Wa.copy(a),Wa.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Wa);return l<t.near||l>t.far?null:{distance:l,point:Wa.clone(),object:n}}function Ga(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Oa),n.getVertexPosition(c,Ba),n.getVertexPosition(l,za);const u=gM(n,e,t,i,Oa,Ba,za,Dh);if(u){const d=new N;fi.getBarycoord(Dh,Oa,Ba,za,d),r&&(u.uv=fi.getInterpolatedAttribute(r,a,c,l,d,new Be)),s&&(u.uv1=fi.getInterpolatedAttribute(s,a,c,l,d,new Be)),o&&(u.normal=fi.getInterpolatedAttribute(o,a,c,l,d,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};fi.getNormal(Oa,Ba,za,f.normal),u.face=f,u.barycoord=d}return u}class vM extends kn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=In,u=In,d,f){super(null,o,a,c,l,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hr=new il,xM=new Be(.5,.5),Va=new N;class ca{constructor(e=new Vi,t=new Vi,i=new Vi,r=new Vi,s=new Vi,o=new Vi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],v=s[9],m=s[10],g=s[11],b=s[12],S=s[13],y=s[14],A=s[15];if(r[0].setComponents(l-o,h-u,g-p,A-b).normalize(),r[1].setComponents(l+o,h+u,g+p,A+b).normalize(),r[2].setComponents(l+a,h+d,g+v,A+S).normalize(),r[3].setComponents(l-a,h-d,g-v,A-S).normalize(),i)r[4].setComponents(c,f,m,y).normalize(),r[5].setComponents(l-c,h-f,g-m,A-y).normalize();else if(r[4].setComponents(l-c,h-f,g-m,A-y).normalize(),t===vi)r[5].setComponents(l+c,h+f,g+m,A+y).normalize();else if(t===oa)r[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);const t=xM.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Va.x=r.normal.x>0?e.max.x:e.min.x,Va.y=r.normal.y>0?e.max.y:e.min.y,Va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nh=new Ft;class gf{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Nh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ca),i[r].setFromProjectionMatrix(Nh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ca),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new gf().copy(this)}}class ls extends co{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Dc=new N,Nc=new N,kh=new Ft,Ao=new mf,qa=new il,Hl=new N,Uh=new N;class lo extends on{constructor(e=new Jt,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Dc.fromBufferAttribute(t,r-1),Nc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Dc.distanceTo(Nc);e.setAttribute("lineDistance",new Mt(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),qa.radius+=s,e.ray.intersectsSphere(qa)===!1)return;kh.copy(r).invert(),Ao.copy(e.ray).applyMatrix4(kh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=l){const g=u.getX(v),b=u.getX(v+1),S=Xa(this,e,Ao,c,g,b,v);S&&t.push(S)}if(this.isLineLoop){const v=u.getX(p-1),m=u.getX(h),g=Xa(this,e,Ao,c,v,m,p-1);g&&t.push(g)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=l){const g=Xa(this,e,Ao,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Xa(this,e,Ao,c,p-1,h,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Xa(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Dc.fromBufferAttribute(a,r),Nc.fromBufferAttribute(a,s),t.distanceSqToSegment(Dc,Nc,Hl,Uh)>i)return;Hl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Hl);if(!(l<e.near||l>e.far))return{distance:l,point:Uh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Fh=new N,Oh=new N;class _M extends lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Fh.fromBufferAttribute(t,r),Oh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Fh.distanceTo(Oh);e.setAttribute("lineDistance",new Mt(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class MM extends lo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Im extends kn{constructor(e=[],t=Ks,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bh extends kn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zs extends kn{constructor(e,t,i=ki,r,s,o,a=In,c=In,l,u=Tr,d=1){if(u!==Tr&&u!==xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ff(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Pm extends Zs{constructor(e,t=ki,i=Ks,r,s,o=In,a=In,c,l=Tr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lm extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class us extends Jt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],d=[];let f=0,h=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function p(v,m,g,b,S,y,A,R,x,E,P){const L=y/x,F=A/E,H=y/2,j=A/2,U=R/2,K=x+1,k=E+1;let W=0,ne=0;const J=new N;for(let ce=0;ce<k;ce++){const fe=ce*F-j;for(let Ne=0;Ne<K;Ne++){const $e=Ne*L-H;J[v]=$e*b,J[m]=fe*S,J[g]=U,l.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[g]=R>0?1:-1,u.push(J.x,J.y,J.z),d.push(Ne/x),d.push(1-ce/E),W+=1}}for(let ce=0;ce<E;ce++)for(let fe=0;fe<x;fe++){const Ne=f+fe+K*ce,$e=f+fe+K*(ce+1),re=f+(fe+1)+K*(ce+1),ye=f+(fe+1)+K*ce;c.push(Ne,$e,ye),c.push($e,re,ye),ne+=6}a.addGroup(h,ne,P),h+=ne,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ma extends Jt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new N,u=new Be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const h=i+d/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ma(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Rr extends Jt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],h=[];let p=0;const v=[],m=i/2;let g=0;b(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(h,2));function b(){const y=new N,A=new N;let R=0;const x=(t-e)/i;for(let E=0;E<=s;E++){const P=[],L=E/s,F=L*(t-e)+e;for(let H=0;H<=r;H++){const j=H/r,U=j*c+a,K=Math.sin(U),k=Math.cos(U);A.x=F*K,A.y=-L*i+m,A.z=F*k,d.push(A.x,A.y,A.z),y.set(K,x,k).normalize(),f.push(y.x,y.y,y.z),h.push(j,1-L),P.push(p++)}v.push(P)}for(let E=0;E<r;E++)for(let P=0;P<s;P++){const L=v[P][E],F=v[P+1][E],H=v[P+1][E+1],j=v[P][E+1];(e>0||P!==0)&&(u.push(L,F,j),R+=3),(t>0||P!==s-1)&&(u.push(F,H,j),R+=3)}l.addGroup(g,R,0),g+=R}function S(y){const A=p,R=new Be,x=new N;let E=0;const P=y===!0?e:t,L=y===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,m*L,0),f.push(0,L,0),h.push(.5,.5),p++;const F=p;for(let H=0;H<=r;H++){const U=H/r*c+a,K=Math.cos(U),k=Math.sin(U);x.x=P*k,x.y=m*L,x.z=P*K,d.push(x.x,x.y,x.z),f.push(0,L,0),R.x=K*.5+.5,R.y=k*.5*L+.5,h.push(R.x,R.y),p++}for(let H=0;H<r;H++){const j=A+H,U=F+H;y===!0?u.push(U,U+1,j):u.push(U+1,U,j),E+=3}l.addGroup(g,E,y===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends Rr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Qs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uo extends Jt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(s.slice(),3)),this.setAttribute("uv",new Mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const S=new N,y=new N,A=new N;for(let R=0;R<t.length;R+=3)h(t[R+0],S),h(t[R+1],y),h(t[R+2],A),c(S,y,A,b)}function c(b,S,y,A){const R=A+1,x=[];for(let E=0;E<=R;E++){x[E]=[];const P=b.clone().lerp(y,E/R),L=S.clone().lerp(y,E/R),F=R-E;for(let H=0;H<=F;H++)H===0&&E===R?x[E][H]=P:x[E][H]=P.clone().lerp(L,H/F)}for(let E=0;E<R;E++)for(let P=0;P<2*(R-E)-1;P++){const L=Math.floor(P/2);P%2===0?(f(x[E][L+1]),f(x[E+1][L]),f(x[E][L])):(f(x[E][L+1]),f(x[E+1][L+1]),f(x[E+1][L]))}}function l(b){const S=new N;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(b),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function u(){const b=new N;for(let S=0;S<s.length;S+=3){b.x=s[S+0],b.y=s[S+1],b.z=s[S+2];const y=m(b)/2/Math.PI+.5,A=g(b)/Math.PI+.5;o.push(y,1-A)}p(),d()}function d(){for(let b=0;b<o.length;b+=6){const S=o[b+0],y=o[b+2],A=o[b+4],R=Math.max(S,y,A),x=Math.min(S,y,A);R>.9&&x<.1&&(S<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function h(b,S){const y=b*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){const b=new N,S=new N,y=new N,A=new N,R=new Be,x=new Be,E=new Be;for(let P=0,L=0;P<s.length;P+=9,L+=6){b.set(s[P+0],s[P+1],s[P+2]),S.set(s[P+3],s[P+4],s[P+5]),y.set(s[P+6],s[P+7],s[P+8]),R.set(o[L+0],o[L+1]),x.set(o[L+2],o[L+3]),E.set(o[L+4],o[L+5]),A.copy(b).add(S).add(y).divideScalar(3);const F=m(A);v(R,L+0,b,F),v(x,L+2,S,F),v(E,L+4,y,F)}}function v(b,S,y,A){A<0&&b.x===1&&(o[S]=b.x-1),y.x===0&&y.z===0&&(o[S]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.vertices,e.indices,e.radius,e.detail)}}class vf extends uo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vf(e.radius,e.detail)}}class tr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Be:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],o=[],a=new N,c=new Ft;for(let h=0;h<=e;h++){const p=h/e;r[h]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ft(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,p))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ft(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],h*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Dm extends tr{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Be){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yM extends Dm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const zh=new N,Hh=new N,Wl=new xf,Gl=new xf,Vl=new xf;class la extends tr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Hh.subVectors(r[0],r[1]).add(r[0]),l=Hh);const d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(zh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=zh),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Wl.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,p,v,m),Gl.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,p,v,m),Vl.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Gl.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Vl.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(Wl.calc(c),Gl.calc(c),Vl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Wh(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function bM(n,e){const t=1-n;return t*t*e}function SM(n,e){return 2*(1-n)*n*e}function wM(n,e){return n*n*e}function Vo(n,e,t,i){return bM(n,e)+SM(n,t)+wM(n,i)}function EM(n,e){const t=1-n;return t*t*t*e}function TM(n,e){const t=1-n;return 3*t*t*n*e}function AM(n,e){return 3*(1-n)*n*n*e}function RM(n,e){return n*n*n*e}function qo(n,e,t,i,r){return EM(n,e)+TM(n,t)+AM(n,i)+RM(n,r)}class CM extends tr{constructor(e=new Be,t=new Be,i=new Be,r=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Be){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qo(e,r.x,s.x,o.x,a.x),qo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class IM extends tr{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qo(e,r.x,s.x,o.x,a.x),qo(e,r.y,s.y,o.y,a.y),qo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class PM extends tr{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class LM extends tr{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class DM extends tr{constructor(e=new Be,t=new Be,i=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Be){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Vo(e,r.x,s.x,o.x),Vo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nm extends tr{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Vo(e,r.x,s.x,o.x),Vo(e,r.y,s.y,o.y),Vo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class NM extends tr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Wh(a,c.x,l.x,u.x,d.x),Wh(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Be().fromArray(r))}return this}}var kM=Object.freeze({__proto__:null,ArcCurve:yM,CatmullRomCurve3:la,CubicBezierCurve:CM,CubicBezierCurve3:IM,EllipseCurve:Dm,LineCurve:PM,LineCurve3:LM,QuadraticBezierCurve:DM,QuadraticBezierCurve3:Nm,SplineCurve:NM});class _f extends uo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _f(e.radius,e.detail)}}class rl extends uo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new rl(e.radius,e.detail)}}class js extends Jt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,f=t/c,h=[],p=[],v=[],m=[];for(let g=0;g<u;g++){const b=g*f-o;for(let S=0;S<l;S++){const y=S*d-s;p.push(y,-b,0),v.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<a;b++){const S=b+l*g,y=b+l*(g+1),A=b+1+l*(g+1),R=b+1+l*g;h.push(S,y,R),h.push(y,A,R)}this.setIndex(h),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ni extends Jt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let d=e;const f=(t-e)/r,h=new N,p=new Be;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){const g=s+m/i*o;h.x=d*Math.cos(g),h.y=d*Math.sin(g),c.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}d+=f}for(let v=0;v<r;v++){const m=v*(i+1);for(let g=0;g<i;g++){const b=g+m,S=b,y=b+i+1,A=b+i+2,R=b+1;a.push(S,y,R),a.push(y,A,R)}}this.setIndex(a),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ua extends Jt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new N,f=new N,h=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){const b=[],S=g/i,y=o+S*a,A=e*Math.cos(y),R=Math.sqrt(e*e-A*A);let x=0;g===0&&o===0?x=.5/t:g===i&&c===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const P=E/t,L=r+P*s;d.x=-R*Math.cos(L),d.y=A,d.z=R*Math.sin(L),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(P+x,1-S),b.push(l++)}u.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){const S=u[g][b+1],y=u[g][b],A=u[g+1][b],R=u[g+1][b+1];(g!==0||o>0)&&h.push(S,y,R),(g!==i-1||c<Math.PI)&&h.push(y,A,R)}this.setIndex(h),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(v,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mf extends uo{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mf(e.radius,e.detail)}}class sl extends Jt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const c=[],l=[],u=[],d=[],f=new N,h=new N,p=new N;for(let v=0;v<=i;v++){const m=o+v/i*a;for(let g=0;g<=r;g++){const b=g/r*s;h.x=(e+t*Math.cos(m))*Math.cos(b),h.y=(e+t*Math.cos(m))*Math.sin(b),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/r),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=r;m++){const g=(r+1)*v+m-1,b=(r+1)*(v-1)+m-1,S=(r+1)*(v-1)+m,y=(r+1)*v+m;c.push(g,b,y),c.push(b,S,y)}this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Ci extends Jt{constructor(e=new Nm(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new Be;let u=new N;const d=[],f=[],h=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(h,2));function v(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),b(),g()}function m(S){u=e.getPointAt(S/t,u);const y=o.normals[S],A=o.binormals[S];for(let R=0;R<=r;R++){const x=R/r*Math.PI*2,E=Math.sin(x),P=-Math.cos(x);c.x=P*y.x+E*A.x,c.y=P*y.y+E*A.y,c.z=P*y.z+E*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let y=1;y<=r;y++){const A=(r+1)*(S-1)+(y-1),R=(r+1)*S+(y-1),x=(r+1)*S+y,E=(r+1)*(S-1)+y;p.push(A,R,E),p.push(R,x,E)}}function b(){for(let S=0;S<=t;S++)for(let y=0;y<=r;y++)l.x=S/t,l.y=y/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ci(new kM[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function eo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Gh(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Gh(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Fn(n){const e={};for(let t=0;t<n.length;t++){const i=eo(n[t]);for(const r in i)e[r]=i[r]}return e}function Gh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function UM(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function km(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const FM={clone:eo,merge:Fn};var OM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class es extends co{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OM,this.fragmentShader=BM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=UM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new lt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class zM extends es{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ni extends co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nd,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class HM extends co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WM extends co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class yf extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Um extends yf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ql=new Ft,Vh=new N,qh=new N;class Fm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $a=new N,Ya=new cs,yi=new N;class Om extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($a,Ya,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ya,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose($a,Ya,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Ya,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const lr=new N,Xh=new Be,$h=new Be;class Qn extends Om{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,$h),t.subVectors($h,Xh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class GM extends Fm{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}}class VM extends yf{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new GM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Bm extends Om{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class qM extends Fm{constructor(){super(new Bm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fs extends yf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new qM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ss=-90,ws=1;class id extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qn(Ss,ws,e,t);r.layers=this.layers,this.add(r);const s=new Qn(Ss,ws,e,t);s.layers=this.layers,this.add(s);const o=new Qn(Ss,ws,e,t);o.layers=this.layers,this.add(o);const a=new Qn(Ss,ws,e,t);a.layers=this.layers,this.add(a);const c=new Qn(Ss,ws,e,t);c.layers=this.layers,this.add(c);const l=new Qn(Ss,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class XM extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Yh=new Ft;class $M{constructor(e,t,i=0,r=1/0){this.ray=new mf(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new hf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(e,t=!0,i=[]){return rd(e,this,i,t),i.sort(Kh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)rd(e[r],this,i,t);return i.sort(Kh),i}}function Kh(n,e){return n.distance-e.distance}function rd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)rd(s[o],e,t,!0)}}function Jh(n,e,t,i){const r=YM(i);switch(t){case mm:return n*e;case vm:return n*e/r.components*r.byteLength;case af:return n*e/r.components*r.byteLength;case jr:return n*e*2/r.components*r.byteLength;case cf:return n*e*2/r.components*r.byteLength;case gm:return n*e*3/r.components*r.byteLength;case Li:return n*e*4/r.components*r.byteLength;case lf:return n*e*4/r.components*r.byteLength;case ac:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Au:case Cu:return Math.max(n,16)*Math.max(e,8)/4;case Tu:case Ru:return Math.max(n,8)*Math.max(e,8)/2;case Iu:case Pu:case Du:case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lu:case Rc:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $u:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ju:case Zu:case Qu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ju:case ed:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cc:case td:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YM(n){switch(n){case jn:case dm:return{byteLength:1,components:1};case sa:case fm:case Ui:return{byteLength:2,components:1};case sf:case of:return{byteLength:2,components:4};case ki:case rf:case Pi:return{byteLength:4,components:1};case hm:case pm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nf}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zm(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function KM(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){const p=d[f],v=d[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){const v=d[h];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var JM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZM=`#ifdef USE_ALPHAHASH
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
#endif`,QM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ny=`#ifdef USE_AOMAP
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
#endif`,iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ry=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,sy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ay=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ly=`#ifdef USE_IRIDESCENCE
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
#endif`,uy=`#ifdef USE_BUMPMAP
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,my=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_y=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,My=`vec3 transformedNormal = objectNormal;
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
#endif`,yy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ay=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ny=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uy=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Oy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zy=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Hy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,$y=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yy=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sb=`#if defined( USE_POINTS_UV )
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
#endif`,ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ab=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xb=`#ifdef USE_NORMALMAP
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
#endif`,_b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ab=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Nb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ub=`#ifdef USE_SKINNING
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
#endif`,Fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wb=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gb=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vb=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jb=`uniform sampler2D t2D;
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
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tS=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,nS=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,iS=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,rS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aS=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cS=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lS=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,uS=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,dS=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,fS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,hS=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,pS=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,mS=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,gS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vS=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,xS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,_S=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,MS=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,yS=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,bS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,SS=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,wS=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,ES=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,TS=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,AS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,RS=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,it={alphahash_fragment:JM,alphahash_pars_fragment:ZM,alphamap_fragment:QM,alphamap_pars_fragment:jM,alphatest_fragment:ey,alphatest_pars_fragment:ty,aomap_fragment:ny,aomap_pars_fragment:iy,batching_pars_vertex:ry,batching_vertex:sy,begin_vertex:oy,beginnormal_vertex:ay,bsdfs:cy,iridescence_fragment:ly,bumpmap_pars_fragment:uy,clipping_planes_fragment:dy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:hy,clipping_planes_vertex:py,color_fragment:my,color_pars_fragment:gy,color_pars_vertex:vy,color_vertex:xy,common:_y,defaultnormal_vertex:My,displacementmap_pars_vertex:yy,displacementmap_vertex:by,emissivemap_fragment:Sy,emissivemap_pars_fragment:wy,colorspace_fragment:Ey,colorspace_pars_fragment:Ty,envmap_fragment:Ay,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Cy,envmap_pars_vertex:Iy,envmap_physical_pars_fragment:Hy,envmap_vertex:Py,fog_vertex:Ly,fog_pars_vertex:Dy,fog_fragment:Ny,fog_pars_fragment:ky,gradientmap_pars_fragment:Uy,lightmap_pars_fragment:Fy,lights_lambert_fragment:Oy,lights_lambert_pars_fragment:By,lights_pars_begin:zy,lights_toon_fragment:Wy,lights_toon_pars_fragment:Gy,lights_phong_fragment:Vy,lights_phong_pars_fragment:qy,lights_physical_fragment:Xy,lights_physical_pars_fragment:$y,lights_fragment_begin:Yy,lights_fragment_maps:Ky,lights_fragment_end:Jy,lightprobes_pars_fragment:Zy,logdepthbuf_fragment:Qy,logdepthbuf_pars_fragment:jy,logdepthbuf_pars_vertex:eb,logdepthbuf_vertex:tb,map_fragment:nb,map_pars_fragment:ib,map_particle_fragment:rb,map_particle_pars_fragment:sb,metalnessmap_fragment:ob,metalnessmap_pars_fragment:ab,morphinstance_vertex:cb,morphcolor_vertex:lb,morphnormal_vertex:ub,morphtarget_pars_vertex:db,morphtarget_vertex:fb,normal_fragment_begin:hb,normal_fragment_maps:pb,normal_pars_fragment:mb,normal_pars_vertex:gb,normal_vertex:vb,normalmap_pars_fragment:xb,clearcoat_normal_fragment_begin:_b,clearcoat_normal_fragment_maps:Mb,clearcoat_pars_fragment:yb,iridescence_pars_fragment:bb,opaque_fragment:Sb,packing:wb,premultiplied_alpha_fragment:Eb,project_vertex:Tb,dithering_fragment:Ab,dithering_pars_fragment:Rb,roughnessmap_fragment:Cb,roughnessmap_pars_fragment:Ib,shadowmap_pars_fragment:Pb,shadowmap_pars_vertex:Lb,shadowmap_vertex:Db,shadowmask_pars_fragment:Nb,skinbase_vertex:kb,skinning_pars_vertex:Ub,skinning_vertex:Fb,skinnormal_vertex:Ob,specularmap_fragment:Bb,specularmap_pars_fragment:zb,tonemapping_fragment:Hb,tonemapping_pars_fragment:Wb,transmission_fragment:Gb,transmission_pars_fragment:Vb,uv_pars_fragment:qb,uv_pars_vertex:Xb,uv_vertex:$b,worldpos_vertex:Yb,background_vert:Kb,background_frag:Jb,backgroundCube_vert:Zb,backgroundCube_frag:Qb,cube_vert:jb,cube_frag:eS,depth_vert:tS,depth_frag:nS,distance_vert:iS,distance_frag:rS,equirect_vert:sS,equirect_frag:oS,linedashed_vert:aS,linedashed_frag:cS,meshbasic_vert:lS,meshbasic_frag:uS,meshlambert_vert:dS,meshlambert_frag:fS,meshmatcap_vert:hS,meshmatcap_frag:pS,meshnormal_vert:mS,meshnormal_frag:gS,meshphong_vert:vS,meshphong_frag:xS,meshphysical_vert:_S,meshphysical_frag:MS,meshtoon_vert:yS,meshtoon_frag:bS,points_vert:SS,points_frag:wS,shadow_vert:ES,shadow_frag:TS,sprite_vert:AS,sprite_frag:RS},Te={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Ai={basic:{uniforms:Fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Fn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Fn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Fn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new lt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Fn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Fn([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Fn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Fn([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Fn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Fn([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Fn([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Fn([Te.lights,Te.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ai.physical={uniforms:Fn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Ka={r:0,b:0,g:0},CS=new Ft,Hm=new Qe;Hm.set(-1,0,0,0,1,0,0,0,1);function IS(n,e,t,i,r,s){const o=new lt(0);let a=r===!0?0:1,c,l,u=null,d=0,f=null;function h(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){const y=b.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(b){let S=!1;const y=h(b);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,S){const y=h(S);y&&y.isCubeTexture?(l===void 0&&(l=new je(new us(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:eo(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(CS.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hm),l.material.toneMapped=xt.getTransfer(y.colorSpace)!==It,(u!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new je(new js(2,2),new es({name:"BackgroundMaterial",uniforms:eo(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=xt.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,S){b.getRGB(Ka,km(n)),t.buffers.color.setClear(Ka.r,Ka.g,Ka.b,S,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:p,addToRenderList:v,dispose:g}}function PS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(F,H,j,U,K){let k=!1;const W=d(F,U,j,H);s!==W&&(s=W,l(s.object)),k=h(F,U,j,K),k&&p(F,U,j,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(F,H,j,U),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,H,j,U){const K=U.wireframe===!0;let k=i[H.id];k===void 0&&(k={},i[H.id]=k);const W=F.isInstancedMesh===!0?F.id:0;let ne=k[W];ne===void 0&&(ne={},k[W]=ne);let J=ne[j.id];J===void 0&&(J={},ne[j.id]=J);let ce=J[K];return ce===void 0&&(ce=f(c()),J[K]=ce),ce}function f(F){const H=[],j=[],U=[];for(let K=0;K<t;K++)H[K]=0,j[K]=0,U[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:j,attributeDivisors:U,object:F,attributes:{},index:null}}function h(F,H,j,U){const K=s.attributes,k=H.attributes;let W=0;const ne=j.getAttributes();for(const J in ne)if(ne[J].location>=0){const fe=K[J];let Ne=k[J];if(Ne===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(Ne=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(Ne=F.instanceColor)),fe===void 0||fe.attribute!==Ne||Ne&&fe.data!==Ne.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function p(F,H,j,U){const K={},k=H.attributes;let W=0;const ne=j.getAttributes();for(const J in ne)if(ne[J].location>=0){let fe=k[J];fe===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor));const Ne={};Ne.attribute=fe,fe&&fe.data&&(Ne.data=fe.data),K[J]=Ne,W++}s.attributes=K,s.attributesNum=W,s.index=U}function v(){const F=s.newAttributes;for(let H=0,j=F.length;H<j;H++)F[H]=0}function m(F){g(F,0)}function g(F,H){const j=s.newAttributes,U=s.enabledAttributes,K=s.attributeDivisors;j[F]=1,U[F]===0&&(n.enableVertexAttribArray(F),U[F]=1),K[F]!==H&&(n.vertexAttribDivisor(F,H),K[F]=H)}function b(){const F=s.newAttributes,H=s.enabledAttributes;for(let j=0,U=H.length;j<U;j++)H[j]!==F[j]&&(n.disableVertexAttribArray(j),H[j]=0)}function S(F,H,j,U,K,k,W){W===!0?n.vertexAttribIPointer(F,H,j,K,k):n.vertexAttribPointer(F,H,j,U,K,k)}function y(F,H,j,U){v();const K=U.attributes,k=j.getAttributes(),W=H.defaultAttributeValues;for(const ne in k){const J=k[ne];if(J.location>=0){let ce=K[ne];if(ce===void 0&&(ne==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),ne==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor)),ce!==void 0){const fe=ce.normalized,Ne=ce.itemSize,$e=e.get(ce);if($e===void 0)continue;const re=$e.buffer,ye=$e.type,Ie=$e.bytesPerElement,ze=ye===n.INT||ye===n.UNSIGNED_INT||ce.gpuType===rf;if(ce.isInterleavedBufferAttribute){const Se=ce.data,Ve=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Bt=ce.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let We=0;We<J.locationSize;We++)g(J.location+We,Se.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let We=0;We<J.locationSize;We++)m(J.location+We);n.bindBuffer(n.ARRAY_BUFFER,re);for(let We=0;We<J.locationSize;We++)S(J.location+We,Ne/J.locationSize,ye,fe,Ve*Ie,(Bt+Ne/J.locationSize*We)*Ie,ze)}else{if(ce.isInstancedBufferAttribute){for(let Se=0;Se<J.locationSize;Se++)g(J.location+Se,ce.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Se=0;Se<J.locationSize;Se++)m(J.location+Se);n.bindBuffer(n.ARRAY_BUFFER,re);for(let Se=0;Se<J.locationSize;Se++)S(J.location+Se,Ne/J.locationSize,ye,fe,Ne*Ie,Ne/J.locationSize*Se*Ie,ze)}}else if(W!==void 0){const fe=W[ne];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(J.location,fe);break;case 3:n.vertexAttrib3fv(J.location,fe);break;case 4:n.vertexAttrib4fv(J.location,fe);break;default:n.vertexAttrib1fv(J.location,fe)}}}}b()}function A(){P();for(const F in i){const H=i[F];for(const j in H){const U=H[j];for(const K in U){const k=U[K];for(const W in k)u(k[W].object),delete k[W];delete U[K]}}delete i[F]}}function R(F){if(i[F.id]===void 0)return;const H=i[F.id];for(const j in H){const U=H[j];for(const K in U){const k=U[K];for(const W in k)u(k[W].object),delete k[W];delete U[K]}}delete i[F.id]}function x(F){for(const H in i){const j=i[H];for(const U in j){const K=j[U];if(K[F.id]===void 0)continue;const k=K[F.id];for(const W in k)u(k[W].object),delete k[W];delete K[F.id]}}}function E(F){for(const H in i){const j=i[H],U=F.isInstancedMesh===!0?F.id:0,K=j[U];if(K!==void 0){for(const k in K){const W=K[k];for(const ne in W)u(W[ne].object),delete W[ne];delete K[k]}delete j[U],Object.keys(j).length===0&&delete i[H]}}}function P(){L(),o=!0,s!==r&&(s=r,l(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function LS(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function DS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Li&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const E=x===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==Pi&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:y,maxSamples:A,samples:R}}function NS(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Vi,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):l();else{const b=s?0:i,S=b*4;let y=g.clippingState||null;c.value=y,y=u(p,f,S,h);for(let A=0;A!==S;++A)y[A]=t[A];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=h+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=h;S!==v;++S,y+=4)o.copy(d[S]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class bf extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Im(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new us(5,5,5),s=new es({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:ks});s.uniforms.tEquirect.value=t;const o=new je(r,s),a=t.minFilter;return t.minFilter===vr&&(t.minFilter=Wn),new id(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Zh=256,kS=3,US=20,Wm=256,Gm=16,FS=3,OS=new N,BS=new lt;class kc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new id(1,10,null),this._boxMesh=new je(new us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=OS}=s,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(BS));const m=new id(i,r,u);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zh,bm(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===ia?this._setSize(e.image.length===0?Zh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Qh(e,!1,!1),i=Math.log2(e)-kS;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ks||e.mapping===ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zS(),this._integrationMaterial=HS());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Gm);for(let o=0;o<=i;o++){const a=kc.lodToRoughness(o,i);if(o>i-FS)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(Wm*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=WS());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Qh(n,e,t){return new bf(n,{minFilter:vr,generateMipmaps:e,type:Ui,colorSpace:Ic,depthBuffer:t})}function ya(n,e,t){return new es({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:qn,blending:ks,depthTest:!1,depthWrite:!1})}function zS(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function HS(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function WS(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${US}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jh(){return ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ep(){return ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function GS(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?o(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===vl||h===xl)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new bf(p.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,p=h===vl||h===xl,v=h===Ks||h===ia;if(p||v){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new kc(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const b=f.image;return p&&b&&b.height>0||v&&b&&c(b)?(i===null&&(i=new kc(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===vl?f.mapping=Ks:h===xl&&(f.mapping=ia),f}function c(f){let h=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&h++;return h===p}function l(f){const h=f.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function VS(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&dc("WebGLRenderer: "+i+" extension not supported."),r}}}function qS(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);const v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",a),r[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){const v=p.attributes;for(const m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const b=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Cm:Rm,y=new S(Math.ceil(b/3)*6,1),A=y.array;if(v!==null){const x=v.array;g=v.version;for(let E=0,P=0;E<b;E+=3){const L=x[E+0],F=x[E+1],H=x[E+2];A[P++]=L,A[P++]=F,A[P++]=F,A[P++]=H,A[P++]=H,A[P++]=L}}else{g=m.version;for(let x=0,E=0;x<b;x+=3){const P=x+0,L=x+1,F=x+2;A[E++]=P,A[E++]=L,A[E++]=L,A[E++]=F,A[E++]=F,A[E++]=P}}y.version=g;const R=s.get(p);R&&e.remove(R),s.set(p,y)}function f(p){const v=s.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return s.get(p)}function h(){for(const p in r){const v=r[p].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:h}}function XS(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function l(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*o,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let v=0;for(let m=0;m<h;m++)v+=f[m];t.update(v,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function $S(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:At("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function YS(n,e,t){const i=new WeakMap,r=new nn;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let L=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",L)};var h=L;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let A=a.attributes.position.count*y,R=1;A>e.maxTextureSize&&(R=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const x=new Float32Array(A*R*4*d),E=new Em(x,A,R,d);E.type=Pi,E.needsUpdate=!0;const P=y*4;for(let F=0;F<d;F++){const H=g[F],j=b[F],U=S[F],K=A*R*4*F;for(let k=0;k<H.count;k++){const W=k*P;p===!0&&(r.fromBufferAttribute(H,k),x[K+W+0]=r.x,x[K+W+1]=r.y,x[K+W+2]=r.z,x[K+W+3]=0),v===!0&&(r.fromBufferAttribute(j,k),x[K+W+4]=r.x,x[K+W+5]=r.y,x[K+W+6]=r.z,x[K+W+7]=0),m===!0&&(r.fromBufferAttribute(U,k),x[K+W+8]=r.x,x[K+W+9]=r.y,x[K+W+10]=r.z,x[K+W+11]=U.itemSize===4?r.w:1)}}f={count:d,texture:E,size:new Be(A,R)},i.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function KS(n,e,t,i,r){let s=new WeakMap;function o(l){const u=r.render.frame,d=l.geometry,f=e.get(l,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const JS={[rm]:"LINEAR_TONE_MAPPING",[sm]:"REINHARD_TONE_MAPPING",[om]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[cm]:"AGX_TONE_MAPPING",[lm]:"NEUTRAL_TONE_MAPPING",[am]:"CUSTOM_TONE_MAPPING"};function ZS(n,e,t,i,r,s){const o=new Di(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const u=new Jt;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));const d=new zM({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new je(u,d),h=new Bm(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,b=null,S=[],y=!1;this.setSize=function(A,R){o.setSize(A,R),a!==null&&a.setSize(A,R),c!==null&&c.setSize(A,R);for(let x=0;x<S.length;x++){const E=S[x];E.setSize&&E.setSize(A,R)}},this.setEffects=function(A){S=A,y=S.length>0&&S[0].isRenderPass===!0;const R=o.width,x=o.height;S.length>0&&a===null&&(a=new Di(R,x,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),c=new Di(R,x,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&S.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new Zs(R,x),s===!0&&(l.format=xr,l.type=Js)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<S.length;P++){const L=S[P];L.setSize&&L.setSize(R,x),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(A,R){if(m||A.toneMapping===Ji&&S.length===0)return!1;if(b=R,R!==null){const x=R.width,E=R.height;(o.width!==x||o.height!==E)&&this.setSize(x,E)}return y===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=Ji,!0},this.hasRenderPass=function(){return y},this.end=function(A,R){A.toneMapping=g,m=!0;let x=o,E=a;for(let P=0;P<S.length;P++){const L=S[P];L.enabled!==!1&&(L.render(A,E,x,R),L.needsSwap!==!1&&(x=E,E=E===a?c:a))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,d.defines={},xt.getTransfer(p)===It&&(d.defines.SRGB_TRANSFER="");const P=JS[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(b),A.render(f,h),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const Vm=new kn,qm=new Zs(1,1),Xm=new Pm(1),$m=new Em,Ym=new nM,Km=new Im,tp=[],np=[],ip=new Float32Array(16),rp=new Float32Array(9),sp=new Float32Array(4);function fo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=tp[r];if(s===void 0&&(s=new Float32Array(r),tp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function yn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ol(n,e){let t=np[e];t===void 0&&(t=new Int32Array(e),np[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function QS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function ew(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function tw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function nw(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,i))return;sp.set(i),n.uniformMatrix2fv(this.addr,!1,sp),bn(t,i)}}function iw(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,i))return;rp.set(i),n.uniformMatrix3fv(this.addr,!1,rp),bn(t,i)}}function rw(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,i))return;ip.set(i),n.uniformMatrix4fv(this.addr,!1,ip),bn(t,i)}}function sw(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ow(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function aw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function cw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function lw(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function uw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function dw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function fw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function al(n){return n.version===0&&(n.compareFunction=Mm,n.needsUpdate=!0),n}function hw(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=al(qm):s=Vm,t.setTexture2D(e||s,r)}function pw(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ym,r)}function mw(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=al(Xm):s=Km,t.setTextureCube(e||s,r)}function gw(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$m,r)}function vw(n){switch(n){case 5126:return QS;case 35664:return jS;case 35665:return ew;case 35666:return tw;case 35674:return nw;case 35675:return iw;case 35676:return rw;case 5124:case 35670:return sw;case 35667:case 35671:return ow;case 35668:case 35672:return aw;case 35669:case 35673:return cw;case 5125:return lw;case 36294:return uw;case 36295:return dw;case 36296:return fw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}function xw(n,e){n.uniform1fv(this.addr,e)}function _w(n,e){const t=fo(e,this.size,2);n.uniform2fv(this.addr,t)}function Mw(n,e){const t=fo(e,this.size,3);n.uniform3fv(this.addr,t)}function yw(n,e){const t=fo(e,this.size,4);n.uniform4fv(this.addr,t)}function bw(n,e){const t=fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sw(n,e){const t=fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ww(n,e){const t=fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ew(n,e){n.uniform1iv(this.addr,e)}function Tw(n,e){n.uniform2iv(this.addr,e)}function Aw(n,e){n.uniform3iv(this.addr,e)}function Rw(n,e){n.uniform4iv(this.addr,e)}function Cw(n,e){n.uniform1uiv(this.addr,e)}function Iw(n,e){n.uniform2uiv(this.addr,e)}function Pw(n,e){n.uniform3uiv(this.addr,e)}function Lw(n,e){n.uniform4uiv(this.addr,e)}function Dw(n,e,t){const i=this.cache,r=e.length,s=ol(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=al(qm):o=Vm;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Nw(n,e,t){const i=this.cache,r=e.length,s=ol(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ym,s[o])}function kw(n,e,t){const i=this.cache,r=e.length,s=ol(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=al(Xm):o=Km;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Uw(n,e,t){const i=this.cache,r=e.length,s=ol(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||$m,s[o])}function Fw(n){switch(n){case 5126:return xw;case 35664:return _w;case 35665:return Mw;case 35666:return yw;case 35674:return bw;case 35675:return Sw;case 35676:return ww;case 5124:case 35670:return Ew;case 35667:case 35671:return Tw;case 35668:case 35672:return Aw;case 35669:case 35673:return Rw;case 5125:return Cw;case 36294:return Iw;case 36295:return Pw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Dw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return kw;case 36289:case 36303:case 36311:case 36292:return Uw}}class Ow{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vw(t.type)}}class Bw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fw(t.type)}}class zw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Xl=/(\w+)(\])?(\[|\.)?/g;function op(n,e){n.seq.push(e),n.map[e.id]=e}function Hw(n,e,t){const i=n.name,r=i.length;for(Xl.lastIndex=0;;){const s=Xl.exec(i),o=Xl.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){op(t,l===void 0?new Ow(a,n,e):new Bw(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new zw(a),op(t,d)),t=d}}}class fc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Hw(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function ap(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ww=37297;let Gw=0;function Vw(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const cp=new Qe;function qw(n){xt._getMatrix(cp,xt.workingColorSpace,n);const e=`mat3( ${cp.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Pc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lp(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Vw(n.getShaderSource(e),a)}else return s}function Xw(n,e){const t=qw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const $w={[rm]:"Linear",[sm]:"Reinhard",[om]:"Cineon",[nl]:"ACESFilmic",[cm]:"AgX",[lm]:"Neutral",[am]:"Custom"};function Yw(n,e){const t=$w[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ja=new N;function Kw(){xt.getLuminanceCoefficients(Ja);const n=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function Zw(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qw(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Lo(n){return n!==""}function up(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(n){return n.replace(jw,eE)}function eE(n,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sd(t)}const tE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(n){return n.replace(tE,nE)}function nE(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const iE={[zo]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};function rE(n){return iE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sE={[ia]:"ENVMAP_MODE_REFRACTION"};function oE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const aE={[im]:"ENVMAP_BLENDING_MULTIPLY",[__]:"ENVMAP_BLENDING_MIX",[M_]:"ENVMAP_BLENDING_ADD"};function cE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aE[n.combine]||"ENVMAP_BLENDING_NONE"}function lE(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=rE(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oE(t),d=cE(t),f=Jw(t),h=Zw(s),p=r.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Lo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(v=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?it.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Yw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Xw("linearToOutputTexel",t.outputColorSpace),Kw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=sd(o),o=up(o,t),o=dp(o,t),a=sd(a),a=up(a,t),a=dp(a,t),o=fp(o),a=fp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=g+v+o,S=g+m+a,y=ap(r,r.VERTEX_SHADER,b),A=ap(r,r.FRAGMENT_SHADER,S);r.attachShader(p,y),r.attachShader(p,A),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function R(L){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(p)||"",H=r.getShaderInfoLog(y)||"",j=r.getShaderInfoLog(A)||"",U=F.trim(),K=H.trim(),k=j.trim();let W=!0,ne=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,y,A);else{const J=lp(r,y,"vertex"),ce=lp(r,A,"fragment");At("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+J+`
`+ce)}else U!==""?Xe("WebGLProgram: Program Info Log:",U):(K===""||k==="")&&(ne=!1);ne&&(L.diagnostics={runnable:W,programLog:U,vertexShader:{log:K,prefix:v},fragmentShader:{log:k,prefix:m}})}r.deleteShader(y),r.deleteShader(A),x=new fc(r,p),E=Qw(r,p)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(p,Ww)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}let uE=0;class dE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fE(e),t.set(e,i)),i}}class fE{constructor(e){this.id=uE++,this.code=e,this.usedTimes=0}}function hE(n){return n===jr||n===Rc||n===Cc}function pE(n,e,t,i,r,s){const o=new hf,a=new dE,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,E,P,L,F,H){const j=L.fog,U=F.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||K,k),ne=f[x.type];let J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));const ce=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,fe=ce!==void 0?ce.length:0;let Ne=0;U.morphAttributes.position!==void 0&&(Ne=1),U.morphAttributes.normal!==void 0&&(Ne=2),U.morphAttributes.color!==void 0&&(Ne=3);let $e,re,ye,Ie;if(ne){const we=Ai[ne];$e=we.vertexShader,re=we.fragmentShader}else{$e=x.vertexShader,re=x.fragmentShader;const we=a.getVertexShaderStage(x),Tt=a.getFragmentShaderStage(x);a.update(x,we,Tt),ye=we.id,Ie=Tt.id}const ze=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Ve=F.isInstancedMesh===!0,Bt=F.isBatchedMesh===!0,We=!!x.map,bt=!!x.matcap,St=!!W,Ze=St&&W.isPMREMTexture===!0,Kt=!!x.aoMap,Gt=!!x.lightMap,fn=!!x.bumpMap&&x.wireframe===!1,Dt=!!x.normalMap,Un=!!x.displacementMap,qt=!!x.emissiveMap,hn=!!x.metalnessMap,pn=!!x.roughnessMap,mn=x.anisotropy>0,z=x.clearcoat>0,an=x.diffuseRoughness>0,wt=x.dispersion>0,Et=x.retroreflectivity>0,ge=x.iridescence>0,zt=x.sheen>0,Oe=x.transmission>0,Ge=mn&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,he=an&&!!x.diffuseRoughnessMap,se=ge&&!!x.iridescenceMap,pe=ge&&!!x.iridescenceThicknessMap,ve=zt&&!!x.sheenColorMap,te=zt&&!!x.sheenRoughnessMap,ie=!!x.specularMap,me=!!x.specularColorMap,_=!!x.specularIntensityMap,G=Oe&&!!x.transmissionMap,B=Oe&&!!x.thicknessMap,ee=!!x.gradientMap,oe=!!x.alphaMap,de=x.alphaTest>0,Me=!!x.alphaHash,Pe=!!x.extensions;let ae=Ji;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ae=n.toneMapping);const Ce=Ze?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,qe={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:$e,fragmentShader:re,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Bt,batchingColor:Bt&&F._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&F.instanceColor!==null,instancingMorph:Ve&&F.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:bt,envMap:St,envMapMode:St&&W.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ce.length-1:null,envMapSize:Ze?Ce[0].width:null,aoMap:Kt,lightMap:Gt,bumpMap:fn,normalMap:Dt,displacementMap:Un,emissiveMap:qt,normalMapObjectSpace:Dt&&x.normalMapType===S_,normalMapTangentSpace:Dt&&x.normalMapType===nd,packedNormalMap:Dt&&x.normalMapType===nd&&hE(x.normalMap.format),metalnessMap:hn,roughnessMap:pn,anisotropy:mn,anisotropyMap:Ge,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:an,diffuseRoughnessMap:he,dispersion:wt,retroreflection:Et,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:pe,sheen:zt,sheenColorMap:ve,sheenRoughnessMap:te,specularMap:ie,specularColorMap:me,specularIntensityMap:_,transmission:Oe,transmissionMap:G,thicknessMap:B,gradientMap:ee,opaque:x.transparent===!1&&x.blending===Ho&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:de,alphaHash:Me,combine:x.combine,mapUv:We&&h(x.map.channel),aoMapUv:Kt&&h(x.aoMap.channel),lightMapUv:Gt&&h(x.lightMap.channel),bumpMapUv:fn&&h(x.bumpMap.channel),normalMapUv:Dt&&h(x.normalMap.channel),displacementMapUv:Un&&h(x.displacementMap.channel),emissiveMapUv:qt&&h(x.emissiveMap.channel),metalnessMapUv:hn&&h(x.metalnessMap.channel),roughnessMapUv:pn&&h(x.roughnessMap.channel),anisotropyMapUv:Ge&&h(x.anisotropyMap.channel),clearcoatMapUv:C&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&h(x.sheenRoughnessMap.channel),specularMapUv:ie&&h(x.specularMap.channel),specularColorMapUv:me&&h(x.specularColorMap.channel),specularIntensityMapUv:_&&h(x.specularIntensityMap.channel),transmissionMapUv:G&&h(x.transmissionMap.channel),thicknessMapUv:B&&h(x.thicknessMap.channel),alphaMapUv:oe&&h(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Dt||mn),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(We||oe),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ne,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:H.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:qt&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kt,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&x.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function v(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){const E=f[x.type];let P;if(E){const L=Ai[E];P=FM.clone(L.uniforms)}else P=x.uniforms;return P}function S(x,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new lE(n,E,x,r),l.push(P),u.set(E,P)),P}function y(x){if(--x.usedTimes===0){const E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function R(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:S,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:R}}function mE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function gE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mp(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,v,m,g){let b=n[e];return b===void 0?(b={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[e]=b):(b.id=f.id,b.object=f,b.geometry=h,b.material=p,b.materialVariant=o(f),b.groupOrder=v,b.renderOrder=f.renderOrder,b.z=m,b.group=g),e++,b}function c(f,h,p,v,m,g,b){b.reversedDepth===!0&&(m=-m);const S=a(f,h,p,v,m,g);p.transmission>0?i.push(S):p.transparent===!0?r.push(S):t.push(S)}function l(f,h,p,v,m,g){const b=a(f,h,p,v,m,g);p.transmission>0?i.unshift(b):p.transparent===!0?r.unshift(b):t.unshift(b)}function u(f,h){t.length>1&&t.sort(f||gE),i.length>1&&i.sort(h||pp),r.length>1&&r.sort(h||pp)}function d(){for(let f=e,h=n.length;f<h;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function vE(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new mp,n.set(i,[o])):r>=s.length?(o=new mp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new lt};break;case"SpotLight":t={position:new N,direction:new N,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function _E(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ME=0;function yE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bE(n){const e=new xE,t=_E(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const r=new N,s=new Ft,o=new Ft;function a(l){let u=0,d=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,b=0,S=0,y=0,A=0,R=0,x=0,E=0,P=0,L=0;l.sort(yE);for(let H=0,j=l.length;H<j;H++){const U=l[H],K=U.color,k=U.intensity,W=U.distance;let ne=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===jr?ne=U.shadow.map.texture:ne=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=K.r*k,d+=K.g*k,f+=K.b*k;else if(U.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(U.sh.coefficients[J],k);L++}else if(U.isSunLight){const J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ce=U.shadow,fe=t.get(U);fe.shadowIntensity=ce.intensity,fe.shadowBias=ce.bias,fe.shadowNormalBias=ce.normalBias,fe.shadowRadius=ce.radius,fe.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),i.sunShadow[p]=fe,i.sunShadowMap[p]=ne;const Ne=ce.getViewportCount();for(let $e=0;$e<Ne;$e++)i.sunShadowMatrix[v+$e]=ce.getMatrix($e),i.sunShadowCascade[v+$e]=ce._cascadeData[$e];v+=Ne,p++}i.sun[h]=J,h++}else if(U.isDirectionalLight){const J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ce=U.shadow,fe=t.get(U);fe.shadowIntensity=ce.intensity,fe.shadowBias=ce.bias,fe.shadowNormalBias=ce.normalBias,fe.shadowRadius=ce.radius,fe.shadowMapSize=ce.mapSize,i.directionalShadow[m]=fe,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=U.shadow.matrix,A++}i.directional[m]=J,m++}else if(U.isSpotLight){const J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(K).multiplyScalar(k),J.distance=W,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,i.spot[b]=J;const ce=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,ce.updateMatrices(U),U.castShadow&&P++),i.spotLightMatrix[b]=ce.matrix,U.castShadow){const fe=t.get(U);fe.shadowIntensity=ce.intensity,fe.shadowBias=ce.bias,fe.shadowNormalBias=ce.normalBias,fe.shadowRadius=ce.radius,fe.shadowMapSize=ce.mapSize,i.spotShadow[b]=fe,i.spotShadowMap[b]=ne,x++}b++}else if(U.isRectAreaLight){const J=e.get(U);J.color.copy(K).multiplyScalar(k),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=J,S++}else if(U.isPointLight){const J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){const ce=U.shadow,fe=t.get(U);fe.shadowIntensity=ce.intensity,fe.shadowBias=ce.bias,fe.shadowNormalBias=ce.normalBias,fe.shadowRadius=ce.radius,fe.shadowMapSize=ce.mapSize,fe.shadowCameraNear=ce.camera.near,fe.shadowCameraFar=ce.camera.far,i.pointShadow[g]=fe,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=U.shadow.matrix,R++}i.point[g]=J,g++}else if(U.isHemisphereLight){const J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(k),J.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[y]=J,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const F=i.hash;(F.sunLength!==h||F.directionalLength!==m||F.pointLength!==g||F.spotLength!==b||F.rectAreaLength!==S||F.hemiLength!==y||F.numSunShadows!==p||F.numDirectionalShadows!==A||F.numPointShadows!==R||F.numSpotShadows!==x||F.numSpotMaps!==E||F.numLightProbes!==L)&&(i.sun.length=h,i.directional.length=m,i.spot.length=b,i.rectArea.length=S,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=L,F.sunLength=h,F.directionalLength=m,F.pointLength=g,F.spotLength=b,F.rectAreaLength=S,F.hemiLength=y,F.numSunShadows=p,F.numDirectionalShadows=A,F.numPointShadows=R,F.numSpotShadows=x,F.numSpotMaps=E,F.numLightProbes=L,i.version=ME++)}function c(l,u){let d=0,f=0,h=0,p=0,v=0,m=0;const g=u.matrixWorldInverse;for(let b=0,S=l.length;b<S;b++){const y=l[b];if(y.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),d++}else if(y.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),f++}else if(y.isSpotLight){const A=i.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:i}}function gp(n){const e=new bE(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function c(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function SE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new gp(n),e.set(r,[a])):s>=o.length?(a=new gp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const wE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,TE=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],AE=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],vp=new Ft,Ro=new N,$l=new N;function RE(n,e,t){let i=new ca;const r=new Be,s=new Be,o=new nn,a=new HM,c=new WM,l={},u=t.maxTextureSize,d={[wr]:qn,[qn]:wr,[kt]:kt},f=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:wE,fragmentShader:EE}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const p=new Jt;p.setAttribute("position",new Kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new je(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let g=this.type;this.render=function(R,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===e_&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);const P=n.getRenderTarget(),L=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),H=n.state;H.setBlending(ks),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const j=g!==this.type;j&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(K=>K.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,K=R.length;U<K;U++){const k=R[U],W=k.shadow;if(W===void 0){Xe("WebGLShadowMap:",k,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const ne=W.getFrameExtents();r.multiply(ne),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,W.mapSize.y=s.y));const J=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=J,W.map===null||j===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Po){if(k.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Di(r.x,r.y,{format:jr,type:Ui,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),W.map.texture.name=k.name+".shadowMap",W.map.depthTexture=new Zs(r.x,r.y,Pi),W.map.depthTexture.name=k.name+".shadowMapDepth",W.map.depthTexture.format=Tr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=In,W.map.depthTexture.magFilter=In}else k.isPointLight?(W.map=new bf(r.x),W.map.depthTexture=new Pm(r.x,ki)):(W.map=new Di(r.x,r.y),W.map.depthTexture=new Zs(r.x,r.y,ki)),W.map.depthTexture.name=k.name+".shadowMap",W.map.depthTexture.format=Tr,this.type===zo?(W.map.depthTexture.compareFunction=J?_m:xm,W.map.depthTexture.minFilter=Wn,W.map.depthTexture.magFilter=Wn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=In,W.map.depthTexture.magFilter=In);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);const ce=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();k.isPointLight!==!0&&W.updateMatrices(k,E);const fe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let Ne=0;Ne<ce;Ne++){const $e=W.getCamera(Ne);if(k.isPointLight){const re=W.camera,ye=W.matrix,Ie=k.distance||re.far;Ie!==re.far&&(re.far=Ie,re.updateProjectionMatrix()),Ro.setFromMatrixPosition(k.matrixWorld),re.position.copy(Ro),$l.copy(re.position),$l.add(TE[Ne]),re.up.copy(AE[Ne]),re.lookAt($l),re.updateMatrixWorld(),ye.makeTranslation(-Ro.x,-Ro.y,-Ro.z),vp.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),W._frustum.setFromProjectionMatrix(vp,re.coordinateSystem,re.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Ne),n.clear();else{Ne===0&&(n.setRenderTarget(W.map),n.clear());const re=W.getViewport(Ne);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),H.viewport(o)}i=W.getFrustum(Ne),y(x,E,$e,k,fe,this.type)}W.isPointLightShadow!==!0&&this.type===Po&&b(W,E),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,L,F)};function b(R,x){const E=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null?R.mapPass=new Di(r.x,r.y,{format:jr,type:Ui}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,v,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(x,null,E,h,v,null)}function S(R,x,E,P){let L=null;const F=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)L=F;else if(L=E.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const H=L.uuid,j=x.uuid;let U=l[H];U===void 0&&(U={},l[H]=U);let K=U[j];K===void 0&&(K=L.clone(),U[j]=K,x.addEventListener("dispose",A)),L=K}if(L.visible=x.visible,L.wireframe=x.wireframe,P===Po?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const H=n.properties.get(L);H.light=E}return L}function y(R,x,E,P,L,F){if(R.visible===!1)return;if(R.layers.test(L)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&F===Po)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);const U=e.update(R),K=R.material;if(Array.isArray(K)){const k=U.groups;for(let W=0,ne=k.length;W<ne;W++){const J=k[W],ce=K[J.materialIndex];if(ce&&ce.visible){const fe=S(R,ce,P,F);R.onBeforeShadow(n,R,x,E,U,fe,J),n.renderBufferDirect(E,null,U,fe,R,J),R.onAfterShadow(n,R,x,E,U,fe,J)}}}else if(K.visible){const k=S(R,K,P,F);R.onBeforeShadow(n,R,x,E,U,k,null),n.renderBufferDirect(E,null,U,k,R,null),R.onAfterShadow(n,R,x,E,U,k,null)}}const j=R.children;for(let U=0,K=j.length;U<K;U++)y(j[U],x,E,P,L,F)}function A(R){R.target.removeEventListener("dispose",A);for(const E in l){const P=l[E],L=R.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}function CE(n,e){function t(){let _=!1;const G=new nn;let B=null;const ee=new nn(0,0,0,0);return{setMask:function(oe){B!==oe&&!_&&(n.colorMask(oe,oe,oe,oe),B=oe)},setLocked:function(oe){_=oe},setClear:function(oe,de,Me,Pe,ae){ae===!0&&(oe*=Pe,de*=Pe,Me*=Pe),G.set(oe,de,Me,Pe),ee.equals(G)===!1&&(n.clearColor(oe,de,Me,Pe),ee.copy(G))},reset:function(){_=!1,B=null,ee.set(-1,0,0,0)}}}function i(){let _=!1,G=!1,B=null,ee=null,oe=null;return{setReversed:function(de){if(G!==de){const Me=e.get("EXT_clip_control");de?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),G=de;const Pe=oe;oe=null,this.setClear(Pe)}},getReversed:function(){return G},setTest:function(de){de?Se(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(de){B!==de&&!_&&(n.depthMask(de),B=de)},setFunc:function(de){if(G&&(de=N_[de]),ee!==de){switch(de){case xu:n.depthFunc(n.NEVER);break;case _u:n.depthFunc(n.ALWAYS);break;case Mu:n.depthFunc(n.LESS);break;case na:n.depthFunc(n.LEQUAL);break;case yu:n.depthFunc(n.EQUAL);break;case bu:n.depthFunc(n.GEQUAL);break;case Su:n.depthFunc(n.GREATER);break;case wu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=de}},setLocked:function(de){_=de},setClear:function(de){oe!==de&&(oe=de,G&&(de=1-de),n.clearDepth(de))},reset:function(){_=!1,B=null,ee=null,oe=null,G=!1}}}function r(){let _=!1,G=null,B=null,ee=null,oe=null,de=null,Me=null,Pe=null,ae=null;return{setTest:function(Ce){_||(Ce?Se(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Ce){G!==Ce&&!_&&(n.stencilMask(Ce),G=Ce)},setFunc:function(Ce,qe,we){(B!==Ce||ee!==qe||oe!==we)&&(n.stencilFunc(Ce,qe,we),B=Ce,ee=qe,oe=we)},setOp:function(Ce,qe,we){(de!==Ce||Me!==qe||Pe!==we)&&(n.stencilOp(Ce,qe,we),de=Ce,Me=qe,Pe=we)},setLocked:function(Ce){_=Ce},setClear:function(Ce){ae!==Ce&&(n.clearStencil(Ce),ae=Ce)},reset:function(){_=!1,G=null,B=null,ee=null,oe=null,de=null,Me=null,Pe=null,ae=null}}}const s=new t,o=new i,a=new r;let c={};const l=new WeakMap;let u={},d={},f={},h=new WeakMap,p=[],v=null,m=!1,g=null,b=null,S=null,y=null,A=null,R=null,x=null,E=new lt(0,0,0),P=0,L=!1,F=null,H=null,j=null,U=null,K=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ne=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=ne>=1):J.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=ne>=2);let ce=null,fe={};const Ne=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),re=new nn().fromArray(Ne),ye=new nn().fromArray($e);function Ie(_,G,B,ee){const oe=new Uint8Array(4),de=n.createTexture();n.bindTexture(_,de),n.texParameteri(_,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(_,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<B;Me++)_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(G+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return de}const ze={};ze[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(n.DEPTH_TEST),o.setFunc(na),fn(!1),Dt(hh),Se(n.CULL_FACE),Kt(ks);function Se(_){u[_]!==!0&&(n.enable(_),u[_]=!0)}function Ve(_){u[_]!==!1&&(n.disable(_),u[_]=!1)}function Bt(_,G){return f[_]!==G?(n.bindFramebuffer(_,G),f[_]=G,_===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=G),_===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=G),!0):!1}function We(_,G){let B=p,ee=!1;if(_){B=h.get(G),B===void 0&&(B=[],h.set(G,B));const oe=_.textures;if(B.length!==oe.length||B[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Me=oe.length;de<Me;de++)B[de]=n.COLOR_ATTACHMENT0+de;B.length=oe.length,ee=!0}}else B[0]!==n.BACK&&(B[0]=n.BACK,ee=!0);ee&&n.drawBuffers(B)}function bt(_){return v!==_?(n.useProgram(_),v=_,!0):!1}const St={[As]:n.FUNC_ADD,[n_]:n.FUNC_SUBTRACT,[i_]:n.FUNC_REVERSE_SUBTRACT};St[r_]=n.MIN,St[s_]=n.MAX;const Ze={[o_]:n.ZERO,[a_]:n.ONE,[c_]:n.SRC_COLOR,[tm]:n.SRC_ALPHA,[p_]:n.SRC_ALPHA_SATURATE,[f_]:n.DST_COLOR,[u_]:n.DST_ALPHA,[l_]:n.ONE_MINUS_SRC_COLOR,[nm]:n.ONE_MINUS_SRC_ALPHA,[h_]:n.ONE_MINUS_DST_COLOR,[d_]:n.ONE_MINUS_DST_ALPHA,[m_]:n.CONSTANT_COLOR,[g_]:n.ONE_MINUS_CONSTANT_COLOR,[v_]:n.CONSTANT_ALPHA,[x_]:n.ONE_MINUS_CONSTANT_ALPHA};function Kt(_,G,B,ee,oe,de,Me,Pe,ae,Ce){if(_===ks){m===!0&&(Ve(n.BLEND),m=!1);return}if(m===!1&&(Se(n.BLEND),m=!0),_!==t_){if(_!==g||Ce!==L){if((b!==As||A!==As)&&(n.blendEquation(n.FUNC_ADD),b=As,A=As),Ce)switch(_){case Ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Er:n.blendFunc(n.ONE,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:At("WebGLState: Invalid blending: ",_);break}else switch(_){case Ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ph:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",_);break}S=null,y=null,R=null,x=null,E.set(0,0,0),P=0,g=_,L=Ce}return}oe=oe||G,de=de||B,Me=Me||ee,(G!==b||oe!==A)&&(n.blendEquationSeparate(St[G],St[oe]),b=G,A=oe),(B!==S||ee!==y||de!==R||Me!==x)&&(n.blendFuncSeparate(Ze[B],Ze[ee],Ze[de],Ze[Me]),S=B,y=ee,R=de,x=Me),(Pe.equals(E)===!1||ae!==P)&&(n.blendColor(Pe.r,Pe.g,Pe.b,ae),E.copy(Pe),P=ae),g=_,L=!1}function Gt(_,G){_.side===kt?Ve(n.CULL_FACE):Se(n.CULL_FACE);let B=_.side===qn;G&&(B=!B),fn(B),_.blending===Ho&&_.transparent===!1?Kt(ks):Kt(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),s.setMask(_.colorWrite);const ee=_.stencilWrite;a.setTest(ee),ee&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),qt(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function fn(_){F!==_&&(_?n.frontFace(n.CW):n.frontFace(n.CCW),F=_)}function Dt(_){_!==Q2?(Se(n.CULL_FACE),_!==H&&(_===hh?n.cullFace(n.BACK):_===j2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),H=_}function Un(_){_!==j&&(W&&n.lineWidth(_),j=_)}function qt(_,G,B){_?(Se(n.POLYGON_OFFSET_FILL),(U!==G||K!==B)&&(U=G,K=B,o.getReversed()&&(G=-G,B=-B),n.polygonOffset(G,B))):Ve(n.POLYGON_OFFSET_FILL)}function hn(_){_?Se(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function pn(_){_===void 0&&(_=n.TEXTURE0+k-1),ce!==_&&(n.activeTexture(_),ce=_)}function mn(_,G,B){B===void 0&&(ce===null?B=n.TEXTURE0+k-1:B=ce);let ee=fe[B];ee===void 0&&(ee={type:void 0,texture:void 0},fe[B]=ee),(ee.type!==_||ee.texture!==G)&&(ce!==B&&(n.activeTexture(B),ce=B),n.bindTexture(_,G||ze[_]),ee.type=_,ee.texture=G)}function z(){const _=fe[ce];_!==void 0&&_.type!==void 0&&(n.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function an(){try{n.compressedTexImage2D(...arguments)}catch(_){At("WebGLState:",_)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(_){At("WebGLState:",_)}}function Et(){try{n.texSubImage2D(...arguments)}catch(_){At("WebGLState:",_)}}function ge(){try{n.texSubImage3D(...arguments)}catch(_){At("WebGLState:",_)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(_){At("WebGLState:",_)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(_){At("WebGLState:",_)}}function Ge(){try{n.texStorage2D(...arguments)}catch(_){At("WebGLState:",_)}}function C(){try{n.texStorage3D(...arguments)}catch(_){At("WebGLState:",_)}}function w(){try{n.texImage2D(...arguments)}catch(_){At("WebGLState:",_)}}function V(){try{n.texImage3D(...arguments)}catch(_){At("WebGLState:",_)}}function he(_){return d[_]!==void 0?d[_]:n.getParameter(_)}function se(_,G){d[_]!==G&&(n.pixelStorei(_,G),d[_]=G)}function pe(_){re.equals(_)===!1&&(n.scissor(_.x,_.y,_.z,_.w),re.copy(_))}function ve(_){ye.equals(_)===!1&&(n.viewport(_.x,_.y,_.z,_.w),ye.copy(_))}function te(_,G){let B=l.get(G);B===void 0&&(B=new WeakMap,l.set(G,B));let ee=B.get(_);ee===void 0&&(ee=n.getUniformBlockIndex(G,_.name),n.uniformBlockBinding(G,ee,ee),B.set(_,ee))}function ie(_,G,B){const oe=l.get(G).get(_);c[oe]!==B&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,B),c[oe]=B)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ce=null,fe={},f={},c={},h=new WeakMap,p=[],v=null,m=!1,g=null,b=null,S=null,y=null,A=null,R=null,x=null,E=new lt(0,0,0),P=0,L=!1,F=null,H=null,j=null,U=null,K=null,re.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Se,disable:Ve,bindFramebuffer:Bt,drawBuffers:We,useProgram:bt,setBlending:Kt,setMaterial:Gt,setFlipSided:fn,setCullFace:Dt,setLineWidth:Un,setPolygonOffset:qt,setScissorTest:hn,activeTexture:pn,bindTexture:mn,unbindTexture:z,compressedTexImage2D:an,compressedTexImage3D:wt,texImage2D:w,texImage3D:V,pixelStorei:se,getParameter:he,updateUBOMapping:te,uniformBlockBinding:ie,texStorage2D:Ge,texStorage3D:C,texSubImage2D:Et,texSubImage3D:ge,compressedTexSubImage2D:zt,compressedTexSubImage3D:Oe,scissor:pe,viewport:ve,reset:me}}function IE(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,u=new WeakMap,d=new Set;let f;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Lc("canvas")}function b(C,w,V){let he=1;const se=Ge(C);if((se.width>V||se.height>V)&&(he=V/Math.max(se.width,se.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pe=Math.floor(he*se.width),ve=Math.floor(he*se.height);f===void 0&&(f=g(pe,ve));const te=w?g(pe,ve):f;return te.width=pe,te.height=ve,te.getContext("2d").drawImage(C,0,0,pe,ve),Xe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+pe+"x"+ve+")."),te}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function S(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(C,w,V,he,se,pe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;he&&(ve=e.get("EXT_texture_norm16"),ve||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===n.RED&&(V===n.FLOAT&&(te=n.R32F),V===n.HALF_FLOAT&&(te=n.R16F),V===n.UNSIGNED_BYTE&&(te=n.R8),V===n.UNSIGNED_SHORT&&ve&&(te=ve.R16_EXT),V===n.SHORT&&ve&&(te=ve.R16_SNORM_EXT)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.R8UI),V===n.UNSIGNED_SHORT&&(te=n.R16UI),V===n.UNSIGNED_INT&&(te=n.R32UI),V===n.BYTE&&(te=n.R8I),V===n.SHORT&&(te=n.R16I),V===n.INT&&(te=n.R32I)),w===n.RG&&(V===n.FLOAT&&(te=n.RG32F),V===n.HALF_FLOAT&&(te=n.RG16F),V===n.UNSIGNED_BYTE&&(te=n.RG8),V===n.UNSIGNED_SHORT&&ve&&(te=ve.RG16_EXT),V===n.SHORT&&ve&&(te=ve.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RG8UI),V===n.UNSIGNED_SHORT&&(te=n.RG16UI),V===n.UNSIGNED_INT&&(te=n.RG32UI),V===n.BYTE&&(te=n.RG8I),V===n.SHORT&&(te=n.RG16I),V===n.INT&&(te=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RGB8UI),V===n.UNSIGNED_SHORT&&(te=n.RGB16UI),V===n.UNSIGNED_INT&&(te=n.RGB32UI),V===n.BYTE&&(te=n.RGB8I),V===n.SHORT&&(te=n.RGB16I),V===n.INT&&(te=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),V===n.UNSIGNED_INT&&(te=n.RGBA32UI),V===n.BYTE&&(te=n.RGBA8I),V===n.SHORT&&(te=n.RGBA16I),V===n.INT&&(te=n.RGBA32I)),w===n.RGB&&(V===n.UNSIGNED_SHORT&&ve&&(te=ve.RGB16_EXT),V===n.SHORT&&ve&&(te=ve.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),w===n.RGBA){const ie=pe?Pc:xt.getTransfer(se);V===n.FLOAT&&(te=n.RGBA32F),V===n.HALF_FLOAT&&(te=n.RGBA16F),V===n.UNSIGNED_BYTE&&(te=ie===It?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ve&&(te=ve.RGBA16_EXT),V===n.SHORT&&ve&&(te=ve.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(C,w){let V;return C?w===null||w===ki||w===Js?V=n.DEPTH24_STENCIL8:w===Pi?V=n.DEPTH32F_STENCIL8:w===sa&&(V=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===Js?V=n.DEPTH_COMPONENT24:w===Pi?V=n.DEPTH_COMPONENT32F:w===sa&&(V=n.DEPTH_COMPONENT16),V}function E(C,w){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function P(C){const w=new WeakRef(C);i.get(C).__ref=w,p.add(w),v.register(C,w,w)}function L(C){const w=i.get(C).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function F(C){j(C.target)}function H(C){U(C.target)}function j(C){C.removeEventListener("dispose",F),L(C),k(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function U(C){C.removeEventListener("dispose",H),L(C),ne(C)}function K(){for(const C of p){const w=C.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):j(w))}p.clear(),d.clear()}function k(C){const w=i.get(C);if(w.__webglInit===void 0)return;const V=C.source,he=h.get(V);if(he){const se=he[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&W(C),Object.keys(he).length===0&&h.delete(V)}i.remove(C)}function W(C){const w=i.get(C);n.deleteTexture(w.__webglTexture);const V=C.source,he=h.get(V);delete he[w.__cacheKey],o.memory.textures--}function ne(C){const w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();const V=C.depthTexture;if(V&&V.renderTarget===C&&j(V),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let pe=0;pe<w.__webglFramebuffer[se].length;pe++)n.deleteFramebuffer(w.__webglFramebuffer[se][pe]);else n.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)n.deleteFramebuffer(w.__webglFramebuffer[se]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const he=C.textures;for(let se=0,pe=he.length;se<pe;se++){const ve=i.get(he[se]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(he[se])}i.remove(C)}let J=0;function ce(){J=0}function fe(){return J}function Ne(C){J=C}function $e(){const C=J;return C>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,C}function re(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ye(C,w){const V=i.get(C);if(C.isVideoTexture&&zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const he=C.image;if(he===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(V,C,w);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function Ie(C,w){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Gt(V,C,w);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function ze(C,w){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Gt(V,C,w);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function Se(C,w){const V=i.get(C);if(C.version>0&&V.__version!==C.version){fn(V,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}const Ve={[ra]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[Eu]:n.MIRRORED_REPEAT},Bt={[In]:n.NEAREST,[y_]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[vr]:n.LINEAR_MIPMAP_LINEAR},We={[E_]:n.NEVER,[Mm]:n.ALWAYS,[T_]:n.LESS,[xm]:n.LEQUAL,[A_]:n.EQUAL,[_m]:n.GEQUAL,[R_]:n.GREATER,[C_]:n.NOTEQUAL};function bt(C,w){if(w.type===Pi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Wn||w.magFilter===_l||w.magFilter===Aa||w.magFilter===vr||w.minFilter===Wn||w.minFilter===_l||w.minFilter===Aa||w.minFilter===vr)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ve[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ve[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ve[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Bt[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Bt[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,We[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===In||w.minFilter!==Aa&&w.minFilter!==vr||w.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function St(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",F),P(w));const he=w.source;let se=h.get(he);se===void 0&&(se={},h.set(he,se));const pe=re(w);if(pe!==C.__cacheKey){se[pe]===void 0&&(se[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[pe].usedTimes++;const ve=se[C.__cacheKey];ve!==void 0&&(se[C.__cacheKey].usedTimes--,ve.usedTimes===0&&W(w)),C.__cacheKey=pe,C.__webglTexture=se[pe].texture}return V}function Ze(C,w,V){return Math.floor(Math.floor(C/V)/w)}function Kt(C,w,V,he){const pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,V,he,w.data);else{pe.sort((_,G)=>_.start-G.start);let ve=0;for(let _=1;_<pe.length;_++){const G=pe[ve],B=pe[_],ee=G.start+G.count,oe=Ze(B.start,w.width,4),de=Ze(G.start,w.width,4);B.start<=ee+1&&oe===de&&Ze(B.start+B.count-1,w.width,4)===oe?G.count=Math.max(G.count,B.start+B.count-G.start):(++ve,pe[ve]=B)}pe.length=ve+1;const te=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let _=0,G=pe.length;_<G;_++){const B=pe[_],ee=Math.floor(B.start/4),oe=Math.ceil(B.count/4),de=ee%w.width,Me=Math.floor(ee/w.width),Pe=oe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,de,Me,Pe,ae,V,he,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Gt(C,w,V){let he=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=n.TEXTURE_3D);const se=St(C,w),pe=w.source;t.bindTexture(he,C.__webglTexture,n.TEXTURE0+V);const ve=i.get(pe);if(pe.version!==ve.__version||se===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ae=xt.getPrimaries(xt.workingColorSpace),Ce=w.colorSpace===pr?null:xt.getPrimaries(w.colorSpace),qe=w.colorSpace===pr||ae===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=b(w.image,!1,r.maxTextureSize);ie=Oe(w,ie);const me=s.convert(w.format,w.colorSpace),_=s.convert(w.type);let G=R(w.internalFormat,me,_,w.normalized,w.colorSpace,w.isVideoTexture);bt(he,w);let B;const ee=w.mipmaps,oe=w.isVideoTexture!==!0,de=ve.__version===void 0||se===!0,Me=pe.dataReady,Pe=E(w,ie);if(w.isDepthTexture)G=x(w.format===xr,w.type),de&&(oe?t.texStorage2D(n.TEXTURE_2D,1,G,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,G,ie.width,ie.height,0,me,_,null));else if(w.isDataTexture)if(ee.length>0){oe&&de&&t.texStorage2D(n.TEXTURE_2D,Pe,G,ee[0].width,ee[0].height);for(let ae=0,Ce=ee.length;ae<Ce;ae++)B=ee[ae],oe?Me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,B.width,B.height,me,_,B.data):t.texImage2D(n.TEXTURE_2D,ae,G,B.width,B.height,0,me,_,B.data);w.generateMipmaps=!1}else oe?(de&&t.texStorage2D(n.TEXTURE_2D,Pe,G,ie.width,ie.height),Me&&Kt(w,ie,me,_)):t.texImage2D(n.TEXTURE_2D,0,G,ie.width,ie.height,0,me,_,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,G,ee[0].width,ee[0].height,ie.depth);for(let ae=0,Ce=ee.length;ae<Ce;ae++)if(B=ee[ae],w.format!==Li)if(me!==null)if(oe){if(Me)if(w.layerUpdates.size>0){const qe=Jh(B.width,B.height,w.format,w.type);for(const we of w.layerUpdates){const Tt=B.data.subarray(we*qe/B.data.BYTES_PER_ELEMENT,(we+1)*qe/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,we,B.width,B.height,1,me,Tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,B.width,B.height,ie.depth,me,B.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,G,B.width,B.height,ie.depth,0,B.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,B.width,B.height,ie.depth,me,_,B.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,G,B.width,B.height,ie.depth,0,me,_,B.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{oe&&de&&t.texStorage2D(n.TEXTURE_2D,Pe,G,ee[0].width,ee[0].height);for(let ae=0,Ce=ee.length;ae<Ce;ae++)B=ee[ae],w.format!==Li?me!==null?oe?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,B.width,B.height,me,B.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,G,B.width,B.height,0,B.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,B.width,B.height,me,_,B.data):t.texImage2D(n.TEXTURE_2D,ae,G,B.width,B.height,0,me,_,B.data)}else if(w.isDataArrayTexture)if(oe){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,G,ie.width,ie.height,ie.depth),Me)if(w.layerUpdates.size>0){const ae=Jh(ie.width,ie.height,w.format,w.type);for(const Ce of w.layerUpdates){const qe=ie.data.subarray(Ce*ae/ie.data.BYTES_PER_ELEMENT,(Ce+1)*ae/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,ie.width,ie.height,1,me,_,qe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,_,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,ie.width,ie.height,ie.depth,0,me,_,ie.data);else if(w.isData3DTexture)oe?(de&&t.texStorage3D(n.TEXTURE_3D,Pe,G,ie.width,ie.height,ie.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,_,ie.data)):t.texImage3D(n.TEXTURE_3D,0,G,ie.width,ie.height,ie.depth,0,me,_,ie.data);else if(w.isFramebufferTexture){if(de)if(oe)t.texStorage2D(n.TEXTURE_2D,Pe,G,ie.width,ie.height);else{let ae=ie.width,Ce=ie.height;for(let qe=0;qe<Pe;qe++)t.texImage2D(n.TEXTURE_2D,qe,G,ae,Ce,0,me,_,null),ae>>=1,Ce>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ie.parentNode!==ae){ae.appendChild(ie),d.add(w),ae.onpaint=Ce=>{const qe=Ce.changedElements;for(const we of d)qe.includes(we.image)&&(we.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const qe=n.RGBA,we=n.RGBA,Tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,we,Tt,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(oe&&de){const ae=Ge(ee[0]);t.texStorage2D(n.TEXTURE_2D,Pe,G,ae.width,ae.height)}for(let ae=0,Ce=ee.length;ae<Ce;ae++)B=ee[ae],oe?Me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,me,_,B):t.texImage2D(n.TEXTURE_2D,ae,G,me,_,B);w.generateMipmaps=!1}else if(oe){if(de){const ae=Ge(ie);t.texStorage2D(n.TEXTURE_2D,Pe,G,ae.width,ae.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,_,ie)}else t.texImage2D(n.TEXTURE_2D,0,G,me,_,ie);S(w)&&w.mipmapsAutoUpdate===!0&&y(he),ve.__version=pe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function fn(C,w,V){if(w.image.length!==6)return;const he=St(C,w),se=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);const pe=i.get(se);if(se.version!==pe.__version||he===!0){t.activeTexture(n.TEXTURE0+V);const ve=xt.getPrimaries(xt.workingColorSpace),te=w.colorSpace===pr?null:xt.getPrimaries(w.colorSpace),ie=w.colorSpace===pr||ve===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const me=w.isCompressedTexture||w.image[0].isCompressedTexture,_=w.image[0]&&w.image[0].isDataTexture,G=[];for(let we=0;we<6;we++)!me&&!_?G[we]=b(w.image[we],!0,r.maxCubemapSize):G[we]=_?w.image[we].image:w.image[we],G[we]=Oe(w,G[we]);const B=G[0],ee=s.convert(w.format,w.colorSpace),oe=s.convert(w.type);let de=R(w.internalFormat,ee,oe,w.normalized,w.colorSpace);const Me=w.isVideoTexture!==!0,Pe=pe.__version===void 0||he===!0,ae=se.dataReady;let Ce=E(w,B);bt(n.TEXTURE_CUBE_MAP,w);let qe;if(w.isDepthTexture){if(de=x(w.format===xr,w.type),Pe)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,B.width,B.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,B.width,B.height,0,ee,oe,null)}else if(me){Me&&Pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,de,B.width,B.height);for(let we=0;we<6;we++){qe=G[we].mipmaps;for(let Tt=0;Tt<qe.length;Tt++){const Zt=qe[Tt];w.format!==Li?ee!==null?Me?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt,0,0,Zt.width,Zt.height,ee,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt,de,Zt.width,Zt.height,0,Zt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt,0,0,Zt.width,Zt.height,ee,oe,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt,de,Zt.width,Zt.height,0,ee,oe,Zt.data)}}}else{if(qe=w.mipmaps,Me&&Pe){qe.length>0&&Ce++;const we=Ge(G[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,de,we.width,we.height)}for(let we=0;we<6;we++)if(_){Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,G[we].width,G[we].height,ee,oe,G[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,G[we].width,G[we].height,0,ee,oe,G[we].data);for(let Tt=0;Tt<qe.length;Tt++){const ii=qe[Tt].image[we].image;Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt+1,0,0,ii.width,ii.height,ee,oe,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt+1,de,ii.width,ii.height,0,ee,oe,ii.data)}}else{Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ee,oe,G[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,ee,oe,G[we]);for(let Tt=0;Tt<qe.length;Tt++){const Zt=qe[Tt];Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt+1,0,0,ee,oe,Zt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Tt+1,de,ee,oe,Zt.image[we])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),pe.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Dt(C,w,V,he,se,pe){const ve=s.convert(V.format,V.colorSpace),te=s.convert(V.type),ie=R(V.internalFormat,ve,te,V.normalized,V.colorSpace),me=i.get(w),_=i.get(V);if(_.__renderTarget=w,!me.__hasExternalTextures){const G=Math.max(1,w.width>>pe),B=Math.max(1,w.height>>pe);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,pe,ie,G,B,w.depth,0,ve,te,null):t.texImage2D(se,pe,ie,G,B,0,ve,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,se,_.__webglTexture,0,Et(w)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,se,_.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(C,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){const he=w.depthTexture,se=he&&he.isDepthTexture?he.type:null,pe=x(w.stencilBuffer,se),ve=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(w),pe,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,C)}else{const he=w.textures;for(let se=0;se<he.length;se++){const pe=he[se],ve=s.convert(pe.format,pe.colorSpace),te=s.convert(pe.type),ie=R(pe.internalFormat,ve,te,pe.normalized,pe.colorSpace);ge(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(w),ie,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(w),ie,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ie,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(C,w,V){const he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(w.depthTexture);se.__renderTarget=w;const pe=he?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||pe.width!==w.width||pe.height!==w.height)&&(pe.width=w.width,pe.height=w.height,w.depthTexture.needsUpdate=!0),he?Se(w.depthTexture,0):ye(w.depthTexture,0);const ve=se.__webglTexture,te=Et(w),ie=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,me=w.depthTexture.format===xr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Tr)ge(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ie,ve,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,me,ie,ve,0);else if(w.depthTexture.format===xr)ge(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ie,ve,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,me,ie,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(C){const w=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const he=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){const se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",se)};he.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=he}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let he=0;he<6;he++)qt(w.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?qt(w.__webglFramebuffer[0],C,0):qt(w.__webglFramebuffer,C,0);else if(V){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=n.createRenderbuffer(),Un(w.__webglDepthbuffer[he],C,!1);else{const se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Un(w.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pn(C,w,V){const he=i.get(C);w!==void 0&&Dt(he.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&hn(C)}function mn(C){const w=C.texture,V=i.get(C),he=i.get(w);C.addEventListener("dispose",H),P(C);const se=C.textures,pe=C.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=w.version,o.memory.textures++),pe){V.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){V.__webglFramebuffer[te]=[];for(let ie=0;ie<w.mipmaps.length;ie++)V.__webglFramebuffer[te][ie]=n.createFramebuffer()}else V.__webglFramebuffer[te]=n.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)V.__webglFramebuffer[te]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ve)for(let te=0,ie=se.length;te<ie;te++){const me=i.get(se[te]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ge(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){const ie=se[te];V.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[te]);const me=s.convert(ie.format,ie.colorSpace),_=s.convert(ie.type),G=R(ie.internalFormat,me,_,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),B=Et(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,B,G,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,V.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Un(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),bt(n.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Dt(V.__webglFramebuffer[te][ie],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else Dt(V.__webglFramebuffer[te],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);S(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let te=0,ie=se.length;te<ie;te++){const me=se[te],_=i.get(me);let G=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(G=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,_.__webglTexture),bt(G,me),Dt(V.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+te,G,0),S(me)&&y(G)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,he.__webglTexture),bt(te,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Dt(V.__webglFramebuffer[ie],C,w,n.COLOR_ATTACHMENT0,te,ie);else Dt(V.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,te,0);S(w)?y(te):w.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&hn(C)}function z(C){const w=C.textures;for(let V=0,he=w.length;V<he;V++){const se=w[V];if(S(se)&&se.mipmapsAutoUpdate===!0){const pe=A(C),ve=i.get(se).__webglTexture;t.bindTexture(pe,ve),y(pe),t.unbindTexture()}}}const an=[];function wt(C){if(C.samples>0){if(ge(C)===!1){const w=C.textures,V=C.width,he=C.height;let se=n.COLOR_BUFFER_BIT;const pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(C),te=w.length>1;if(te)for(let me=0;me<w.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<w.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const _=i.get(w[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_,0)}n.blitFramebuffer(0,0,V,he,0,0,V,he,se,n.NEAREST),c===!0&&(an.length=0,an.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&an.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<w.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const _=i.get(w[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,_,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Et(C){return Math.min(r.maxSamples,C.samples)}function ge(C){const w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function zt(C){const w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Oe(C,w){const V=C.colorSpace,he=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ic&&V!==pr&&(xt.getTransfer(V)===It?(he!==Li||se!==jn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",V)),w}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=$e,this.resetTextureUnits=ce,this.getTextureUnits=fe,this.setTextureUnits=Ne,this.setTexture2D=ye,this.setTexture2DArray=Ie,this.setTexture3D=ze,this.setTextureCube=Se,this.rebindTextures=pn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ge,this.dispose=K}function PE(n,e){function t(i,r=pr){let s;const o=xt.getTransfer(r);if(i===jn)return n.UNSIGNED_BYTE;if(i===sf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===of)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dm)return n.BYTE;if(i===fm)return n.SHORT;if(i===sa)return n.UNSIGNED_SHORT;if(i===rf)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===mm)return n.ALPHA;if(i===gm)return n.RGB;if(i===Li)return n.RGBA;if(i===Tr)return n.DEPTH_COMPONENT;if(i===xr)return n.DEPTH_STENCIL;if(i===vm)return n.RED;if(i===af)return n.RED_INTEGER;if(i===jr)return n.RG;if(i===cf)return n.RG_INTEGER;if(i===lf)return n.RGBA_INTEGER;if(i===ac||i===cc||i===lc||i===uc)if(o===It)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tu||i===Au||i===Ru||i===Cu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Tu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Au)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ru)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Iu||i===Pu||i===Lu||i===Du||i===Nu||i===Rc||i===ku)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Iu||i===Pu)return o===It?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Du)return s.COMPRESSED_R11_EAC;if(i===Nu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Rc)return s.COMPRESSED_RG11_EAC;if(i===ku)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uu||i===Fu||i===Ou||i===Bu||i===zu||i===Hu||i===Wu||i===Gu||i===Vu||i===qu||i===Xu||i===$u||i===Yu||i===Ku)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ou)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$u)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ku)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ju||i===Zu||i===Qu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ju)return o===It?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ju||i===ed||i===Cc||i===td)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ju)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ed)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===td)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const LE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class NE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Lm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new es({vertexShader:LE,fragmentShader:DE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kE extends as{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",m=new NE,g={},b=t.getContextAttributes();let S=null,y=null;const A=[],R=[],x=new Be;let E=null,P=null;const L=new Qn;L.viewport=new nn;const F=new Qn;F.viewport=new nn;const H=[L,F],j=new XM;let U=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ye=A[re];return ye===void 0&&(ye=new Tl,A[re]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(re){let ye=A[re];return ye===void 0&&(ye=new Tl,A[re]=ye),ye.getGripSpace()},this.getHand=function(re){let ye=A[re];return ye===void 0&&(ye=new Tl,A[re]=ye),ye.getHandSpace()};function k(re){const ye=R.indexOf(re.inputSource);if(ye===-1)return;const Ie=A[ye];Ie!==void 0&&(Ie.update(re.inputSource,re.frame,l||o),Ie.dispatchEvent({type:re.type,data:re.inputSource}))}function W(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",ne);for(let re=0;re<A.length;re++){const ye=R[re];ye!==null&&(R[re]=null,A[re].disconnect(ye))}U=null,K=null,m.reset();for(const re in g)delete g[re];if(e.setRenderTarget(S),h=null,f=null,d=null,r=null,y=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),P!==null){const re=P.camera;re.fov=P.fov,re.zoom=P.zoom,re.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",W),r.addEventListener("inputsourceschange",ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,ze=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=b.stencil?xr:Tr,ze=b.stencil?Js:ki);const Ve={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Di(f.textureWidth,f.textureHeight,{format:Li,type:jn,depthTexture:new Zs(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ie={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Ie),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Di(h.framebufferWidth,h.framebufferHeight,{format:Li,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),$e.setContext(r),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(re){for(let ye=0;ye<re.removed.length;ye++){const Ie=re.removed[ye],ze=R.indexOf(Ie);ze>=0&&(R[ze]=null,A[ze].disconnect(Ie))}for(let ye=0;ye<re.added.length;ye++){const Ie=re.added[ye];let ze=R.indexOf(Ie);if(ze===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=R.length){R.push(Ie),ze=Ve;break}else if(R[Ve]===null){R[Ve]=Ie,ze=Ve;break}if(ze===-1)break}const Se=A[ze];Se&&Se.connect(Ie)}}function J(re,ye){ye===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ye.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let ye=re.near,Ie=re.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),j.near=F.near=L.near=ye,j.far=F.far=L.far=Ie,(U!==j.near||K!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),U=j.near,K=j.far),j.layers.mask=re.layers.mask|6,L.layers.mask=j.layers.mask&-5,F.layers.mask=j.layers.mask&-3;const ze=re.parent,Se=j.cameras;J(j,ze);for(let Ve=0;Ve<Se.length;Ve++)J(Se[Ve],ze);j.projectionMatrix.copy(L.projectionMatrix),j.projectionMatrixInverse.copy(L.projectionMatrixInverse),P===null&&re.isPerspectiveCamera&&(P={camera:re,fov:re.fov,zoom:re.zoom}),ce(re,j,ze)};function ce(re,ye,Ie){Ie===null?re.matrix.copy(ye.matrixWorld):(re.matrix.copy(Ie.matrixWorld),re.matrix.invert(),re.matrix.multiply(ye.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ye.projectionMatrix),re.projectionMatrixInverse.copy(ye.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=aa*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(re){c=re,f!==null&&(f.fixedFoveation=re),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(re){return g[re]};let fe=null;function Ne(re,ye){if(u=ye.getViewerPose(l||o),p=ye,u!==null){const Ie=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ze=!1;Ie.length!==j.cameras.length&&(j.cameras.length=0,ze=!0);for(let We=0;We<Ie.length;We++){const bt=Ie[We];let St=null;if(h!==null)St=h.getViewport(bt);else{const Kt=d.getViewSubImage(f,bt);St=Kt.viewport,We===0&&(e.setRenderTargetTextures(y,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(y))}let Ze=H[We];Ze===void 0&&(Ze=new Qn,Ze.layers.enable(We),Ze.viewport=new nn,H[We]=Ze),Ze.matrix.fromArray(bt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(bt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(St.x,St.y,St.width,St.height),We===0&&(j.matrix.copy(Ze.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),ze===!0&&j.cameras.push(Ze)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const We=d.getDepthInformation(Ie[0]);We&&We.isValid&&We.texture&&m.init(We,r.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let We=0;We<Ie.length;We++){const bt=Ie[We].camera;if(bt){let St=g[bt];St||(St=new Lm,g[bt]=St);const Ze=d.getCameraImage(bt);St.sourceTexture=Ze}}}}for(let Ie=0;Ie<A.length;Ie++){const ze=R[Ie],Se=A[Ie];ze!==null&&Se!==void 0&&Se.update(ze,ye,l||o)}fe&&fe(re,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),p=null}const $e=new zm;$e.setAnimationLoop(Ne),this.setAnimationLoop=function(re){fe=re},this.dispose=function(){}}}const UE=new Ft,Jm=new Qe;Jm.set(-1,0,0,0,1,0,0,0,1);function FE(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,km(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,b,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,b,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===qn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===qn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const b=e.get(g),S=b.envMap,y=b.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(UE.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,b,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function OE(n,e,t,i){let r={},s={};function o(b,S){const y=S.program;i.uniformBlockBinding(b,y,r[b.id])}function a(b,S){let y=r[b.id];y===void 0&&(p(b),y=c(b),r[b.id]=y,b.addEventListener("dispose",m));const A=S.program;i.updateUBOMapping(b,A);const R=e.render.frame;s[b.id]!==R&&(l(b),s[b.id]=R)}function c(b){const S=n.createBuffer(),y=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(b){const S=r[b.id],y=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let R=0,x=y.length;R<x;R++){const E=y[R];if(Array.isArray(E))for(let P=0,L=E.length;P<L;P++)u(E[P],R,P,A);else u(E,R,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,S,y,A){if(f(b,S,y,A)===!0){const R=b.__offset,x=b.value;if(Array.isArray(x)){let E=0;for(let P=0;P<x.length;P++){const L=x[P],F=v(L,!0);d(L,b.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}function d(b,S,y){typeof b=="number"||typeof b=="boolean"?S[y]=b:b.isMatrix3?(S[y]=b.elements[0],S[y+1]=b.elements[1],S[y+2]=b.elements[2],S[y+3]=0,S[y+4]=b.elements[3],S[y+5]=b.elements[4],S[y+6]=b.elements[5],S[y+7]=0,S[y+8]=b.elements[6],S[y+9]=b.elements[7],S[y+10]=b.elements[8],S[y+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-y),y):b.toArray(S,y)}function f(b,S,y,A){const R=b.value,x=S+"_"+y;if(Array.isArray(R)){A[x]===void 0&&(A[x]=[]);const E=A[x];let P=!1;for(let L=0;L<R.length;L++)h(R[L],E,L)===!0&&(P=!0);return P}return h(R,A,x)}function h(b,S,y){if(S[y]===void 0)return typeof b=="number"||typeof b=="boolean"?S[y]=b:ArrayBuffer.isView(b)?S[y]=b.slice():S[y]=b.clone(),!0;{const A=S[y];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function p(b){const S=b.uniforms;let y=0;const A=16;for(let x=0,E=S.length;x<E;x++){const P=Array.isArray(S[x])?S[x]:[S[x]];for(let L=0,F=P.length;L<F;L++){const H=P[L],j=Array.isArray(H.value)?H.value:[H.value],U=Array.isArray(S[x])||Array.isArray(H.value);let K=y;for(let W=0,ne=j.length;W<ne;W++){const J=j[W],ce=v(J,U),fe=y%A,Ne=fe%ce.boundary,$e=fe+Ne;y+=Ne,$e!==0&&A-$e<ce.storage&&(y+=A-$e),W===0&&(K=y),y+=ce.storage}const k=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new k((y-K)/Float32Array.BYTES_PER_ELEMENT),H.__offset=K}}const R=y%A;return R>0&&(y+=A-R),b.__size=y,b.__cache={},this}function v(b,S){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){const S=b.target;S.removeEventListener("dispose",m),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(const b in r)n.deleteBuffer(r[b]);r={},s={}}return{bind:o,update:a,dispose:g}}const BE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bi=null;function zE(){return bi===null&&(bi=new vM(BE,16,16,jr,Ui),bi.name="DFG_LUT",bi.minFilter=Wn,bi.magFilter=Wn,bi.wrapS=Ki,bi.wrapT=Ki,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class Zm{constructor(e={}){const{canvas:t=L_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=jn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const v=h,m=new Set([lf,cf,af]),g=new Set([jn,ki,sa,Js,sf,of]),b=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let A=null,R=null;const x=[],E=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let F=!1,H=null,j=null,U=null,K=null;this._outputColorSpace=On;let k=0,W=0,ne=null,J=-1,ce=null;const fe=new nn,Ne=new nn;let $e=null;const re=new lt(0);let ye=0,Ie=t.width,ze=t.height,Se=1,Ve=null,Bt=null;const We=new nn(0,0,Ie,ze),bt=new nn(0,0,Ie,ze);let St=!1;const Ze=new ca,Kt=new gf;let Gt=!1,fn=!1;const Dt=new Ft,Un=new N,qt=new nn,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pn=!1;function mn(){return ne===null?Se:1}let z=i;function an(T,O){return t.getContext(T,O)}let wt,Et,ge,zt,Oe,Ge,C,w,V,he,se,pe,ve,te,ie,me,_,G,B,ee,oe,de,Me;try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nf}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){const O="webgl2";if(z=an(O,T),z===null)throw an(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(T){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),At("WebGLRenderer: "+T.message),T}function Pe(){wt=new VS(z),wt.init(),oe=new PE(z,wt),Et=new DS(z,wt,e,oe),ge=new CE(z,wt),Et.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),j=z.createFramebuffer(),U=z.createFramebuffer(),K=z.createFramebuffer(),zt=new $S(z),Oe=new mE,Ge=new IE(z,wt,ge,Oe,Et,oe,zt),C=new GS(L),w=new KM(z),de=new PS(z,w),V=new qS(z,w,zt,de),he=new KS(z,V,w,de,zt),G=new YS(z,Et,Ge),ie=new NS(Oe),se=new pE(L,C,wt,Et,de,ie),pe=new FE(L,Oe),ve=new vE,te=new SE(wt),_=new IS(L,C,ge,he,p,c),me=new RE(L,he,Et),Me=new OE(z,zt,Et,ge),B=new LS(z,wt,zt),ee=new XS(z,wt,zt),zt.programs=se.programs,L.capabilities=Et,L.extensions=wt,L.properties=Oe,L.renderLists=ve,L.shadowMap=me,L.state=ge,L.info=zt}v!==jn&&(P=new ZS(v,t.width,t.height,a,r,s));const ae=new kE(L,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(T){T!==void 0&&(Se=T,this.setSize(Ie,ze,!1))},this.getSize=function(T){return T.set(Ie,ze)},this.setSize=function(T,O,Q=!0){if(ae.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=T,ze=O,t.width=Math.floor(T*Se),t.height=Math.floor(O*Se),Q===!0&&(t.style.width=T+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Ie*Se,ze*Se).floor()},this.setDrawingBufferSize=function(T,O,Q){Ie=T,ze=O,Se=Q,t.width=Math.floor(T*Q),t.height=Math.floor(O*Q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===jn){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(fe)},this.getViewport=function(T){return T.copy(We)},this.setViewport=function(T,O,Q,q){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,O,Q,q),ge.viewport(fe.copy(We).multiplyScalar(mn()).round())},this.getScissor=function(T){return T.copy(bt)},this.setScissor=function(T,O,Q,q){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,O,Q,q),ge.scissor(Ne.copy(bt).multiplyScalar(mn()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(T){ge.setScissorTest(St=T)},this.setOpaqueSort=function(T){Ve=T},this.setTransparentSort=function(T){Bt=T},this.getClearColor=function(T){return T.copy(_.getClearColor())},this.setClearColor=function(){_.setClearColor(...arguments)},this.getClearAlpha=function(){return _.getClearAlpha()},this.setClearAlpha=function(){_.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Q=!0){let q=0;if(T){let X=!1;if(ne!==null){const _e=ne.texture.format;X=m.has(_e)}if(X){const _e=ne.texture.type,Re=g.has(_e),xe=_.getClearColor(),Ee=_.getClearAlpha(),ke=xe.r,Ye=xe.g,ot=xe.b;Re?(b[0]=ke,b[1]=Ye,b[2]=ot,b[3]=Ee,z.clearBufferuiv(z.COLOR,0,b)):(S[0]=ke,S[1]=Ye,S[2]=ot,S[3]=Ee,z.clearBufferiv(z.COLOR,0,S))}else q|=z.COLOR_BUFFER_BIT}O&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),_.dispose(),ve.dispose(),te.dispose(),Ge.dispose(),Oe.dispose(),C.dispose(),he.dispose(),V.dispose(),de.dispose(),Me.dispose(),se.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Sa),ae.removeEventListener("sessionend",wa),ri.stop()};function Ce(T){T.preventDefault(),xh("WebGLRenderer: Context Lost."),F=!0}function qe(){xh("WebGLRenderer: Context Restored."),F=!1;const T=zt.autoReset,O=me.enabled,Q=me.autoUpdate,q=me.needsUpdate,X=me.type;Pe(),zt.autoReset=T,me.enabled=O,me.autoUpdate=Q,me.needsUpdate=q,me.type=X}function we(T){At("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Tt(T){const O=T.target;O.removeEventListener("dispose",Tt),Zt(O)}function Zt(T){ii(T),Oe.remove(T)}function ii(T){const O=Oe.get(T).programs;O!==void 0&&(O.forEach(function(Q){se.releaseProgram(Q)}),T.isShaderMaterial&&se.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Q,q,X,_e){O===null&&(O=hn);const Re=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=fs(T,O,Q,q,X);ge.setMaterial(q,Re);let Ee=Q.index,ke=1;if(q.wireframe===!0){if(Ee=V.getWireframeAttribute(Q),Ee===void 0)return;ke=2}const Ye=Q.drawRange,ot=Q.attributes.position;let Le=Ye.start*ke,tt=(Ye.start+Ye.count)*ke;_e!==null&&(Le=Math.max(Le,_e.start*ke),tt=Math.min(tt,(_e.start+_e.count)*ke)),Ee!==null?(Le=Math.max(Le,0),tt=Math.min(tt,Ee.count)):ot!=null&&(Le=Math.max(Le,0),tt=Math.min(tt,ot.count));const Xt=tt-Le;if(Xt<0||Xt===1/0)return;de.setup(X,q,xe,Q,Ee);let Rt,Ct=B;if(Ee!==null&&(Rt=w.get(Ee),Ct=ee,Ct.setIndex(Rt)),X.isMesh)q.wireframe===!0?(ge.setLineWidth(q.wireframeLinewidth*mn()),Ct.setMode(z.LINES)):Ct.setMode(z.TRIANGLES);else if(X.isLine){let gn=q.linewidth;gn===void 0&&(gn=1),ge.setLineWidth(gn*mn()),X.isLineSegments?Ct.setMode(z.LINES):X.isLineLoop?Ct.setMode(z.LINE_LOOP):Ct.setMode(z.LINE_STRIP)}else X.isPoints?Ct.setMode(z.POINTS):X.isSprite&&Ct.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const gn=X._multiDrawStarts,De=X._multiDrawCounts,$t=X._multiDrawCount,gt=Ee?w.get(Ee).bytesPerElement:1,_i=Oe.get(q).currentProgram.getUniforms();for(let vn=0;vn<$t;vn++)_i.setValue(z,"_gl_DrawID",vn),Ct.render(gn[vn]/gt,De[vn])}else if(X.isInstancedMesh)Ct.renderInstances(Le,Xt,X.count);else if(Q.isInstancedBufferGeometry){const gn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,De=Math.min(Q.instanceCount,gn);Ct.renderInstances(Le,Xt,De)}else Ct.render(Le,Xt)};function ba(T,O,Q,q){H!==null&&T.isNodeMaterial&&H.setObject(q,T),Gt===!0&&ie.setState(T,Q,!1),T.transparent===!0&&T.side===kt&&T.forceSinglePass===!1?(T.side=qn,T.needsUpdate=!0,rr(T,O,q),T.side=wr,T.needsUpdate=!0,rr(T,O,q),T.side=kt):rr(T,O,q)}this.compile=function(T,O,Q=null){Q===null&&(Q=T),H!==null&&H.renderStart(T,O,Q),R=te.get(Q),R.init(O),E.push(R),Q.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(R.pushLight(X),X.castShadow&&R.pushShadow(X))}),T!==Q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(R.pushLight(X),X.castShadow&&R.pushShadow(X))}),R.setupLights(),H!==null&&H.updateLights(R.state.lightsArray),fn=this.localClippingEnabled,Gt=ie.init(this.clippingPlanes,fn),Gt===!0&&ie.setGlobalState(this.clippingPlanes,O),H!==null&&me.render(R.state.shadowsArray,Q,O);const q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const _e=X.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){const xe=_e[Re];ba(xe,Q,O,X),q.add(xe)}else ba(_e,Q,O,X),q.add(_e)}),R=E.pop(),H!==null&&H.renderEnd(),q},this.compileAsync=function(T,O,Q=null){const q=this.compile(T,O,Q);return new Promise(X=>{function _e(){if(q.forEach(function(Re){const Ee=Oe.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&q.delete(Re)}),q.size===0){X(T);return}setTimeout(_e,10)}wt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Dr=null;function ho(T){Dr&&Dr(T)}function Sa(){ri.stop()}function wa(){ri.start()}const ri=new zm;ri.setAnimationLoop(ho),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(T){Dr=T,ae.setAnimationLoop(T),T===null?ri.stop():ri.start()},ae.addEventListener("sessionstart",Sa),ae.addEventListener("sessionend",wa),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(T,O);const Q=ae.enabled===!0&&ae.isPresenting===!0,q=P!==null&&(ne===null||Q)&&P.begin(L,ne);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,O,ne),R=te.get(T,E.length),R.init(O),R.state.textureUnits=Ge.getTextureUnits(),E.push(R),Dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Kt.setFromArrayCamera(O):Ze.setFromProjectionMatrix(Dt,vi,O.reversedDepth),fn=this.localClippingEnabled,Gt=ie.init(this.clippingPlanes,fn),A=ve.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Re=L.xr.getDepthSensingMesh();Re!==null&&Nr(Re,O,-1/0,L.sortObjects)}Nr(T,O,0,L.sortObjects),A.finish(),H!==null&&H.updateLights(R.state.lightsArray),L.sortObjects===!0&&A.sort(Ve,Bt),pn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,pn&&_.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&ie.beginShadows();const X=R.state.shadowsArray;if(me.render(X,T,O),Gt===!0&&ie.endShadows(),(q&&P.hasRenderPass())===!1){const Re=A.opaque,xe=A.transmissive;if(R.setupLights(),O.isArrayCamera){const Ee=O.cameras;if(xe.length>0)for(let ke=0,Ye=Ee.length;ke<Ye;ke++){const ot=Ee[ke];mo(Re,xe,T,ot)}pn&&_.render(T);for(let ke=0,Ye=Ee.length;ke<Ye;ke++){const ot=Ee[ke];po(A,T,ot,ot.viewport)}}else xe.length>0&&mo(Re,xe,T,O),pn&&_.render(T),po(A,T,O)}ne!==null&&W===0&&(Ge.updateMultisampleRenderTarget(ne),Ge.updateRenderTargetMipmap(ne)),q&&P.end(L),T.isScene===!0&&T.onAfterRender(L,T,O),de.resetDefaultState(),J=-1,ce=null,E.pop(),E.length>0?(R=E[E.length-1],Ge.setTextureUnits(R.state.textureUnits),Gt===!0&&ie.setGlobalState(L.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,H!==null&&H.renderEnd()};function Nr(T,O,Q,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){const Re=O.isArrayCamera?Kt:Ze;if(!T.frustumCulled||T.intersectsFrustum(Re)){q&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Dt);const xe=he.update(T),Ee=T.material;Ee.visible&&A.push(T,xe,Ee,Q,qt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const Re=O.isArrayCamera?Kt:Ze;if(!T.frustumCulled||T.intersectsFrustum(Re)){const xe=he.update(T),Ee=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),qt.copy(xe.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ee)){const ke=xe.groups;for(let Ye=0,ot=ke.length;Ye<ot;Ye++){const Le=ke[Ye],tt=Ee[Le.materialIndex];tt&&tt.visible&&A.push(T,xe,tt,Q,qt.z,Le,O)}}else Ee.visible&&A.push(T,xe,Ee,Q,qt.z,null,O)}}}const _e=T.children;for(let Re=0,xe=_e.length;Re<xe;Re++)Nr(_e[Re],O,Q,q)}function po(T,O,Q,q){const{opaque:X,transmissive:_e,transparent:Re}=T;R.setupLightsView(Q),Gt===!0&&ie.setGlobalState(L.clippingPlanes,Q),q&&ge.viewport(fe.copy(q)),X.length>0&&ir(X,O,Q),_e.length>0&&ir(_e,O,Q),Re.length>0&&ir(Re,O,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function mo(T,O,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[q.id]===void 0){const Le=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[q.id]=new Di(1,1,{generateMipmaps:!0,type:Le?Ui:jn,minFilter:vr,samples:Math.max(4,Et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const _e=R.state.transmissionRenderTarget[q.id],Re=q.viewport||fe;_e.setSize(Re.z*L.transmissionResolutionScale,Re.w*L.transmissionResolutionScale);const xe=L.getRenderTarget(),Ee=L.getActiveCubeFace(),ke=L.getActiveMipmapLevel();L.setRenderTarget(_e),L.getClearColor(re),ye=L.getClearAlpha(),ye<1&&L.setClearColor(16777215,.5),L.clear(),pn&&_.render(Q);const Ye=L.toneMapping;L.toneMapping=Ji;const ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),R.setupLightsView(q),Gt===!0&&ie.setGlobalState(L.clippingPlanes,q),ir(T,Q,q),Ge.updateMultisampleRenderTarget(_e),Ge.updateRenderTargetMipmap(_e),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let tt=0,Xt=O.length;tt<Xt;tt++){const Rt=O[tt],{object:Ct,geometry:gn,material:De,group:$t}=Rt;if(De.side===kt&&Ct.layers.test(q.layers)){const gt=De.side;De.side=qn,De.needsUpdate=!0,go(Ct,Q,q,gn,De,$t),De.side=gt,De.needsUpdate=!0,Le=!0}}Le===!0&&(Ge.updateMultisampleRenderTarget(_e),Ge.updateRenderTargetMipmap(_e))}L.setRenderTarget(xe,Ee,ke),L.setClearColor(re,ye),ot!==void 0&&(q.viewport=ot),L.toneMapping=Ye}function ir(T,O,Q){const q=O.isScene===!0?O.overrideMaterial:null;for(let X=0,_e=T.length;X<_e;X++){const Re=T[X],{object:xe,geometry:Ee,group:ke}=Re;let Ye=Re.material;Ye.allowOverride===!0&&q!==null&&(Ye=q),xe.layers.test(Q.layers)&&go(xe,O,Q,Ee,Ye,ke)}}function go(T,O,Q,q,X,_e){H!==null&&X.isNodeMaterial&&H.setObject(T,X),T.onBeforeRender(L,O,Q,q,X,_e),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(L,O,Q,q,T,_e),X.transparent===!0&&X.side===kt&&X.forceSinglePass===!1?(X.side=qn,X.needsUpdate=!0,L.renderBufferDirect(Q,O,q,X,T,_e),X.side=wr,X.needsUpdate=!0,L.renderBufferDirect(Q,O,q,X,T,_e),X.side=kt):L.renderBufferDirect(Q,O,q,X,T,_e),T.onAfterRender(L,O,Q,q,X,_e)}function vo(T){let O=0;for(const Q of T)Q.texture!==null&&O++;return O}function rr(T,O,Q){O.isScene!==!0&&(O=hn);const q=Oe.get(T),X=R.state.lights,_e=R.state.shadowsArray,Re=X.state.version,xe=se.getParameters(T,X.state,_e,O,Q,R.state.lightProbeGridArray),Ee=se.getProgramCacheKey(xe);let ke=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=C.get(T.envMap||q.environment,Ye),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",Tt),ke=new Map,q.programs=ke,q.programVariants=new Map);let ot=ke.get(Ee);if(ot!==void 0){if(q.currentProgram===ot&&q.lightsStateVersion===Re)return ds(T,xe),ot}else xe.uniforms=se.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,Q,xe),T.onBeforeCompile(xe,L),ot=se.acquireProgram(xe,Ee),ke.set(Ee,ot),q.uniforms=xe.uniforms;const Le=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=ie.uniform),ds(T,xe),q.needsLights=Ta(T),q.lightsStateVersion=Re,q.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.lightProbe.value=X.state.probe,Le.sunLights.value=X.state.sun,Le.sunLightShadows.value=X.state.sunShadow,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.sunShadowMatrix.value=X.state.sunShadowMatrix,Le.sunShadowCascade.value=X.state.sunShadowCascade,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=vo(R.state.lightProbeGridArray),q.currentProgram=ot,q.uniformsList=null,ot}function Ea(T,O,Q,q,X){const _e=Oe.get(T),Re=_e.currentProgram.id+","+q+","+X;let xe=_e.programVariants.get(Re);return xe===void 0?(xe=rr(T,O,Q),_e.programVariants.set(Re,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=q,_e.toneMapping=X),xe}function xo(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=fc.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function ds(T,O){const Q=Oe.get(T);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function fs(T,O,Q,q,X){O.isScene!==!0&&(O=hn),Ge.resetTextureUnits();const _e=O.fog,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,xe=ne===null?L.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:xt.workingColorSpace,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,ke=C.get(q.envMap||Re,Ee),Ye=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ot=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!Q.morphAttributes.position,tt=!!Q.morphAttributes.normal,Xt=!!Q.morphAttributes.color;let Rt=Ji;q.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Rt=L.toneMapping);const Ct=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gn=Ct!==void 0?Ct.length:0,De=Oe.get(q),$t=R.state.lights;if(Gt===!0&&(fn===!0||T!==ce)){const Ht=T===ce&&q.id===J;ie.setState(q,T,Ht)}let gt=!1,_i=!1;q.version===De.__version?De.needsLights&&De.lightsStateVersion!==$t.state.version||X.isBatchedMesh&&De.batching===!1||!X.isBatchedMesh&&De.batching===!0||X.isBatchedMesh&&De.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&De.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&De.instancing===!1||!X.isInstancedMesh&&De.instancing===!0||X.isSkinnedMesh&&De.skinning===!1||!X.isSkinnedMesh&&De.skinning===!0||X.isInstancedMesh&&De.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&De.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&De.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&De.instancingMorph===!1&&X.morphTexture!==null||De.envMap!==ke||q.fog===!0&&De.fog!==_e||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ie.numPlanes||De.numIntersection!==ie.numIntersection)||De.vertexAlphas!==Ye||De.vertexTangents!==ot||De.morphTargets!==Le||De.morphNormals!==tt||De.morphColors!==Xt||De.morphTargetsCount!==gn||De.numLightProbeGrids!==vo(R.state.lightProbeGridArray)?gt=!0:(De.outputColorSpace!==xe||De.toneMapping!==Rt)&&(_i=!0):(gt=!0,De.__version=q.version);let vn=De.currentProgram;(gt===!0||_i===!0)&&(vn=_i===!0?Ea(q,O,X,xe,Rt):rr(q,O,X),H&&q.isNodeMaterial&&H.onUpdateProgram(q,vn,De));let kr=!1,Yn=!1,Mi=!1;const ht=vn.getUniforms(),Qt=De.uniforms;if(ge.useProgram(vn.program)&&(kr=!0,Yn=!0,Mi=!0),q.id!==J&&(J=q.id,Yn=!0),kr||ce!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ht.setValue(z,"projectionMatrix",T.projectionMatrix),ht.setValue(z,"viewMatrix",T.matrixWorldInverse);const jt=ht.map.cameraPosition;jt!==void 0&&jt.setValue(z,Un.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ht.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),ce!==T&&(ce=T,Yn=!0,Mi=!0)}if(De.needsLights&&($t.state.sunShadowMap.length>0&&ht.setValue(z,"sunShadowMap",$t.state.sunShadowMap,Ge),$t.state.directionalShadowMap.length>0&&ht.setValue(z,"directionalShadowMap",$t.state.directionalShadowMap,Ge),$t.state.spotShadowMap.length>0&&ht.setValue(z,"spotShadowMap",$t.state.spotShadowMap,Ge),$t.state.pointShadowMap.length>0&&ht.setValue(z,"pointShadowMap",$t.state.pointShadowMap,Ge)),X.isSkinnedMesh){ht.setOptional(z,X,"bindMatrix"),ht.setOptional(z,X,"bindMatrixInverse");const Ht=X.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),ht.setValue(z,"boneTexture",Ht.boneTexture,Ge))}X.isBatchedMesh&&(ht.setOptional(z,X,"batchingTexture"),ht.setValue(z,"batchingTexture",X._matricesTexture,Ge),ht.setOptional(z,X,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",X._indirectTexture,Ge),ht.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",X._colorsTexture,Ge));const Hn=Q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&G.update(X,Q,vn),(Yn||De.receiveShadow!==X.receiveShadow)&&(De.receiveShadow=X.receiveShadow,ht.setValue(z,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Qt.envMapIntensity.value=O.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=zE()),Yn){if(ht.setValue(z,"toneMappingExposure",L.toneMappingExposure),De.needsLights&&_o(Qt,Mi),_e&&q.fog===!0&&pe.refreshFogUniforms(Qt,_e),pe.refreshMaterialUniforms(Qt,q,Se,ze,R.state.transmissionRenderTarget[T.id]),De.needsLights&&De.numLightProbeGrids>0){const Ht=y;let jt=0;for(const si of R.state.lightProbeGridArray)si.texture!==null&&(Ht.textures[jt]=si.texture,Ht.min[jt]=si.boundingBox.min,Ht.max[jt]=si.boundingBox.max,Ht.resolution[jt]=si.resolution,jt++);for(const si in Ht)Ht[si].length=jt;Qt.probesSH.value=Ht.textures,Qt.probesMin.value=Ht.min,Qt.probesMax.value=Ht.max,Qt.probesResolution.value=Ht.resolution}fc.upload(z,xo(De),Qt,Ge)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fc.upload(z,xo(De),Qt,Ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ht.setValue(z,"center",X.center),ht.setValue(z,"modelViewMatrix",X.modelViewMatrix),ht.setValue(z,"normalMatrix",X.normalMatrix),ht.setValue(z,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){const Ht=q.uniformsGroups;for(let jt=0,si=Ht.length;jt<si;jt++){const Ur=Ht[jt];Me.update(Ur,vn),Me.bind(Ur,vn)}}return vn}function _o(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ta(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(T,O,Q){const q=Oe.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Oe.get(T.texture).__webglTexture=O,Oe.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const Q=Oe.get(T);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Q=0){ne=T,k=O,W=Q;let q=null,X=!1,_e=!1;if(T){const xe=Oe.get(T);if(xe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,xe.__webglFramebuffer),fe.copy(T.viewport),Ne.copy(T.scissor),$e=T.scissorTest,ge.viewport(fe),ge.scissor(Ne),ge.setScissorTest($e),J=-1;return}else if(xe.__webglFramebuffer===void 0)Ge.setupRenderTarget(T);else if(xe.__hasExternalTextures)Ge.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ye=T.depthTexture;if(xe.__boundDepthTexture!==Ye){if(Ye!==null&&Oe.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(T)}}const Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);const ke=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?q=ke[O][Q]:q=ke[O],X=!0):T.samples>0&&Ge.useMultisampledRTT(T)===!1?q=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?q=ke[Q]:q=ke,fe.copy(T.viewport),Ne.copy(T.scissor),$e=T.scissorTest}else fe.copy(We).multiplyScalar(Se).floor(),Ne.copy(bt).multiplyScalar(Se).floor(),$e=St;if(Q!==0&&(q=j),ge.bindFramebuffer(z.FRAMEBUFFER,q)&&ge.drawBuffers(T,q),ge.viewport(fe),ge.scissor(Ne),ge.setScissorTest($e),X){const xe=Oe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,Q)}else if(_e){const xe=O;for(let Ee=0;Ee<T.textures.length;Ee++){const ke=Oe.get(T.textures[Ee]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ee,ke.__webglTexture,Q,xe)}}else if(T!==null&&Q!==0){const xe=Oe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,Q)}J=-1};function Mo(T){const O=Oe.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Et.textureFormatReadable(T.format),O.__typeReadable=Et.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Q,q,X,_e,Re,xe=0){if(!(T&&T.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ge.bindFramebuffer(z.FRAMEBUFFER,Ee);try{const ke=T.textures[xe],Ye=ke.format,ot=ke.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);const Le=Mo(ke);if(Le.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&Q>=0&&Q<=T.height-X&&z.readPixels(O,Q,q,X,oe.convert(Ye),oe.convert(ot),_e)}finally{const ke=ne!==null?Oe.get(ne).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,O,Q,q,X,_e,Re,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(O>=0&&O<=T.width-q&&Q>=0&&Q<=T.height-X){ge.bindFramebuffer(z.FRAMEBUFFER,Ee);const ke=T.textures[xe],Ye=ke.format,ot=ke.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);const Le=Mo(ke);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.bufferData(z.PIXEL_PACK_BUFFER,_e.byteLength,z.STREAM_READ),z.readPixels(O,Q,q,X,oe.convert(Ye),oe.convert(ot),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Xt=ne!==null?Oe.get(ne).__webglFramebuffer:null;ge.bindFramebuffer(z.FRAMEBUFFER,Xt);const Rt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await D_(z,Rt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_e),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(tt),z.deleteSync(Rt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Q=0){const q=Math.pow(2,-Q),X=Math.floor(T.image.width*q),_e=Math.floor(T.image.height*q),Re=O!==null?O.x:0,xe=O!==null?O.y:0;Ge.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Re,xe,X,_e),ge.unbindTexture()},this.copyTextureToTexture=function(T,O,Q=null,q=null,X=0,_e=0){let Re,xe,Ee,ke,Ye,ot,Le,tt,Xt;const Rt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(Q!==null)Re=Q.max.x-Q.min.x,xe=Q.max.y-Q.min.y,Ee=Q.isBox3?Q.max.z-Q.min.z:1,ke=Q.min.x,Ye=Q.min.y,ot=Q.isBox3?Q.min.z:0;else{const ht=Math.pow(2,-X);Re=Math.floor(Rt.width*ht),xe=Math.floor(Rt.height*ht),T.isDataArrayTexture?Ee=Rt.depth:T.isData3DTexture?Ee=Math.floor(Rt.depth*ht):Ee=1,ke=0,Ye=0,ot=0}q!==null?(Le=q.x,tt=q.y,Xt=q.z):(Le=0,tt=0,Xt=0);const Ct=oe.convert(O.format),gn=oe.convert(O.type);let De;O.isData3DTexture?(Ge.setTexture3D(O,0),De=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ge.setTexture2DArray(O,0),De=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(O,0),De=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);const $t=ge.getParameter(z.UNPACK_ROW_LENGTH),gt=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),_i=ge.getParameter(z.UNPACK_SKIP_PIXELS),vn=ge.getParameter(z.UNPACK_SKIP_ROWS),kr=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,Rt.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,ke),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,ot);const Yn=T.isDataArrayTexture||T.isData3DTexture,Mi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const ht=Oe.get(T),Qt=Oe.get(O),Hn=Oe.get(ht.__renderTarget),Ht=Oe.get(Qt.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let jt=0;jt<Ee;jt++)Yn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,X,ot+jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(O).__webglTexture,_e,Xt+jt)),z.blitFramebuffer(ke,Ye,ke+Re,Ye+xe,Le,tt,Le+Re,tt+xe,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Oe.has(T)){const ht=Oe.get(T),Qt=Oe.get(O);ge.bindFramebuffer(z.READ_FRAMEBUFFER,U),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,K);for(let Hn=0;Hn<Ee;Hn++)Yn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,X,ot+Hn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,X),Mi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qt.__webglTexture,_e,Xt+Hn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qt.__webglTexture,_e),X!==0?z.blitFramebuffer(ke,Ye,ke+Re,Ye+xe,Le,tt,Le+Re,tt+xe,z.COLOR_BUFFER_BIT,z.NEAREST):Mi?z.copyTexSubImage3D(De,_e,Le,tt,Xt+Hn,ke,Ye,Re,xe):z.copyTexSubImage2D(De,_e,Le,tt,ke,Ye,Re,xe);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Mi?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(De,_e,Le,tt,Xt,Re,xe,Ee,Ct,gn,Rt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(De,_e,Le,tt,Xt,Re,xe,Ee,Ct,Rt.data):z.texSubImage3D(De,_e,Le,tt,Xt,Re,xe,Ee,Ct,gn,Rt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_e,Le,tt,Re,xe,Ct,gn,Rt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_e,Le,tt,Rt.width,Rt.height,Ct,Rt.data):z.texSubImage2D(z.TEXTURE_2D,_e,Le,tt,Re,xe,Ct,gn,Rt);ge.pixelStorei(z.UNPACK_ROW_LENGTH,$t),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,_i),ge.pixelStorei(z.UNPACK_SKIP_ROWS,vn),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,kr),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(De),ge.unbindTexture()},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&Ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ge.setTextureCube(T,0):T.isData3DTexture?Ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ge.setTexture2DArray(T,0):Ge.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){k=0,W=0,ne=null,ge.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const rt=mt,xp=new Map,_p=new Map;function xi(n,e){let t=xp.get(n);return t||(t=e(),xp.set(n,t)),t}function $(n,e,t){return xi(`box:${n}:${e}:${t}`,()=>new us(n,e,t))}function le(n,e,t,i=8){return xi(`cyl:${n}:${e}:${t}:${i}`,()=>new Rr(n,e,t,i))}function ai(n,e){return xi(`hex:${n}:${e}`,()=>new Rr(n,n*1.04,e,6,1))}function _t(n,e=10,t=8){return xi(`sph:${n}:${e}:${t}`,()=>new ua(n,e,t))}function ti(n,e,t=7){return xi(`cone:${n}:${e}:${t}`,()=>new Qs(n,e,t))}function He(n,e,t=8,i=16){return xi(`tor:${n}:${e}:${t}:${i}`,()=>new sl(n,e,t,i))}function Lt(n){return xi(`oct:${n}`,()=>new rl(n,0))}function Cr(n){return xi(`ico:${n}`,()=>new _f(n,0))}function Ir(n){return xi(`tet:${n}`,()=>new Mf(n,0))}function un(n){return xi(`dod:${n}`,()=>new vf(n,0))}function D(n,e={}){const t=e.opacity,i=t!==void 0&&t<1,r=new ni({color:n,metalness:e.metal??.42,roughness:e.rough??.4,emissive:e.emissive??0,emissiveIntensity:e.eInt??(e.emissive?.55:0),transparent:i,opacity:t??1,side:e.side??wr,depthWrite:i?(t??1)>.55:!0});return r.userData.baseColor=n,r.userData.baseEmissive=e.emissive??0,r.userData.baseEmissiveIntensity=r.emissiveIntensity,r.userData.baseOpacity=t??1,r}function M(n,e,t=0,i=0,r=0,s=!0){const o=new je(n,e);return o.position.set(t,i,r),o.castShadow=s,o.receiveShadow=s,o}function Pn(n,e){return n.add(e),e}function Ot(n,e){const t=new on;t.name="anchor",t.position.set(0,e,0),n.add(t)}function nt(n,e,t){n.name="spin",n.userData.spinAxis=e,n.userData.spinSpeed=t}const Qm=new cs().setFromAxisAngle(new N(1,0,0),Math.PI/2),HE=new N(0,1,0);function Gn(n,e,t){n.name=e,n.userData.flatRing=!0,n.userData.spinAxis="y",n.userData.spinSpeed=t,n.quaternion.copy(Qm)}function Wr(n,e,t,i,r,s,o,a){const c=i-n,l=r-e,u=s-t,d=Math.max(.001,Math.hypot(c,l,u)),f=M($(o,d,o),a,(n+i)/2,(e+r)/2,(t+s)/2);return f.quaternion.setFromUnitVectors(new N(0,1,0),new N(c/d,l/d,u/d)),f}function Yl(n,e,t){const i=Math.PI/180*(60*n-30);return new N(e*Math.cos(i),t,e*Math.sin(i))}function Uc(n,e,t,i,r){const s=new N().subVectors(i,t),o=new N().subVectors(r,t),a=new N().crossVectors(s,o).normalize();n.push(t.x,t.y,t.z,i.x,i.y,i.z,r.x,r.y,r.z),e.push(a.x,a.y,a.z,a.x,a.y,a.z,a.x,a.y,a.z)}function Mp(n,e,t,i,r,s){Uc(n,e,t,i,r),Uc(n,e,t,r,s)}function WE(){const n=[],e=[],s=.33999999999999997,o=.5,a=1-.16,c=[],l=[],u=[];for(let p=0;p<6;p++)c.push(Yl(p,1,-.5)),l.push(Yl(p,1,s)),u.push(Yl(p,a,o));const d=new N(0,-.5,0),f=new N(0,o,0);for(let p=0;p<6;p++){const v=(p+1)%6;Uc(n,e,d,c[v],c[p]),Mp(n,e,c[p],c[v],l[v],l[p]),Mp(n,e,l[p],l[v],u[v],u[p]),Uc(n,e,f,u[p],u[v])}const h=new Jt;return h.setAttribute("position",new Mt(n,3)),h.setAttribute("normal",new Mt(e,3)),h.computeBoundingSphere(),h}function GE(){return xi("hexPrismUnit",WE)}const yp=new Map;function od(n,e,t){const i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)}function bp(n,e){const t=document.createElement("canvas");t.width=64,t.height=64;const i=t.getContext("2d",{willReadFrequently:!0});if(!i)return t;const r=n==="stream"?e?"#6a6a6a":"#2f86a8":n==="desert"?e?"#c8b48a":"#d7a24c":n==="highland"?e?"#8a8070":"#b08458":n==="ridge"?e?"#9a9084":"#7a7066":n==="hq"?e?"#6a7388":"#2c4268":e?"#7d8a62":"#3f8f58";i.fillStyle=r,i.fillRect(0,0,64,64);for(let s=0;s<64;s++)for(let o=0;o<64;o++){const a=od(o,s,n.length+(e?9:3)),c=n==="highland"||n==="ridge"?Math.sin(s*.55+a*2)*18:0,l=Math.floor((a-.5)*(e?70:46)+c),u=i.getImageData(o,s,1,1);u.data[0]=Math.max(0,Math.min(255,(u.data[0]??0)+l)),u.data[1]=Math.max(0,Math.min(255,(u.data[1]??0)+l)),u.data[2]=Math.max(0,Math.min(255,(u.data[2]??0)+Math.floor(l*.7))),i.putImageData(u,o,s)}if(!e&&(n==="plains"||n==="highland")){i.fillStyle="rgba(20, 48, 24, 0.18)";for(let s=0;s<18;s++)i.fillRect(s*17%64,s*29%64,2,3)}if(!e&&n==="desert"){i.strokeStyle="rgba(255, 236, 190, 0.28)";for(let s=0;s<5;s++)i.beginPath(),i.moveTo(0,8+s*12),i.bezierCurveTo(20,4+s*12,40,14+s*12,64,8+s*12),i.stroke()}return t}function ad(n){const e=yp.get(n);if(e)return e;const t=new Bh(bp(n,!1)),i=new Bh(bp(n,!0));for(const s of[t,i])s.wrapS=ra,s.wrapT=ra,s.repeat.set(2.4,2.4),s.needsUpdate=!0;t.colorSpace=On;const r={map:t,rough:i};return yp.set(n,r),r}function VE(n){const e=_p.get(n);if(e)return e;let t;switch(n){case"stream":t=D(3820114,{metal:.16,rough:.62,emissive:1192e3,eInt:.12});break;case"desert":t=D(13935178,{metal:.08,rough:.72,emissive:8014352,eInt:.1});break;case"highland":t=D(9070664,{metal:.08,rough:.78,emissive:3811352,eInt:.08});break;case"ridge":t=D(5130306,{metal:.12,rough:.9,emissive:2761240,eInt:.06});break;case"hq":t=D(2768226,{metal:.42,rough:.34,emissive:1192010,eInt:.22});break;default:t=D(3109704,{metal:.04,rough:.82});break}const i=ad(n);return t.map=i.map,t.roughnessMap=i.rough,t.color.setHex(16777215),_p.set(n,t),t}function qE(n,e,t){const i=VE(n).clone(),r=od(e,t,4);return i.color.setHex(16777215),i.color.offsetHSL((r-.5)*.03,(r-.5)*.08,(od(e,t,8)-.5)*.1),i.map=ad(n).map,i.roughnessMap=ad(n).rough,i}function An(n,e,t){return M(ai(n,e),D(t,{metal:.55,rough:.38}),0,e/2,0)}const ur=rt*.94;function XE(n,e){const t=new Ae;t.name="plinth";const i=D(6056832,{metal:.58,rough:.38}),r=D(9347256,{metal:.7,rough:.28}),s=D(2371652,{metal:.5,rough:.42}),o=D(n,{emissive:n,eInt:.9,metal:.22,rough:.2}),a=D(16096779,{emissive:14251782,eInt:.45,metal:.18,rough:.42}),c=D(12042958,{metal:.84,rough:.24}),l=M(ai(ur,1.25),i,0,.62,0);l.rotation.y=-Math.PI/6,t.add(l);const u=M(ai(ur*.78,.42),r,0,1.38,0);u.rotation.y=-Math.PI/6,t.add(u);const d=M(ai(ur*.42,.28),s,0,1.62,0);d.rotation.y=-Math.PI/6,t.add(d);for(let f=0;f<6;f++){const h=Math.PI/3*f-Math.PI/6,p=h+Math.PI/6,v=Math.cos(h)*ur*.9,m=Math.sin(h)*ur*.9,g=3.4+e*.55;t.add(M($(2.35,g,2.35),r,v,1.2+g/2,m)),t.add(M($(1.35,.42,1.35),o,v,1.2+g+.15,m,!1)),t.add(M(le(.32,.32,.22,6),c,v*.72,1.72,m*.72,!1));const b=ur*Math.cos(Math.PI/6),S=Math.cos(p)*b*.98,y=Math.sin(p)*b*.98,A=M($(ur*.62,.28,.62),o,S,1.22,y,!1);A.rotation.y=-p,t.add(A);const R=M($(2.8,.14,.85),a,S*.78,1.48,y*.78,!1);R.rotation.y=-p+.55,t.add(R);const x=M($(ur*.5,.35,.45),r,S*.55,1.7,y*.55);x.rotation.y=-p,t.add(x)}return t}function $E(n){n.updateWorldMatrix(!0,!0);const e=new Lr().setFromObject(n);return e.isEmpty()?rt*.4:Math.max(Math.abs(e.min.x),Math.abs(e.max.x),Math.abs(e.min.z),Math.abs(e.max.z),4)}function YE(n,e,t,i){const r=new Ae;r.userData.kind=n.userData.kind,r.userData.tier=n.userData.tier??t,r.userData.branch=n.userData.branch,r.userData.hqTier=n.userData.hqTier;const s=$E(n),o=rt*.86,c=Math.min(i==="windTurbine"?1.22:i==="pylon"?1.62:i==="hq"?1.12:i==="solarArray"?1.28:1.55,Math.max(1,o/s));return n.scale.multiplyScalar(c),n.position.y=1.45,r.add(XE(e,t)),r.add(n),r}const KE={hq:5104895,waterMill:7001343,windTurbine:12056008,solarArray:16765562,fusion:16742973,pylon:8057087,capacitor:5104895,extractor:16756810,pulse:4122879,tesla:13808895,railgun:16769162,mortar:16486972,cryo:8246268,prism:15772668,geothermal:16742973,tidal:3718648,nuclear:10741301,relay:16436245,radar:6809849,refinery:16498468,beacon:3462041,emp:12616956,flak:16486972,missile:16639626},JE=[5104895,16756768,16722565,16317180];function ZE(n=0){const e=Math.max(0,Math.min(3,Math.floor(n))),t=JE[e]??5104895,i=new Ae;i.userData.kind="hq",i.userData.hqTier=e;const r=D(2899548,{metal:.68,rough:.3}),s=D(4019320,{metal:.62,rough:.28}),o=D(1713206,{metal:.5,rough:.42}),a=D(9085112,{metal:.75,rough:.25}),c=D(t,{emissive:t,eInt:.85+e*.18,metal:.22,rough:.2});i.add(An(rt*.78,2.4,1845308)),i.add(M(ai(rt*.62,5.2),r,0,5,0)),i.add(M(ai(rt*.48,4.4),s,0,9.6,0)),i.add(M(ai(rt*.32,3.6+e*.6),r,0,13.6+e*.4,0)),i.add(M(le(3.4,4.2,2.2,8),o,0,16.4+e*.5,0));for(let p=0;p<6;p++){const v=Math.PI/3*p+Math.PI/6,m=Math.cos(v)*rt*.58,g=Math.sin(v)*rt*.58;i.add(M($(3.2,7.4+e*1.1,3.2),s,m,5.6+e*.4,g)),i.add(M($(2.2,1.4,2.2),a,m,9.6+e*.8,g)),i.add(M($(.5,1.6+e*.4,1.8),c,m*1.08,6.4,g*1.08,!1))}if(e>=1)for(let p=0;p<6;p++){const v=Math.PI/3*p,m=Math.cos(v)*rt*.42,g=Math.sin(v)*rt*.42;i.add(M(le(.38,.5,8.4,6),a,m,14.8,g)),i.add(M($(.42,5.2,.42),c,m*1.12,12.4,g*1.12,!1))}if(e>=2)for(let p=0;p<4;p++){const v=Math.PI/2*p+Math.PI/4,m=Math.cos(v)*rt*.7,g=Math.sin(v)*rt*.7;i.add(M(le(1.15,1.45,16.5,7),s,m,10.4,g)),i.add(M(Lt(1.15),c,m,19.2,g,!1)),i.add(M($(.38,9.4,.38),c,m*.72,12.8,g*.72,!1))}if(e>=3){i.add(M(le(1.6,2.1,18.5,8),r,-rt*.28,12.2,rt*.22)),i.add(M(le(1.6,2.1,18.5,8),r,rt*.28,12.2,-rt*.22));const p=M(He(7.4,.28,8,20),D(16317180,{emissive:8057087,eInt:1.35,metal:.2}),0,22.4,0,!1);p.rotation.x=Math.PI/2,nt(p,"y",.85),i.add(p)}const l=M(Cr(3.6+e*.35),D(10155775,{metal:.15,rough:.12,emissive:t,eInt:1.35+e*.12}),0,18.6+e*.8,0,!1);l.name="core",i.add(l);const u=M(He(4.6+e*.3,.28,6,14),D(t,{emissive:t,eInt:.8,metal:.3}),0,18.6+e*.8,0,!1);u.rotation.x=Math.PI/2,i.add(u);const d=M(He(rt*.5,.38,8,20),D(t,{metal:.35,rough:.22,emissive:t,eInt:.95}),0,12.2,0,!1);Gn(d,"ring0",.9);const f=M(He(rt*.34,.3,8,18),D(e>=2?t:16765562,{metal:.4,rough:.22,emissive:e>=2?t:16756768,eInt:.85}),0,16.8+e*.4,0,!1);Gn(f,"ring1",-1.35),i.add(d,f);const h=M(He(rt*.78,.72,8,28),D(t,{metal:.18,rough:.16,emissive:t,eInt:1.15,opacity:.72}),0,3.35,0,!1);return Gn(h,"chargeRing",.55),i.add(h),i.add(M(le(.45,.7,6.5+e*1.4,6),a,0,22.4+e*1.1,0)),i.add(M(Lt(1.1+e*.12),c,0,26+e*1.6,0,!1)),Ot(i,26.4+e*1.8),i}function QE(n,e,t){const i=n.getObjectByName("chargeRing");if(!i)return;const r=Math.max(0,Math.min(1,e)),s=.72+Math.sin(t*(2.1+r*4.4))*(.16+r*.38);i.scale.setScalar(.9+r*.16);const o=i;o.isMesh&&o.material instanceof ni&&(o.material.transparent=!0,o.material.opacity=.55+r*.4,o.material.emissiveIntensity=(.95+r*2.1)*s)}function jE(n){const e=new Ae;e.userData.kind="waterMill";const t=D(4873320,{metal:.28,rough:.62}),i=D(6968128,{metal:.12,rough:.7}),r=D(9085104,{metal:.7,rough:.3});e.add(An(rt*.8,1.8,2372668)),e.add(M($(18,8.4,13),t,-2.4,5.8,0)),e.add(M($(18.8,1.3,13.6),i,-2.4,10.4,0)),e.add(M($(3.2,2.4,2.2),D(1716288,{metal:.3,rough:.4}),-2.2,6.4,4.4)),e.add(M($(8.5,1.2,2.4),r,6.4,3.4,0));const s=new Ae;s.position.set(7.6,8.2,0);const o=M(He(6.1,.42,6,14),r,0,0,0);o.rotation.y=Math.PI/2,s.add(o),Pn(s,M(le(.7,.7,2.4,8),r,0,0,0)).rotation.z=Math.PI/2;for(let a=0;a<8;a++){const c=M($(.45,5.4,1.7),i,0,0,0);c.rotation.x=a*Math.PI/4,c.position.y=Math.cos(a*Math.PI/4)*3.1,c.position.z=Math.sin(a*Math.PI/4)*3.1,s.add(c)}if(nt(s,"x",1.7),e.add(s),n>=1){e.add(M($(4.2,3.4,3.6),t,-6.4,4,4.6)),e.add(M(le(1.1,1.1,3.2,8),D(7001343,{emissive:2263210,eInt:.55,metal:.3}),1.4,10.6,-2.2));const a=new Ae;a.position.set(7.6,8.2,-5.4);const c=M(He(4.6,.34,6,12),r,0,0,0);c.rotation.y=Math.PI/2,a.add(c);for(let l=0;l<6;l++){const u=M($(.38,4.2,1.3),i,0,0,0);u.rotation.x=l*Math.PI/3,u.position.y=Math.cos(l*Math.PI/3)*2.3,u.position.z=Math.sin(l*Math.PI/3)*2.3,a.add(u)}nt(a,"x",2.15),e.add(a),e.add(M(le(1.4,1.6,2.8,8),D(7001343,{emissive:2263210,eInt:.7,metal:.3}),-.4,11.2,3.4))}if(n>=2){e.add(M($(12.4,.7,9.6),r,-2.2,10,0));const a=M(_t(1.3,8,6),D(7001343,{emissive:5104895,eInt:.9}),-2.2,11.4,0,!1);a.name="core",e.add(a);const c=M(He(8.4,.22,6,16),D(7001343,{emissive:5104895,eInt:.8}),0,2.2,0,!1);c.rotation.x=Math.PI/2,nt(c,"y",.8),e.add(c)}return Ot(e,12.5),e}function e3(n){const e=new Ae;e.userData.kind="windTurbine";const t=38,i=D(14542574,{metal:.35,rough:.38}),r=D(2765636,{metal:.55,rough:.35});e.add(An(rt*.8,1.8,2371624)),e.add(M($(34,5.6,20),r,0,4.4,-2.2)),e.add(M($(35.2,1.25,21.2),i,0,7.6,-2.2));const s=M(le(1.15,2.15,t,8),i,0,t/2+1.2,0);s.name="mast",e.add(s),e.add(M(le(2.6,3.1,2.2,8),r,0,2.4,0));const o=new Ae;o.name="hub",o.position.set(0,t+1.4,1.6),o.add(M($(3.4,2.6,4.6),r,0,0,-1.4)),o.add(M(_t(1.5,8,6),i,0,0,1.1));const a=new Ae;a.position.set(0,0,1.5);const c=22+n*1.1;for(let l=0;l<3;l++){const u=new Ae;u.rotation.z=l*Math.PI*2/3,u.add(M($(1.15,c,.28),i,0,c*.48,0)),u.add(M($(1.6,2.2,.4),r,0,1.4,0)),a.add(u)}if(nt(a,"z",2.6),o.add(a),e.add(o),n>=1){e.add(M($(2.2,1.1,2.2),D(12056008,{emissive:4050056,eInt:.45}),0,8,0,!1));const l=new Ae;l.position.set(0,t-6.5,-1.8),l.add(M($(2.6,2,3.2),r,0,0,.6));const u=new Ae;u.position.set(0,0,-1.4);const d=10.5;for(let f=0;f<3;f++){const h=new Ae;h.rotation.z=f*Math.PI*2/3+.4,h.add(M($(.9,d,.24),i,0,d*.48,0)),u.add(h)}nt(u,"z",-2.9),l.add(u),e.add(l)}if(n>=2){Pn(e,M(He(2.4,.22,6,12),D(12056008,{emissive:6160304,eInt:.7}),0,t*.55,0,!1)).rotation.x=Math.PI/2;const l=M(He(7.6,.2,6,16),D(12056008,{emissive:6160304,eInt:.75}),0,3.2,0,!1);l.rotation.x=Math.PI/2,nt(l,"y",.7),e.add(l)}return Ot(e,t+3.2),e.userData.mastH=t,e}function t3(n){const e=new Ae;e.userData.kind="solarArray";const t=D(2765640,{metal:.6,rough:.35}),i=D(1718890,{metal:.92,rough:.12,emissive:2245768,eInt:.22}),r=D(3828394,{metal:.88,rough:.1,emissive:3368618,eInt:.18});e.add(An(rt*.8,1.6,2761752)),e.add(M($(2.2,4.4,2.2),t,0,3.2,0)),Pn(e,M(le(.45,.45,10,6),t,-6.2,4.2,3.4)).rotation.z=.5,Pn(e,M(le(.45,.45,10,6),t,6.2,4.2,3.4)).rotation.z=-.5;const s=new Ae;s.position.set(0,6.6,0),s.rotation.x=-.22;const o=n>=2?3:2,a=2,l=rt*1.52/o-1.05,u=rt*.5,d=l+1.05,f=u+1;for(let h=0;h<a;h++)for(let p=0;p<o;p++){const v=(p-(o-1)/2)*d,m=(h-(a-1)/2)*f;s.add(M($(l,.38,u),i,v,0,m)),s.add(M($(l*.9,.1,u*.88),r,v,.26,m,!1))}if(s.add(M($(o*d+.9,.46,a*f+.9),t,0,-.24,0)),n>=1&&nt(s,"y",.35),e.add(s),n>=1){const h=M(Lt(1.2),D(16765562,{emissive:16756768,eInt:.8}),0,5.4,-4.2,!1);h.name="core",e.add(h),e.add(M(le(.7,.9,3.4,8),t,0,6.2,0)),e.add(M($(2.4,.4,2.4),D(16765562,{emissive:16756768,eInt:.55}),0,8.1,0,!1))}if(n>=2){const h=M(He(9.2,.22,6,16),D(16765562,{emissive:16756768,eInt:.8}),0,2,0,!1);h.rotation.x=Math.PI/2,nt(h,"y",.65),e.add(h)}return Ot(e,11.5),e}function n3(n){const e=new Ae;e.userData.kind="solarArray";const t=D(9347256,{metal:.72,rough:.26}),i=D(16765562,{emissive:16756768,eInt:1.25,metal:.18,rough:.18});e.add(An(rt*.78,1.6,2761752)),e.add(M(le(3.4,4.8,26+n*2,8),t,0,14.5,0));const r=M(_t(4.4,12,10),i,0,29+n,0,!1);r.name="core",e.add(r);const s=M(He(5.4,.3,8,16),i,0,29+n,0,!1);return s.rotation.x=Math.PI/2,nt(s,"y",.9),e.add(s),n>=1&&e.add(M(le(2.2,2.8,6.4,8),t,0,34+n,0)),Ot(e,36+n),e}function i3(n){const e=new Ae;e.userData.kind="solarArray";const t=D(2765640,{metal:.6,rough:.34}),i=D(14742270,{metal:.95,rough:.08,emissive:8246268,eInt:.42});e.add(An(rt*.78,1.4,2761752)),e.add(M(le(1.2,1.6,5.4,8),t,0,3.5,0));const r=new Ae;return r.position.set(0,6.4,0),r.rotation.x=-.78,r.add(M($(20.5,.42,16.5),t,0,0,0)),r.add(M($(18.8,.16,14.8),i,0,.3,0,!1)),n>=1&&r.add(M($(16,.12,.5),D(16765562,{emissive:16756768,eInt:.8}),0,.42,0,!1)),e.add(r),Ot(e,11),e}function r3(n){const e=new Ae;e.userData.kind="fusion";const t=D(2765640,{metal:.62,rough:.32}),i=D(1712688,{metal:.5,rough:.4}),r=D(16742973,{metal:.18,rough:.16,emissive:16738850,eInt:1.15});e.add(An(rt*.7,1.8,2365456)),e.add(M(le(7.4,8.2,4.2,8),t,0,3.4,0)),e.add(M(le(5.2,6,5.6,8),i,0,8,0));const s=M(_t(2.8,12,10),r,0,8.4,0,!1);s.name="core",e.add(s);const o=M(He(4.4,.28,6,16),D(16765562,{emissive:16756768,eInt:.9}),0,8.4,0,!1);if(o.rotation.x=Math.PI/2,nt(o,"y",1.1),e.add(o),e.add(M(le(1.1,1.4,7.2,7),t,-5.4,7.2,3.2)),e.add(M(le(1.1,1.4,7.2,7),t,5.4,7.2,-3.2)),n>=1&&(e.add(M(le(1.3,1.6,9.4,7),t,5.2,8.4,3.4)),e.add(M(le(1.3,1.6,9.4,7),t,-5.2,8.4,-3.4)),e.add(M(He(6.2,.22,6,16),r,0,5.6,0,!1)).rotation.x=Math.PI/2),n>=2){const a=M(He(9.4,.24,6,18),D(16765562,{emissive:16747069,eInt:.95}),0,2.2,0,!1);a.rotation.x=Math.PI/2,nt(a,"y",.7),e.add(a),e.add(M(Lt(1.3),r,0,13.4,0,!1))}return Ot(e,14.2),e}function Sp(n){const e=new Ae;e.userData.kind="pylon";const t=D(9085112,{metal:.78,rough:.28}),i=D(3819096,{metal:.6,rough:.4}),r=36+n*3;e.add(An(rt*.4,1.5,2238512));const s=7.2,o=2.1,a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[u,d]of a)e.add(Wr(u*s,1.5,d*s,u*o,r,d*o,.55,t));const c=5;for(let u=1;u<=c;u++){const d=u/(c+.4),f=1.5+(r-1.5)*d,h=s+(o-s)*d;if(e.add(Wr(-h,f,-h,h,f,-h,.32,i)),e.add(Wr(h,f,-h,h,f,h,.32,i)),e.add(Wr(h,f,h,-h,f,h,.32,i)),e.add(Wr(-h,f,h,-h,f,-h,.32,i)),u<c){const p=(u+1)/(c+.4),v=1.5+(r-1.5)*p,m=s+(o-s)*p;e.add(Wr(-h,f,-h,m,v,-m,.22,t)),e.add(Wr(h,f,h,-m,v,m,.22,t))}}e.add(M($(6.4,.5,.7),t,0,r-1.2,0)),e.add(M($(.7,.5,6.4),t,0,r-1.2,0));for(const u of[-2.4,0,2.4])e.add(M(le(.35,.45,2.4,6),D(13227232,{metal:.3,rough:.25}),u,r+.4,0)),e.add(M(_t(.55,6,5),D(5104895,{emissive:5104895,eInt:.7}),u,r+1.8,0,!1));const l=M(Lt(1),D(8057087,{emissive:5104895,eInt:.9}),0,r+2.6,0,!1);if(l.name="core",e.add(l),n>=1){e.add(M($(9.2,.45,.7),t,0,r-6.4,0)),e.add(M($(.7,.45,9.2),t,0,r-6.4,0));for(const u of[-3.6,3.6])e.add(M(le(.32,.4,2.2,6),D(13227232,{metal:.3,rough:.25}),u,r-5.2,0))}if(n>=2){const u=M(le(2.4,.4,1.1,10),D(8057087,{emissive:5104895,eInt:.7,metal:.3}),0,r+4.2,0,!1);nt(u,"y",1.4),e.add(u);const d=M(He(3.6,.2,6,14),D(8057087,{emissive:5104895,eInt:.85}),0,r+3.4,0,!1);d.rotation.x=Math.PI/2,nt(d,"y",1.1),e.add(d)}return Ot(e,r+2.2),e}function s3(n){const e=new Ae;e.userData.kind="capacitor";const t=D(2765640,{metal:.58,rough:.36}),i=D(9081763,{metal:.75,rough:.28});e.add(An(rt*.58,1.6,1844272)),e.add(M($(12.5,6.5,9.5),t,0,4.8,0)),e.add(M($(13.2,.8,10.2),i,0,8.3,0)),e.add(M(le(1.6,1.8,5.5,8),i,-4.2,11.2,0)),e.add(M(le(1.6,1.8,5.5,8),i,4.2,11.2,0));const r=3+(n>=1?1:0);for(let s=0;s<r;s++){const o=(s-(r-1)/2)*3.1,a=M(le(1.15,1.15,5.8,8),D(8057087,{metal:.2,rough:.18,emissive:5104895,eInt:.85,opacity:.88}),o,6.2,5.4,!1);s===0&&(a.name="core"),e.add(a),e.add(M(le(1.3,1.3,.4,8),i,o,9.2,5.4))}if(n>=1){const s=M(He(5.8,.22,6,14),D(5104895,{emissive:5104895,eInt:.7}),0,12.6,0,!1);s.rotation.x=Math.PI/2,nt(s,"y",1.3),e.add(s)}if(n>=2){Pn(e,M(He(5.4,.28,6,14),D(5104895,{emissive:5104895,eInt:.75}),0,10.4,0,!1)).rotation.x=Math.PI/2,e.add(M(le(1.8,2,6.4,8),i,0,12.4,0));const s=M(He(7.2,.26,6,16),D(8057087,{emissive:5104895,eInt:.9}),0,3.4,0,!1);s.rotation.x=Math.PI/2,nt(s,"y",.9),e.add(s)}return Ot(e,14.5),e}function o3(n){const e=new Ae;e.userData.kind="extractor";const t=D(6968376,{metal:.4,rough:.5}),i=D(11581632,{metal:.72,rough:.28});e.add(An(rt*.8,1.7,2761752)),e.add(M($(32,6.4,22),t,-1.2,4.8,0)),e.add(M($(5.5,3.4,5.5),D(3813416,{metal:.45,rough:.45}),-3.4,7.2,0)),e.add(M(le(1.8,2.2,3.2,8),i,3.6,6.4,0)),e.add(M($(2.2,5.5,2.2),t,3.6,9.4,0));const r=new Ae;r.position.set(3.6,4.2,0),r.add(M(ti(1.7,6.4,7),i,0,-1.2,0)),r.add(M(le(.45,.7,3.2,6),i,0,2.4,0));for(let s=0;s<3;s++){const o=M($(.35,2.4,.7),i,0,-2.4,0);o.rotation.y=s*Math.PI*2/3,o.position.x=Math.cos(s*Math.PI*2/3)*1.1,o.position.z=Math.sin(s*Math.PI*2/3)*1.1,r.add(o)}if(nt(r,"y",4.2),e.add(r),Pn(e,M(le(.7,.7,6.5,6),i,-5.4,6.8,3.2)).rotation.z=.7,n>=1){e.add(M($(3.4,2.2,3.4),t,5.2,3.4,-3.6));const s=new Ae;s.position.set(-3.8,4,-3.2),s.add(M(ti(1.35,5.2,7),i,0,-1,0)),s.add(M(le(.38,.55,2.6,6),i,0,2,0)),nt(s,"y",-4.6),e.add(s),e.add(M(le(1.4,1.7,2.6,8),i,-3.8,6.2,-3.2))}if(n>=2){const s=M(Lt(1.15),D(14729360,{emissive:13213802,eInt:.7}),-3.4,9.4,0,!1);s.name="core",e.add(s),e.add(M($(4.6,3.8,4.2),D(3813416,{metal:.5,rough:.4}),4.8,8.6,2.6)),e.add(M(le(.7,.9,3.4,8),D(8257490,{emissive:3462041,eInt:.85}),4.8,11.4,2.6,!1))}return Ot(e,13.2),e}function Fi(n){switch(n){case"tesla":return{body:3811928,accent:12616956,glow:13808895};case"railgun":return{body:3814432,accent:16769162,glow:16770984};case"mortar":return{body:3811874,accent:16751194,glow:16486972};case"cryo":return{body:1979204,accent:10148095,glow:8246268};case"prism":return{body:3809344,accent:16739029,glow:15772668};case"emp":return{body:2758724,accent:12616956,glow:15324671};case"flak":return{body:3810328,accent:16486972,glow:16628340};case"missile":return{body:2761752,accent:16639626,glow:16498468};default:return{body:1979204,accent:8057087,glow:4122879}}}function zn(n,e,t,i,r,s,o,a="barrel"){const c=new Ae;c.name=a,c.position.set(r,s,o),c.userData.restX=r,c.userData.restY=s,c.userData.restZ=o;const l=M(le(t*.85,t,e,8),i,0,0,e/2);return l.rotation.x=Math.PI/2,c.add(l),n.add(c),c}function Pr(n,e,t){const i=new on;i.name="muzzle",i.position.set(0,0,e);const r=M(_t(.55,6,5),D(t,{emissive:t,eInt:.9,metal:.1,rough:.2}),0,0,0,!1);r.name="muzzleGlow",i.add(r),n.add(i)}function nr(n,e){const t=Fi(n),i=new Ae;i.userData.kind=n,i.add(An(rt*.78,1.8,1449e3)),i.add(M(le(10.4,12.2,3.8,8),D(1778739,{metal:.58,rough:.36}),0,3.4,0)),i.add(M(le(7.6,8.6,2.4,8),D(t.body,{metal:.55,rough:.34}),0,6.2,0)),e>=1&&i.add(M($(10.4,1.1,10.4),D(4477030,{metal:.7,rough:.3}),0,5,0));const r=new Ae;return r.name="head",r.position.y=8.2,i.add(r),{root:i,head:r}}function a3(n,e){const{root:t,head:i}=nr("pulse",n),r=Fi("pulse"),s=D(9085112,{metal:.72,rough:.26}),o=e==="a"?16478597:e==="b"?6809849:r.glow,a=D(e==="a"?16007006:e==="b"?2282478:r.accent,{metal:.45,rough:.22,emissive:o,eInt:.7});i.add(M($(5.6,3.2,5.2),D(r.body,{metal:.55,rough:.32}),0,.4,0)),i.add(M($(4.2,1.1,3.4),s,0,2.2,-.4));const c=!!e&&n>=1&&e==="b",l=!!e&&n>=1&&e==="a",u=n>=1&&!l&&!c,d=c?18.5:11+n*.8,f=c?.85:1.05,h=zn(i,d,f,s,u?-1.15:0,.5,2.2);if(Pn(h,M(le(f*1.25,f*1.25,1.4,8),a,0,0,1.2)).rotation.x=Math.PI/2,Pr(h,d+.4,r.glow),u){const p=zn(i,d*.96,f*.92,s,1.15,.5,2.2,"barrelR");Pn(p,M(le(f*1.15,f*1.15,1.2,8),a,0,0,1.1)).rotation.x=Math.PI/2,Pr(p,d*.96+.3,r.glow),i.add(M($(6.4,2.4,1.1),s,0,.2,-2.6)),i.add(M($(1.1,2.8,3.6),s,-3.4,.4,-.4)),i.add(M($(1.1,2.8,3.6),s,3.4,.4,-.4))}if(l){const p=new Ae;p.position.set(0,.5,2);for(let v=0;v<6;v++){const m=v*Math.PI/3,g=zn(p,d*1.05,.62,s,Math.cos(m)*2.05,Math.sin(m)*2.05,0,`barrel${v}`);g.userData.restX=Math.cos(m)*2.05,g.userData.restY=Math.sin(m)*2.05}nt(p,"z",8.5),i.add(p),Pn(i,M(le(3.2,3.2,2.2,8),a,0,.5,1.4)).rotation.x=Math.PI/2,i.add(M($(7.4,2.2,2.4),s,0,-.4,-2.4))}if(c){h.add(M($(.35,.35,d*.9),a,.9,0,d*.45,!1)),h.add(M($(.35,.35,d*.9),a,-.9,0,d*.45,!1));const p=M(Lt(2.2),D(10156031,{emissive:4122879,eInt:1,metal:.15}),0,3.2,-1.2,!1);p.name="core",i.add(p),i.add(M($(7.2,1.4,2.2),s,0,-1.4,-1.8))}else n>=1&&!u&&i.add(M($(6.4,2.4,1.1),s,0,.2,-2.6));return Ot(t,14),t}function c3(n,e){const{root:t,head:i}=nr("tesla",n),r=Fi("tesla"),s=D(9075370,{metal:.65,rough:.3}),o=D(r.accent,{metal:.35,rough:.22,emissive:r.glow,eInt:.8});i.add(M(le(2.4,3,2.6,8),D(r.body,{metal:.5,rough:.34}),0,.2,0));const a=!!e&&n>=1&&e==="a",c=!!e&&n>=1&&e==="b",l=n>=1&&!a&&!c,u=c?14:10+n*1.2,d=new Ae;d.name="barrel",d.position.set(0,1.4,0),d.userData.restX=0,d.userData.restY=1.4,d.userData.restZ=0,d.userData.recoilAxis="y",d.add(M(le(.7,1.1,u,7),s,0,u/2,0));const f=3+n+(a?2:0);for(let m=0;m<f;m++){const g=2.2+m*(u/(f+.4)),b=M(He(1.7+m%2*.25,.22,6,12),o,0,g,0,!1);b.rotation.x=Math.PI/2,d.add(b)}const h=c?2.6:1.7+n*.2,p=M(Cr(h),D(r.glow,{emissive:r.glow,eInt:1.15,metal:.15,rough:.12}),0,u+.6,0,!1);p.name="core",d.add(p),i.add(d);const v=new on;if(v.name="muzzle",v.position.set(0,u+.6,0),d.add(v),l){for(const m of[-2.6,2.6])i.add(M(le(.35,.5,7.2,6),s,m,3.8,.4)),i.add(M(_t(.75,7,6),o,m,7.6,.4,!1));Pn(i,M(He(2.8,.2,6,12),o,0,2,0,!1)).rotation.x=Math.PI/2}if(a){for(const m of[-3.2,3.2])i.add(M(le(.4,.55,6.5,6),s,m,3.4,0)),i.add(M(_t(.9,7,6),o,m,6.8,0,!1));i.add(M(le(.4,.55,6.5,6),s,0,3.4,-3.2)),i.add(M(_t(.9,7,6),o,0,6.8,-3.2,!1))}if(c){Pn(i,M(He(3.4,.28,6,14),o,0,2.2,0,!1)).rotation.x=Math.PI/2;const m=M(He(4.2,.18,6,14),o,0,4.4,0,!1);m.rotation.x=Math.PI/2,nt(m,"y",1.6),i.add(m)}return Ot(t,8.2+u+3),t}function l3(n,e){const{root:t,head:i}=nr("railgun",n),r=Fi("railgun"),s=D(10133672,{metal:.78,rough:.24}),o=D(r.accent,{metal:.5,rough:.2,emissive:r.glow,eInt:.6});i.add(M($(6.2,3.4,6.4),D(r.body,{metal:.55,rough:.32}),0,.3,-.4));const a=!!e&&n>=1&&e==="a",c=!!e&&n>=1&&e==="b",l=a?20:15+n,u=new Ae;if(u.name="barrel",u.position.set(0,.6,2.4),u.userData.restX=0,u.userData.restY=.6,u.userData.restZ=2.4,u.add(M($(.45,.7,l),s,-1.15,0,l/2)),u.add(M($(.45,.7,l),s,1.15,0,l/2)),u.add(M($(1.6,.35,l*.92),o,0,0,l/2,!1)),u.add(M($(3.4,1.6,2.2),s,0,0,1)),Pr(u,l+.3,r.glow),i.add(u),n>=1){i.add(M($(1.2,2.8,5.4),s,-3.4,.2,.4)),i.add(M($(1.2,2.8,5.4),s,3.4,.2,.4));for(let d=0;d<4;d++)i.add(M($(.28,2.2,1.6),s,-4.2,.4,-1.6+d*1.1)),i.add(M($(.28,2.2,1.6),s,4.2,.4,-1.6+d*1.1))}if(c){const d=M(le(1.3,1.3,4.2,8),o,-2.8,2.4,-1.6,!1),f=M(le(1.3,1.3,4.2,8),o,2.8,2.4,-1.6,!1);d.name="core",i.add(d,f),u.add(M($(2.2,.28,l*.8),D(16742986,{emissive:16733474,eInt:.9}),0,.7,l*.45,!1))}else if(a){Pn(u,M(ti(.7,2.4,6),o,0,0,l+.6)).rotation.x=Math.PI/2;const d=M(He(2.2,.18,6,12),D(12891645,{emissive:9133302,eInt:.9}),0,0,l*.55,!1);nt(d,"z",2.4),u.add(d)}return Ot(t,14.5),t}function u3(n,e){const{root:t,head:i}=nr("mortar",n),r=Fi("mortar"),s=D(9076856,{metal:.6,rough:.34}),o=!!e&&n>=1&&e==="a",a=!!e&&n>=1&&e==="b",c=o?16738858:r.accent,l=D(c,{metal:.4,rough:.24,emissive:c,eInt:.6});i.add(M(le(3.4,4,2.4,8),D(r.body,{metal:.5,rough:.36}),0,.2,0));const u=new Ae;u.name="barrel",u.position.set(0,1.2,.4),u.rotation.x=-.85,u.userData.restX=0,u.userData.restY=1.2,u.userData.restZ=.4;const d=a?2.5:2+n*.15,f=7.5+n*.6,h=M(le(d*.82,d,f,8),s,0,0,f/2);if(h.rotation.x=Math.PI/2,u.add(h),u.add(M(He(d*.95,.22,6,12),l,0,0,f,!1)),Pr(u,f+.2,c),i.add(u),n>=1){i.add(M($(8.2,2.6,1),s,0,.6,-3.4)),zn(i,5.4,1.05,s,-2.3,1,.2,"barrelL"),zn(i,5.4,1.05,s,2.3,1,.2,"barrelR");const p=i.getObjectByName("barrelL"),v=i.getObjectByName("barrelR");p&&(p.rotation.x=-.85),v&&(v.rotation.x=-.85)}if(o){i.add(M(le(1.2,1.2,3.6,8),l,-3.4,1.6,-1.2)),i.add(M(le(1.2,1.2,3.6,8),l,3.4,1.6,-1.2)),zn(i,6.2,1.3,s,0,1,.2,"barrelB");const p=i.getObjectByName("barrelB");p&&(p.rotation.x=-.85)}if(a){const p=M(_t(1.8,8,6),D(6963370,{emissive:8930559,eInt:1,metal:.2}),0,3.4,-1.6,!1);p.name="core",i.add(p),i.add(M(He(2.6,.2,6,12),l,0,3.4,-1.6,!1));const v=M(He(4.4,.22,6,14),l,0,.6,0,!1);v.rotation.x=Math.PI/2,nt(v,"y",1.5),i.add(v)}return Ot(t,15),t}function d3(n,e){const{root:t,head:i}=nr("cryo",n),r=Fi("cryo"),s=D(11060436,{metal:.55,rough:.28}),o=e==="a"?16622767:e==="b"?10875900:r.glow,a=D(e==="a"?16478597:e==="b"?6809849:r.accent,{metal:.2,rough:.16,emissive:o,eInt:.85});i.add(M($(5.8,3,5),D(r.body,{metal:.48,rough:.32}),0,.3,0)),i.add(M(le(1.3,1.3,3.4,8),a,-2.6,1.8,-1.4,!1)),i.add(M(le(1.3,1.3,3.4,8),a,2.6,1.8,-1.4,!1));const c=!!e&&n>=1&&e==="a",l=!!e&&n>=1&&e==="b",u=l?9:11+n*.5,d=zn(i,u,l?1.6:1.15,s,0,.5,2);if(Pn(d,M(ti(l?2.4:1.5,2.2,7),a,0,0,u+.4,!1)).rotation.x=Math.PI/2,Pr(d,u+1.2,r.glow),n>=1){const f=M(Lt(1.35),a,0,2.6,-1.6,!1);f.name="core",i.add(f);const h=M(He(3.8,.22,6,14),a,0,.5,.6,!1);h.rotation.x=Math.PI/2,nt(h,"y",1.2),i.add(h)}if(c)for(let f=0;f<4;f++){const h=M(Ir(.9),a,0,0,0,!1),p=f*Math.PI/2;h.position.set(Math.cos(p)*1.8,1.6,1.2),i.add(h)}if(l){i.add(M(He(4.4,.28,6,14),a,0,.4,1.2,!1)),zn(i,11.2,.85,s,-2.8,.5,1.8,"barrelL"),zn(i,11.2,.85,s,2.8,.5,1.8,"barrelR");const f=M(le(3.4,.6,1.1,10),a,0,4.2,-1.8,!1);nt(f,"y",1.8),i.add(f),i.add(M(Lt(1.8),a,0,5.4,-1.8,!1))}return Ot(t,14),t}function f3(n,e){const{root:t,head:i}=nr("prism",n),r=Fi("prism"),s=D(9072792,{metal:.6,rough:.28}),o=!!e&&n>=1&&e==="a",a=!!e&&n>=1&&e==="b",c=a?16742986:r.glow,l=D(c,{metal:.12,rough:.1,emissive:c,eInt:1.05});i.add(M($(5.4,3,5.4),D(r.body,{metal:.5,rough:.3}),0,.3,0));const u=1.5+n*.35+(a?.7:0),d=M(Lt(u),l,0,2.4,-.4,!1);d.name="core",i.add(d);const f=10+n,h=zn(i,f,.7,s,0,.6,2.2);if(h.add(M(Lt(1.05),l,0,0,f+.2,!1)),Pr(h,f+.8,c),n>=1&&(Pn(i,M(He(2.4,.2,6,12),l,0,2.4,-.4,!1)).rotation.x=Math.PI/2,Pn(i,M(He(3.1,.16,6,12),l,0,2.4,-.4,!1)).rotation.x=Math.PI/2,i.add(M($(.35,2.6,.35),s,-2.6,1.4,-1.8)),i.add(M($(.35,2.6,.35),s,2.6,1.4,-1.8))),o&&(zn(i,f*.85,.5,s,-2,.5,1.8,"barrelL"),zn(i,f*.85,.5,s,2,.5,1.8,"barrelR"),i.add(M(Lt(.9),l,-2,1.8,.4,!1)),i.add(M(Lt(.9),l,2,1.8,.4,!1))),a){i.add(M(le(1.6,1.8,2.4,8),D(16742986,{emissive:16733474,eInt:.9}),0,.2,-2.6,!1));const p=M(Lt(2.1),D(16769162,{emissive:16756768,eInt:1.15}),0,4.2,-.4,!1);p.name="core",i.add(p)}return Ot(t,15),t}function h3(n){const e=new Ae;e.userData.kind="geothermal";const t=D(4860444,{metal:.22,rough:.62}),i=D(9085112,{metal:.7,rough:.28}),r=D(16742973,{metal:.16,rough:.18,emissive:16734751,eInt:1.15});e.add(An(rt*.78,1.6,2365456)),e.add(M(le(9.2,10.4,3.6,8),t,0,3.1,0)),e.add(M(le(4.6,5.8,14+n*2,8),i,0,11.2,0));const s=M(le(2.8,3.2,2.6,8),r,0,19.2+n,0,!1);s.name="core",e.add(s);const o=M(_t(3.1,8,6),D(16771010,{emissive:16756832,eInt:.85,opacity:.5}),0,22.6+n,0,!1);if(e.add(o),e.add(M(le(1.4,1.8,11.2,7),i,-7,8.6,2.8)),e.add(M(le(1.4,1.8,11.2,7),i,7,8.6,-2.8)),e.add(M($(3.2,1.2,8.4),t,0,4.4,7.2)),n>=1){const a=M(He(7.2,.28,6,16),r,0,7.2,0,!1);a.rotation.x=Math.PI/2,nt(a,"y",.7),e.add(a)}return n>=2&&e.add(M(le(2.6,3,7.2,8),i,0,25+n,0)),Ot(e,26+n),e}function p3(n){const e=new Ae;e.userData.kind="tidal";const t=D(1461859,{metal:.55,rough:.32}),i=D(8246268,{metal:.62,rough:.2,emissive:2282478,eInt:.55});e.add(An(rt*.78,1.4,993843)),e.add(M($(20.4,2.6,10.2),t,0,2.8,0)),e.add(M($(4.2,6.4,3.2),t,-8.2,5.4,0)),e.add(M($(4.2,6.4,3.2),t,8.2,5.4,0));const r=new Ae;r.position.set(0,8.2,0),nt(r,"z",2.4+n*.4);const s=4+(n>=1?1:0);for(let o=0;o<s;o++){const a=o/s*Math.PI*2,c=M($(1.4,11.4,.5),i,Math.cos(a)*4.2,Math.sin(a)*4.2,0,!1);c.rotation.z=a,r.add(c)}if(r.add(M(le(1.8,1.8,2,8),t,0,0,0)),e.add(r),n>=1&&e.add(M($(18.2,1.4,2.6),i,0,4,6.2,!1)),n>=2){const o=M(He(8.4,.24,6,16),i,0,8.2,0,!1);nt(o,"z",-1.2),e.add(o)}return Ot(e,16),e}function m3(n){const e=new Ae;e.userData.kind="nuclear";const t=D(2042163,{metal:.68,rough:.3}),i=D(1120295,{metal:.5,rough:.4}),r=D(10741301,{metal:.14,rough:.16,emissive:8702998,eInt:1.25});e.add(An(rt*.72,1.8,1318934)),e.add(M(le(9.2,10.2,5.6,8),t,0,4.2,0)),e.add(M(le(5.8,6.8,10.2,8),i,0,11.4,0));const s=M(_t(3.8,12,10),r,0,12.6,0,!1);s.name="core",e.add(s);const o=M(He(6,.32,6,18),r,0,12.6,0,!1);if(o.rotation.x=Math.PI/2,nt(o,"y",.85),e.add(o),e.add(M(le(1.8,2.4,16.4,8),t,-7.2,10.4,3.6)),e.add(M(le(1.8,2.4,16.4,8),t,7.2,10.4,-3.6)),e.add(M(le(2.6,1.6,2.2,8),r,-7.2,19.2,3.6,!1)),e.add(M(le(2.6,1.6,2.2,8),r,7.2,19.2,-3.6,!1)),n>=1&&(e.add(M(le(1.8,2.3,17.4,8),t,7,11,3.8)),e.add(M(le(1.8,2.3,17.4,8),t,-7,11,-3.8))),n>=2){const a=M(He(10.4,.28,6,18),r,0,2.6,0,!1);a.rotation.x=Math.PI/2,nt(a,"y",.55),e.add(a)}return Ot(e,22),e}function g3(n){const e=new Ae;e.userData.kind="relay";const t=D(9085112,{metal:.72,rough:.26}),i=D(16436245,{metal:.2,rough:.18,emissive:16096779,eInt:1.15});e.add(An(rt*.7,1.5,2366480)),e.add(M(le(2.4,4.2,12.4,6),t,0,7.4,0)),e.add(M($(1.1,14.2,1.1),t,-5.4,8.6,0)),e.add(M($(1.1,14.2,1.1),t,5.4,8.6,0)),e.add(M($(12.2,.7,.7),i,0,12.4,0,!1));const r=M(le(9.4,1.6,2.8,12),i,0,16.2,0,!1);r.rotation.x=.55,e.add(r),e.add(M($(.5,7.2,.5),t,0,19.2,0));const s=M(_t(2.2,8,6),i,0,18.4,0,!1);if(s.name="core",e.add(s),e.add(M($(10.4,1.1,2.2),i,0,9.2,0,!1)),n>=1&&(e.add(M(He(6.2,.24,6,14),i,0,9.6,0,!1)).rotation.x=Math.PI/2),n>=2){const o=M(He(9.2,.26,6,16),i,0,2.4,0,!1);o.rotation.x=Math.PI/2,nt(o,"y",1.1),e.add(o)}return Ot(e,22),e}function v3(n){const e=new Ae;e.userData.kind="radar";const t=D(6583435,{metal:.7,rough:.28}),i=D(6809849,{metal:.16,rough:.16,emissive:2282478,eInt:1.15});e.add(An(rt*.7,1.5,1187882)),e.add(M(le(2.2,3.6,22+n*2,8),t,0,12.4,0)),e.add(M($(10.2,1.6,10.2),t,0,4.4,0));const r=new Ae;r.position.set(0,25+n,0),nt(r,"y",1.4);const s=M(le(11.6,1.8,2.2,16),i,0,0,0,!1);s.rotation.x=.85,r.add(s),r.add(M($(.55,.55,12.4),t,0,.8,5.2)),e.add(r);const o=M(_t(1.8,8,6),i,0,25+n,0,!1);return o.name="core",e.add(o),Ot(e,30+n),e}function x3(n){const e=new Ae;e.userData.kind="refinery";const t=D(4139538,{metal:.5,rough:.38}),i=D(9741240,{metal:.68,rough:.28}),r=D(16498468,{metal:.2,rough:.2,emissive:16096779,eInt:.95});e.add(An(rt*.78,1.5,2365448)),e.add(M($(18.6,8.4,14.8),t,0,5.6,0)),e.add(M(le(3.2,3.8,18+n,8),i,-5.6,14.2,-2.8)),e.add(M(le(2.6,3.2,15+n,8),i,5.8,12.4,3)),e.add(M(le(2.2,2.6,2.4,8),r,-5.6,24.2+n,-2.8,!1)),e.add(M($(7.2,3.6,4.6),i,0,10.6,-4.8)),e.add(M($(14.4,1.2,2.2),r,0,9.6,6.4,!1));const s=M(_t(2.2,8,6),r,0,10.2,1.2,!1);return s.name="core",e.add(s),n>=1&&e.add(M($(12.2,1.4,2.6),r,0,9,6,!1)),n>=2&&e.add(M(le(1.6,1.9,7.4,7),i,0,14.2,0)),Ot(e,26),e}function _3(n){const e=new Ae;e.userData.kind="beacon";const t=D(9741240,{metal:.7,rough:.26}),i=D(3462041,{metal:.16,rough:.16,emissive:1096065,eInt:1.25});e.add(An(rt*.68,1.5,1056792)),e.add(M(le(2.4,4,20+n*2,8),t,0,11.4,0)),e.add(M($(8.4,1.8,8.4),t,0,4.2,0));const r=M(_t(4.2,10,8),i,0,23.4+n,0,!1);r.name="core",e.add(r);const s=M(He(6.4,.32,6,16),i,0,23.4+n,0,!1);if(s.rotation.x=Math.PI/2,nt(s,"y",.8),e.add(s),e.add(M(le(.4,.4,8.4,6),i,4.6,14.2,0,!1)),e.add(M(le(.4,.4,8.4,6),i,-4.6,14.2,0,!1)),n>=1&&e.add(M(le(1.4,1.7,4.8,7),t,0,22.6+n,0)),n>=2){const o=M(He(9.4,.24,6,16),i,0,2.4,0,!1);o.rotation.x=Math.PI/2,nt(o,"y",.6),e.add(o)}return Ot(e,28+n),e}function M3(n,e){const{root:t,head:i}=nr("emp",n),r=Fi("emp"),s=!!e&&n>=1&&e==="a",o=!!e&&n>=1&&e==="b",a=o?6333946:r.glow,c=D(a,{metal:.14,rough:.14,emissive:a,eInt:1.1});i.add(M($(5.4,2.8,5.4),D(r.body,{metal:.52,rough:.3}),0,.3,0));const l=M(_t(s?2.4:1.8,10,8),c,0,2.6,0,!1);l.name="core",i.add(l);const u=M(He(s?4.2:3.2,.22,6,16),c,0,2.6,0,!1);if(u.rotation.x=Math.PI/2,nt(u,"y",s?1.6:1.1),i.add(u),o&&(zn(i,14.5,.85,D(9684477,{metal:.6,rough:.22}),0,.6,2.2),i.add(M(Lt(1.6),c,0,.6,16.4,!1)),i.add(M($(7.4,1.4,2.4),D(1981066,{metal:.5,rough:.3}),0,-.6,-2.2))),s){for(let f=0;f<6;f++){const h=f/6*Math.PI*2;i.add(M(le(.42,.55,7.2,6),c,Math.cos(h)*4.2,2,Math.sin(h)*4.2,!1))}const d=M(He(4.4,.22,6,16),c,0,5.2,0,!1);d.rotation.x=Math.PI/2,nt(d,"y",-1.4),i.add(d)}return Ot(t,14),t}function y3(n,e){const{root:t,head:i}=nr("flak",n),r=Fi("flak"),s=!!e&&n>=1&&e==="a",o=!!e&&n>=1&&e==="b",a=D(9741240,{metal:.7,rough:.26}),c=D(o?16628340:r.accent,{metal:.4,rough:.22,emissive:r.glow,eInt:.7});i.add(M($(6.2,3,5.4),D(r.body,{metal:.52,rough:.32}),0,.3,0));const l=s?6:o?3:2;for(let u=0;u<l;u++){const d=(u-(l-1)/2)*(s?1.25:2.3),f=zn(i,o?7.6:s?10.4:9.6,s?.48:o?.95:.72,a,d,.5,2,u===0?"barrel":`barrel${u}`);Pr(f,o?8.4:s?11.2:10.4,r.glow)}if(o&&(i.add(M($(10.2,1.6,3),c,0,2,-1.6)),i.add(M(le(2.4,2.8,1.4,10),c,0,2.6,.4,!1))),s){const u=M(le(2.1,2.1,3,8),c,0,2.6,-1.8,!1);nt(u,"z",4.2),i.add(u),i.add(M($(8.6,1.1,1.4),a,0,.2,-3))}return Ot(t,14),t}function b3(n,e){const{root:t,head:i}=nr("missile",n),r=Fi("missile"),s=!!e&&n>=1&&e==="a",o=!!e&&n>=1&&e==="b",a=D(13358561,{metal:.72,rough:.24}),c=D(s?16639626:r.accent,{metal:.35,rough:.2,emissive:r.glow,eInt:.75});i.add(M($(6.4,3.2,6.2),D(r.body,{metal:.52,rough:.32}),0,.4,0));const l=o?4:s?1:2;for(let u=0;u<l;u++){const d=(u-(l-1)/2)*(o?2:2.6),f=zn(i,s?15.2:o?8.4:9.2,s?1.05:.7,a,d,.7,2.2,u===0?"barrel":`barrel${u}`);f.add(M(ti(s?1.15:.7,s?2.8:2.2,7),c,0,0,s?16.4:o?9.4:10.2,!1)),Pr(f,s?17.2:o?10.2:11,r.glow)}if(o&&(i.add(M($(10.4,1.8,3.8),c,0,2.4,-1.4)),i.add(M($(9.2,2.2,2.2),a,0,.2,-3.2))),s){const u=M(_t(1.8,8,6),c,0,3.2,-1.6,!1);u.name="core",i.add(u),i.add(M($(2.2,4.4,2.2),a,0,2.4,-3))}return Ot(t,15),t}function jm(n,e){return n>=2?e==="b"?1096065:16007006:n>=1?16096779:3718648}function S3(n,e){const t=jm(n,e),i=new Ae;i.name="tierKit";const r=M(He(12.4,.72,8,24),D(t,{metal:.22,rough:.14,emissive:t,eInt:2.15}),0,.7,0,!1);r.rotation.x=Math.PI/2,r.name="tierRing",i.add(r);const s=M(He(8.2,.22,6,18),D(t,{metal:.4,rough:.2,emissive:t,eInt:1.25}),0,3.1,0,!1);s.rotation.x=Math.PI/2,s.name="tierTrim",i.add(s);const o=n>=2?3:n>=1?2:1;for(let a=0;a<o;a++){const c=-Math.PI/2+(a-(o-1)/2)*.46,l=M(Lt(1.15),D(t,{metal:.3,rough:.18,emissive:t,eInt:1.7}),Math.cos(c)*11.2,1.7,Math.sin(c)*11.2,!1);l.name=`tierPip${a}`,i.add(l)}return i}function Fc(n,e,t,i=null,r=!0){const o=Math.max(0,Math.min(n==="hq"?3:2,Math.floor(e)));let a;switch(n){case"hq":a=ZE(o);break;case"waterMill":a=jE(o);break;case"windTurbine":a=e3(o);break;case"solarArray":a=i==="core"?n3(o):i==="wing"?i3(o):t3(o);break;case"fusion":a=r3(Math.min(2,o));break;case"pylon":a=Sp(o);break;case"capacitor":a=s3(o);break;case"extractor":a=o3(o);break;case"pulse":a=a3(o,t);break;case"tesla":a=c3(o,t);break;case"railgun":a=l3(o,t);break;case"mortar":a=u3(o,t);break;case"cryo":a=d3(o,t);break;case"prism":a=f3(o,t);break;case"geothermal":a=h3(o);break;case"tidal":a=p3(o);break;case"nuclear":a=m3(o);break;case"relay":a=g3(o);break;case"radar":a=v3(o);break;case"refinery":a=x3(o);break;case"beacon":a=_3(o);break;case"emp":a=M3(o,t);break;case"flak":a=y3(o,t);break;case"missile":a=b3(o,t);break;default:a=Sp(o);break}return a.add(S3(Math.min(2,o),t)),a.userData.tier=o,a.userData.branch=t,r?YE(a,KE[n]??8057087,o,n):a}function w3(n){const e=new Ae;if(e.userData.kind=`resource:${n}`,n==="iron"){const t=D(2764854,{metal:.72,rough:.42}),i=D(9279395,{metal:.88,rough:.28,emissive:7175308,eInt:.22}),r=D(14016232,{metal:.94,rough:.16,emissive:12043990,eInt:.38}),s=D(16756810,{metal:.28,rough:.22,emissive:16742936,eInt:1.55}),o=D(12964060,{metal:.7,rough:.22,emissive:9085112,eInt:.55});e.add(M(ai(8.6,1.6),D(1843752,{metal:.4,rough:.7}),0,.8,0));const a=[[.2,4.6,.1,4.6,5.4,4.2],[3.8,3.4,1.6,3.2,3.8,2.8],[-3.6,3.1,-1.2,3,3.4,2.7],[1.5,2.8,-3.4,2.6,2.8,2.4],[-2.4,2.5,3.2,2.4,2.6,2.2],[.4,6.8,-.6,2.2,3.2,2]];for(const[l,u,d,f,h,p]of a){const v=M(un(1),i,l,u,d);v.scale.set(f,h,p),v.rotation.set(l*.08,d*.12,u*.04),e.add(v);const m=M(Cr(.7),r,l*.7,u+h*.42,d*.7,!1);m.scale.set(f*.42,h*.22,p*.42),e.add(m)}const c=[[.4,5.2,1.6,.2],[-1.8,3.8,.4,-.5],[2.2,3.6,-1.4,.7],[-.6,6.4,-1.1,.1]];for(const[l,u,d,f]of c){const h=M($(3.4,.28,.42),s,l,u,d,!1);h.rotation.y=f,h.name="core",e.add(h),e.add(M($(2.2,.16,.22),o,l,u+.22,d,!1))}e.add(M(un(1.5),t,4.6,1.6,-2.8)),e.add(M(un(1.2),t,-4.4,1.4,2.6))}else if(n==="crystal"){const t=D(14137087,{metal:.12,rough:.08,emissive:11889663,eInt:1.2,opacity:.82}),i=D(10155775,{metal:.1,rough:.08,emissive:2282478,eInt:1.05,opacity:.78}),r=D(1709092,{metal:.28,rough:.7});e.add(M(ai(7.8,1.5),r,0,.75,0)),e.add(M(un(2.4),r,-2.6,1.8,1.4)),e.add(M(un(2.1),r,2.8,1.6,-1.6));const s=[[.1,8.4,0,1.5,9.6,t],[3.1,6.2,1.2,1.05,6.8,i],[-3,5.8,-1.1,1,6.2,t],[1.3,5.4,-3,.85,5.4,i],[-1.5,5,3,.8,5,t],[2.2,4.4,2.6,.7,4.2,i]];for(const[o,a,c,l,u,d]of s){const f=M(Lt(l),d,o,a,c,!1);f.scale.set(.55,u/(l*2),.55),f.rotation.z=o*.06,f.rotation.x=c*.05,o===.1&&(f.name="core"),e.add(f)}}else{const t=D(8257490,{metal:.18,rough:.1,emissive:3014584,eInt:1.35}),i=D(16769162,{metal:.78,rough:.16,emissive:16760896,eInt:.7});e.add(M(ai(8,2.2),D(1454120,{metal:.45,rough:.36}),0,1.1,0)),e.add(M(le(1.15,1.7,10.5,6),i,0,7.2,0));const r=M(Cr(3.6),t,0,14.6,0,!1);r.name="core",e.add(r);const s=M(He(5,.28,8,18),t,0,14.6,0,!1);Gn(s,"ring0",1.1),e.add(s);const o=M(He(3.6,.18,6,16),i,0,14.6,0,!1);Gn(o,"ring1",-1.4),e.add(o),e.add(M(Lt(1.6),i,3.6,10.4,.6,!1)),e.add(M(Lt(1.4),t,-3.2,9.6,-.8,!1))}return e.scale.setScalar(2.55),e}function E3(n,e,t,i,r,s,o){const a=M(le(.28,.42,i*.42,5),o,e,i*.2,t,!1);a.rotation.z=r,n.add(a);const c=3;for(let l=0;l<c;l++){const u=M(ti(1.7-l*.28,i*.38,6),s,e+r*1.4,i*.38+l*i*.2,t,!1);u.rotation.z=r*.6,n.add(u)}}function T3(n){if(n==="plains"){const e=new Ae;e.userData.kind="landmark:plains";const t=D(6205016,{metal:.03,rough:.86,emissive:2381864,eInt:.12}),i=D(8244328,{metal:.03,rough:.8}),r=D(9077880,{metal:.08,rough:.9});for(let o=0;o<7;o++){const a=o/7*Math.PI*2+.3,c=3.2+o%3*1.5,l=M(ti(.55,2.1+o%3*.35,4),o%2?t:i,Math.cos(a)*c,1.05,Math.sin(a)*c,!1);l.rotation.z=Math.cos(a)*.28,l.rotation.x=Math.sin(a)*.16,e.add(l)}e.add(M(un(.7),r,4.4,.45,-2.2,!1)),e.add(M(un(.5),r,-3.8,.35,3.1,!1)),e.add(M(Cr(.42),r,1.2,.3,4.6,!1));const s=M(_t(3.4,7,5),D(4028997,{metal:.03,rough:.9}),-1.2,.15,-.6,!1);return s.scale.set(1.3,.18,1.05),e.add(s),e}if(n==="stream"){const e=new Ae;e.userData.kind="landmark:stream";const t=D(6969928,{metal:.08,rough:.88}),i=D(9274488,{metal:.1,rough:.84}),r=D(7002367,{metal:.28,rough:.08,emissive:3061482,eInt:.95,opacity:.86}),s=D(14153471,{metal:.05,rough:.1,emissive:8246268,eInt:.7,opacity:.45}),o=M($(3.2,1.5,12.5),t,-6.2,.35,0,!1);o.rotation.z=.28;const a=M($(3.2,1.5,12.5),t,6.2,.35,0,!1);a.rotation.z=-.28,e.add(o,a);const c=M(le(6.4,6.8,.22,14),r,0,.15,0,!1);c.name="water",e.add(c);for(let u=0;u<3;u++){const d=M($(4.6,.06,.28),s,-1.2+u*1.1,.32,-2.4+u*2.2,!1);d.name="flow",d.userData.flow=u,e.add(d)}e.add(M(un(.7),i,-5.4,.7,3.4,!1)),e.add(M(un(.55),i,5.2,.62,-2.8,!1)),e.add(M(Cr(.4),i,4.6,.5,3.6,!1));const l=D(3111512,{metal:.04,rough:.74});return e.add(M(le(.16,.22,4.4,4),l,-5.6,2.2,-3.2,!1)),e.add(M(le(.14,.2,3.6,4),l,5.5,1.9,2.4,!1)),e}if(n==="highland"){const e=new Ae;e.userData.kind="landmark:highland";const t=D(11569496,{metal:.06,rough:.82}),i=D(4866104,{metal:.12,rough:.86}),r=D(12886122,{metal:.08,rough:.7}),s=[[0,1.1,7.4],[0,2.5,6.6],[0,3.8,5.7]];for(const[a,c,l]of s)e.add(M(le(l,l*1.04,1.15,6),c>3?r:c>2?t:i,a,c,.2,!1));const o=M($(11.5,.7,1.3),r,0,4.5,5.2,!1);return e.add(o),e.add(M($(1.2,.7,10.2),i,-5.4,4.4,0,!1)),e.add(M(un(1.5),i,3.4,4.8,-2.2,!1)),e.add(M(un(1.1),t,-2.8,4.6,2.4,!1)),e}return null}function A3(){const n=new Ae;n.userData.kind="portal";const e=D(16735610,{metal:.15,rough:.18,emissive:16724821,eInt:1.15,opacity:.82}),t=D(16747168,{metal:.1,rough:.12,emissive:16733559,eInt:.9,opacity:.35,side:kt});n.add(M(ai(6.4,1.2),D(2757664,{metal:.4,rough:.4}),0,.6,0));for(let c=0;c<3;c++){const l=c*Math.PI*2/3;n.add(M($(1.1,8.5,1.1),D(4857904,{metal:.5,rough:.35}),Math.cos(l)*6.2,5,Math.sin(l)*6.2))}const i=M(He(7.4,.42,8,22),e,0,9.2,0,!1);Gn(i,"ring0",.8);const r=M(He(5.6,.28,8,18),e,0,9.2,0,!1);Gn(r,"ring1",-1.2);const s=M(le(5.2,5.2,.18,16),t,0,9.2,0,!1),o=M(Cr(1.6),D(16765148,{emissive:16735610,eInt:1.3,metal:.1}),0,9.2,0,!1);o.name="core";const a=new Ae;return nt(a,"y",.55),a.position.y=9.2,a.add(M($(.25,.25,10.4),e,0,0,0,!1)),a.add(M($(10.4,.25,.25),e,0,0,0,!1)),n.add(i,r,s,o,a),n}function R3(n,e=null){const t=new Ae;switch(t.userData.kind=n,t.userData.bossId=e,n){case"swarmer":{const r=D(16735610,{metal:.42,rough:.32,emissive:11149892,eInt:.48}),s=D(2757144,{metal:.5,rough:.38});t.add(M($(5.4,1.5,7.2),r,0,3.4,0)),t.add(M($(3.2,1.2,2.4),s,0,4.5,1.6)),t.add(M(_t(.7,6,5),D(16769256,{emissive:16735610,eInt:1.1}),0,4.4,3.4,!1));const o=new Ae;o.position.y=5.6;for(const[a,c]of[[-2.8,-2.2],[2.8,-2.2],[-2.8,2.2],[2.8,2.2]])o.add(M(le(1.45,1.45,.14,8),s,a,0,c));nt(o,"y",12),t.add(o);break}case"brute":{const r=D(12077628,{metal:.68,rough:.28}),s=D(4857884,{metal:.55,rough:.36}),o=D(15253626,{metal:.72,rough:.22,emissive:9067032,eInt:.22});t.add(M($(9.2,6,11.4),r,0,5.6,0)),t.add(M($(7,2.8,5.6),s,0,9.4,1)),t.add(M($(11.2,1.6,3.4),o,0,7.2,.2)),t.add(M($(2.6,4.4,2.6),s,-4,2.6,3.2)),t.add(M($(2.6,4.4,2.6),s,4,2.6,3.2)),t.add(M($(2.6,4.4,2.6),s,-4,2.6,-3.2)),t.add(M($(2.6,4.4,2.6),s,4,2.6,-3.2)),t.add(M($(1.6,.7,3),D(16746598,{emissive:16729122,eInt:.85}),0,9.6,3.8,!1));break}case"shield":{const r=D(6982911,{metal:.45,rough:.3,emissive:3364266,eInt:.35});t.add(M(le(2.6,3.2,4.8,6),r,0,3.8,0)),t.add(M(ai(3.6,1.4),D(2767464,{metal:.5,rough:.35}),0,6.6,0));const s=M(_t(6.4,6,5),D(10405119,{metal:.08,rough:.08,emissive:6988031,eInt:.7,opacity:.3,side:kt}),0,5.2,0,!1);s.name="shield",t.add(s);const o=M(He(6.6,.18,6,6),D(12178687,{emissive:6988031,eInt:.9}),0,5.2,0,!1);Gn(o,"ring0",.7),t.add(o);break}case"flanker":{const r=D(16747069,{metal:.42,rough:.28,emissive:11158544,eInt:.35}),s=D(4859920,{metal:.5,rough:.38}),o=M(ti(2.1,10.4,5),r,0,5.4,1);o.rotation.x=Math.PI/2,t.add(o),t.add(M($(8.8,.28,2.2),r,0,5.2,-.4)),t.add(M(le(1.6,1.8,.5,10),D(8057087,{emissive:2282478,eInt:.8,opacity:.55}),0,3.6,0,!1)),t.add(M($(1.4,1.2,2.8),s,0,5.8,-2.6)),t.add(M(_t(.5,6,5),D(16769200,{emissive:16747069,eInt:1}),0,5.6,4.8,!1));break}case"leech":{const r=D(8141549,{metal:.4,rough:.3,emissive:5972406,eInt:.55}),s=D(3018852,{metal:.5,rough:.36});t.add(M(Lt(3.4),r,0,5,0)),t.add(M(le(.5,.7,4.8,6),s,0,2.4,0));const o=M(He(4.6,.22,8,16),D(12616956,{emissive:11032055,eInt:1.1}),0,5,0,!1);o.name="emp",Gn(o,"ring0",1.6),t.add(o),t.add(M(_t(.8,6,5),D(16109822,{emissive:12616956,eInt:1.2}),0,5.2,2.8,!1));break}case"splitter":{const r=D(6809849,{metal:.18,rough:.16,emissive:2282478,eInt:.7}),s=D(1461859,{metal:.4,rough:.32});t.add(M(Lt(4.2),r,0,6.2,0)),t.add(M($(3.2,4.6,3.2),s,-3.4,3.2,0)),t.add(M($(3.2,4.6,3.2),s,3.4,3.2,0)),t.add(M(Ir(2.2),r,0,11.2,0,!1));break}case"shard":{const r=D(10875900,{metal:.16,rough:.14,emissive:6809849,eInt:.85});t.add(M(Ir(2.4),r,0,3.6,0,!1)),t.add(M(Lt(1.3),r,0,2.2,0));break}case"boss":{const r=e==="dreadnought",s=e==="leviathan",o=D(r?1841431:s?1973067:6955056,{metal:.7,rough:.28}),a=D(r?789001:s?988970:2756632,{metal:.55,rough:.38}),c=D(r?16347926:s?8490232:16731501,{metal:.25,rough:.2,emissive:r?15357964:s?6514417:16724821,eInt:.95});t.add(M($(r?18.5:14.5,r?7.4:6.2,r?28:22),o,0,6,0)),t.add(M($(10.2,3.6,9),a,0,10.2,-1.4)),t.add(M($(r?22:16.5,2.4,4.8),o,0,6.8,2.2)),t.add(M($(3.6,2.8,7.2),a,-8,6.2,1)),t.add(M($(3.6,2.8,7.2),a,8,6.2,1)),Pn(t,M(le(1.2,1.5,6.2,7),a,-4.6,7,9.2)).rotation.x=Math.PI/2,Pn(t,M(le(1.2,1.5,6.2,7),a,4.6,7,9.2)).rotation.x=Math.PI/2,r&&(t.add(M($(5.2,5,12.4),a,-12.4,7.8,-2.2)),t.add(M($(5.2,5,12.4),a,12.4,7.8,-2.2)),t.add(M(le(1.9,2.4,10.4,8),o,0,16.2,-4.2)),t.add(M($(8.4,2.2,6.2),o,0,12.4,6.4)),t.add(M(le(1.4,1.7,7.2,7),a,-6.2,8.2,11.2)).rotation.x=Math.PI/2,t.add(M(le(1.4,1.7,7.2,7),a,6.2,8.2,11.2)).rotation.x=Math.PI/2);const l=M(Cr(r?3.2:2.6),c,0,r?14.2:12.6,-1.2,!1);l.name="core",t.add(l);const u=M(He(r?6.2:4.8,.3,6,14),c,0,r?14.2:12.6,-1.2,!1);Gn(u,"ring0",1.4),t.add(u);const d=M(_t(r?16.4:13.4,12,8),D(r?16628340:s?10859772:16747168,{metal:.05,rough:.1,emissive:r?15357964:s?6514417:16731501,eInt:.4,opacity:.18,side:kt}),0,7.6,0,!1);d.name="shield",t.add(d);break}case"drone":{const r=D(16478597,{metal:.42,rough:.3,emissive:12456508,eInt:.62}),s=D(2757144,{metal:.5,rough:.38});t.add(M($(5.4,1.6,7),r,0,3.4,0)),t.add(M($(3.2,1.2,2.4),s,0,4.6,1.4)),t.add(M(_t(.7,6,5),D(16769256,{emissive:16478597,eInt:1.2}),0,4.2,3.4,!1));const o=new Ae;o.position.y=5.2;for(const[a,c]of[[-3,-2.4],[3,-2.4],[-3,2.4],[3,2.4]])o.add(M(le(1.55,1.55,.16,8),s,a,0,c)),o.add(M($(.28,.12,2.6),r,a,.08,c,!1));nt(o,"y",14),t.add(o);break}case"gunship":{const r=D(16347926,{metal:.68,rough:.28}),s=D(4396039,{metal:.55,rough:.36});t.add(M($(12.2,5.2,18.4),r,0,5.8,0)),t.add(M($(8.2,2.8,7.2),s,0,9.2,-1.4)),t.add(M($(16.4,.7,4),r,0,6,.4)),t.add(M(le(1.3,1.6,5.4,7),s,-4,5.6,8.4)).rotation.x=Math.PI/2,t.add(M(le(1.3,1.6,5.4,7),s,4,5.6,8.4)).rotation.x=Math.PI/2;const o=new Ae;o.position.y=8.4,nt(o,"y",10),o.add(M($(16.4,.18,1.1),s,0,0,-2.2)),o.add(M($(1.1,.18,16.4),s,0,0,-2.2)),t.add(o),t.add(M(_t(.9,6,5),D(16772565,{emissive:16347926,eInt:1.1}),0,9.4,3.8,!1));break}case"interceptor":{const r=D(6333946,{metal:.45,rough:.28,emissive:2450411,eInt:.5});t.add(M(ti(2.8,13.2,6),r,0,5.4,1.4)).rotation.x=Math.PI/2,t.add(M($(12.4,.36,3),r,0,5.2,-.8)),t.add(M($(2.2,2.4,3.4),r,0,6.6,-3.4));const s=M(_t(7.4,8,6),D(12573694,{metal:.08,rough:.08,emissive:6333946,eInt:.85,opacity:.38,side:kt}),0,5.4,0,!1);s.name="shield",t.add(s);break}case"carrier":{const r=D(10980346,{metal:.42,rough:.3,emissive:8141549,eInt:.55}),s=D(3018852,{metal:.5,rough:.36});t.add(M($(11.2,5,14.6),r,0,5.8,0)),t.add(M($(5,3.8,5),s,-5.4,4.6,0)),t.add(M($(5,3.8,5),s,5.4,4.6,0)),t.add(M($(3.2,2.2,6.4),s,0,4.2,6.2)),t.add(M(Lt(2.8),r,0,9.6,0,!1)),t.add(M(_t(1.1,6,5),D(16109822,{emissive:12616956,eInt:1.1}),0,9.8,2.4,!1));break}case"disruptor":{const r=D(12616956,{metal:.4,rough:.3,emissive:8266446,eInt:.65}),s=D(3868516,{metal:.5,rough:.36});t.add(M(Lt(4.4),r,0,5.6,0)),t.add(M(le(.7,1,6.2,6),s,0,2.6,0)),t.add(M(_t(1,6,5),D(16109822,{emissive:12616956,eInt:1.2}),0,5.8,3.4,!1));const o=M(He(6.2,.28,8,16),D(15324671,{emissive:12616956,eInt:1.2}),0,5.6,0,!1);o.name="emp",Gn(o,"ring0",1.8),t.add(o);const a=M(He(4.4,.18,8,14),D(16109822,{emissive:15324671,eInt:1}),0,5.6,0,!1);a.rotation.x=Math.PI/2,nt(a,"y",2.2),t.add(a);break}}const i=n==="boss"?e==="dreadnought"?2.35:2.05:n==="brute"||n==="splitter"||n==="gunship"||n==="carrier"?1.78:n==="shard"||n==="drone"?1.28:1.62;return t.scale.setScalar(i),t}function C3(n){if(n==="none")return null;const e=new Ae;if(e.userData.kind=`landmark:${n}`,n==="geothermal"){const t=D(4860444,{metal:.16,rough:.82}),i=D(6961700,{metal:.12,rough:.74}),r=D(16734751,{metal:.08,rough:.28,emissive:16726784,eInt:1.25}),s=D(16756832,{metal:.05,rough:.2,emissive:16742944,eInt:.9,opacity:.55});for(let c=0;c<7;c++){const l=c/7*Math.PI*2,u=M(un(1.7),c%2?t:i,Math.cos(l)*5.2,1.3,Math.sin(l)*5.2,!1);u.scale.set(1.15,.7,.9),u.rotation.y=l,e.add(u)}const o=M(le(2.4,2.8,.7,8),r,0,.7,0,!1);o.name="core",e.add(o);const a=M($(6.4,.22,.45),r,.4,1.05,.2,!1);a.rotation.y=.6,a.name="core",e.add(a),e.add(M($(4.2,.18,.35),r,-.6,1.02,-1.1,!1)).rotation.y=-.8;for(let c=0;c<3;c++){const l=M(_t(1.3-c*.18,6,5),s,(c-1)*1.1,3.2+c*1.3,c%2*.6,!1);l.name="steam",l.userData.steam=c,e.add(l)}return e}if(n==="saltflat"){const t=D(16052194,{metal:.18,rough:.22,emissive:16115376,eInt:.28}),i=D(15194024,{metal:.12,rough:.4}),r=D(9073496,{metal:.1,rough:.8}),s=M(le(7.2,7.4,.28,6),i,0,.2,0,!1);return e.add(s),e.add(M(Lt(1.5),t,2.6,1.1,-1.4,!1)),e.add(M(Lt(1.15),t,-2.4,.9,1.8,!1)),e.add(M(Ir(1.05),t,.3,1.2,2.4,!1)),e.add(M($(3.2,.18,.7),t,-.4,.42,-2.6,!1)),e.add(M(un(1.3),r,4.2,1,2.6,!1)),e.add(M(un(.9),r,-4,.8,-2.2,!1)),e}if(n==="rapids"){const t=D(15268863,{metal:.04,rough:.16,emissive:12578815,eInt:.75,opacity:.78}),i=D(14218495,{metal:.02,rough:.1,emissive:10148080,eInt:.35,opacity:.32}),r=[[2.2,.85,-1.4,1.5],[-2.4,.7,1.6,1.2],[.4,1,2.4,1.05],[-.8,.8,-2.2,.9],[1.4,.75,.6,.8]];for(const[o,a,c,l]of r){const u=M(_t(l,6,5),t,o,a,c,!1);u.name="foam",e.add(u)}const s=M(_t(2.4,7,5),i,.2,2.2,.1,!1);return s.name="steam",e.add(s),e}if(n==="thicket"){const t=D(3811356,{metal:.06,rough:.9}),i=D(1727548,{metal:.03,rough:.8,emissive:867112,eInt:.12}),r=D(2058840,{metal:.03,rough:.78,emissive:1265220,eInt:.1}),s=D(4020792,{metal:.04,rough:.88});[[.2,-.4,8.4,.04],[3.4,1.6,6.6,-.12],[-3.2,1.8,7.2,.1],[2.2,-3.2,5.8,.16],[-2.6,-2.8,6.4,-.08],[4.4,-1.4,5.2,.06],[-4.2,-.6,5.6,-.14]].forEach(([c,l,u,d],f)=>E3(e,c,l,u,d,f%2?i:r,t));const a=M(un(1.5),s,1.1,1,2.4,!1);return a.scale.set(1.2,.7,1),e.add(a),e.add(M(un(1.05),s,-2.2,.7,-1.2,!1)),e}if(n==="bridge"){const t=D(9077112,{metal:.28,rough:.55}),i=D(8057087,{emissive:2282478,eInt:.8});return e.add(M($(16.5,1.1,6.4),t,0,1.1,0)),e.add(M($(16.8,.22,.35),i,0,1.8,3,!1)),e.add(M($(16.8,.22,.35),i,0,1.8,-3,!1)),e}if(n==="relic"){const t=D(9071178,{metal:.45,rough:.5}),i=D(16639626,{emissive:16096779,eInt:.7});return e.add(M(le(1.4,1.8,7.2,6),t,0,3.8,0)),e.add(M($(5.4,.5,.5),t,0,6.4,0)),e.add(M(Lt(1.3),i,0,8,0,!1)),e}if(n==="capacitor"){const t=D(3359061,{metal:.55,rough:.32}),i=D(8057087,{emissive:2282478,eInt:.9});e.add(M(le(2.4,2.6,6.4,8),t,0,3.4,0));const r=M(He(2.8,.18,8,14),i,0,4.6,0,!1);return Gn(r,"ring0",1.1),e.add(r),e}return null}function I3(){const n=new Nt({color:16056063,transparent:!0,opacity:.95,blending:Er,depthWrite:!1}),e=new je(Lt(2.15),n);return e.scale.set(.85,.85,1.85),e}function P3(){const n=new Ae;n.userData.kind="ridgeRock";const e=D(6051406,{metal:.1,rough:.92}),t=D(4077876,{metal:.12,rough:.9}),i=D(8226446,{metal:.16,rough:.7}),r=D(15199988,{metal:.04,rough:.55,emissive:12965088,eInt:.18}),s=M(ti(4.6,16.5,5),e,.2,8.4,.1);s.rotation.y=.35;const o=M(ti(3.2,12.2,5),t,4.2,6.4,-2.4);o.rotation.set(.08,.7,.12);const a=M(Ir(4.4),i,-3.8,6.6,2.2);a.scale.set(1,1.7,.85),a.rotation.z=.18,n.add(s,o,a);const c=M(ti(1.7,3.2,5),r,.2,15.4,.1,!1),l=M(ti(1.2,2.4,5),r,4.1,11.6,-2.3,!1);n.add(c,l);const u=M($(3.2,5.4,2.2),t,-1.6,2.8,-3.4);u.rotation.y=.4,n.add(u),n.add(M($(2.4,3.6,1.8),e,2.6,2,3.2));const d=[[5.4,1.1,2.2,1.3],[-5.2,.9,-1.6,1.1],[1.4,.8,5,.9],[-2.2,.7,4.4,.75]];for(const[f,h,p,v]of d){const m=M(un(v),t,f,h,p,!1);m.scale.set(1.1,.7,.9),n.add(m)}return n.scale.setScalar(2.35),n}function L3(){const n=new Ae;n.userData.kind="dune";const e=D(12882506,{metal:.04,rough:.88}),t=D(14727274,{metal:.03,rough:.8}),i=D(9071176,{metal:.08,rough:.84}),r=M(_t(5.4,8,6),e,0,1.5,0,!1);r.scale.set(1.55,.42,.72),r.rotation.y=.45;const s=M(_t(3.8,7,5),t,2.4,1.15,-2.2,!1);s.scale.set(1.35,.36,.62),s.rotation.y=-.3;const o=M($(8.2,.45,1.3),t,-.6,.7,2.4,!1);return o.rotation.y=.35,n.add(r,s,o),n.add(M(un(1.4),i,-3.6,1.1,-2.4,!1)),n.add(M(Ir(1.1),i,4.2,.9,2.2,!1)),n.scale.setScalar(2.25),n}function D3(n){const e=new Ae;e.userData.kind="cliff";const t=Math.max(3.2,n),i=[D(5916214,{metal:.08,rough:.9}),D(7231040,{metal:.07,rough:.86}),D(4865074,{metal:.1,rough:.92})],r=3;for(let s=0;s<r;s++){const o=t/r,a=M($(rt*.98,o*.96,2.4),i[s],0,-t+o*(s+.5),0,!1);e.add(a)}return e}function N3(n){const e=new Ae;e.userData.kind="salvage";const t=D(15003125,{metal:.92,rough:.18,emissive:12965092,eInt:.7}),i=D(6977156,{metal:.8,rough:.3,emissive:3819092,eInt:.25}),r=D(16765065,{metal:.45,rough:.16,emissive:16756800,eInt:1.25}),s=n==="shower"?2.15:n==="core"?2.45:1.85,o=new Ae;if(o.name="spin",o.userData.spinAxis="y",o.userData.spinSpeed=n==="scrap"?1.6:1.15,n==="scrap"){const d=M(un(3.1),t,0,.4,0,!1);d.scale.set(1.2,.78,.95),o.add(d),o.add(M(Ir(1.7),i,1.8,.6,.5,!1))}else if(n==="core"){const d=M($(5.6,2.3,2.9),t,0,.5,0,!1);d.rotation.y=.3,o.add(d),o.add(M($(4.1,1.7,2.3),i,.4,2.1,.2,!1)),o.add(M(Lt(1.4),r,-1.6,1.8,.7,!1))}else o.add(M($(4.6,1.9,2.5),t,0,.5,0,!1)),o.add(M(un(1.9),i,2.1,.9,.9,!1)),o.add(M(Ir(1.5),r,-1.8,1.1,-.6,!1));const a=M($(1.6,.12,.18),r,.4,1.1,.7,!1);a.name="core",o.add(a),e.add(o);const c=M(He(n==="core"?3.6:2.9,.18,6,16),D(16765065,{metal:.3,rough:.2,emissive:16757322,eInt:.95,opacity:.85}),0,-1.4,0,!1);Gn(c,"ring0",1.3),e.add(c);const l=M(He(n==="core"?4.3:3.5,.1,6,16),D(14148334,{metal:.4,rough:.18,emissive:12965092,eInt:.55,opacity:.55}),0,-1.2,0,!1);Gn(l,"ring1",-.8),e.add(l);const u=M(_t(1.15,8,6),D(16770992,{metal:.1,rough:.12,emissive:16760918,eInt:1.4,opacity:.9}),0,2.6,0,!1);return u.name="core",e.add(u),e.scale.setScalar(s),e}function k3(n,e){n.traverse(t=>{const i=t;if(!i.isMesh)return;const r=Array.isArray(i.material)?i.material:[i.material];for(const s of r)s instanceof ni&&e(s,i)})}function U3(n,e){const t=n.userData.spinSpeed??2.2;if(n.userData.flatRing){n.quaternion.setFromAxisAngle(HE,e*t),n.quaternion.multiply(Qm);return}const i=n.userData.spinAxis??"z";n.rotation[i]=e*t}function F3(n){if(n.userData.kind!=="windTurbine")return;const e=n.userData.biome==="highland"||n.position.y>=9.2,t=n.getObjectByName("mast"),i=n.getObjectByName("hub"),r=n.getObjectByName("anchor"),s=n.userData.mastH??38,o=e?1.38:1;t&&(t.scale.y=o,t.position.y=s*o/2+1.2),i&&(i.position.y=s*o+1.4),r&&(r.position.y=s*o+3.2)}function cl(n,e,t,i){F3(n),n.traverse(d=>{if((d.name==="spin"||d.name==="ring0"||d.name==="ring1")&&U3(d,e),d.name==="water"){d.position.y=.15+Math.sin(e*2.2+d.id)*.06;const f=d.material;f instanceof ni&&(f.emissiveIntensity=.5+Math.sin(e*3.1)*.16)}if(d.name==="flow"){const f=d.userData.flow??0;d.position.z=-2.4+(e*3.4+f*2.2)%7-1.2}if(d.name==="foam"){d.userData.baseY===void 0&&(d.userData.baseY=d.position.y);const f=.86+Math.sin(e*5.2+d.id)*.16;d.scale.setScalar(f),d.position.y=d.userData.baseY+Math.sin(e*4.4+d.id)*.12}if(d.name==="steam"){const f=d.userData.steam??0;d.position.y=3.1+f*1.25+(e*1.4+f)%2.4;const h=d.material;h instanceof ni&&(h.opacity=.22+Math.sin(e*2.4+f)*.1,h.transparent=!0)}});const r=.72+Math.sin(e*3.1)*.28,s=[];n.traverse(d=>{d.name==="core"&&s.push(d)});for(const d of s){d.userData.baseScaleX===void 0&&(d.userData.baseScaleX=d.scale.x,d.userData.baseScaleY=d.scale.y,d.userData.baseScaleZ=d.scale.z);const f=.94+r*.1;d.scale.set(d.userData.baseScaleX*f,d.userData.baseScaleY*f,d.userData.baseScaleZ*f);const h=d;if(h.isMesh&&h.material instanceof ni){const p=h.material.userData.baseEmissiveIntensity??1;h.material.emissiveIntensity=p*(.75+r*.55)}}const o=n.getObjectByName("head");o&&i?.angle!==void 0&&(o.rotation.y=Math.PI/2-i.angle);const a=i?.recoil??0;n.traverse(d=>{if(d.name!=="barrel"&&!d.name.startsWith("barrel"))return;const f=d.userData.restX??d.position.x,h=d.userData.restY??d.position.y,p=d.userData.restZ??d.position.z;d.userData.restX=f,d.userData.restY=h,d.userData.restZ=p,d.position.set(f,h,p);const v=a*2.6;d.userData.recoilAxis==="y"?d.position.y-=v*.45:d.translateZ(-v)});const c=i?.firing??!1,l=i?.unpowered??!1;(l||c||!!n.userData.wasUnpowered||!!n.userData.wasFiring)&&k3(n,(d,f)=>{const h=d.userData.baseEmissiveIntensity??d.emissiveIntensity,p=d.userData.baseColor??d.color.getHex();f.name!=="core"&&(d.emissiveIntensity=h),d.color.setHex(p),c&&(f.name==="muzzleGlow"||f.parent?.name==="muzzle")&&(d.emissiveIntensity=h*1.8+.4),l&&(d.emissiveIntensity*=.12,d.color.multiplyScalar(.42))}),n.userData.wasUnpowered=l,n.userData.wasFiring=c}let Ut=null;const to=new Map,Ti=new Map,qr=new Map,Za=new Map,Do=new Map,No=new Map,Qa=new Map,ja=[],Gi=new Ae,Pt=new Ae,Ei=new Ae,Mr=new Ae,Rs=new Ae;let Si=null,Kl="";const Qi=new $M,ci=new Be,eg=new Vi(new N(0,1,0),0);let tg=-1,wp="",Es=0;function ji(n,e,t=0){const i=Je(n,e);return new N(i.x,t*18,i.y)}function yr(n){return(n?.elevation??.25)*(26/18)}function hc(n){if(!Ut)return;const e=Math.min(window.devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;Ut.renderer.setPixelRatio(e),Ut.renderer.setSize(t,i,!1),Ut.camera.aspect=t/Math.max(1,i),Ut.camera.updateProjectionMatrix()}function O3(){return{x:0,y:0,zoom:.78,zoomTarget:.78,tilt:.98}}function B3(n){if(Ut&&Ut.canvas===n)return Ut;const e=new Zm({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});e.setClearColor(461586,1),e.shadowMap.enabled=!0,e.shadowMap.type=zo,e.outputColorSpace=On,e.toneMapping=nl,e.toneMappingExposure=1.28;const t=new Am;t.fog=new pf(461586,1600,4200);const i=new Qn(48,1,2,3200);t.add(Ei,Mr,Rs,Gi,Pt);const r=new Um(12049663,2759696,.78);t.add(r);const s=new Fs(16769720,1.72);s.position.set(180,320,90),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=20,s.shadow.camera.far=900,s.shadow.camera.left=-420,s.shadow.camera.right=420,s.shadow.camera.top=420,s.shadow.camera.bottom=-420,t.add(s);const o=new Fs(9099519,.52);o.position.set(-160,90,-140),t.add(o);const a=new Fs(16761994,.22);return a.position.set(40,60,180),t.add(a),Ut={renderer:e,scene:t,camera:i,canvas:n},hc(n),Ut}function z3(n){Ei.clear(),to.clear(),Ti.clear();const e=GE();for(const t of n.tiles.values()){const i=Math.max(.08,t.elevation),r=new je(e,qE(t.biome,t.q,t.r)),s=ji(t.q,t.r,0),o=Math.max(7,i*26);r.position.set(s.x,o*.5,s.z),r.scale.set(mt*.985,o,mt*.985),r.receiveShadow=!0,r.castShadow=t.impassable,r.userData.hex={q:t.q,r:t.r};const a=r.material;r.userData.baseColor=a.color.clone(),r.userData.baseEmissive=a.emissive.clone(),r.userData.fog=t.visible?0:t.explored?.42:1,Ei.add(r),to.set(ue(t.q,t.r),r);const c=i*26;if(t.resource){const l=w3(t.resource);l.scale.multiplyScalar(t.resource==="iron"?1.12:1.05),l.position.set(s.x,c,s.z),Ei.add(l),Ti.set(`res_${t.q}_${t.r}`,l)}if(t.portal){const l=A3();l.position.set(s.x,c,s.z),Ei.add(l),Ti.set(`portal_${t.q}_${t.r}`,l)}if(t.biome==="ridge"||t.impassable){const l=P3();l.scale.y*=1.12,l.position.set(s.x,c,s.z),Ei.add(l),Ti.set(`rock_${t.q}_${t.r}`,l)}else if(t.biome==="desert"&&!t.resource){const l=L3();l.position.set(s.x+4,c,s.z-3),Ei.add(l),Ti.set(`dune_${t.q}_${t.r}`,l)}else if(!t.resource&&!t.portal&&t.biome!=="hq"){const l=T3(t.biome);l&&(l.scale.multiplyScalar(1.85),l.position.set(s.x,c,s.z),Ei.add(l),Ti.set(`mark_${t.q}_${t.r}`,l))}if(t.landmark&&t.landmark!=="none"){const l=C3(t.landmark);l&&(l.scale.multiplyScalar(t.landmark==="thicket"?1.65:1.8),l.position.set(s.x,c,s.z),Ei.add(l),Ti.set(`land_${t.q}_${t.r}`,l))}H3(n,t,s,c)}tg=n.seed}function H3(n,e,t,i){const r=_d(0,0,mt*.92),s=new Ae;let o=0;for(let a=0;a<6;a++){const c=r[a],l=r[(a+1)%6],u=(c.x+l.x)*.5,d=(c.y+l.y)*.5;let f,h=1/0;for(const g of yt(e)){const b=n.tiles.get(ue(g.q,g.r));if(!b)continue;const S=Je(b.q,b.r),y=Math.hypot(S.x-(t.x+u),S.y-(t.z+d));y<h&&(h=y,f=b)}const p=(e.elevation-(f?.elevation??0))*26;if(p<4.5)continue;const v=D3(p),m=Math.atan2(u,d);v.position.set(u,0,d),v.rotation.y=m,s.add(v),o+=1}o&&(s.position.set(t.x,i,t.z),Ei.add(s),Ti.set(`skirt_${e.q}_${e.r}`,s))}const Ep=new lt(1713203),W3=new lt(2371652);function G3(n){for(const e of n.tiles.values()){const t=ue(e.q,e.r),i=to.get(t);if(!i)continue;const r=i.material,s=e.visible?0:e.explored?.46:1,o=typeof i.userData.fog=="number"?i.userData.fog:s,a=o+(s-o)*.16;i.userData.fog=a;const c=i.userData.baseColor,l=i.userData.baseEmissive;c&&(r.color.copy(c),e.claimed||r.color.multiplyScalar(.62),r.color.lerp(a>.7?Ep:W3,a)),l&&r.emissive.copy(l).lerp(Ep,a),e.visible?(r.emissiveIntensity=e.claimed?.08:.02,e.biome==="stream"&&(r.emissive.setHex(1732505),r.emissiveIntensity=.18+Math.sin(n.time*2.4+e.q)*.06)):e.explored?r.emissiveIntensity=.03:r.emissiveIntensity=.01+Math.sin(n.time*1.4+e.q*.7+e.r)*.008;const u=G0(e),d=n.mode==="build"&&!!n.buildKind&&Ad(n.buildKind)&&e.visible&&Sr(n,n.buildKind,e)===null;for(const f of["res","portal","rock","dune","mark","land","skirt"]){const h=Ti.get(`${f}_${e.q}_${e.r}`);if(!h)continue;const p=d&&(f==="mark"||f==="land"||f==="dune");h.visible=u&&(e.visible||f==="rock"||f==="skirt")&&!p,h.traverse(v=>{const m=v;if(!m.isMesh)return;const g=Array.isArray(m.material)?m.material:[m.material];for(const b of g){const S=b;!S||!("opacity"in S)||(e.visible?(S.userData.fogBaseOpacity===void 0&&(S.userData.fogBaseOpacity=S.opacity),S.transparent=S.userData.fogBaseOpacity<1,S.opacity=S.userData.fogBaseOpacity):(S.userData.fogBaseOpacity===void 0&&(S.userData.fogBaseOpacity=S.opacity),S.transparent=!0,S.opacity=Math.min(S.userData.fogBaseOpacity,.28)))}})}}}function Ri(n,e){const t=n.tiles.get(ue(e.q,e.r)),i=ji(e.q,e.r,yr(t)),r=qr.get(e.id)?.getObjectByName("anchor");if(r){const s=new N;return r.getWorldPosition(s),s}return i.y+=e.kind==="pylon"?28:16,i}function Tp(n,e,t,i=14){const r=[];for(let s=0;s<=i;s++){const o=s/i,a=n.clone().lerp(e,o);a.y-=Math.sin(Math.PI*o)*t,r.push(a)}return r}function V3(n){const e=new Set;for(const t of n.structures.values()){e.add(t.id);let i=qr.get(t.id);const r=t.kind==="solarArray"?t.mega??Ld(n,t):null,s=`${t.kind}:${t.tier}:${t.branch??"-"}:${r??"-"}`;(!i||i.userData.key!==s)&&(i&&Mr.remove(i),i=Fc(t.kind,t.tier,t.branch,r),i.userData.key=s,Mr.add(i),qr.set(t.id,i));const o=n.tiles.get(ue(t.q,t.r)),a=ji(t.q,t.r,yr(o)),c=Math.max(0,t.dropT??0),l=c>0?Math.sin((1-c/.46)*Math.PI)*10+c*16:0;i.position.set(a.x,a.y+l,a.z);const u=t.flash>.28?1+(t.flash-.28)*.18:1;i.scale.setScalar((c>0?.82+(1-c/.46)*.18:1)*u),i.userData.biome=o?.biome??"plains";const d=ut(t.kind);cl(i,n.time,.016,{firing:t.firing,recoil:t.recoil,angle:t.angle,unpowered:d.isLoad&&!t.powered}),t.kind==="hq"&&QE(i,wd(n),n.time),(t.empT??0)>0&&i.traverse(f=>{const h=f;if(!h.isMesh)return;const p=h.material;p&&"emissiveIntensity"in p&&(p.emissiveIntensity=.2+Math.abs(Math.sin(n.time*28))*1.4)})}for(const[t,i]of qr)e.has(t)||(Mr.remove(i),qr.delete(t))}const ng=168;function ig(n,e,t){const i=Bc(e,t);return(n.tiles.get(ue(i.q,i.r))?.elevation??.25)*26}function dr(n,e,t,i,r=0){return ig(n,e,t)+ng+Math.sin(i*3.4+r)*2.4}function q3(n){const e=new Ae;e.userData.kind=n;const t=new je(new Ma(n==="boss"?18:n==="gunship"||n==="carrier"?13:9.2,20),new Nt({color:132631,transparent:!0,opacity:.52,depthWrite:!1}));t.name="flightShadow",t.rotation.x=-Math.PI/2,e.add(t);const i=new je(new Ni(n==="boss"?14.2:7.4,n==="boss"?17.2:9.4,22),new Nt({color:8057087,transparent:!0,opacity:.55,side:kt,depthWrite:!1}));i.name="flightRing",i.rotation.x=-Math.PI/2,e.add(i);const r=new lo(new Jt().setFromPoints([new N(0,0,0),new N(0,-ng,0)]),new ls({color:14870768,transparent:!0,opacity:.55}));r.name="flightDrop",e.add(r);const s=new Ae;s.name="hpBar";const o=new je(new js(n==="boss"?34:22,3.2),new Nt({color:132631,transparent:!0,opacity:.96,depthWrite:!1,side:kt})),a=new je(new js(n==="boss"?32.2:20.6,2.2),new Nt({color:3462041,transparent:!0,opacity:.98,depthWrite:!1,side:kt}));return a.name="hpFill",s.add(o,a),e.add(s),e}function X3(n){const e=new Set;for(const t of n.enemies){e.add(t.id);let i=Za.get(t.id);if(!i){i=q3(t.kind);const m=R3(t.kind,t.bossId);m.name="enemyModel",i.add(m),Mr.add(i),Za.set(t.id,i)}const r=ig(n,t.x,t.y),s=dr(n,t.x,t.y,n.time,t.x*.05);i.position.set(t.x,s,t.y);const o=Bc(t.x,t.y),a=n.tiles.get(ue(o.q,o.r));i.visible=jd(a);const c=i.getObjectByName("enemyModel");if(c&&t.pathIndex<t.path.length){const m=t.path[t.pathIndex],g=Je(m.q,m.r);c.rotation.y=Math.atan2(g.x-t.x,g.y-t.y)}i.traverse(m=>{if(m.isMesh){const g=m.material;g&&"emissiveIntensity"in g&&(g.emissiveIntensity=t.hitFlash>0?1.6:g.emissiveIntensity)}});const l=t.recoil*2.2;i.position.x-=l;const u=i.getObjectByName("flightShadow"),d=i.getObjectByName("flightRing"),f=i.getObjectByName("flightDrop"),h=r-s;u&&(u.position.y=h+.35),d&&(d.position.y=h+.55),f&&f.geometry.setFromPoints([new N(0,0,0),new N(0,h+.4,0)]);const p=i.getObjectByName("hpBar");if(p){p.position.set(0,t.kind==="boss"?34:22,0),Ut&&p.quaternion.copy(Ut.camera.quaternion);const m=p.getObjectByName("hpFill");if(m){const g=Math.max(0,Math.min(1,t.hp/Math.max(1,t.maxHp)));m.scale.x=Math.max(.04,g),m.position.x=-((t.kind==="boss"?32.2:20.6)*(1-g))/2,m.material.color.setHex(g>.45?3462041:g>.2?16498468:16007006)}}const v=i.getObjectByName("shield");v&&(v.visible=t.shield>.4),c&&cl(c,n.time,.016,{recoil:t.recoil})}for(const[t,i]of Za)e.has(t)||(Mr.remove(i),Za.delete(t))}function $3(n){const e=new Set,t=Array.isArray(n.drops)?n.drops:[];for(const i of t){e.add(i.id);let r=Qa.get(i.id);r||(r=N3(i.size),Mr.add(r),Qa.set(i.id,r));const s=n.tiles.get(ue(i.q,i.r)),o=(s?.elevation??.25)*26,a=Math.min(1,i.age/.42),c=Math.sin(a*Math.PI)*(i.size==="core"?16:12),l=a<1?a:1,u=8.5+Math.sin(n.time*2.6+i.x)*1.1;r.position.set(i.x,o+3.4+c*(1-l*.15)+u*l,i.y),r.visible=!!(s&&(s.visible||s.explored)),cl(r,n.time+i.age)}for(const[i,r]of Qa)e.has(i)||(Mr.remove(r),Qa.delete(i))}function Jl(n){return n===3?{core:15984895,glow:12616956}:n===2?{core:8057087,glow:2282478}:{core:16760952,glow:16096779}}function Y3(n){n.traverse(e=>{const t=e;t.isMesh&&t.geometry.dispose()})}function K3(n){const e=new Set;for(const i of n.wires){e.add(i.id);const r=n.structures.get(i.a),s=n.structures.get(i.b);if(!r||!s)continue;const o=Ri(n,r),a=Ri(n,s),c=6+o.distanceTo(a)*.04,l=Tp(o,a,c),u=new la(l),d=i.tier===3?1.85:i.tier===2?1.5:1.2,f=n.selectedWireId===i.id,h=new Ci(u,22,f?d*1.55:d,6,!1),p=new Ci(u,22,f?d*5.2:d*2.35,8,!1),v=new Ci(u,18,8.4,8,!1);let m=Do.get(i.id);if(m){const P=m.getObjectByName("core"),L=m.getObjectByName("halo");let F=m.getObjectByName("hit");P.geometry.dispose(),L.geometry.dispose(),P.geometry=h,L.geometry=p,F?(F.geometry.dispose(),F.geometry=v):(F=new je(v,new Nt({transparent:!0,opacity:0,depthWrite:!1})),F.name="hit",m.add(F)),F.userData.wireId=i.id}else{m=new Ae;const P=Jl(i.tier),L=new je(h,new ni({color:P.core,emissive:P.glow,emissiveIntensity:.2,metalness:.55,roughness:.42}));L.name="core";const F=new je(p,new Nt({color:P.glow,transparent:!0,opacity:0,blending:Er,depthWrite:!1}));F.name="halo";const H=new je(v,new Nt({transparent:!0,opacity:0,depthWrite:!1}));H.name="hit",H.userData.wireId=i.id,m.add(L,F,H),Rs.add(m),Do.set(i.id,m)}const g=m.getObjectByName("core"),b=m.getObjectByName("halo"),S=g.material,y=b.material,A=Jl(i.tier),R=i.flowW>.4||i.load>.01||r.powered||s.powered;if(i.overloaded||i.load>1){const P=.55+Math.sin(n.time*16)*.45;S.color.setHex(16739194),S.emissive.setHex(16724821),S.emissiveIntensity=.7+P,S.metalness=.35,S.roughness=.28,y.color.setHex(16724821),y.opacity=.28+P*.22,b.visible=!0}else if(!R)S.color.setHex(i.tier===3?7037568:i.tier===2?3822944:6965810),S.emissive.setHex(0),S.emissiveIntensity=0,S.metalness=.35,S.roughness=.72,y.opacity=0,b.visible=!1;else{const P=Math.min(1.2,i.load),L=i.load>.82?Math.sin(n.time*(10+P*8))*.25:0;S.color.setHex(A.core),S.emissive.setHex(i.load>.82?16765056:A.glow),S.emissiveIntensity=.85+P*.9+L,S.metalness=.45,S.roughness=.22,y.color.setHex(i.load>.82?16761165:A.glow),y.opacity=.16+P*.28+Math.max(0,L)*.2,b.visible=!0}if(n.selectedWireId===i.id){const P=.55+Math.sin(n.time*8.4)*.18;S.emissive.setHex(16639626),S.emissiveIntensity=Math.max(S.emissiveIntensity,1.55),y.color.setHex(16639626),y.opacity=P,b.visible=!0}const x=J3(m,A.glow),E=n.time*.62%1;for(let P=0;P<x.children.length;P++){const L=x.children[P],F=(E+P/x.children.length)%1,H=Math.min(.985,F+.04),j=u.getPointAt(F),U=u.getPointAt(H);L.position.copy(j),L.position.y+=2.6,L.lookAt(U.x,U.y+2.6,U.z);const k=L.children[0].material;k.color.setHex(n.selectedWireId===i.id?16777215:R?16774864:15265526),k.opacity=R?.96:.78}}for(const[i,r]of Do)e.has(i)||(Rs.remove(r),Y3(r),Do.delete(i));const t=new Set;for(const i of n.pipes){t.add(i.id);const r=n.structures.get(i.a),s=n.structures.get(i.b);if(!r||!s)continue;const o=Ri(n,r),a=Ri(n,s);o.y-=4,a.y-=4;const c=new la(Tp(o,a,4+o.distanceTo(a)*.03)),l=n.selectedPipeId===i.id,u=new Ci(c,14,l?1.35:.9,5,!1),d=new Ci(c,12,7.6,6,!1);let f=No.get(i.id);if(f){f.geometry.dispose(),f.geometry=u;let p=f.getObjectByName("hit");p?(p.geometry.dispose(),p.geometry=d):(p=new je(d,new Nt({transparent:!0,opacity:0,depthWrite:!1})),p.name="hit",f.add(p)),p.userData.pipeId=i.id}else{f=new je(u,new ni({color:12886122,metalness:.45,roughness:.4}));const p=new je(d,new Nt({transparent:!0,opacity:0,depthWrite:!1}));p.name="hit",p.userData.pipeId=i.id,f.add(p),Rs.add(f),No.set(i.id,f)}const h=f.material;l?(h.color.setHex(16639626),h.emissive.setHex(16498468),h.emissiveIntensity=.85+Math.sin(n.time*8)*.2):(h.color.setHex(12886122),h.emissive.setHex(0),h.emissiveIntensity=0)}for(const[i,r]of No)t.has(i)||(Rs.remove(r),r.geometry.dispose(),No.delete(i));for(;ja.length<n.pulses.length;){const i=I3();Rs.add(i),ja.push(i)}for(let i=0;i<ja.length;i++){const r=ja[i],s=n.pulses[i];if(!s){r.visible=!1;continue}const o=n.wires.find(S=>S.id===s.wireId),a=o?n.structures.get(o.a):void 0,c=o?n.structures.get(o.b):void 0;if(!o||!a||!c){r.visible=!1;continue}const l=Ri(n,a),u=Ri(n,c),d=(s.t%1+1)%1,f=l.clone().lerp(u,d);f.y-=Math.sin(Math.PI*d)*(6+l.distanceTo(u)*.04),r.visible=!0,r.position.copy(f);const h=Jl(o.tier),p=r.material;o.overloaded||o.load>1?p.color.setHex(16739194):p.color.setHex(h.core);const v=.9+Math.min(1.1,o.load)*.55;r.scale.set(.85*v,.85*v,1.85*v);const m=d+(s.speed>=0?.04:-.04),g=Math.max(0,Math.min(1,m)),b=l.clone().lerp(u,g);b.y-=Math.sin(Math.PI*g)*(6+l.distanceTo(u)*.04),r.lookAt(b)}}function J3(n,e){let t=n.getObjectByName("chevrons");if(t)return t;t=new Ae,t.name="chevrons";for(let i=0;i<5;i++){const r=new Ae,s=new Nt({color:e,transparent:!0,opacity:1,depthWrite:!1}),o=new je(new Qs(2.7,6.4,3),s);o.rotation.x=Math.PI/2,o.renderOrder=6;const a=new je(new Qs(2.15,5.2,3),s);a.rotation.x=Math.PI/2,a.position.z=3.1,a.renderOrder=6,r.add(o,a),t.add(r)}return n.add(t),t}function Z3(n){Gi.clear();for(const e of n.structures.values()){if(!e.firing)continue;const i=qr.get(e.id)?.getObjectByName("muzzle");if(!i)continue;const r=new VM(16773570,2.6,30),s=new N;i.getWorldPosition(s),r.position.copy(s),Gi.add(r)}for(const e of n.projectiles){const t=new lt(e.color);if(e.kind==="rail"||e.kind==="arc"||e.kind==="prism"){const i=dr(n,e.x,e.y,n.time),r=dr(n,e.tx,e.ty,n.time),s=new Jt().setFromPoints([new N(e.x,i,e.y),new N(e.tx,r,e.ty)]),o=new lo(s,new ls({color:t,transparent:!0,opacity:.9}));if(Gi.add(o),e.kind==="prism"&&(e.arc??0)>.4){const a=new je(new Rr(.35+e.arc*.55,.35+e.arc*.55,Math.max(1,Math.hypot(e.tx-e.x,e.ty-e.y)),6),new Nt({color:t,transparent:!0,opacity:.28+Math.min(.4,e.arc*.2)})),c=(dr(n,e.x,e.y,n.time)+dr(n,e.tx,e.ty,n.time))/2;a.position.set((e.x+e.tx)/2,c,(e.y+e.ty)/2),a.lookAt(e.tx,dr(n,e.tx,e.ty,n.time),e.ty),a.rotateX(Math.PI/2),Gi.add(a)}}else{const i=new je(new ua(e.kind==="mortar"||e.kind==="napalm"?2.4:1.5,8,8),new ni({color:t,emissive:t,emissiveIntensity:1.2})),r=dr(n,e.x,e.y,n.time),s=e.kind==="mortar"||e.kind==="napalm"||e.kind==="flak"?r+Math.sin(Math.min(1,e.life)*Math.PI)*(18+e.arc*10):r;i.position.set(e.x,s,e.y),Gi.add(i)}}for(const e of n.particles){const t=new je(e.kind==="ring"?new Ni(e.size*.6,e.size,16):new ua(Math.max(.6,e.size*.35),6,6),new Nt({color:e.color,transparent:!0,opacity:Math.max(0,e.life/e.maxLife),side:kt}));t.position.set(e.x,dr(n,e.x,e.y,n.time)-8+(e.z??0),e.y),e.kind==="ring"&&(t.rotation.x=-Math.PI/2),Gi.add(t)}for(const e of n.packets){const t=new je(new rl(e.refined?2.8:2.1),new ni({color:e.kind==="crystal"?14132991:e.kind==="rare"?8257490:14673906,emissive:e.refined?16096779:e.kind==="crystal"?11037695:8965358,emissiveIntensity:e.refined?1.15:.8}));t.position.set(e.x,18,e.y),Gi.add(t)}if(n.selectedHex){const e=n.tiles.get(ue(n.selectedHex.q,n.selectedHex.r)),t=ji(n.selectedHex.q,n.selectedHex.r,yr(e)),i=n.selectedStructureId?n.structures.get(n.selectedStructureId):void 0,r=i?jm(i.tier,i.branch):16055295,s=new je(new Ni(mt*.72,mt*.86,6),new Nt({color:r,side:kt}));s.rotation.x=-Math.PI/2,s.rotation.z=Math.PI/6,s.position.set(t.x,t.y+1.2,t.z),Gi.add(s)}}function Q3(n,e){const t=Je(n.q,n.r),i=new je(new Ma(mt*.78,6),new Nt({color:e,transparent:!0,opacity:.62,depthWrite:!1,side:kt}));return i.rotation.x=-Math.PI/2,i.rotation.z=Math.PI/6,i.position.set(t.x,n.elevation*26+1.4,t.y),i}function qi(n,e,t,i=1.6,r=mt*.96){const s=Je(n.q,n.r),o=n.elevation*26+i,a=_d(s.x,s.y,r).map(u=>new N(u.x,o,u.y)),c=new Jt().setFromPoints(a);return new MM(c,new ls({color:e,transparent:!0,opacity:t,depthWrite:!1}))}function j3(n){const e=[];for(const i of n.tiles.values()){if(!i.claimed)continue;const r=Je(i.q,i.r),s=i.elevation*26+1.8,o=_d(r.x,r.y,mt*.98),a=yt(i);for(let c=0;c<6;c++){const l=a[c];if(n.tiles.get(ue(l.q,l.r))?.claimed)continue;const d=Je(l.q,l.r);let f=0,h=1/0;for(let m=0;m<6;m++){const g=(o[m].x+o[(m+1)%6].x)/2,b=(o[m].y+o[(m+1)%6].y)/2,S=Math.hypot(g-d.x,b-d.y);S<h&&(h=S,f=m)}const p=o[f],v=o[(f+1)%6];e.push(p.x,s,p.y,v.x,s,v.y)}}const t=new Jt;return t.setAttribute("position",new Mt(e,3)),new _M(t,new ls({color:6222079,transparent:!0,opacity:.95}))}function eT(n){const e=n.selectedStructureId;if(!e)return;const t=n.structures.get(e);if(!t)return;const i=n.tiles.get(ue(t.q,t.r)),r=ji(t.q,t.r,yr(i)),s=ut(t.kind);if(Yc(t)||t.kind==="capacitor"){const o=Math.max(.02,Math.min(1,t.powerFill??0)),a=o>=.98,c=a?.92:.55+Math.sin(n.time*9)*.22,l=a?16498468:2282478,u=new je(new Ni(mt*.58,mt*.74,40,1,-Math.PI/2,Math.PI*2*o),new Nt({color:l,transparent:!0,opacity:c,side:kt,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(r.x,r.y+1.6,r.z),Pt.add(u)}if(s.isTurret&&(t.specialCharge??0)>.02){const o=(t.specialCharge??0)>=.995,a=.35+Math.sin(n.time*(o?8.5:4.2))*(o?.28:.12),c=new je(new Ni(mt*.78,mt*(o?1.02:.9),36),new Nt({color:o?16639626:16096779,transparent:!0,opacity:a,side:kt,depthWrite:!1,blending:Er}));c.rotation.x=-Math.PI/2,c.position.set(r.x,r.y+1.9,r.z),Pt.add(c)}}function tT(n,e){n.traverse(i=>{const r=i;r.isMesh&&(r.material=new Nt({color:8057087,transparent:!0,opacity:.78,depthWrite:!1}),r.castShadow=!1,r.renderOrder=4)}),n.scale.setScalar(1.18)}function nT(){for(const n of[...Pt.children]){if(n===Si){Pt.remove(n);continue}n.traverse(e=>{const t=e;(t.isMesh||e.isLine||e.isLineSegments)&&t.geometry?.dispose()}),Pt.remove(n)}}function iT(n){nT(),Pt.add(j3(n)),eT(n);const e=.45+Math.sin(n.time*4.2)*.35;for(const i of n.tiles.values())!pu(n,i)||!jd(i)||Pt.add(qi(i,16765802,.35+e*.55,2.1,mt*.9));if(n.mode==="wire"||n.mode==="pipe"){for(const s of n.tiles.values())!s.claimed||!s.visible||Pt.add(qi(s,8246268,.28,1.8,mt*.98));const i=n.mode==="wire"?n.wireFromId:n.pipeFromId,r=i?n.structures.get(i):void 0;for(const s of n.structures.values()){const o=n.tiles.get(ue(s.q,s.r));if(!o?.visible)continue;let a=!0;if(i&&n.mode==="wire"?(a=Mc(n,i,s.id)===null||$s(n,i,s.id)===null,s.id===i&&(a=!0)):i?(a=$s(n,i,s.id)===null,s.id===i&&(a=!0)):a=!0,i&&!a){Pt.add(qi(o,3359061,.22,1.6,mt*.86));continue}const c=s.id===i?16639626:s.kind==="extractor"?16756810:61695;if(Pt.add(qi(o,c,i?.98:.72,2.6,mt*.9)),r&&s.id!==r.id&&a){const l=Ri(n,r),u=Ri(n,s),d=u.clone().sub(l),f=d.length()||1;d.multiplyScalar(1/f);for(let p=1;p<=4;p++){const v=(n.time*.55+p/5)%1,m=l.clone().lerp(u,v),g=new je(new Qs(1.45,4,6),new Nt({color:16639626,transparent:!0,opacity:.98}));g.position.copy(m),g.lookAt(m.clone().add(d)),g.rotateX(Math.PI/2),Pt.add(g)}const h=new lo(new Jt().setFromPoints([l,u]),new ls({color:8057087,transparent:!0,opacity:.78}));Pt.add(h)}}if(r){const s=n.tiles.get(ue(r.q,r.r));if(s){const o=ji(r.q,r.r,yr(s)),a=.55+Math.sin(n.time*6.4)*.35,c=new je(new Ni(mt*.7,mt*.98,6),new Nt({color:16639626,transparent:!0,opacity:a,depthWrite:!1,side:kt}));c.rotation.x=-Math.PI/2,c.rotation.z=Math.PI/6,c.position.set(o.x,o.y+3.2,o.z),Pt.add(c);const l=new je(new Rr(.7,1.8,18,8,1,!0),new Nt({color:16639626,transparent:!0,opacity:.34+a*.2,blending:Er,depthWrite:!1,side:kt}));l.position.set(o.x,o.y+14,o.z),Pt.add(l)}}}if(n.mode==="build"&&n.buildKind){const i=Ad(n.buildKind);for(const r of n.tiles.values()){if(!r.visible||Sr(n,n.buildKind,r)!==null)continue;const s=.72+Math.sin(n.time*5.2+r.q)*.18,o=i?pa(n,n.buildKind,r):.5,a=i?Y1(o):8057087;Pt.add(qi(r,a,.98,2.4,mt*.94));const c=ji(r.q,r.r,yr(r)),l=i?4.2:2.6,u=new je(new Ni(mt*.74,mt*.96,6),new Nt({color:a,transparent:!0,opacity:s,depthWrite:!1,side:kt}));u.rotation.x=-Math.PI/2,u.rotation.z=Math.PI/6,u.position.set(c.x,c.y+l,c.z),Pt.add(u);const d=new je(new Ma(mt*.72,6),new Nt({color:a,transparent:!0,opacity:i?.42+o*.28:.28+s*.12,depthWrite:!1,side:kt}));d.rotation.x=-Math.PI/2,d.rotation.z=Math.PI/6,d.position.set(c.x,c.y+l-.25,c.z),Pt.add(d)}}oT(n),rT(n),sT(n);const t=n.pendingBuildHex;if(n.mode==="build"&&n.buildKind&&t){const i=n.tiles.get(ue(t.q,t.r)),r=i&&i.visible&&Sr(n,n.buildKind,t)===null;if(i&&r){Pt.add(qi(i,16639626,.98,2.4,mt*.96));const s=`${n.buildKind}`;(!Si||Kl!==s)&&(Si&&Pt.remove(Si),Si=Fc(n.buildKind,0,null,null),Kl=s,tT(Si));const o=ji(i.q,i.r,yr(i));Si.position.set(o.x,o.y+2.4+Math.sin(n.time*2.4)*.8,o.z),Pt.add(Si);const a=new je(new Rr(1.1,3.4,22,10,1,!0),new Nt({color:8057087,transparent:!0,opacity:.28,blending:Er,depthWrite:!1,side:kt}));a.position.set(o.x,o.y+14,o.z),Pt.add(a);const c=ut(n.buildKind),l=c.isTurret?c.attackRange:c.wireRange;if(l>0){const u=new je(new Ni(l*mt*1.55,l*mt*1.68,48),new Nt({color:6222079,transparent:!0,opacity:.45,side:kt,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(o.x,o.y+1.4,o.z),Pt.add(u)}}}else Si&&(Si=null,Kl="")}function rT(n){for(const e of n.structures.values()){if(e.kind!=="solarArray"||e.mega!=="wing")continue;const t=yt(e).map(o=>{const a=n.tiles.get(ue(o.q,o.r));return a?.structureId?n.structures.get(a.structureId):void 0}).find(o=>o?.kind==="solarArray"&&o.mega==="core");if(!t)continue;const i=Ri(n,e),r=Ri(n,t),s=new lo(new Jt().setFromPoints([i,r]),new ls({color:16639626,transparent:!0,opacity:.55+Math.sin(n.time*4)*.12}));Pt.add(s)}}function sT(n){const e=n.buildKind,t=n.pendingBuildHex??n.hoverHex;if(n.mode==="build"&&e&&a0(e)&&t){const i=o0(n,t);for(const r of yt(t)){const s=n.tiles.get(ue(r.q,r.r));if(!s)continue;const o=!!s.structureId;Pt.add(qi(s,o||i?16478597:4906624,1,2.8,mt*.96)),Pt.add(qi(s,o||i?16007006:8843180,.9,3.4,mt*.82)),Pt.add(Q3(s,o||i?16007006:2278750))}}for(const i of n.structures.values())if(!(i.kind!=="fusion"&&i.kind!=="nuclear"))for(const r of yt(i)){const s=n.tiles.get(ue(r.q,r.r));s?.visible&&(n.mode==="build"&&n.buildKind&&!c0(n,r)&&Sr(n,n.buildKind,r)===null||Pt.add(qi(s,16478597,.28,1.8,mt*.88)))}}function oT(n){const e=Rd(n.seed),t=Nn[e],i=Je(0,0),r=Je(t.q,t.r),s=r.x-i.x,o=r.y-i.y,a=Math.hypot(s,o)||1,c=s/a,l=o/a,u=n.buildKind==="windTurbine"&&n.mode==="build";for(const d of n.tiles.values()){if(!d.visible&&!d.explored)continue;const f=cu(n,d);if(!f&&!(u&&pa(n,"windTurbine",d)>=.82))continue;const h=ji(d.q,d.r,yr(d));for(let p=0;p<(f?4:3);p++){const v=(n.time*(f?22:14)+p*6+d.q*3)%26-13,m=new je(new us(f?11:7.2,f?.42:.28,f?.42:.28),new Nt({color:15792639,transparent:!0,opacity:f?.82:.48,depthWrite:!1,blending:Er}));m.position.set(h.x+c*v,h.y+8.4+p*1.35,h.z+l*v),m.rotation.y=Math.atan2(-l,c),Pt.add(m)}}}function aT(n,e,t,i){if(!Ut)return;Number.isFinite(e.zoomTarget)||(e.zoomTarget=e.zoom),e.zoom+=(e.zoomTarget-e.zoom)*.18,Es=Math.max(Es*.86,n.shake);const r=Es?(Math.random()-.5)*Es*1.8:0,s=Es?(Math.random()-.5)*Es*1.2:0,o=720/Math.max(Bs,e.zoom),a=e.tilt;Ut.camera.position.set(e.x+r,90+o*Math.sin(a),e.y+o*Math.cos(a)+s),Ut.camera.lookAt(e.x,8,e.y),Ut.camera.aspect=t/Math.max(1,i),Ut.camera.updateProjectionMatrix()}function cT(n,e,t){const i=B3(n),r=[...e.tiles.values()].map(s=>s.landmark).join("");(e.seed!==tg||to.size!==e.tiles.size||r!==wp)&&(z3(e),wp=r),G3(e);for(const s of Ti.values())s.visible&&cl(s,e.time);V3(e),X3(e),$3(e),K3(e),Z3(e),iT(e),aT(e,t,n.clientWidth,n.clientHeight),i.renderer.render(i.scene,i.camera)}function ll(n,e,t,i){if(!Ut)return null;const r=new N(e,t,i);r.project(Ut.camera);const s=n.clientWidth,o=n.clientHeight;return{x:(r.x*.5+.5)*s,y:(-r.y*.5+.5)*o,visible:r.z<1&&r.x>=-1.2&&r.x<=1.2&&r.y>=-1.2&&r.y<=1.2}}function lT(n,e,t){const i=[],r=e.pendingBuildHex;if(e.mode==="build"&&e.buildKind&&r){const s=e.tiles.get(ue(r.q,r.r));if(s&&jd(s)&&Sr(e,e.buildKind,r)===null){const o=ut(e.buildKind),a=Sr(e,e.buildKind,r),c=Je(s.q,s.r),l=ll(n,c.x,s.elevation*26+22,c.y);if(l?.visible){const u=`${o.costIron} Fe${o.costCrystal?` · ${o.costCrystal} ◆`:""}`;i.push({id:"build",x:l.x,y:l.y,kind:"build",label:a==="Hex is unclaimed"?"Unclaimed":`${o.short} · ${u}`,sub:"",ok:a===null,icon:e.buildKind})}}}return i}function cd(n,e,t){if(!Ut)return null;const i=n.getBoundingClientRect();ci.x=(e-i.left)/i.width*2-1,ci.y=-((t-i.top)/i.height)*2+1,Qi.setFromCamera(ci,Ut.camera);const r=[];for(const c of No.values()){const l=c.getObjectByName("hit");l&&r.push(l)}const s=Qi.intersectObjects(r,!1),o=s[0]?.object.userData.pipeId;if(!o)return null;const a=s[0].point;return{pipeId:o,end:a.x+a.z>=0?"b":"a",dist:s[0].distance}}function ld(n,e,t){if(!Ut)return null;const i=n.getBoundingClientRect();ci.x=(e-i.left)/i.width*2-1,ci.y=-((t-i.top)/i.height)*2+1,Qi.setFromCamera(ci,Ut.camera);const r=[];for(const c of Do.values()){const l=c.getObjectByName("hit");l&&r.push(l)}const s=Qi.intersectObjects(r,!1),o=s[0]?.object.userData.wireId;if(!o)return null;const a=s[0].point;return{wireId:o,end:a.x+a.z>=0?"b":"a",dist:s[0].distance}}function Xo(n,e,t,i){if(!Ut)return null;const r=n.getBoundingClientRect();ci.x=(e-r.left)/r.width*2-1,ci.y=-((t-r.top)/r.height)*2+1,Qi.setFromCamera(ci,Ut.camera);const s=Qi.intersectObjects([...to.values()],!1);if(s[0]?.object.userData.hex)return s[0].object.userData.hex;const o=new N;if(Qi.ray.intersectPlane(eg,o)){let a=null,c=mt*1.2;for(const l of to.values()){const u=Math.hypot(l.position.x-o.x,l.position.z-o.z);u<c&&(c=u,a=l.userData.hex)}return a}return null}function uT(n){const e=qr.get(n);if(!e)return null;const t=[],i=[];return e.traverse(r=>{r.name&&(i.push(r.name),(r.name==="barrel"||r.name.startsWith("barrel"))&&t.push(r.name))}),{key:String(e.userData.key??""),barrels:t,nodes:i}}function rg(n,e,t){if(!Ut)return null;const i=n.getBoundingClientRect();ci.x=(e-i.left)/i.width*2-1,ci.y=-((t-i.top)/i.height)*2+1,Qi.setFromCamera(ci,Ut.camera);const r=new N;return Qi.ray.intersectPlane(eg,r)?{x:r.x,y:r.z}:null}function dT(n){return{cam:n,pointers:new Map,panLast:null,pinchDist:0,pinchZoom:n.zoom,downAt:0,downPos:null,moved:!1,hold:!1,holdTimer:0,holdBlocked:!1,infoFired:!1,dragKind:"none",dragId:null,dragEnd:"a",dragWorld:null}}function ud(n,e,t,i){return rg(t,n,e)??{x:0,y:0}}function fT(n,e,t,i){const r={passive:!1},s=a=>({x:a.clientX,y:a.clientY});n.addEventListener("pointerdown",a=>{if(a.preventDefault(),n.setPointerCapture(a.pointerId),i.onFirstTouch(),t.pointers.set(a.pointerId,s(a)),t.pointers.size===1)t.downAt=performance.now(),t.downPos=s(a),t.moved=!1,t.hold=!1,t.holdBlocked=!1,t.infoFired=!1,t.holdTimer=0,t.panLast=s(a),t.dragKind="none",t.dragId=null,t.dragWorld=null;else if(t.pointers.size===2){const c=[...t.pointers.values()];t.pinchDist=Math.hypot(c[0].x-c[1].x,c[0].y-c[1].y),t.pinchZoom=t.cam.zoom,t.cam.zoomTarget=t.cam.zoom,t.panLast=null}},r),n.addEventListener("pointermove",a=>{if(!t.pointers.has(a.pointerId))return;if(a.preventDefault(),t.pointers.set(a.pointerId,s(a)),t.pointers.size===2){const l=[...t.pointers.values()],u=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);if(t.pinchDist>8&&u>8){const d=Ap(t.cam.zoom*(u/t.pinchDist),Bs,Yo);t.cam.zoom=d,t.cam.zoomTarget=d,t.pinchDist=u}t.moved=!0;return}const c=s(a);if(t.downPos&&Math.hypot(c.x-t.downPos.x,c.y-t.downPos.y)>10&&(t.holdBlocked=!0),t.downPos&&Math.hypot(c.x-t.downPos.x,c.y-t.downPos.y)>16&&(t.moved=!0),i.onHoverHex?.(Xo(n,c.x,c.y,t.cam)),t.hold&&t.dragKind!=="none"&&t.dragId){t.dragWorld=ud(c.x,c.y,n,t.cam);return}if(t.moved&&t.panLast&&t.dragKind==="none"){const l=c.x-t.panLast.x,u=c.y-t.panLast.y;t.cam.x-=l/t.cam.zoom,t.cam.y-=u/t.cam.zoom,t.panLast=c}else t.panLast=c},r);const o=a=>{if(!t.pointers.has(a.pointerId))return;a.preventDefault();const c=s(a);if(t.pointers.delete(a.pointerId),t.pointers.size<2&&(t.pinchDist=0),t.pointers.size===0){const l=e();if(t.dragKind!=="none"&&t.dragId){const u=Xo(n,c.x,c.y,t.cam),f=(u?l.tiles.get(`${u.q},${u.r}`):void 0)?.structureId??null;t.dragKind==="wire"?i.onRerouteWire(t.dragId,t.dragEnd,f):i.onReroutePipe(t.dragId,t.dragEnd,f)}else if(!t.moved&&t.hold&&t.downPos&&l.mode==="wire"){const u=ld(n,c.x,c.y),d=cd(n,c.x,c.y);u?i.onDeleteLink?.("wire",u.wireId):d&&i.onDeleteLink?.("pipe",d.pipeId)}else if(!t.moved&&!t.hold&&t.downPos){const u=Xo(n,c.x,c.y,t.cam),d=ld(n,c.x,c.y),f=cd(n,c.x,c.y);u?i.onTapHex(u,ud(c.x,c.y,n,t.cam),d,f):i.onTapEmpty?.()}t.panLast=null,t.downPos=null,t.hold=!1,t.holdBlocked=!1,t.infoFired=!1,t.dragKind="none",t.dragId=null,t.dragWorld=null}};n.addEventListener("pointerup",o,r),n.addEventListener("pointercancel",o,r),n.addEventListener("contextmenu",a=>a.preventDefault()),n.addEventListener("touchstart",a=>a.preventDefault(),r),n.addEventListener("touchmove",a=>a.preventDefault(),r),n.addEventListener("wheel",a=>{a.preventDefault();const c=a.deltaY>0?.92:1.08;t.cam.zoomTarget=Ap((t.cam.zoomTarget||t.cam.zoom)*c,Bs,Yo)},r)}function hT(n,e,t,i,r){if(!n.downPos||n.moved||n.holdBlocked||n.pointers.size!==1||n.hold)return;n.holdTimer+=i;const s=performance.now()-n.downAt,o=Xo(e,n.downPos.x,n.downPos.y,n.cam),a=o?t.tiles.get(`${o.q},${o.r}`):void 0;if(a?.structureId){if(s<400||n.infoFired)return;n.hold=!0,n.infoFired=!0,r?.(a.structureId);return}if(s<280)return;const c=ud(n.downPos.x,n.downPos.y,e,n.cam);if(t.mode==="wire"){const l=yc(t,c.x,c.y,22/n.cam.zoom),u=Tc(t,c.x,c.y,16/n.cam.zoom);(l||u)&&(n.hold=!0);return}if(n.hold=!0,t.mode==="inspect"){const l=yc(t,c.x,c.y,22/n.cam.zoom);if(l){n.dragKind="wire",n.dragId=l.wireId,n.dragEnd=l.end,n.dragWorld=c;return}}if(t.mode==="pipe"||t.mode==="inspect"){const l=Tc(t,c.x,c.y,16/n.cam.zoom);l&&(n.dragKind="pipe",n.dragId=l.pipeId,n.dragEnd=l.end,n.dragWorld=c)}}function Ap(n,e,t){return Math.max(e,Math.min(t,n))}const pT={pulse:"Bullet Storm — a rapid overdrive burst that shreds nearby enemies.",tesla:"EMP Chain Nova — arcs every enemy in range, slows them, and dumps a heavy shock.",railgun:"Orbital Hyper-Beam — a piercing lance that cuts a line through the wave.",mortar:"Cluster Barrage — three splash shells drop on the densest packs.",prism:"Solar Flare — the beam forks and burns up to three targets.",cryo:"Flash Freeze Pulse — freezes every enemy in range for 2 seconds.",emp:"Grid Blackout — a wide shock that collapses shields and stuns the field.",flak:"Sky Sweep — a curtain of airbursts across the firing arc.",missile:"Hunter Salvo — a volley of seekers on the densest threats."},mT={damage:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="7.2"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/><path d="M12 2.6v3.2M12 18.2v3.2M2.6 12h3.2M18.2 12h3.2"/><path d="M16.8 7.2 19.4 4.6M4.6 19.4l2.6-2.6"/></svg>',range:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="M12 3.8v2.2M20.2 12h-2.2"/></svg>',rate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.2 2.8 6.4 13.1h5.1L10.6 21.2l7.2-11.2h-5.2z"/><path d="M4.2 8.4h3.1M3.4 12h2.6M4.2 15.6h3.1"/></svg>',power:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.4 2.6 6.8 13h4.6L10.2 21.4 17.4 10.6h-4.8z"/><path d="M4.4 18.6c1.6-2.4 3.2.8 4.8-1.4"/></svg>',util:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.4 2.6 6.8 13h4.6L10.2 21.4 17.4 10.6h-4.8z"/><path d="M18.6 16.4a4.2 4.2 0 1 1-1.4-3.1"/><path d="M18.8 12.2v3.2h-3.1"/></svg>',cost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.2 19.2 7.4v9.2L12 20.8 4.8 16.6V7.4z"/><path d="M12 8.1 15.4 12 12 15.9 8.6 12z"/></svg>',special:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.1 14.2 8.6 20.2 9.1 15.7 13l1.5 5.8L12 16.1 6.8 18.8 8.3 13 3.8 9.1 9.8 8.6z"/><path d="M18.8 3.4v2.4M20 4.6h-2.4"/></svg>'};function sg(n){return mT[n]}function ul(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function gT(n){return n==="crystal"?{value:"0.55/s",name:"crystal"}:n==="rare"?{value:"0.35/s",name:"rare cores"}:{value:"1.6/s",name:"iron"}}const vT="Damage is the hit value of each shot. DPS is that damage times shots per second. Power saturation scales both: a starved turret fires slower and hits softer, while a 100% juiced gun deals its full listed damage.",xT="Range is the firing or coverage radius in hexes. Each upgrade tier adds about 8% reach, and some Tier 3 paths stretch it further. Terrain does not block shots, but fog hides targets until the hex is revealed.",_T="Fire rate is shots per second, the inverse of the cycle interval. Power ratio scales the cooldown, so an underpowered turret cycles slower than its listed rate.",Sf="Watts flow from generators through wires to every connected load. Underpowered machines receive a reduced power ratio and run weak. At 100% juiced the machine is fully supplied, turrets fire at full rate, and Overcharge can arm.",MT="Utilization is the share of this generator's Watt output currently drawn by connected loads. Near 100% the grid is tight. Crossing 100%, or a brownout, throttles every load on the network.",yT="Build cost is the iron, crystal, and rare spent to place or upgrade. Extractor yield is ore per second once the mine is powered and piped home. Salvage is the refund when you sell.";function og(n){const e=n?Xc[n]:void 0,t=n?pT[n]:void 0;return`Staying at 100% power charges the turret's Overcharge Special over about 4.4 seconds. At full charge, tap Overdrive or wait a moment for it to fire.${e&&t?` This turret's special is ${e}: ${t}`:""} Dropping below full juice drains the charge.`}function ag(n,e){return e==="waterMill"?n?.landmark==="rapids"?"This mill sits in fast whitewater, so the wheel turns harder than on a calm reach.":"Water Mills draw power from river current, drop, and how tightly the channel is pinched.":e==="windTurbine"?n?.biome==="highland"?"This turbine stands on an exposed crest where airflow stays strong.":"Wind Turbines follow exposure, ridge height, sheltered lee, and channeled passes.":e==="solarArray"?n?.biome==="desert"||n?.landmark==="saltflat"?"This array sits under open glare with little shade on the panels.":"Solar Arrays follow open sky, salt glare, cliff shade, and canopy cover.":e==="fusion"?n?.landmark==="geothermal"?"This reactor sits on a steam fissure and draws heat straight from the ground.":"Fusion Reactors follow ground heat, cooling water, and nearby crystal veins.":e==="geothermal"?n?.landmark==="geothermal"||n?.biome==="highland"?"This well sits on hot ground and draws steam straight from the fissure.":"Geothermal Wells follow steam fissures, highland heat, and nearby vents.":e==="tidal"?n?.landmark==="rapids"?"This array sits in whitewater, so the turbines spin harder than on a calm reach.":"Tidal Arrays draw power from river current, rapids, and channel pinch.":e==="nuclear"?n?.biome==="highland"?"This core sits on highland rock with room for its six-hex clearance ring.":"Nuclear Cores follow highland rock and nearby crystal veins, and need six empty neighbor hexes.":"Generator output follows the geography of the hex it occupies."}function cg(n,e){const t=e>0?n/e:n;return{kind:"damage",label:"Damage",value:`${n.toFixed(0)} · ${t.toFixed(0)} DPS`,title:"Damage / DPS",body:vT}}function Jr(n,e="Range"){return{kind:"range",label:e,value:`${n.toFixed(1)} hx`,title:"Range",body:xT}}function lg(n){return{kind:"rate",label:"Fire Rate",value:`${(n>0?1/n:0).toFixed(1)}/s`,title:"Fire Rate / Speed",body:_T}}function Tn(n,e="Power"){return{kind:"power",label:e,value:n,title:"Power",body:Sf}}function bT(n,e,t,i){return{kind:"util",label:"Utilization",value:i?`${Math.round(n)}% HOT`:`${Math.round(n)}%`,title:"Utilization %",body:`${MT} This generator is drawing ${Math.round(e)} W of ${Math.round(t)} W.`}}function ts(n,e="Cost"){return{kind:"cost",label:e,value:n,title:e==="Yield"?"Yield":e==="Salvage"?"Salvage":"Cost / Yield / Salvage",body:yT}}function ns(n,e,t){return{kind:"special",label:e,value:n,title:e,body:t}}function ST(n){const e=ut(n),t=[ts(ul(e.costIron,e.costCrystal))];return e.isGenerator?(t.push(Tn(`+${_n(e.genW)}`,"Output")),t.push(ns("Geo","Terrain",ag(void 0,n)))):n==="capacitor"?(t.push(Tn(`${xd} J`,"Capacity")),t.push(Tn("0 W","Draw"))):n==="extractor"?(t.push(Tn(_n(e.drawW),"Draw")),t.push(ts("1.6/s Fe","Yield")),t.push(Jr(Ko,"Pipe"))):n==="pylon"?(t.push(Tn(_n(e.drawW),"Draw")),t.push(Jr(e.wireRange,"Wire"))):e.isTurret?(t.push(cg(e.damage,e.fireInterval)),t.push(Jr(e.attackRange)),t.push(lg(e.fireInterval)),t.push(Tn(`${e.drawW}–${e.drawW+e.fireDrawW} W`,"Draw")),t.push(ns(Xc[n]??"Overcharge","Special",og(n)))):t.push(Tn(_n(e.drawW),"Draw")),t}function wT(n){const e=Vn[n];return[ts(e.costIron||e.costCrystal?`${ul(e.costIron,e.costCrystal)} / link`:"Free / link"),Tn(`${e.capacityW} W`,"Capacity"),Jr(e.range,"Range"),ns(e.lossPerHex>0?`${(e.lossPerHex*100).toFixed(1)}%/hx`:"None","Line Loss",Sf)]}function ug(n,e){const t=ut(e.kind),i=n.tiles.get(ue(e.q,e.r)),r=[];if(t.isTurret&&(r.push(cg(d0(e,n),t.fireInterval)),r.push(Jr(u0(e,n))),r.push(lg(t.fireInterval))),t.isGenerator&&i){r.push(Tn(`+${_n(ga(e,i,n))}`,"Output"));const s=zd(n,e,i);r.push(bT(s.pct,s.drawnW,s.maxW,s.overload)),r.push(ns("Live","Terrain",ag(i,e.kind)))}else if(e.kind==="capacitor")r.push(Tn(`${Math.round(e.storedJ)} / ${ma(e)} J`,"Capacity")),n0(e)>0&&r.push(Tn(_n(Gs(e)),"Draw"));else if(Yc(e)){const s=$c(e),o=Bd(e),a=Math.round(Math.max(0,Math.min(1,e.powerFill??0))*100);if(r.push(Tn(`${Math.round(o)}/${Math.round(s)} W`,a>=100?"Juiced":"Power")),ut(e.kind).isTurret){const c=sn(e);r.push(Tn(`${c.drawW}–${c.drawW+c.fireDrawW} W`,"Draw"))}}else r.push(Tn(_n(Gs(e)),"Draw"));if(e.kind==="extractor"&&i){const s=gT(i.resource),o=$0(n,e.id);r.push(ts(o?s.value:"No pipe","Yield"))}if(t.isTurret){const s=Math.round(Math.max(0,Math.min(1,e.specialCharge??0))*100);r.push(ns(`${s}%`,"Special",og(e.kind)))}if(e.kind!=="hq"){const s=Dd(e);r.push(ts(ul(s.iron,s.crystal),"Salvage"))}return r}function ET(n){if((n.selectedPipeId?n.pipes.find(s=>s.id===n.selectedPipeId):void 0)&&!n.selectedHex)return[ns("Linked","Yield","This Resource Pipe is carrying ore toward HQ. Delete it to snip the route; extractors stop delivering if no path remains."),Jr(Ko,"Pipe"),ts("Free","Cost"),Tn("No Watts","Power")];const t=n.selectedWireId?n.wires.find(s=>s.id===n.selectedWireId):void 0;if(t&&!n.selectedHex){const s=Vn[t.tier];return[Tn(`${Math.round(t.flowW)} / ${t.capacityW} W`,"Flow"),Jr(s.range,"Range"),ts(s.costIron||s.costCrystal?ul(s.costIron,s.costCrystal):"Free","Cost"),ns(t.overloaded?"Overload":"Stable","Special",t.overloaded?"This wire is overloaded. Flow above capacity heats the line and can brown out the loads behind it.":Sf)]}const i=n.selectedStructureId,r=i?n.structures.get(i):void 0;if(r?.kind==="hq"){const s=n.tiles.get(ue(r.q,r.r)),o=s?ga(r,s,n)+(n.relicBonusW||0):0;return[Tn(`+${_n(Math.max(1,Math.round(o)))}`,"Base Output"),Tn(`${Math.round(n.grid.demandW)} W`,"Grid Load")]}return r?ug(n,r):[]}const TT={hq:"core",waterMill:"generators",windTurbine:"generators",solarArray:"generators",fusion:"generators",geothermal:"generators",tidal:"generators",nuclear:"generators",pylon:"utility",capacitor:"utility",extractor:"extractor",relay:"utility",radar:"utility",refinery:"utility",beacon:"utility",pulse:"turrets",tesla:"turrets",railgun:"turrets",mortar:"turrets",cryo:"turrets",prism:"turrets",emp:"turrets",flak:"turrets",missile:"turrets"},AT={generators:"Generators",utility:"Utility",extractor:"Extractor",turrets:"Turrets",core:"Command",wire:"Wire",enemy:"Enemy Intel"},RT={pulse:"Fast twin-barrel autocannon. High fire rate, short reach.",tesla:"Chain lightning that jumps between nearby enemies.",railgun:"Long-range hyper-lance. Slow, heavy single shots.",mortar:"Arcing splash shells that punish clustered packs.",cryo:"Chill field with modest damage and a strong slow.",prism:"Ramping beam that cooks armor the longer it holds.",emp:"Shock pulse that strips shields and briefly stuns.",flak:"Airburst shells that punish drone packs.",missile:"Homing missiles with heavy hits on gunships and bosses."},Rp={hq:"Anchors the grid. Surplus Watts charge the next Base Tier continuously, including between waves.",waterMill:"Must sit on a river hex. Output follows current, drop, and channel width.",windTurbine:"Output follows exposure, ridge height, and channeled airflow.",solarArray:"Output follows open sky, glare, and cliff shade. A Solar Array with Solar Arrays on all six neighboring hexes fuses into a Concentrated Solar Mega-Array. That seven-panel cluster produces 60% more power than seven standalone arrays. Demolishing any panel returns the remaining panels to regular Solar Arrays.",fusion:"Output follows heat, cooling water, and nearby crystal veins. The reactor needs all six neighboring hexes empty of buildings. Those six hexes stay clear while it stands. Wires can still connect to the reactor.",geothermal:"Output follows steam fissures, highland heat, and nearby vents. Best on or beside a geothermal landmark.",tidal:"Must sit on a river hex. Output follows current, rapids, and channel pinch.",nuclear:"Top-tier plant. Output follows highland rock and nearby crystal veins. The core needs all six neighboring hexes empty of buildings. Those six hexes stay clear while it stands. Wires can still connect.",pylon:"Extends wire and pipe range. Draws 5 W to stay live.",capacitor:"Stores surplus joules to ride out a brownout.",extractor:"Must sit on an iron, crystal, or rare resource node. Draws 40 W.",relay:"Adjacent turrets fire faster while this relay is powered. Draws 18 W.",radar:"Pushes fog of war back around its hex while powered. Draws 12 W.",refinery:"Adjacent extractors yield more ore while this refinery is powered. Draws 28 W.",beacon:"Repairs nearby structures over time while powered. Draws 16 W."},CT={1:"Short local links between nearby nodes. Free copper, 600 W cap — fine for early guns, tight for railguns.",2:"Heavy trunk lines. Longer reach, 1800 W, and lower line loss for mid-game clusters.",3:"Ultra-high-wattage backbone. 5200 W, longest range, and zero line loss for late-wave grids."};function Oc(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function IT(n){const e=ut(n);return e.isGenerator?`Generates ${_n(e.genW)}`:n==="capacitor"?"Stores 1800 J · no idle draw":e.isTurret?`Draws ${_n(e.drawW)} idle · ${_n(e.drawW+e.fireDrawW)} firing`:`Draws ${_n(e.drawW)}`}function PT(n){return n.branch?n.tier>=2?n.branch==="b"?{label:"PATH B+",cls:"is-t3b"}:{label:"PATH A+",cls:"is-t3a"}:n.branch==="b"?{label:"PATH B",cls:"is-t3b"}:{label:"PATH A",cls:"is-t3a"}:n.tier>=1?{label:"T2",cls:"is-t2"}:{label:"T1",cls:"is-t1"}}function LT(n,e){if(n.kind==="hq"){if(!e)return"HQ upgrades by charging surplus Watts continuously, including between waves.";const s=ha(e.hqTier),o=s===null?`Core Charge ${Ds(e.hqChargeKJ)} kJ · MAX`:`Core Charge ${Ds(e.hqChargeKJ)} / ${Ds(s)} kJ`,a=e.hqChargeRateW>.5?`+${Math.round(e.hqChargeRateW)} W charging`:"0 W · grid at capacity";return`Base Tier ${e.hqTier} · ${o} · ${a}. Surplus Watts fill the core and raise the next Base Tier.`}const t=qc(n),i=Nd(n.kind),r=sn(n);if(!t){const s=i?.find(o=>o.id===n.branch);return s?`Max tier · ${s.name} · ${r.behavior}`:`Max tier · ${r.behavior}`}return i&&!n.branch?`Now: ${r.behavior} · Path A ${i[0].name} ${zf(n,"a")} / Path B ${i[1].name} ${zf(n,"b")} · ${Oc(t.iron,t.crystal,t.rare??0)}`:`Now: ${r.behavior} · Next: ${tv(n)} · ${Oc(t.iron,t.crystal,t.rare??0)}`}function dg(n){const e=ut(n),t=TT[n],i=[];return Rp[n]&&i.push(Rp[n]),e.isTurret&&i.push(RT[n]??e.blurb),{icon:n,name:e.name,category:AT[t],categoryId:t,cost:Oc(e.costIron,e.costCrystal),power:IT(n),body:e.blurb,extras:i,stats:ST(n)}}function DT(n){const e=Vn[n];return{icon:"wire",name:e.name,category:"Wire",categoryId:"wire",cost:e.costIron||e.costCrystal?`${Oc(e.costIron,e.costCrystal)} / link`:"Free / link",power:`${e.capacityW} W max`,body:CT[n],extras:[e.lossPerHex>0?`Line loss ${(e.lossPerHex*100).toFixed(1)}% / hex`:"No line loss"],stats:wT(n),tierLabel:`T${n}`,tierClass:n===3?"is-t3a":n===2?"is-t2":"is-t1"}}function fg(n,e){const t=dg(e.kind),i=n.tiles.get(ue(e.q,e.r)),r=e.kind==="hq"?{label:`Base T${n.hqTier}`,cls:n.hqTier>=3?"is-t3a":n.hqTier>=2?"is-t2":"is-t1"}:PT(e),s=[...t.extras,`${sn(e).name}: ${sn(e).behavior}`,LT(e,n)];let o="";if(i&&ut(e.kind).isGenerator){const a=zd(n,e,i);o=`Utilization ${Math.round(a.pct)}% · ${Math.round(a.drawnW)} W / ${Math.round(a.maxW)} W`,s.unshift(a.affinity)}else if(Yc(e)){const a=$c(e),c=Bd(e),l=Math.round(Math.max(0,Math.min(1,e.powerFill??0))*100),u=e.kind==="capacitor"?"J":"W";if(o=`Power ${Math.round(c)} ${u} / ${Math.round(a)} ${u} (${l}%)`,ut(e.kind).isTurret){const d=Xc[e.kind]??"Overcharge",f=Math.round(Math.max(0,Math.min(1,e.specialCharge??0))*100);o+=` · ${d} ${f}%`}}else o=`${Math.ceil(e.hp)} HP · ${_n(Gs(e))}`;if(i&&ut(e.kind).isGenerator)t.power=`Output ${_n(ga(e,i,n))}`;else if(ut(e.kind).isTurret){const a=sn(e);t.power=`Draws ${_n(a.drawW)} idle · ${_n(a.drawW+a.fireDrawW)} firing`}else t.power=`Draws ${_n(Gs(e))}`;return{...t,extras:s,stats:ug(n,e),tierLabel:r.label,tierClass:r.cls,live:o}}function Cp(n,e,t){const i=Qd[n];return{icon:"inspect",name:$x(n,t??(n==="boss"?e>=15?"dreadnought":e>=10?"leviathan":"titan":null)),category:"Enemy Intel",categoryId:"enemy",cost:i.role,power:i.traits,body:i.traits,extras:[`Counter: ${i.counter}`,"Paths stay hidden — read the threat, not the route."],stats:[{kind:"special",label:"Role",value:i.role.split(" ")[0]??i.role,title:"Role",body:i.role},{kind:"damage",label:"Trait",value:n==="boss"?"Core":n==="brute"?"Armor":n==="shield"?"Shield":n==="leech"?"EMP":n==="splitter"?"Split":n==="flanker"?"Hover":"Swarm",title:"Trait",body:i.traits},{kind:"range",label:"Counter",value:n==="shield"?"Tesla":n==="brute"||n==="boss"?"Rail":n==="leech"?"HV":n==="flanker"?"Cryo":n==="splitter"?"Mortar":"Pulse",title:"Counter",body:i.counter}],live:n==="boss"?`${el(t)} · wave ${e}`:`Wave ${e} threat`}}const NT={catGenerators:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" fill="#fbbf24"/>
    <circle cx="12" cy="12" r="2.2" fill="#fff7d6"/>
    <g fill="#f59e0b">
      <rect x="11.1" y="1.6" width="1.8" height="3.4" rx="0.8"/>
      <rect x="11.1" y="19" width="1.8" height="3.4" rx="0.8"/>
      <rect x="1.6" y="11.1" width="3.4" height="1.8" rx="0.8"/>
      <rect x="19" y="11.1" width="3.4" height="1.8" rx="0.8"/>
      <rect x="4.1" y="4.1" width="1.8" height="3.2" rx="0.8" transform="rotate(-45 5 5.7)"/>
      <rect x="18.1" y="16.7" width="1.8" height="3.2" rx="0.8" transform="rotate(-45 19 18.3)"/>
      <rect x="16.7" y="4.1" width="3.2" height="1.8" rx="0.8" transform="rotate(-45 18.3 5)"/>
      <rect x="4.1" y="18.1" width="3.2" height="1.8" rx="0.8" transform="rotate(-45 5.7 19)"/>
    </g>
  </svg>`,catUtility:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.4 7.2 21.2h9.6L12 2.4z" fill="#0891b2"/>
    <path d="M12 4.6 8.6 19.6h6.8L12 4.6z" fill="#22d3ee"/>
    <path d="M8.6 11.2h6.8M9.4 15.4h5.2" stroke="#ecfeff" stroke-width="1.3" fill="none"/>
    <circle cx="12" cy="8.2" r="1.3" fill="#fde047"/>
    <path d="M13.4 3.2 11 7.4h2.1L12 10.6l3.2-4.4h-2.1z" fill="#facc15"/>
  </svg>`,catExtractor:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.4 19.4h15.2" stroke="#065f46" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M8.2 19.2V10.4l3.8-5.4 3.8 5.4v8.8" fill="#059669"/>
    <path d="M10 19.2v-6.2h4v6.2" fill="#34d399"/>
    <path d="M12 5.2 9.6 9.4h4.8z" fill="#6ee7b7"/>
    <circle cx="12" cy="12.4" r="1.3" fill="#fbbf24"/>
    <path d="M16.8 8.2 19.4 6l.8 2.4-2.2 1.4z" fill="#a7f3d0"/>
  </svg>`,catLinks:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3.4 8.2c3.2-4.4 5.2 4.4 8.6 0s5.4 4.4 8.6 0" stroke="#00f0ff" stroke-width="1.8" fill="none"/>
    <path d="M3.6 15.6h16.8" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="4.2" cy="15.6" r="1.7" fill="#fbbf24"/>
    <circle cx="19.8" cy="15.6" r="1.7" fill="#fbbf24"/>
    <circle cx="12" cy="8.2" r="1.5" fill="#67e8f9"/>
  </svg>`,pipe:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3.5 9.2h11.2v5.6H3.5z" fill="#b45309"/>
    <path d="M14.7 10.4h5.8v3.2h-5.8z" fill="#f59e0b"/>
    <path d="M5.2 9.2v5.6M12.2 9.2v5.6" stroke="#fde68a" stroke-width="1.2"/>
    <circle cx="8.6" cy="12" r="1.3" fill="#fff7d6"/>
  </svg>`,catTurrets:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4.2" y="13.4" width="10.4" height="6.2" rx="1.6" fill="#9f1239"/>
    <rect x="6.2" y="10.2" width="8.2" height="4.2" rx="1.2" fill="#e11d48"/>
    <rect x="13.6" y="11.1" width="7.2" height="2.2" rx="0.8" fill="#fb7185"/>
    <circle cx="8.4" cy="16.4" r="1.5" fill="#fdba74"/>
    <path d="M18.6 8.2 21.4 6.4l-.4 3.2z" fill="#fb923c"/>
    <circle cx="20.6" cy="12.2" r="1.1" fill="#f97316"/>
  </svg>`,waterMill:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.6 18.6c1.8-1.4 3.2.8 5 0s3.2.8 5 0 3.2.8 5 0 2.4.6 3.8 0" stroke="#67e8f9" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M3.2 21c1.6-1.1 3 .6 4.6 0s3 .6 4.6 0 3 .6 4.6 0 2.2.5 3.6 0" stroke="#22d3ee" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <circle cx="12" cy="11.2" r="7.1" fill="#0e7490"/>
    <circle cx="12" cy="11.2" r="5.6" fill="#38bdf8"/>
    <g fill="#e0f2fe">
      <rect x="11.15" y="4.4" width="1.7" height="4.2" rx="0.6"/>
      <rect x="11.15" y="13.8" width="1.7" height="4.2" rx="0.6"/>
      <rect x="5.2" y="10.35" width="4.2" height="1.7" rx="0.6"/>
      <rect x="14.6" y="10.35" width="4.2" height="1.7" rx="0.6"/>
      <rect x="7.1" y="6.3" width="1.6" height="3.6" rx="0.6" transform="rotate(-45 7.9 8.1)"/>
      <rect x="15.3" y="12.5" width="1.6" height="3.6" rx="0.6" transform="rotate(-45 16.1 14.3)"/>
      <rect x="14.9" y="6.3" width="3.6" height="1.6" rx="0.6" transform="rotate(-45 16.7 7.1)"/>
      <rect x="5.5" y="14.5" width="3.6" height="1.6" rx="0.6" transform="rotate(-45 7.3 15.3)"/>
    </g>
    <circle cx="12" cy="11.2" r="2.15" fill="#f8fafc"/>
    <circle cx="12" cy="11.2" r="1.05" fill="#0369a1"/>
  </svg>`,windTurbine:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11.1 12.4h1.8L14 21.2h-4z" fill="#94a3b8"/>
    <path d="M11.4 12.6h1.2L13.2 21h-2.4z" fill="#e2e8f0"/>
    <circle cx="12" cy="11.2" r="1.7" fill="#f8fafc"/>
    <path d="M12 11.2 6.1 5.4c1.8-.4 3.6.6 4.6 2.4z" fill="#f0f9ff"/>
    <path d="M12 11.2 19.6 9.4c-.2 1.9-1.6 3.3-3.5 3.6z" fill="#7dd3fc"/>
    <path d="M12 11.2 9.4 18.8c-1.6-1.1-2.2-3.1-1.5-4.9z" fill="#38bdf8"/>
    <circle cx="12" cy="11.2" r="0.8" fill="#0ea5e9"/>
  </svg>`,fusion:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12.2" r="8.2" fill="#7c2d12"/>
    <circle cx="12" cy="12.2" r="5.6" fill="#ea580c"/>
    <circle cx="12" cy="12.2" r="2.6" fill="#fde68a"/>
    <path d="M12 3.2v2.4M12 18.8v2.4M3.2 12.2h2.4M18.4 12.2h2.4" stroke="#fdba74" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M6.1 6.3 7.8 8M16.2 16.4 17.9 18.1M17.9 6.3 16.2 8M7.8 16.4 6.1 18.1" stroke="#fb923c" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,solarArray:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="18.4" cy="5.4" r="2.5" fill="#fbbf24"/>
    <circle cx="18.4" cy="5.4" r="1.3" fill="#fde68a"/>
    <path d="M3.4 16.8 6.2 8.6h13.2l-2.2 8.2z" fill="#b45309"/>
    <path d="M4.2 16.2 6.6 9.2h11.8l-1.8 7z" fill="#f59e0b"/>
    <path d="M7.4 9.4h3.2v3.2H7.1zm4.1 0h3.2v3.2h-3.5zm4.1 0h3.1l-.5 3.2h-3zM6.6 12.8h3.3v3H6.1zm4.2 0h3.3v3h-3.6zm4.2 0h3.1l-.5 3h-3z" fill="#fde68a"/>
    <path d="M5.2 18.6h13.4" stroke="#78350f" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,pylon:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.2 6.4 21.4h11.2L12 2.2z" fill="#0e7490"/>
    <path d="M12 4.4 8.1 20.2h7.8L12 4.4z" fill="#22d3ee"/>
    <path d="M8.5 11.4h7M9.3 15.6h5.4" stroke="#ecfeff" stroke-width="1.35" fill="none"/>
    <circle cx="8.2" cy="11.4" r="1.15" fill="#fde047"/>
    <circle cx="15.8" cy="11.4" r="1.15" fill="#fde047"/>
    <path d="M13.6 3.1 11.2 7.2h2.2L12.2 10.4 15.6 6h-2.2z" fill="#facc15"/>
  </svg>`,capacitor:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="7.1" y="3.4" width="9.8" height="17.2" rx="2.4" fill="#155e75"/>
    <rect x="8.1" y="4.4" width="7.8" height="15.2" rx="1.8" fill="#22d3ee"/>
    <rect x="8.6" y="7.1" width="6.8" height="1.7" rx="0.6" fill="#fde047"/>
    <rect x="8.6" y="11.1" width="6.8" height="1.7" rx="0.6" fill="#facc15"/>
    <rect x="8.6" y="15.1" width="6.8" height="1.7" rx="0.6" fill="#fde047"/>
    <rect x="10.6" y="2.2" width="2.8" height="2" rx="0.6" fill="#67e8f9"/>
    <path d="M12.8 8.8 11 12.2h1.8L12 15.4l2.6-3.8h-1.8z" fill="#fff7d6"/>
  </svg>`,extractor:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <ellipse cx="12" cy="19.4" rx="8.2" ry="2.1" fill="#064e3b"/>
    <path d="M7.4 18.8V11l4.6-6.6 4.6 6.6v7.8" fill="#047857"/>
    <path d="M9.2 18.8v-6.4h5.6v6.4" fill="#10b981"/>
    <path d="M12 4.6 9.4 9.2h5.2z" fill="#6ee7b7"/>
    <path d="M12 9.4v6.8" stroke="#fbbf24" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M10.4 16.4h3.2l-1.6 2.4z" fill="#f59e0b"/>
    <circle cx="6.2" cy="16.6" r="1.3" fill="#a7f3d0"/>
    <circle cx="17.8" cy="16.2" r="1.5" fill="#34d399"/>
  </svg>`,pulse:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4.4" y="13.2" width="11.2" height="6.4" rx="1.8" fill="#9f1239"/>
    <rect x="6.2" y="9.6" width="8.6" height="4.6" rx="1.3" fill="#e11d48"/>
    <rect x="13.8" y="10.2" width="6.6" height="1.5" rx="0.6" fill="#fb7185"/>
    <rect x="13.8" y="12.4" width="6.6" height="1.5" rx="0.6" fill="#fda4af"/>
    <circle cx="8.6" cy="16.4" r="1.6" fill="#fdba74"/>
    <path d="M20.2 8.4 22.4 7l-.3 2.6z" fill="#fb923c"/>
    <circle cx="21.2" cy="11" r="0.9" fill="#f97316"/>
    <circle cx="21.2" cy="13.2" r="0.9" fill="#f97316"/>
  </svg>`,tesla:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <ellipse cx="12" cy="20.2" rx="6.4" ry="1.8" fill="#164e63"/>
    <rect x="10.4" y="10.6" width="3.2" height="9.2" rx="1" fill="#0e7490"/>
    <ellipse cx="12" cy="10.4" rx="5.4" ry="2.1" fill="#22d3ee"/>
    <ellipse cx="12" cy="8.2" rx="4.2" ry="1.7" fill="#67e8f9"/>
    <circle cx="12" cy="6.2" r="2.3" fill="#a5f3fc"/>
    <path d="M13.6 2.4 9.8 9.2h3.1L11.4 14.8 17.2 7.4h-3.2z" fill="#facc15"/>
    <path d="M16.8 4.2 15.4 7h1.5l-.8 2.6 2.6-3.4h-1.5z" fill="#fde047"/>
  </svg>`,railgun:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.2" y="10.4" width="12.6" height="1.5" rx="0.6" fill="#94a3b8"/>
    <rect x="3.2" y="13.2" width="12.6" height="1.5" rx="0.6" fill="#cbd5e1"/>
    <rect x="13.8" y="8.4" width="6.8" height="8.2" rx="1.4" fill="#334155"/>
    <rect x="14.8" y="9.5" width="4.8" height="6" rx="1" fill="#22d3ee"/>
    <path d="M4.2 12.5h11.2" stroke="#67e8f9" stroke-width="1.3"/>
    <circle cx="20.8" cy="12.5" r="1.5" fill="#e879f9"/>
    <path d="M6.2 8.6v7.8" stroke="#64748b" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,mortar:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.2 19.2h15.4" stroke="#7c2d12" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M7.4 18.6 15.8 6.4l2.4 1.6-8.2 11.4z" fill="#c2410c"/>
    <path d="M8.6 18.2 16.2 7.4l1.2.8-7.4 10.6z" fill="#fb923c"/>
    <circle cx="18.2" cy="5.4" r="2.3" fill="#f97316"/>
    <circle cx="18.2" cy="5.4" r="1.15" fill="#fde68a"/>
    <path d="M19.6 3.2c.8.2 1.5.9 1.6 1.8" stroke="#fdba74" stroke-width="1.2" fill="none"/>
    <circle cx="16.4" cy="3.6" r="0.7" fill="#fb7185"/>
  </svg>`,cryo:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.6 13.3 8.4 12 10.2 10.7 8.4z" fill="#e0f2fe"/>
    <path d="M12 21.4 13.3 15.6 12 13.8 10.7 15.6z" fill="#bae6fd"/>
    <path d="M3.4 7.2 8.8 9.6 9.8 11.4 7.6 11.2z" fill="#7dd3fc"/>
    <path d="M20.6 16.8 15.2 14.4 14.2 12.6 16.4 12.8z" fill="#38bdf8"/>
    <path d="M20.6 7.2 15.2 9.6 14.2 11.4 16.4 11.2z" fill="#67e8f9"/>
    <path d="M3.4 16.8 8.8 14.4 9.8 12.6 7.6 12.8z" fill="#a5f3fc"/>
    <circle cx="12" cy="12" r="3.1" fill="#22d3ee"/>
    <circle cx="12" cy="12" r="1.5" fill="#f0f9ff"/>
    <path d="M12 4.2v15.6M5.2 8.1l13.6 7.8M18.8 8.1 5.2 15.9" stroke="#ecfeff" stroke-width="1.15" fill="none"/>
  </svg>`,geothermal:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="18.6" rx="8" ry="2.2" fill="#7c2d12"/><path d="M8 18V9.2h8V18" fill="#9a3412"/><path d="M9.2 9.2 12 4.4l2.8 4.8" fill="#fb923c"/><circle cx="12" cy="13.2" r="2.1" fill="#fde68a"/></svg>',tidal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16.4c2-1.4 3.4.8 5.4 0s3.4.8 5.4 0 3.4.8 5.4 0" stroke="#67e8f9" stroke-width="1.6" fill="none"/><circle cx="12" cy="11" r="6.2" fill="#0e7490"/><path d="M12 11 8.2 6.4M12 11l5.2-1.2M12 11l-1.4 5.4" stroke="#e0f2fe" stroke-width="1.5"/></svg>',nuclear:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="#14532d"/><circle cx="12" cy="12" r="2.2" fill="#d9f99d"/><path d="M12 4.2a7.8 7.8 0 0 1 6.6 3.8M12 19.8a7.8 7.8 0 0 1-6.6-3.8M18.8 14.6A7.8 7.8 0 0 1 12 19.8" stroke="#a3e635" stroke-width="1.6" fill="none"/></svg>',relay:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V9" stroke="#f59e0b" stroke-width="2"/><path d="M7 9h10l-2.2-4.4H9.2z" fill="#facc15"/><circle cx="12" cy="8.2" r="1.6" fill="#fff7d6"/></svg>',radar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V11" stroke="#67e8f9" stroke-width="2"/><path d="M5.2 11a6.8 6.8 0 0 1 13.6 0" fill="#0e7490"/><path d="M7.4 11a4.6 4.6 0 0 1 9.2 0" fill="#22d3ee"/><circle cx="12" cy="11" r="1.4" fill="#ecfeff"/></svg>',refinery:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.2" y="10.2" width="15.6" height="8.4" rx="1.4" fill="#92400e"/><rect x="7" y="5.2" width="3.2" height="6" fill="#d6d3d1"/><rect x="13.6" y="6.4" width="3.2" height="4.8" fill="#a8a29e"/><circle cx="12" cy="14.4" r="1.6" fill="#fbbf24"/></svg>',beacon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V10" stroke="#6ee7b7" stroke-width="2"/><circle cx="12" cy="8.2" r="3.2" fill="#34d399"/><circle cx="12" cy="8.2" r="1.4" fill="#ecfdf5"/><path d="M6.4 8.2h-2M19.6 8.2h-2" stroke="#a7f3d0" stroke-width="1.4"/></svg>',emp:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="#c084fc"/><circle cx="12" cy="12" r="6.4" fill="none" stroke="#e9d5ff" stroke-width="1.5"/><path d="M12 3.4v2.4M12 18.2v2.4M3.4 12h2.4M18.2 12h2.4" stroke="#a78bfa" stroke-width="1.5"/></svg>',flak:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="13" width="10" height="6" rx="1.4" fill="#9a3412"/><rect x="12.4" y="9.2" width="7.4" height="2" rx="0.6" fill="#fdba74"/><rect x="12.4" y="12.2" width="7.4" height="2" rx="0.6" fill="#fb923c"/><circle cx="8" cy="16" r="1.4" fill="#fed7aa"/></svg>',missile:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16.4 16.4 5l2.6 2.6L7.6 19z" fill="#f59e0b"/><path d="M16.2 5.2 19.4 4.2 18.4 7.4z" fill="#fde68a"/><path d="M6.2 17.6 4.4 20.2 8 18.6z" fill="#fb923c"/></svg>',prism:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.8 21.2 19.4H2.8L12 2.8z" fill="#a21caf"/>
    <path d="M12 5.2 18.8 18.2H5.2L12 5.2z" fill="#e879f9"/>
    <path d="M12 5.2v13" stroke="#fdf4ff" stroke-width="1.2"/>
    <path d="M12 12.4 21.4 9.2" stroke="#f472b6" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M12 13.6 21.6 13.6" stroke="#facc15" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M12 14.8 21.4 18.2" stroke="#22d3ee" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="12" cy="12.8" r="1.3" fill="#fff"/>
  </svg>`},hg=new Map,pg=new Set;let ec=!1,dd=!1;const kT=["hq","waterMill","windTurbine","solarArray","fusion","geothermal","tidal","nuclear","pylon","capacitor","extractor","relay","radar","refinery","beacon","pulse","tesla","railgun","mortar","cryo","prism","emp","flak","missile"],UT=["pulse","tesla","railgun","mortar","cryo","prism","emp","flak","missile"],FT={1:16096779,2:3718648,3:12616956};function OT(n,e){const t=new la([new N(-9,1.1,.2),new N(-3.4,3.4,2.2),new N(2.8,2.1,-1.6),new N(9,1.3,.4)]),i=new Ae,r=new je(new Ci(t,28,e,8,!1),new ni({color:n,metalness:.72,roughness:.26,emissive:n,emissiveIntensity:.42})),s=new je(new Ci(t,24,e*2.1,8,!1),new Nt({color:n,transparent:!0,opacity:.22,depthWrite:!1}));return i.add(s,r),i}function BT(){const n=new la([new N(-8.5,1.4,0),new N(-2.2,2.6,1.8),new N(3.4,1.8,-1.2),new N(8.5,1.5,.2)]),e=new Ae,t=new je(new Ci(n,26,1.15,10,!1),new ni({color:3462041,metalness:.55,roughness:.32,emissive:366185,emissiveIntensity:.28})),i=new je(new sl(1.45,.28,8,16),new ni({color:11006928,metalness:.7,roughness:.22,emissive:3462041,emissiveIntensity:.3}));return i.rotation.y=Math.PI/2,i.position.set(-8.5,1.4,0),e.add(t,i),e}function zT(n){if(n==="pipe")return{root:BT(),disposeGeo:!0};if(n==="wire1"||n==="wire2"||n==="wire3"){const e=Number(n.slice(-1));return{root:OT(FT[e],e===3?.72:e===2?.58:.46),disposeGeo:!0}}if(n.endsWith(":a")||n.endsWith(":b")){const e=n.slice(0,-2),t=n.endsWith(":a")?"a":"b",i=Fc(e,1,t,null,!1);for(const r of i.children)r.name!=="head"&&(r.visible=!1);return{root:i,disposeGeo:!1}}return{root:Fc(n,0,null,null,!1),disposeGeo:!1}}function HT(n,e){n.traverse(t=>{const i=t;if(!i.isMesh)return;e&&i.geometry.dispose();const r=Array.isArray(i.material)?i.material:[i.material];for(const s of r)s.dispose()})}function WT(n){const e=new Lr;return n.updateWorldMatrix(!0,!0),n.traverse(t=>{let i=t;for(;i;){if(!i.visible)return;i=i.parent}const r=t;if(!r.isMesh||!r.geometry)return;r.geometry.boundingBox||r.geometry.computeBoundingBox();const s=r.geometry.boundingBox;s&&e.union(s.clone().applyMatrix4(r.matrixWorld))}),e.isEmpty()&&e.setFromObject(n),e}function GT(n,e,t=!1){const i=t?WT(e):new Lr().setFromObject(e),r=i.getSize(new N),s=i.getCenter(new N);e.position.sub(s),e.position.y+=r.y*.08;const a=Math.max(r.x,r.y,r.z,1)*(t?.52:.58)/Math.tan(J_.degToRad(n.fov*.5));t?n.position.set(a*.92,a*.42,a*.55):n.position.set(a*.78,a*.62,a*.78),n.near=Math.max(.1,a/40),n.far=a*8,n.lookAt(0,r.y*.04,0),n.updateProjectionMatrix()}function VT(n,e,t,i){const{root:r,disposeGeo:s}=zT(i);e.add(r),GT(t,r,i.endsWith(":a")||i.endsWith(":b")),n.render(e,t);const o=n.domElement.toDataURL("image/png");return e.remove(r),HT(r,s),o.startsWith("data:image/png")?o:null}function qT(){for(const n of pg)n()}function mg(n){return hg.get(n)??null}function XT(n){pg.add(n),dd&&n()}function $T(){if(ec||dd)return;ec=!0;const n=[...kT,...UT.flatMap(l=>[`${l}:a`,`${l}:b`]),"wire1","wire2","wire3","pipe"];let e=null;try{e=new Zm({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"})}catch{ec=!1;return}e.setClearColor(0,0),e.setPixelRatio(1),e.setSize(160,160,!1),e.outputColorSpace=On,e.toneMapping=nl,e.toneMappingExposure=1.48;const t=new Am;t.add(new Um(15924223,2371652,1.55));const i=new Fs(16777215,2.15);i.position.set(8,14,10),t.add(i);const r=new Fs(16773570,.85);r.position.set(4,3,12),t.add(r);const s=new Fs(6809849,1.05);s.position.set(-10,6,-8),t.add(s);const o=new Qn(32,1,.1,240);let a=0;const c=()=>{if(!e)return;const l=n[a];if(!l){e.dispose(),e.forceContextLoss(),dd=!0,ec=!1,qT();return}try{const u=VT(e,t,o,l);u&&hg.set(l,u)}catch{}a+=1,requestAnimationFrame(c)};requestAnimationFrame(c)}const gg="hexvolt-onboard",Xr=[{id:"generators",label:"Generators",short:"Gen",icon:"catGenerators",kinds:["waterMill","windTurbine","solarArray","geothermal","tidal","fusion","nuclear"]},{id:"utility",label:"Utility",short:"Util",icon:"catUtility",kinds:["pylon","capacitor","relay","radar","refinery","beacon"]},{id:"extractor",label:"Extractor",short:"Mine",icon:"catExtractor",kinds:["extractor"]},{id:"turrets",label:"Turrets",short:"Guns",icon:"catTurrets",kinds:["pulse","tesla","mortar","cryo","emp","flak","railgun","prism","missile"]}],wf=Xr.flatMap(n=>n.kinds);function pc(n){for(const e of Xr)if(e.kinds.includes(n))return e.id;return"generators"}const YT={hq:"HQ",waterMill:"Mill",windTurbine:"Wind",solarArray:"Solar",fusion:"Fusion",geothermal:"Geo",tidal:"Tidal",nuclear:"Core",pylon:"Pylon",capacitor:"Cap",extractor:"Mine",relay:"Relay",radar:"Radar",refinery:"Refine",beacon:"Beacon",pulse:"Pulse",tesla:"Tesla",railgun:"Rail",mortar:"Mortar",cryo:"Cryo",prism:"Prism",emp:"EMP",flak:"Flak",missile:"Seeker"},Ps={inspect:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.2"/><path d="M16 16.5 20.2 20.7"/></svg>',build:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h16"/><path d="M7 20V10l5-4 5 4v10"/><path d="M10 20v-5h4v5"/></svg>',wire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12c3-6 5 6 8 0s5 6 8 0"/><circle cx="4" cy="12" r="1.4" fill="currentColor"/><circle cx="20" cy="12" r="1.4" fill="currentColor"/></svg>',pipe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h7v8H4z"/><path d="M13 10h7v4h-7"/><path d="M11 12h2"/></svg>',expand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3.4 19.2 7.5v9L12 20.6 4.8 16.5v-9z"/><path d="M12 8.2v7.6M8.2 12h7.6"/></svg>',upgrade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V6"/><path d="M6.5 11.5 12 6l5.5 5.5"/></svg>',...NT,sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3.2L12 18V6L7.2 10H4z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.6 7a7 7 0 0 1 0 10"/></svg>',mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3.2L12 18V6L7.2 10H4z"/><path d="m16 10 5 5M21 10l-5 5"/></svg>',speed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12a7 7 0 1 0 2-4.9"/><path d="M5 5v4h4"/><path d="M12 12l3.2-2"/></svg>',reroll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 5v5h-5"/></svg>',iron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 18 5 9l4-4h6l4 4-2 9H7z"/></svg>',crystal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 18 9l-6 12L6 9l6-6z"/></svg>',rare:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',hq:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 20 8v8l-8 5-8-5V8z"/><circle cx="12" cy="12" r="2.4"/></svg>',elev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18 12 6l8 12"/><path d="M8 18h8"/></svg>'},KT=[{mode:"build",label:"Build",aria:"Build"},{mode:"wire",label:"Wires",aria:"Wires & Pipes"}],fd=[{title:"Claim the frontier",body:"Tap a glowing frontier hex, then press Expand to claim it."},{title:"Power the guns",body:"Open Wires & Pipes, tap a source, then tap a target. Tap a wire to flip its flow."},{title:"Hold the HQ",body:"Waves launch when the countdown ends. You can keep building, wiring, and collecting iron during the fight."}];let at=null,I=null,wi=null,Cs=!1,$i=0,Ip=0,hd="",Yi=!1,pd=!1,mr="generators";const ko=new Map;let $o=null,Zl={hp:"",iron:"",crystal:"",rare:"",grid:"",wave:""};const md=new WeakMap;function Pp(n){return n==="plains"?"Plains":n==="desert"?"Salt Flats":n==="stream"?"River":n==="highland"?"Mesa":n==="ridge"?"Canyon":"HQ"}function JT(n){const e=Math.max(0,Math.ceil(n)),t=Math.floor(e/60),i=e%60;return`${t}:${i.toString().padStart(2,"0")}`}function ZT(n,e){const t=n.structures.get(e);if(!t)return null;const i=ut(t.kind);if(t.kind==="hq")return wd(n);if(t.kind==="capacitor"){const r=Math.max(1,ma(t));return Math.max(0,Math.min(1,t.storedJ/r))}return i.isTurret||i.isLoad||t.kind==="extractor"?Math.max(0,Math.min(1,t.powerFill??0)):null}function gr(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function Lp(n){const e=ut(n);if(e.isGenerator)return`+${_n(e.genW)}`;const t=e.drawW+e.fireDrawW;return _n(t>0?t:e.drawW)}function st(n,e){n.textContent!==e&&(n.textContent=e)}const vg={iron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.2 15.6 7.4 8.2h9.2l3.2 7.4-3.4 4.2H7.6z" fill="#c4a574"/><path d="M7.6 8.4h8.8l1.8 4.2H5.8z" fill="#e8d3a8"/><path d="M8.4 13.2h7.2v3.4H8.4z" fill="#8d7350"/><path d="M10.2 9.4h3.6v1.6h-3.6z" fill="#fff4dc"/></svg>',crystal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4 19.2 9.2 12 21.6 4.8 9.2z" fill="#7c3aed"/><path d="M12 4.2 17.4 9.4 12 19.2 6.6 9.4z" fill="#c4b5fd"/><path d="M12 4.2v15" stroke="#f5f3ff" stroke-width="1.1"/><path d="M6.8 9.4h10.4" stroke="#ede9fe" stroke-width="1"/></svg>',rare:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6 14.4 8.4 20.6 9.1 16.2 13.2 17.6 19.4 12 16.2 6.4 19.4 7.8 13.2 3.4 9.1 9.6 8.4z" fill="#34d399"/><path d="M12 5.2 13.6 9.2 17.8 9.6 14.6 12.4 15.6 16.6 12 14.4 8.4 16.6 9.4 12.4 6.2 9.6 10.4 9.2z" fill="#a7f3d0"/></svg>',bolt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 2.4 6.2 13.2h5.2L10.2 21.6 18 10.2h-5.2z" fill="#facc15"/><path d="M13.2 4.2 8.2 12.4h4.2L11.4 19.2 16.4 11h-4z" fill="#fde68a"/></svg>'},QT={iron:{shown:140,pending:0,lastFlush:0},crystal:{shown:22,pending:0,lastFlush:0},rare:{shown:0,pending:0,lastFlush:0}};function Ql(n,e){const t=Y("span",`hv-cur hv-cur-${n}`),i=Y("span","hv-cur-ico");i.innerHTML=vg[n];const r=Y("b","hv-cur-val",e);return t.append(i,r),t}function jl(n,e){if(!e)return;const t=Y("span",`hv-cur-delta ${e>0?"is-gain":"is-spend"}`,`${e>0?"+":""}${e}`),i=n.closest(".hv-root")??document.body,r=n.getBoundingClientRect(),s=i.getBoundingClientRect(),o=n.closest(".hv-hud")?.getBoundingClientRect().bottom??r.bottom;t.style.left=`${r.left-s.left+r.width/2}px`,t.style.top=`${o-s.top+4}px`,i.append(t),window.setTimeout(()=>t.remove(),1900),n.classList.remove(e>0?"is-gain":"is-spend"),n.offsetWidth,n.classList.add(e>0?"is-gain":"is-spend")}function eu(n,e,t){const i=QT[t],r=n.querySelector(".hv-cur-val");if(r&&r.textContent!==String(e)&&i.shown,i.shown===e&&i.pending===0){r&&(r.textContent=String(e));return}const s=e-i.shown-i.pending;if(s===0){r&&(r.textContent=String(i.shown));return}const o=performance.now();if(s>0&&s<4){if(i.pending+=s,o-i.lastFlush<700){r&&(r.textContent=String(i.shown));return}const c=i.pending;i.shown+=c,i.pending=0,i.lastFlush=o,r&&(r.textContent=String(i.shown)),jl(n,c);return}i.pending&&(i.shown+=i.pending,jl(n,i.pending),i.pending=0);const a=e-i.shown;i.shown=e,i.lastFlush=o,r&&(r.textContent=String(e)),a&&jl(n,a)}function Dp(n,e,t,i){const s=Nd(e.kind)?.[t==="a"?0:1],o=qc(e),a=`${e.kind}:${t}`;n.disabled=!!e.branch,n.classList.toggle("is-locked",!!(e.branch&&e.branch!==t)),n.classList.toggle("is-active",e.branch===t);const c=`${a}:${e.tier}:${e.branch??""}`;if(n.dataset.key===c)return;n.dataset.key=c;const l=Os(`${e.kind}:${t}`,e.kind),u=Y("strong",void 0,s?.name??(t==="a"?"Path A":"Path B")),d=Y("span","hv-branch-effect",s?.effect??""),f=Y("span","hv-branch-delta",Wc(Pd(e,t))),h=Y("span","hv-branch-cost",e.branch?"":o?gr(o.iron,o.crystal,o.rare??0):""),p=e.branch===t?"Active":e.branch?"Locked":t==="a"?"Path A":"Path B";n.replaceChildren(l,Y("span","hv-branch-kicker",p),u,d,f,h)}function Co(n,e,t){if(Zl[t]===e){st(n,e);return}const i=Zl[t]!=="";Zl[t]=e,st(n,e),i&&(n.classList.remove("is-pop"),n.offsetWidth,n.classList.add("is-pop"))}function xg(){try{navigator.vibrate?.(12)}catch{}}function _g(n){I&&(I.infoIcon.innerHTML=Ps[n.icon]??"",I.infoIcon.className=`hv-info-ico hv-info-${n.categoryId}`,st(I.infoTitle,n.name),st(I.infoBadge,n.category),I.infoBadge.className=`hv-badge hv-info-badge hv-info-${n.categoryId}`,n.tierLabel?(I.infoTier.hidden=!1,st(I.infoTier,n.tierLabel),I.infoTier.className=`hv-info-tier ${n.tierClass??""}`):I.infoTier.hidden=!0,Mg(I.infoStats,n.stats),n.live?(I.infoLive.hidden=!1,st(I.infoLive,n.live)):I.infoLive.hidden=!0,st(I.infoBody,n.body),I.infoExtras.replaceChildren(...n.extras.map(e=>Y("p","hv-info-extra",e))),I.infoCard.className=`hv-info-card hv-glass hv-info-${n.categoryId}`)}function da(n,e){I&&($o=e,_g(n),ct(I.info,"is-on",!0),I.infoCard.classList.remove("is-glitch"),I.infoCard.offsetWidth,I.infoCard.classList.add("is-glitch"),xg(),at?.onInfoOpen?.())}function gd(){$o=null,I&&(ct(I.info,"is-on",!1),vd())}function Ef(n,e){const t=n.structures.get(e.id);t&&da(fg(n,t),{kind:"placed",id:t.id})}function jT(n){if(!(!$o||!I)&&$o.kind==="placed"){const e=n.structures.get($o.id);if(!e){gd();return}_g(fg(n,e))}}function vd(){I&&ct(I.statTip,"is-on",!1)}function eA(n){I&&(I.statTipIcon.innerHTML=sg(n.kind),I.statTipIcon.className=`hv-stat-tip-ico hv-stat-${n.kind}`,st(I.statTipTitle,n.title),st(I.statTipBody,n.body),I.statTipCard.className=`hv-stat-tip-card hv-glass hv-stat-${n.kind}`,ct(I.statTip,"is-on",!0),xg(),at?.onInfoOpen?.())}function tA(n,e){let t=0,i=0,r=0,s=!1;const o=()=>{s=!1,window.clearTimeout(t)};n.addEventListener("pointerdown",a=>{a.stopPropagation(),s=!0,i=a.clientX,r=a.clientY,window.clearTimeout(t),t=window.setTimeout(()=>{s&&eA(md.get(n)??e)},380)}),n.addEventListener("pointermove",a=>{s&&Math.hypot(a.clientX-i,a.clientY-r)>10&&o()}),n.addEventListener("pointerup",a=>{a.stopPropagation(),o()}),n.addEventListener("pointercancel",o),n.addEventListener("pointerleave",o),n.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation()}),n.addEventListener("contextmenu",a=>{a.preventDefault(),a.stopPropagation()})}function Mg(n,e){const t=e.map(s=>`${s.kind}:${s.label}`).join("|"),i=[...n.querySelectorAll(".hv-stat-sq")];if(!(n.dataset.key===t&&i.length===e.length)){n.dataset.key=t,n.dataset.count=String(e.length),n.hidden=e.length===0,n.replaceChildren(...e.map(s=>{const o=Y("button",`hv-stat-sq hv-stat-${s.kind}`);o.type="button",o.dataset.kind=s.kind,o.dataset.label=s.label,o.setAttribute("aria-label",`${s.title}: ${s.value}`);const a=Y("span","hv-stat-ico");a.innerHTML=sg(s.kind);const c=Y("b","hv-stat-val",s.value),l=Y("span","hv-stat-lab",s.label);return o.append(a,c,l),md.set(o,s),tA(o,s),o}));return}e.forEach((s,o)=>{const a=i[o];if(!a)return;md.set(a,s);const c=a.querySelector(".hv-stat-val");c&&st(c,s.value),a.setAttribute("aria-label",`${s.title}: ${s.value}`)})}function mc(n,e,t){let i=0,r=0,s=0,o=!1,a=!1;const c=()=>{a=!1,window.clearTimeout(i)};n.addEventListener("pointerdown",l=>{a=!0,o=!1,r=l.clientX,s=l.clientY,window.clearTimeout(i),i=window.setTimeout(()=>{a&&(o=!0,e())},400)}),n.addEventListener("pointermove",l=>{a&&Math.hypot(l.clientX-r,l.clientY-s)>10&&c()}),n.addEventListener("pointerup",c),n.addEventListener("pointercancel",c),n.addEventListener("pointerleave",c),n.addEventListener("click",l=>{if(o){l.preventDefault(),l.stopPropagation(),o=!1;return}t()}),n.addEventListener("contextmenu",l=>l.preventDefault())}function ct(n,e,t){n.classList.toggle(e,t)}function yg(){try{return localStorage.getItem(gg)==="1"}catch{return!1}}function nA(){try{localStorage.setItem(gg,"1")}catch{}}function Y(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function En(n){const e=Y("span","hv-svg");return e.innerHTML=Ps[n]??"",e.setAttribute("aria-hidden","true"),e}function Os(n,e){const t=Y("span","hv-chip-thumb");t.dataset.thumb=n;const i=mg(n);if(i){const r=document.createElement("img");r.src=i,r.alt="",r.draggable=!1,t.append(r)}else t.append(En(e));return t}function iA(){for(const n of document.querySelectorAll("[data-thumb]")){const e=n.dataset.thumb,t=e?mg(e):null;if(!t)continue;const i=document.createElement("img");i.src=t,i.alt="",i.draggable=!1,n.replaceChildren(i)}}function rA(n,e){return n==="wire2"||n==="wire3"?n:n==="upgrade2"||n==="upgrade3"||n==="hq4"?"hq":e}function vt(n,e){const t=Y("button",n);return t.type="button",t.setAttribute("aria-label",e),t}function bg(){if(!I)return;const n=$i>=1&&$i<=3&&!yg();if(ct(I.onboard,"is-on",n),!n)return;const e=fd[$i-1];e&&(st(I.onboardStep,`Step ${$i} / 3`),st(I.onboardTitle,e.title),st(I.onboardBody,e.body),I.onboardNext.replaceChildren(document.createTextNode($i>=3?"Done":"Next")))}function Np(){nA(),$i=0,bg(),at?.onDismissOnboard()}function gc(n){pd=n,I&&(ct(I.menu,"is-on",n),I.menuBtn.setAttribute("aria-expanded",n?"true":"false"))}function Xi(){Yi=!1,gc(!1)}function tc(n,e){const t=Y("span","hv-fact");return t.append(En(n),Y("span",void 0,e)),t}function sA(n,e){if(!I)return;const t=Math.round(Math.max(0,Math.min(1,n/Math.max(1,e)))*100);I.hpBox.hidden=!1,st(I.hpLabel,`HP ${Math.ceil(n)} / ${Math.ceil(e)}`),I.hpFill.style.width=`${t}%`,I.hpFill.className=`hv-meter-fill is-hp${t<=25?" is-hot":""}`}function oA(n){if(!I)return;const e=n.selectedHex,t=n.selectedStructureId,i=t?n.structures.get(t):void 0,r=e?n.tiles.get(ue(e.q,e.r)):i?n.tiles.get(ue(i.q,i.r)):void 0,s=n.selectedWireId?n.wires.find(S=>S.id===n.selectedWireId):void 0,o=n.selectedPipeId?n.pipes.find(S=>S.id===n.selectedPipeId):void 0,c=n.mode==="inspect"&&!!(r||s||o);if(ct(I.inspect,"is-on",c),!c){I.powerBox.hidden=!0,I.specialBox.hidden=!0,I.utilBox.hidden=!0,I.coreBox.hidden=!0,I.hpBox.hidden=!0,I.inspectTiers.hidden=!0,I.inspectStats.hidden=!0,I.inspectChips.hidden=!0,I.specialBtn.hidden=!0;return}I.inspectTiers.hidden=!0,I.inspectChips.hidden=!0,I.inspectChips.replaceChildren(),I.hpBox.hidden=!0,I.powerBox.hidden=!0,I.specialBox.hidden=!0,I.utilBox.hidden=!0,I.coreBox.hidden=!0,I.specialBtn.hidden=!0,st(I.inspectLine,""),st(I.inspectMeta,""),I.coreUnlocks.hidden=!0,I.utilAffinity.hidden=!0;const l=ET(n);if(I.inspectStats.hidden=l.length===0,l.length&&Mg(I.inspectStats,l),!r&&o)st(I.inspectTitle,"Pipe"),I.inspectIcon.innerHTML=Ps.pipe??"",st(I.inspectBadge,"LINK"),I.inspectBadge.className="hv-badge is-on",I.inspectBadge.style.borderColor="",I.inspectBadge.style.color="";else if(!r&&s)st(I.inspectTitle,Vn[s.tier].short),I.inspectIcon.innerHTML=Ps.wire??"",st(I.inspectBadge,s.overloaded?"HOT":`T${s.tier}`),I.inspectBadge.className=`hv-badge ${s.overloaded?"is-off":"is-on"}`,I.inspectBadge.style.borderColor="",I.inspectBadge.style.color="";else if(r){const S=i?ut(i.kind):null,y=!G0(r);if(st(I.inspectTitle,y?"Fog":S?S.name:Of(r.landmark)||Pp(r.biome)),I.inspectIcon.innerHTML=y?Ps.inspect??"":Ps[i?.kind??(r.resource==="iron"?"iron":r.resource==="crystal"?"crystal":r.resource==="rare"?"rare":"inspect")]??"",i){const A=i.powered||S?.isGenerator===!0;st(I.inspectBadge,i.kind==="hq"?`T${n.hqTier}`:A?"ON":"OFF"),I.inspectBadge.className=`hv-badge ${A||i.kind==="hq"?"is-on":"is-off"}`,I.inspectBadge.style.borderColor=Rf(i.tier,i.branch),I.inspectBadge.style.color=Rf(i.tier,i.branch)}else if(y)st(I.inspectBadge,"FOG"),I.inspectBadge.className="hv-badge",I.inspectBadge.style.borderColor="",I.inspectBadge.style.color="";else if(pu(n,r)&&!r.claimed){const A=hu(n,r);st(I.inspectBadge,gr(A.iron,A.crystal)),I.inspectBadge.className="hv-badge is-claim",I.inspectBadge.style.borderColor="",I.inspectBadge.style.color=""}else st(I.inspectBadge,r.claimed?"OWNED":"WILD"),I.inspectBadge.className="hv-badge",I.inspectBadge.style.borderColor="",I.inspectBadge.style.color="";if(i&&S)if(sA(i.kind==="hq"?n.hqHp:i.hp,i.kind==="hq"?n.hqMaxHp:i.maxHp),I.inspectTiers.hidden=!1,i.kind==="hq")I.inspectTiers.replaceChildren(...[1,2,3,4].map(A=>Y("span",`hv-tier hv-tier-${Math.min(3,A)}${A===n.hqTier?" is-on":A<n.hqTier?" is-done":""}`,`T${A}`)));else{const A=i.tier>=2?3:i.tier>=1?2:1;I.inspectTiers.replaceChildren(...[1,2,3].map(R=>Y("span",`hv-tier hv-tier-${R}${R===A?" is-on":R<A?" is-done":""}`,`T${R}`)))}else if(!y){I.inspectChips.hidden=!1;const A=[tc("elev",r.elevation.toFixed(2)),tc("inspect",Pp(r.biome))];r.landmark&&r.landmark!=="none"&&A.push(tc("inspect",Of(r.landmark))),r.resource&&A.push(tc(r.resource,r.resource==="iron"?"Fe":r.resource==="crystal"?"◆":"✦")),I.inspectChips.replaceChildren(...A)}if(i&&S&&!y){if(i.kind==="hq"){const A=ha(n.hqTier),R=Math.round(wd(n)*100);I.coreBox.hidden=!1,st(I.coreLabel,A===null?`${Ds(n.hqChargeKJ)} kJ`:`${Ds(n.hqChargeKJ)} / ${Ds(A)} kJ`),I.coreFill.style.width=`${R}%`,I.coreFill.className=`hv-meter-fill is-core${R>=100?" is-full":R>=70?" is-hot":" is-filling"}`,st(I.coreRate,`+${Math.round(n.hqChargeRateW)} W`)}else if(S.isGenerator){const A=zd(n,i,r);I.utilBox.hidden=!1;const R=Math.round(A.pct);st(I.utilLabel,`${R}% · ${Math.round(A.drawnW)} / ${Math.round(A.maxW)} W`),I.utilFill.style.width=`${Math.max(0,Math.min(100,A.pct))}%`,I.utilFill.className=`hv-meter-fill is-util ${A.overload||A.pct>95?"is-hot":A.pct>=70?"is-warm":"is-ok"}`}else if(Yc(i)){const A=$c(i),R=Bd(i),x=Math.round(Math.max(0,Math.min(1,i.powerFill??0))*100),E=i.kind==="capacitor"?"J":"W";if(I.powerBox.hidden=!1,st(I.powerLabel,`${Math.round(R)} / ${Math.round(A)} ${E}`),I.powerFill.style.width=`${x}%`,I.powerFill.className=`hv-meter-fill is-charge${x>=100?" is-full":" is-filling"}`,S.isTurret){const P=Math.round(Math.max(0,Math.min(1,i.specialCharge??0))*100);I.specialBox.hidden=!1,st(I.specialLabel,`${P}%`),I.specialFill.style.width=`${P}%`,I.specialFill.className=`hv-meter-fill is-special${P>=100?" is-ready":""}`,I.specialBtn.hidden=P<100}}}}const u=J0(),d=!!i&&i?.kind!=="hq";I.upgradeBtn.hidden=!d,I.sellBtn.hidden=!d,I.wireUpgradeBtn.hidden=!s,I.deleteWireBtn.hidden=!s,I.deletePipeBtn.hidden=!o;const f=!!(r&&!i&&!s&&!o&&pu(n,r)&&!r.claimed);I.expandBtn.hidden=!f;const h=i?.kind==="extractor"?i:void 0,p=!!(h&&!$0(n,h.id));if(I.pipeHqBtn.hidden=!p,I.upgradeBtn.disabled=u,I.sellBtn.disabled=u,I.deleteWireBtn.disabled=u,I.deletePipeBtn.disabled=u,I.expandBtn.disabled=u,I.pipeHqBtn.disabled=u,I.specialBtn.disabled=n.phase!=="combat",f&&r){const S=hu(n,r);I.expandBtn.disabled=n.iron<S.iron||n.crystal<S.crystal,I.expandBtn.replaceChildren(En("expand"),document.createTextNode(gr(S.iron,S.crystal)))}if(s)if(s.tier>=3)I.wireUpgradeBtn.hidden=!0;else{const S=s.tier+1,y=Vn[S];Sd(n,S)?(I.wireUpgradeBtn.disabled=n.iron<y.costIron||n.crystal<y.costCrystal,I.wireUpgradeBtn.replaceChildren(document.createTextNode(`Upgrade · ${gr(y.costIron,y.costCrystal)}`))):I.wireUpgradeBtn.hidden=!0}const v=n.pendingBranchId?n.structures.get(n.pendingBranchId):i,m=v?Nd(v.kind):null,g=!!(m&&v&&(n.pendingBranchId===v.id||_c(v)||v.branch));I.branchBox.hidden=!g,g&&m&&v&&(Dp(I.branchA,v,"a"),Dp(I.branchB,v,"b"));const b=!!(g&&v&&!v.branch);if(b&&(I.inspectStats.hidden=!0),ct(I.inspect,"is-fork",b),i&&_c(i)&&(I.upgradeBtn.hidden=!0),d&&i){const S=qc(i);if(!S)I.upgradeBtn.hidden=!0;else{const A=S.rare??0,R=Jp(i.tier+1);if(n.hqTier<R)I.upgradeBtn.hidden=!0;else{I.upgradeBtn.disabled=n.iron<S.iron||n.crystal<S.crystal||n.rare<A;const x=Wc(Pd(i));I.upgradeBtn.replaceChildren(document.createTextNode(`Upgrade · ${gr(S.iron,S.crystal,A)}`),Y("span","hv-watt-delta",x))}}const y=Dd(i);I.sellBtn.replaceChildren(document.createTextNode(`Sell · ${gr(y.iron,y.crystal)}`))}}function tu(n,e){return e.kinds.some(t=>Hc(n,t))}function Sg(n){if(!I)return;const e=n;e&&!tu(e,Xr.find(t=>t.id===mr)??Xr[0])&&(mr=Xr.find(t=>tu(e,t))?.id??"generators");for(const t of Xr){const i=I.cats.get(t.id);if(!i)continue;const r=!e||tu(e,t);i.hidden=!r,ct(i,"is-on",r&&mr===t.id),i.setAttribute("aria-pressed",r&&mr===t.id?"true":"false")}for(const t of wf){const i=I.chips.get(t);if(!i)continue;const r=!e||Hc(e,t);i.hidden=!r||pc(t)!==mr}for(const t of I.wireChips.values())t.hidden=!0;I.pipeChip.hidden=!0}function aA(n){if(I){Sg(n);for(const e of wf){const t=I.chips.get(e);if(!t)continue;const i=ut(e);ct(t,"is-sel",n.buildKind===e),ct(t,"is-poor",n.iron<i.costIron||n.crystal<i.costCrystal),ct(t,"is-new",n.newTech.includes(e));const r=t.querySelector(".hv-new-dot");r&&(r.hidden=!n.newTech.includes(e))}for(const[e,t]of I.wireChips){ct(t,"is-new",n.newTech.includes(`wire${e}`));const i=t.querySelector(".hv-new-dot");i&&(i.hidden=!n.newTech.includes(`wire${e}`))}}}function cA(n,e){if(!I)return;const t=document.querySelector("#game");if(!t)return;const i=lT(t,n),r=new Set;for(const s of i){r.add(s.id);let o=ko.get(s.id);o||(o=Y("div","hv-tip"),I.floats.append(o),ko.set(s.id,o)),o.className=`hv-tip${s.ok?"":" is-bad"}`,o.style.transform=`translate(${s.x}px, ${s.y}px) translate(-50%, -120%)`,o.replaceChildren(),s.icon&&o.append(En(s.icon)),o.append(document.createTextNode(s.label))}for(const[s,o]of ko)r.has(s)||(o.remove(),ko.delete(s));uA(n,t)}const nc=new Map;function lA(n){const e=I;if(!e)return;const t=document.querySelector("#game");if(!t)return;const i=new Set;for(const r of n.structures.values()){const s=ZT(n,r.id);if(s===null)continue;const o=n.tiles.get(ue(r.q,r.r));if(!o?.visible)continue;i.add(r.id);let a=nc.get(r.id);a||(a=Y("div","hv-charge"),a.append(Y("i")),e.floats.append(a),nc.set(r.id,a));const c=Je(r.q,r.r),l=(o.elevation??.25)*26+1.6,u=ll(t,c.x,l,c.y+18);if(!u?.visible){a.hidden=!0;continue}a.hidden=!1,a.style.transform=`translate(${u.x}px, ${u.y+2}px) translate(-50%, 0)`,a.classList.toggle("is-full",s>=.98);const d=a.firstElementChild;d&&(d.style.width=`${Math.round(s*100)}%`)}for(const[r,s]of nc)i.has(r)||(s.remove(),nc.delete(r))}const ic=new Map;function uA(n,e){const t=I;if(!t)return;const i=new Set;n.floats.forEach((r,s)=>{const o=`fx-${s}-${r.text}-${Math.round(r.x)}`;i.add(o);let a=ic.get(o);a||(a=Y("div","hv-combat-float"),t.floats.append(a),ic.set(o,a));const c=Bc(r.x,r.y),u=(n.tiles.get(ue(c.q,c.r))?.elevation??.25)*26+182,d=ll(e,r.x,u,r.y);if(!d){a.hidden=!0;return}a.hidden=!d.visible,a.style.color=r.color,a.style.opacity=String(Math.max(0,Math.min(1,r.life/.35))),a.style.transform=`translate(${d.x}px, ${d.y}px) translate(-50%, -120%)`,a.replaceChildren(),r.icon==="iron"&&a.append(En("iron")),a.append(document.createTextNode(r.text))});for(const[r,s]of ic)i.has(r)||(s.remove(),ic.delete(r))}function dA(n){const e=Y("div","hv-strip hv-glass"),t=vt("hv-collapse","Collapse");return t.append(document.createTextNode("⌄")),e.append(t),{wrap:e,collapse:t}}function fA(n,e){at=e,n.replaceChildren(),ko.clear(),Yi=!1,pd=!1,mr="generators";const t=Y("div","hv-root"),i=Y("header","hv-hud hv-glass"),r=Y("div","hv-stats-inline"),s=Y("span","hv-stat-i","♥ 140"),o=Ql("iron","140"),a=Ql("crystal","22"),c=Ql("rare","0"),l=Y("span","hv-stat-i hv-grid-readout","300/0W"),u=Y("span","hv-cur-ico");u.innerHTML=vg.bolt,l.prepend(u);const d=Y("span","hv-stat-i hv-wave-timer","WAVE 1 · 1:15");r.append(s,o,a,c,l,d);const f=vt("hv-icon-btn","Menu");f.append(En("more")),f.setAttribute("aria-expanded","false");const h=Y("div","hv-menu hv-glass"),p=vt("hv-menu-item","Reroll");p.append(En("reroll"),Y("span",void 0,"Reroll"));const v=vt("hv-menu-item","Sound ON");v.append(En("sound"),Y("span",void 0,"Sound ON"));const m=vt("hv-menu-item","Speed 1x");m.append(En("speed"),Y("span",void 0,"1x")),p.addEventListener("click",()=>{at?.onNewMap(),gc(!1)}),v.addEventListener("click",()=>at?.onMute()),m.addEventListener("click",()=>at?.onSpeed?.()),f.addEventListener("click",Fe=>{Fe.stopPropagation(),gc(!pd)}),h.append(p,v,m),i.append(r,f);const g=Y("div","hv-zoom"),b=vt("hv-zoom-btn","Zoom in");b.append(Y("span",void 0,"+"));const S=vt("hv-zoom-btn","Zoom out");S.append(Y("span",void 0,"−")),b.addEventListener("click",()=>at?.onZoom(1)),S.addEventListener("click",()=>at?.onZoom(-1)),g.append(b,S);const y=Y("div","hv-toast hv-glass"),A=Y("div","hv-floats"),R=Y("aside","hv-inspect hv-glass"),x=Y("div","hv-inspect-top"),E=Y("span","hv-inspect-ico"),P=Y("h2",void 0,"Hex"),L=Y("span","hv-badge","Claimed"),F=vt("hv-close","Close inspector");F.append(En("close")),F.addEventListener("click",()=>at?.onDismissInspect?.()),x.append(E,P,L,F);const H=Y("p","hv-inspect-line",""),j=Y("p","hv-inspect-meta","");H.hidden=!0,j.hidden=!0;const U=Y("div","hv-inspect-chips");U.hidden=!0;const K=Y("div","hv-tiers");K.hidden=!0;const k=Y("div","hv-stat-grid hv-inspect-stats");k.hidden=!0;const W=Y("div","hv-meter-box"),ne=Y("div","hv-meter-label","0 / 0"),J=Y("div","hv-meter"),ce=Y("div","hv-meter-fill is-hp");J.append(ce),W.append(ne,J),W.hidden=!0;const fe=Y("div","hv-meter-box"),Ne=Y("div","hv-meter-label","⚡ Power: 0 W / 0 W (0%)"),$e=Y("div","hv-meter"),re=Y("div","hv-meter-fill is-charge");$e.append(re),fe.append(Ne,$e);const ye=Y("div","hv-meter-box"),Ie=Y("div","hv-meter-label","Special: 0%"),ze=Y("div","hv-meter"),Se=Y("div","hv-meter-fill is-special");ze.append(Se),ye.append(Ie,ze);const Ve=Y("div","hv-meter-box"),Bt=Y("div","hv-meter-label","Utilization: 0%"),We=Y("div","hv-meter"),bt=Y("div","hv-meter-fill is-util");We.append(bt);const St=Y("div","hv-meter-sub","");Ve.append(Bt,We,St);const Ze=Y("div","hv-meter-box hv-core-box"),Kt=Y("div","hv-meter-label","Core Charge · 0 / 2,500 kJ"),Gt=Y("div","hv-meter hv-core-meter"),fn=Y("div","hv-meter-fill is-core");Gt.append(fn);const Dt=Y("div","hv-meter-sub","0 W"),Un=Y("div","hv-core-unlocks","");Un.hidden=!0,Ze.append(Kt,Gt,Dt),fe.hidden=!0,ye.hidden=!0,Ve.hidden=!0,Ze.hidden=!0;const qt=Y("div","hv-inspect-actions"),hn=vt("hv-btn hv-btn-cyan","Upgrade");hn.append(document.createTextNode("Upgrade"));const pn=vt("hv-btn","Sell");pn.append(document.createTextNode("Sell"));const mn=vt("hv-btn hv-btn-cyan","Upgrade cable");mn.append(document.createTextNode("Upgrade cable"));const z=vt("hv-btn hv-btn-danger","Delete Wire");z.append(document.createTextNode("Delete Wire"));const an=vt("hv-btn hv-btn-danger","Delete Pipe");an.append(document.createTextNode("Delete Pipe")),an.hidden=!0;const wt=vt("hv-btn hv-btn-cyan","Expand");wt.append(document.createTextNode("Expand")),wt.hidden=!0;const Et=vt("hv-btn hv-btn-cyan","Pipe to HQ");Et.append(document.createTextNode("Pipe")),Et.hidden=!0;const ge=vt("hv-btn hv-btn-cyan hv-special-btn","Overdrive");ge.append(document.createTextNode("Overdrive")),ge.hidden=!0,hn.addEventListener("click",()=>at?.onUpgrade()),pn.addEventListener("click",()=>at?.onSell()),mn.addEventListener("click",()=>at?.onUpgradeWire?.()),z.addEventListener("click",()=>at?.onDeleteWire?.()),an.addEventListener("click",()=>at?.onDeletePipe?.()),wt.addEventListener("click",()=>at?.onExpand?.()),Et.addEventListener("click",()=>at?.onPipeHq?.()),ge.addEventListener("click",()=>at?.onSpecial?.()),qt.append(ge,hn,pn,mn,z,an,wt,Et);const zt=Y("div","hv-branch"),Oe=vt("hv-branch-card hv-branch-a","Path A"),Ge=vt("hv-branch-card hv-branch-b","Path B");Oe.addEventListener("click",()=>at?.onBranch?.("a")),Ge.addEventListener("click",()=>at?.onBranch?.("b")),zt.append(Oe,Ge),R.append(x,K,U,W,Ze,fe,ye,Ve,k,zt,qt),mc(x,()=>{if(!wi?.selectedStructureId)return;const Fe=wi.structures.get(wi.selectedStructureId);Fe&&Ef(wi,Fe)},()=>{});const C=Y("div","hv-confirm hv-glass"),w=Y("div","hv-confirm-head"),V=Y("span","hv-confirm-ico"),he=Y("strong","hv-confirm-name","Build");w.append(V,he);const se=vt("hv-confirm-build","Confirm build");se.append(document.createTextNode("BUILD"));const pe=vt("hv-confirm-cancel","Cancel build");pe.append(document.createTextNode("CANCEL")),se.addEventListener("click",()=>at?.onConfirmBuild?.()),pe.addEventListener("click",()=>at?.onCancelBuild?.());const ve=Y("div","hv-confirm-badges"),te=Y("div","hv-confirm-actions");te.append(pe,se),C.append(w,ve,te);const ie=Y("div","hv-intel hv-glass"),me=Y("div","hv-intel-wave","WAVE INTEL"),_=Y("div","hv-intel-chips");ie.append(me,_);const G=Y("div","hv-boss hv-glass"),B=Y("div","hv-boss-name","BOSS"),ee=Y("div","hv-boss-track"),oe=Y("div","hv-boss-fill"),de=Y("div","hv-boss-hp","");ee.append(oe),G.append(B,ee,de);const Me=dA(),Pe=Me.wrap;Pe.classList.add("hv-build");const ae=Y("div","hv-build-top");ae.append(Me.collapse);const Ce=Y("div","hv-build-cats"),qe=new Map;for(const Fe of Xr){const Yt=vt(`hv-cat hv-cat-${Fe.id}`,Fe.label);Yt.append(En(Fe.icon),Y("span","hv-cat-name",Fe.short)),Yt.setAttribute("aria-pressed",Fe.id==="generators"?"true":"false"),Yt.setAttribute("aria-label",Fe.label),Yt.addEventListener("click",()=>{at?.onUiClick?.(),mr=Fe.id,Sg(wi??void 0)}),qe.set(Fe.id,Yt),Ce.append(Yt)}ae.append(Ce);const we=Y("div","hv-build-chips"),Tt=new Map;for(const Fe of wf){const Yt=ut(Fe),Rn=vt(`hv-chip hv-chip-${pc(Fe)}`,YT[Fe]);Rn.append(Os(Fe,Fe),Y("span","hv-chip-name",ut(Fe).name),Y("span","hv-chip-cost",gr(Yt.costIron,Yt.costCrystal)),Y("span","hv-chip-watts",Lp(Fe)),Y("span","hv-new-dot","NEW"));const yo=Rn.querySelector(".hv-new-dot");yo&&(yo.hidden=!0),Rn.title=`${ut(Fe).name} · ${Lp(Fe)}`,Rn.hidden=pc(Fe)!=="generators",mc(Rn,()=>da(dg(Fe),{kind:"build",id:Fe}),()=>{mr=pc(Fe),Yi=!1,at?.onBuild(Fe)}),Tt.set(Fe,Rn),we.append(Rn)}const Zt=new Map;for(const Fe of[1,2,3]){const Yt=Vn[Fe];Fe===3||Yt.short;const Rn=vt(`hv-chip hv-wire-chip hv-wire-t${Fe} hv-chip-links`,Yt.name);Rn.append(Os(`wire${Fe}`,"wire"),Y("span","hv-chip-name",Yt.name),Y("span","hv-chip-cost",`${Yt.capacityW} W`),Y("span","hv-new-dot","NEW"));const yo=Rn.querySelector(".hv-new-dot");yo&&(yo.hidden=!0),Rn.hidden=!0,mc(Rn,()=>da(DT(Fe),{kind:"wire",id:Fe}),()=>{Yi=!1,at?.onWireTier?.(Fe)}),Zt.set(Fe,Rn)}const ii=vt("hv-chip hv-chip-links hv-pipe-chip","Resource Pipe");ii.append(Os("pipe","pipe"),Y("span","hv-chip-name","Resource Pipe"),Y("span","hv-chip-cost","Free")),ii.hidden=!0,Pe.append(ae,we),Me.collapse.addEventListener("click",()=>{Xi(),at?.onMode("inspect")});const ba=Y("div","hv-wires"),Dr=Y("div","hv-link-bar hv-glass"),ho=vt("hv-link-x","Done");ho.append(En("close"));const Sa=Y("span","hv-link-text","1 · Tap source"),wa=Y("span","hv-link-hint","Tap wire to flip"),ri=vt("hv-link-cancel","Cancel");ri.append(document.createTextNode("Cancel")),ri.hidden=!0,ri.addEventListener("click",()=>{wi&&(wi.wireFromId=null,wi.pipeFromId=null)});const Nr=vt("hv-link-del","Delete link");Nr.append(En("close"),Y("span",void 0,"Delete")),ho.addEventListener("click",()=>{Xi(),at?.onMode("inspect"),at?.onDismissInspect?.()}),Nr.addEventListener("click",()=>{wi?.selectedPipeId?at?.onDeletePipe?.():at?.onDeleteWire?.()}),Dr.append(ho,Sa,wa,ri,Nr);const po=Y("nav","hv-dock"),mo=new Map;for(const Fe of KT){const Yt=vt("hv-mode",Fe.aria);Yt.append(En(Fe.mode==="wire"?"wire":Fe.mode),Y("span",void 0,Fe.label)),Yt.addEventListener("click",()=>{if(gc(!1),Yt.classList.contains("is-on")){Xi(),at?.onMode("inspect"),at?.onDismissInspect?.();return}if(at?.onDismissInspect?.(),Fe.mode==="wire"){Yi=!1,at?.onMode("wire");return}Yi=!0,at?.onMode("build")}),mo.set(Fe.mode,Yt),po.append(Yt)}const ir=Y("div","hv-onboard"),go=Y("div","hv-card hv-glass"),vo=Y("div","hv-step","Step 1 / 3"),rr=Y("h2",void 0,fd[0].title),Ea=Y("p",void 0,fd[0].body),xo=Y("div","hv-card-actions"),ds=vt("hv-btn","Skip");ds.append(document.createTextNode("Skip"));const fs=vt("hv-btn hv-btn-cyan","Next");fs.append(document.createTextNode("Next")),ds.addEventListener("click",()=>Np()),fs.addEventListener("click",()=>{$i>=3?Np():nu($i+1)}),xo.append(ds,fs),go.append(vo,rr,Ea,xo),ir.append(go);const _o=Y("div","hv-end"),Ta=Y("div","hv-card hv-glass"),Mo=Y("h2",void 0,"Victory"),T=Y("div","hv-end-stats"),O=Fe=>{const Yt=Y("div","hv-end-stat"),Rn=Y("b",void 0,"0");return Yt.append(Rn,Y("span",void 0,Fe)),{box:Yt,val:Rn}},Q=O("Waves"),q=O("Kills"),X=O("Built");T.append(Q.box,q.box,X.box);const _e=vt("hv-btn hv-btn-cyan","Retry");_e.append(document.createTextNode("Retry")),_e.addEventListener("click",()=>at?.onRetry()),Ta.append(Mo,T,_e),_o.append(Ta);const Re=Y("div","hv-info"),xe=Y("div","hv-info-card hv-glass"),Ee=Y("div","hv-info-top"),ke=Y("span","hv-info-ico"),Ye=Y("h2",void 0,"Info"),ot=Y("span","hv-badge","Build"),Le=Y("span","hv-info-tier","T1");Le.hidden=!0;const tt=vt("hv-close","Close info");tt.append(En("close")),tt.addEventListener("click",Fe=>{Fe.stopPropagation(),gd(),at?.onUiClick?.()}),Ee.append(ke,Ye,ot,Le,tt);const Xt=Y("div","hv-stat-grid hv-info-stats"),Rt=Y("p","hv-info-live","");Rt.hidden=!0;const Ct=Y("p","hv-info-body",""),gn=Y("div","hv-info-extras");xe.append(Ee,Xt,Rt,Ct,gn),Re.append(xe);let De=!1;Re.addEventListener("pointerdown",Fe=>{De=Fe.target===Re}),Re.addEventListener("click",Fe=>{De&&Fe.target===Re&&gd(),De=!1});const $t=Y("div","hv-stat-tip"),gt=Y("div","hv-stat-tip-card hv-glass"),_i=Y("div","hv-stat-tip-top"),vn=Y("span","hv-stat-tip-ico"),kr=Y("h2",void 0,"Stat"),Yn=vt("hv-close","Close stat");Yn.append(En("close")),Yn.addEventListener("click",Fe=>{Fe.stopPropagation(),vd(),at?.onUiClick?.()}),_i.append(vn,kr,Yn);const Mi=Y("p","hv-stat-tip-body","");gt.append(_i,Mi),$t.append(gt);let ht=!1;$t.addEventListener("pointerdown",Fe=>{Fe.stopPropagation(),ht=Fe.target===$t}),$t.addEventListener("click",Fe=>{Fe.stopPropagation(),ht&&Fe.target===$t&&vd(),ht=!1});const Qt=Y("div","hv-unlock"),Hn=Y("div","hv-unlock-card hv-glass"),Ht=Y("div","hv-unlock-kicker","TECH UNLOCKED"),jt=Y("h2","hv-unlock-title","HQ TIER II"),si=Y("div","hv-unlock-list"),Ur=vt("hv-btn hv-btn-cyan hv-unlock-btn","Continue");Ur.append(document.createTextNode("CONTINUE")),Ur.addEventListener("click",()=>at?.onDismissUnlock?.()),Hn.append(Ht,jt,si,Ur),Qt.append(Hn),t.append(i,h,g,y,A,R,C,ie,G,Pe,Dr,po,Re,$t,Qt,ir,_o),n.append(t),I={root:t,hpText:s,iron:o,crystal:a,rare:c,gridText:l,waveTimer:d,menuBtn:f,menu:h,muteBtn:v,speedBtn:m,toast:y,inspect:R,inspectTitle:P,inspectBadge:L,inspectIcon:E,inspectLine:H,inspectMeta:j,inspectChips:U,inspectTiers:K,inspectStats:k,hpBox:W,hpLabel:ne,hpFill:ce,powerBox:fe,powerLabel:Ne,powerFill:re,specialBox:ye,specialLabel:Ie,specialFill:Se,utilBox:Ve,utilLabel:Bt,utilFill:bt,utilAffinity:St,coreBox:Ze,coreLabel:Kt,coreFill:fn,coreRate:Dt,coreUnlocks:Un,confirm:C,confirmBtn:se,confirmCancel:pe,confirmBadges:ve,confirmIcon:V,confirmName:he,intel:ie,intelWave:me,intelChips:_,bossBar:G,bossName:B,bossFill:oe,bossHp:de,closeBtn:F,upgradeBtn:hn,sellBtn:pn,wireUpgradeBtn:mn,deleteWireBtn:z,deletePipeBtn:an,expandBtn:wt,pipeHqBtn:Et,specialBtn:ge,unlock:Qt,unlockTitle:jt,unlockList:si,unlockBtn:Ur,branchA:Oe,branchB:Ge,branchBox:zt,build:Pe,wires:ba,linkPrompt:Dr,wireChips:Zt,pipeChip:ii,chips:Tt,cats:qe,modes:mo,onboard:ir,onboardStep:vo,onboardTitle:rr,onboardBody:Ea,onboardNext:fs,end:_o,endTitle:Mo,endWaves:Q.val,endKills:q.val,endBuilt:X.val,floats:A,info:Re,infoCard:xe,infoIcon:ke,infoTitle:Ye,infoBadge:ot,infoTier:Le,infoStats:Xt,infoLive:Rt,infoBody:Ct,infoExtras:gn,infoClose:tt,statTip:$t,statTipCard:gt,statTipIcon:vn,statTipTitle:kr,statTipBody:Mi,statTipClose:Yn},wg(Cs),yg()?nu(0):nu(1),XT(iA),$T()}function hA(n){if(!I)return;const e=n.pendingUnlocks[0],t=!!e;if(ct(I.unlock,"is-on",t),!e){I.unlockList.dataset.key="";return}const i=e===2?"II":e===3?"III":"IV";st(I.unlockTitle,`HQ TIER ${i} UNLOCKED`);const r=String(e);I.unlockList.dataset.key!==r&&(I.unlockList.dataset.key=r,I.unlockList.classList.toggle("is-dense",Ff[e].length>6),I.unlockList.replaceChildren(...Ff[e].map(s=>{const o=Y("div","hv-unlock-row"),a=Os(rA(s.key,s.icon),s.icon);return a.classList.add("hv-unlock-ico"),o.append(a,Y("strong",void 0,s.name),Y("span",void 0,s.blurb)),o})))}function pA(n,e){if(!I)return;wi=n,Co(I.hpText,`♥ ${Math.ceil(n.hqHp)}`,"hp"),eu(I.iron,Math.floor(n.iron),"iron"),eu(I.crystal,Math.floor(n.crystal),"crystal"),eu(I.rare,Math.floor(n.rare),"rare"),Co(I.gridText,`${Math.round(n.grid.supplyW)}/${Math.round(n.grid.demandW)}W`,"grid"),ct(I.gridText,"is-brownout",n.grid.brownout&&!n.grid.overload),ct(I.gridText,"is-overload",n.grid.overload),ct(I.hpText,"is-low",n.hqHp/Math.max(1,n.hqMaxHp)<=.25);const t=n.phase==="prep"?Math.min(n.maxWaves,n.wave+1):Math.max(1,n.wave),i=J0();n.phase==="prep"?Co(I.waveTimer,`WAVE ${t} · ${JT(n.prepLeft)}`,"wave"):n.phase==="combat"?Co(I.waveTimer,`WAVE ${t}`,"wave"):Co(I.waveTimer,n.phase==="victory"?"CLEAR":"OFFLINE","wave"),ct(I.root,"is-locked",i),I.speedBtn.replaceChildren(En("speed"),Y("span",void 0,`${n.speed===2?2:1}x`)),I.speedBtn.setAttribute("aria-label",`Speed ${n.speed}x`);for(const[p,v]of I.modes){const m=p==="wire"?n.mode==="wire"||n.mode==="pipe":Yi&&n.mode==="build";ct(v,"is-on",m),v.disabled=i}const r=Yi&&!i&&n.mode==="build",s=!r&&!i&&n.mode==="build"&&!!n.buildKind;ct(I.build,"is-on",r),ct(I.root,"is-building",r),ct(I.root,"is-placing",s),aA(n);for(const[p,v]of I.wireChips)ct(v,"is-sel",n.mode==="wire"&&n.wireTier===p);ct(I.pipeChip,"is-sel",n.mode==="pipe");const o=n.mode==="wire"||n.mode==="pipe";ct(I.linkPrompt,"is-on",o);const a=I.linkPrompt.querySelector(".hv-link-text"),c=I.linkPrompt.querySelector(".hv-link-hint"),l=I.linkPrompt.querySelector(".hv-link-cancel"),u=I.linkPrompt.querySelector(".hv-link-del"),d=!!(n.wireFromId||n.pipeFromId);if(a){const p=d?"2 · Tap destination":n.selectedWireId?"Flow reversed · tap Delete":n.selectedPipeId?"Pipe selected · tap Delete":"1 · Tap source";a.textContent!==p&&(a.textContent=p)}c&&(c.hidden=d||!!(n.selectedWireId||n.selectedPipeId)),l&&(l.hidden=!d),u&&(u.hidden=!n.selectedWireId&&!n.selectedPipeId),ct(I.linkPrompt,"is-step2",d);const f=!!(n.mode==="build"&&n.buildKind&&n.pendingBuildHex);if(ct(I.confirm,"is-on",s),s){const p=n.mode==="pipe"?"pipe":n.mode==="wire"?`wire${n.wireTier}`:n.buildKind??"pulse",v=n.mode==="pipe"?"pipe":n.mode==="wire"?"wire":n.buildKind??"build";I.confirmIcon.dataset.thumb!==p&&(I.confirmIcon.dataset.thumb=p,I.confirmIcon.replaceChildren(Os(p,v)));const m=n.mode==="pipe"?"Resource Pipe":n.mode==="wire"?Vn[n.wireTier].name:ut(n.buildKind).name;if(st(I.confirmName,m),I.confirmBtn.hidden=n.mode!=="build"||!f,f&&n.buildKind){const g=ut(n.buildKind);I.confirmBtn.replaceChildren(document.createTextNode("BUILD"));const b=n.pendingBuildHex?n.tiles.get(ue(n.pendingBuildHex.q,n.pendingBuildHex.r)):void 0,y=Z1(n.buildKind,b).map(A=>Y("span","hv-synergy",A));if(b&&Ad(n.buildKind)){const A=pa(n,n.buildKind,b),R=J1(n,n.buildKind,b,g.genW),x=Y("span","hv-eff",`${R} W`);x.style.setProperty("--eff",K1(A)),y.unshift(x)}else y.unshift(Y("span","hv-eff",gr(g.costIron,g.costCrystal)));I.confirmBadges.replaceChildren(...y),I.confirmBadges.hidden=y.length===0}else{const g=n.mode==="pipe"?n.pipeFromId?"PIPE · ●":"PIPE":n.mode==="wire"?n.wireFromId?`${Vn[n.wireTier].short} · ●`:Vn[n.wireTier].short:"";I.confirmBadges.replaceChildren(...g?[Y("span","hv-synergy",g)]:[]),I.confirmBadges.hidden=!g}}else I.confirmBadges.hidden=!0,I.confirmBtn.hidden=!0;mA(n),gA(n),hA(n),oA(n),jT(n),cA(n),lA(n),ct(I.powerFill,"is-overcharge",(I.powerFill.style.width||"")==="100%"),ct(I.specialFill,"is-overcharge",(I.specialFill.style.width||"")==="100%"),n.toastT>0&&n.toast&&n.toast!==hd&&xn(n.toast),n.toastT<=0&&(hd="");const h=n.phase==="victory"||n.phase==="defeat";ct(I.end,"is-on",h),ct(I.end,"is-win",n.phase==="victory"),ct(I.end,"is-lose",n.phase==="defeat"),h&&(st(I.endTitle,n.phase==="victory"?"Victory":"Defeat"),st(I.endWaves,String(n.phase==="victory"?n.maxWaves:Math.max(1,n.wave))),st(I.endKills,String(n.kills)),st(I.endBuilt,String(n.built)))}function xn(n){I&&(hd=n,st(I.toast,n),ct(I.toast,"is-on",!0),ct(I.toast,"is-tier",n.startsWith("BASE TIER")),window.clearTimeout(Ip),Ip=window.setTimeout(()=>{I&&(ct(I.toast,"is-on",!1),ct(I.toast,"is-tier",!1))},n.startsWith("BASE TIER")?4600:2200))}function nu(n){$i=n,bg()}function mA(n){if(!I)return;const e=I.inspect.classList.contains("is-on"),t=I.confirm.classList.contains("is-on"),i=I.unlock.classList.contains("is-on"),r=I.build.classList.contains("is-on"),s=n.phase==="prep"&&!e&&!t&&!i&&!r;if(ct(I.intel,"is-on",s),!s)return;const o=Yx(n);st(I.intelWave,`WAVE ${o} INTEL`);const a=l2(n),c=a.map(l=>`${l.kind}:${l.count}`).join("|");I.intelChips.dataset.key!==c&&(I.intelChips.dataset.key=c,I.intelChips.replaceChildren(...a.map(l=>{const u=Qd[l.kind],d=vt("hv-intel-chip",u.name);return d.style.setProperty("--intel",u.color),d.append(Y("span","hv-intel-name",u.name.split(" ")[0]??u.name),Y("span","hv-intel-count",`×${l.count}`)),mc(d,()=>da(Cp(l.kind,o,l.kind==="boss"?o>=15?"dreadnought":o>=10?"leviathan":"titan":null),{kind:"enemy",id:l.kind}),()=>da(Cp(l.kind,o,l.kind==="boss"?o>=15?"dreadnought":o>=10?"leviathan":"titan":null),{kind:"enemy",id:l.kind})),d})))}function gA(n){if(!I)return;const e=n.enemies.find(r=>r.kind==="boss"&&r.hp>0);if(ct(I.bossBar,"is-on",!!e&&n.phase==="combat"),!e)return;st(I.bossName,el(e.bossId).toUpperCase());const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100));I.bossFill.style.width=`${t}%`;const i=e.maxShield>0?` · SH ${Math.ceil(e.shield)}`:"";st(I.bossHp,`${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}${i}`)}function vA(){return I?Yi||I.inspect.classList.contains("is-on")||I.info.classList.contains("is-on"):!1}function wg(n){Cs=n,I&&(I.muteBtn.replaceChildren(En(Cs?"mute":"sound"),Y("span",void 0,Cs?"Sound OFF":"Sound ON")),I.muteBtn.setAttribute("aria-label",Cs?"Sound OFF":"Sound ON"),ct(I.muteBtn,"is-off",Cs))}const hi=document.querySelector("#game"),xA=document.querySelector("#ui");let Z=Ac();const ln=O3(),Eg=dT(ln),Ue=Pg();let kp=performance.now(),iu=!1,ru=!1;function _A(){hc(hi),fA(xA,{onMode:t=>{Ue.play("tap"),Bo(Z,t)},onBuild:t=>{if(Ue.play("tap"),!Hc(Z,t)){Ue.play("deny");return}Z.newTech=Z.newTech.filter(i=>i!==t),Z.mode="build",Z.buildKind=t,Z.pendingBuildHex=null,Xi()},onNewMap:()=>{Ue.play("tap"),Z=Ac(),ln.x=0,ln.y=0},onRetry:()=>{Ue.play("tap"),Z=Ac(Z.seed)},onMute:()=>{Ue.unlock(),Ue.setMuted(!Ue.muted()),wg(Ue.muted())},onZoom:t=>{const i=t>0?1.28:.78125;ln.zoomTarget=Math.max(Bs,Math.min(Yo,(ln.zoomTarget||ln.zoom)*i))},onSpeed:()=>{G2(Z),Ue.play("tap")},onUpgrade:()=>{const t=Y2(Z);t&&(xn(t),Ue.play(t.includes("increased")||t.includes("specialization")?"upgrade":"deny"))},onSell:()=>{const t=Z2(Z);t&&(xn(t),Ue.play("unwire"))},onDismissOnboard:()=>Ue.play("tap"),onWireTier:t=>{if(!Sd(Z,t)){Ue.play("deny");return}Z.newTech=Z.newTech.filter(i=>i!==`wire${t}`),Bo(Z,"wire"),J2(Z,t),Xi(),Ue.play("chirp")},onPipeTool:()=>{Bo(Z,"pipe"),Xi(),Ue.play("chirp")},onBranch:t=>{const i=K2(Z,t);i&&(xn(i),Ue.play(i.includes("locked in")?"upgrade":"deny"))},onDismissInspect:()=>{gl(Z)},onUpgradeWire:()=>{if(!Z.selectedWireId){xn("Select a cable"),Ue.play("deny");return}const t=em(Z,Z.selectedWireId);t&&(xn(t),Ue.play(t.includes("online")?"upgrade":"deny"))},onConfirmBuild:()=>{const t=Q0(Z);t&&(xn(t),Ue.play(t.includes("online")?"place":"deny")),t?.includes("online")&&Xi()},onCancelBuild:()=>{q2(Z),Xi(),Ue.play("tap")},onDeleteWire:()=>{const t=gu(Z);t&&(xn(t),Ue.play(t.includes("deleted")?"wiresnap":"deny"))},onDeletePipe:()=>{const t=mu(Z);t&&(xn(t),Ue.play(t.includes("deleted")?"unwire":"deny"))},onExpand:()=>{const t=j0(Z);t&&(xn(t),Ue.play(t.includes("claimed")?"claim":"deny"))},onPipeHq:()=>{const t=X2(Z);t&&(xn(t),Ue.play(t.includes("locked")?"wire":"deny"))},onSpecial:()=>{const t=Z.selectedStructureId;if(!t)return;const i=xx(Z,t);i?(xn(i),Ue.play("deny")):Ue.play("upgrade")},onDismissUnlock:()=>{Z.pendingUnlocks.length&&Z.pendingUnlocks.shift(),Ue.play("tap")},onUiClick:()=>{Ue.play("chirp")},onInfoOpen:()=>{Ue.unlock(),Ue.play("info");try{navigator.vibrate?.(12)}catch{}}});const n=()=>Ue.unlock(),e=["touchstart","touchend","pointerdown","click"];for(const t of e)window.addEventListener(t,n,{capture:!0,passive:!0});fT(hi,()=>Z,Eg,{onFirstTouch:()=>Ue.unlock(),onHoverHex:t=>{Z.hoverHex=t},onTapEmpty:()=>{if((Z.mode==="wire"||Z.mode==="pipe")&&(Z.wireFromId||Z.pipeFromId)){Z.wireFromId=null,Z.pipeFromId=null;return}gl(Z),Xi()},onLongPressStructure:t=>{const i=Z.structures.get(t);i&&Ef(Z,i)},onDeleteLink:(t,i)=>{if(t==="wire"){Z.selectedWireId=i;const r=gu(Z);r&&xn(r),Ue.play(r?.includes("deleted")?"wiresnap":"deny")}else{Z.selectedPipeId=i;const r=mu(Z);r&&xn(r),Ue.play(r?.includes("deleted")?"unwire":"deny")}},onTapHex:(t,i,r,s)=>{if(!((i?du(Z,i.x,i.y):null)??M0(Z,t.q,t.r))&&Z.mode==="inspect"&&!Z.selectedWireId&&!Z.selectedPipeId&&Z.selectedHex&&Z.selectedHex.q===t.q&&Z.selectedHex.r===t.r){gl(Z);return}const a=Z.wires.length,c=Z.pipes.length,l=Z.iron,u=vu(Z,t,i,r,s);u&&(xn(u),Z.toast=u,Z.toastT=2),Z.iron>l||(u?.includes("reversed")?Ue.play("chirp"):Z.wires.length>a||Z.pipes.length>c||Z.pipes.length>c?Ue.play("wire"):u&&/need|cannot|Tap|Select|range|iron|crystal|occupied|fog|impassable|unclaimed|Extractor/i.test(u)?Ue.play("deny"):u&&/online|claimed/i.test(u)?Ue.play(u.includes("claimed")?"claim":"place"):Ue.play("tap"))},onRerouteWire:(t,i,r)=>{if(!r){Od(Z,t),Ue.play("wiresnap"),xn("Wire disconnected");return}const s=qv(Z,t,i,r);Ue.play(s?"wire":"deny"),xn(s?"Wire rerouted":"Cannot reroute there")},onReroutePipe:(t,i,r)=>{if(!r){ef(Z,t),Ue.play("unwire"),xn("Pipe disconnected");return}const s=B2(Z,t,i,r);Ue.play(s?"wire":"deny"),xn(s?"Pipe rerouted":"Cannot reroute there")}}),window.addEventListener("resize",()=>hc(hi)),window.addEventListener("orientationchange",()=>setTimeout(()=>hc(hi),80)),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{}),requestAnimationFrame(Tg)}function Tg(n){const e=Math.min(.05,(n-kp)/1e3);kp=n,hT(Eg,hi,Z,e,c=>{const l=Z.structures.get(c);l&&Ef(Z,l)});const t=Z.phase,i=Z.hqHp,r=Z.kills,s=Z.projectiles.length;if(Z.phase==="prep"&&vA()&&Z.pendingUnlocks.length===0||H2(Z,e),Array.isArray(Z.sfx)&&Z.sfx.length){for(const c of Z.sfx)Ue.play(c);Z.sfx.length=0}if(Z.hqHp<i&&Ue.play("hqhit"),Z.kills>r)Ue.play(Z.enemies.some(c=>c.kind==="shield")?"shatter":"kill");else if(Z.projectiles.length>s){const c=Z.projectiles[Z.projectiles.length-1];c?.kind==="arc"?Ue.play("tesla"):c?.kind==="rail"||c?.kind==="gauss"?Ue.play("rail"):c?.kind==="mortar"||c?.kind==="napalm"?Ue.play("mortar"):c?.kind==="cryo"?Ue.play("cryo"):c?.kind==="prism"?Ue.play("prism"):Ue.play("pulse")}else Z.enemies.some(c=>c.hitFlash>.12)&&Ue.play("hit");Z.grid.brownout&&!iu&&(Ue.play("brownout"),iu=!0),Z.grid.brownout||(iu=!1),Z.grid.overload&&!ru&&(Ue.play("overload"),ru=!0),Z.grid.overload||(ru=!1),t!=="victory"&&Z.phase==="victory"&&Ue.play("victory"),t!=="defeat"&&Z.phase==="defeat"&&Ue.play("defeat");const a=Z.grid.supplyW>0?Z.grid.demandW/Z.grid.supplyW:0;Ue.setHum(Math.min(1.4,a),Z.grid.brownout),Ue.tick(e),cT(hi,Z,ln),pA(Z),requestAnimationFrame(Tg)}_A();window.__hexvolt={getState:()=>Z,getCam:()=>ln,newMap:n=>{Z=Ac(n),ln.x=0,ln.y=0,ln.zoom=.78,ln.zoomTarget=.78},setZoom:n=>{ln.zoom=Math.max(Bs,Math.min(Yo,n)),ln.zoomTarget=ln.zoom},setCam:(n,e,t)=>{ln.x=n,ln.y=e,t!==void 0&&(ln.zoom=Math.max(Bs,Math.min(Yo,t)),ln.zoomTarget=ln.zoom)},claim:(n,e)=>Y0(Z,{q:n,r:e}),place:(n,e,t)=>{const i=K0(Z,n,{q:e,r:t});return i||Cn(Z,0),i},wire:(n,e)=>{const t=uu(Z,n,e);return t&&Cn(Z,0),t},startWave:()=>Z0(Z),setHover:(n,e)=>{Z.hoverHex={q:n,r:e}},getAudio:()=>({muted:Ue.muted(),state:Ue.contextState()}),tap:(n,e,t,i)=>vu(Z,{q:n,r:e},t!==void 0&&i!==void 0?{x:t,y:i}:void 0),screenTap:(n,e)=>{const t=Xo(hi,n,e);if(!t)return null;const i=rg(hi,n,e)??void 0;return vu(Z,t,i,ld(hi,n,e),cd(hi,n,e))},project:(n,e,t)=>ll(hi,n,e,t),pipe:(n,e)=>Ys(Z,n,e),setPipeMode:()=>Bo(Z,"pipe"),confirmBuild:()=>Q0(Z),expandSelected:()=>j0(Z),selectWire:n=>{Z.selectedWireId=n,Z.selectedPipeId=null,Z.selectedHex=null,Z.selectedStructureId=null},selectPipe:n=>{Z.selectedPipeId=n,Z.selectedWireId=null,Z.selectedHex=null,Z.selectedStructureId=null},deleteWire:()=>gu(Z),deletePipe:()=>mu(Z),setMode:n=>Bo(Z,n),setBuild:n=>{Z.mode="build",Z.buildKind=n,Z.pendingBuildHex=null},upgrade:(n,e)=>{const t=tf(Z,n,e);return t||Cn(Z,0),t},grant:(n=0,e=0,t=0)=>{Z.iron+=n,Z.crystal+=e,Z.rare+=t},modelInfo:n=>uT(n),chargeHq:n=>{Ed(Z,n),Cn(Z,0)},setHqTier:n=>{O1(Z,n),Cn(Z,0)},slay:()=>{qx(Z)},spawn:(n,e,t)=>{W0(Z,n,{q:e,r:t});const i=Z.enemies[Z.enemies.length-1];if(!i)return;const r=Je(e,t);i.x=r.x,i.y=r.y,i.path=[{q:e,r:t},{q:0,r:0}],i.pathIndex=0},setWave:n=>{Z.wave=Math.max(0,Math.floor(n))},revealAll:()=>{for(const n of Z.tiles.values())n.visible=!0,n.explored=!0}};
