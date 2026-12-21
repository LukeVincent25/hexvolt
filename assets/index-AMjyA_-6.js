(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const nf=.86,oo=58,Qm={hit:.04,pulse:.052,tesla:.07,rail:.09,mortar:.1,cryo:.06,prism:.055,boom:.07,shatter:.08,kill:.05,hqhit:.08,overload:.18,wiresnap:.08};function jm(){const n=window;return window.AudioContext??n.webkitAudioContext??null}function rf(){const n=navigator;try{n.audioSession&&(n.audioSession.type="playback")}catch{}}function eg(n){return n<=0?0:n>=1?1:n}function tg(n){const e=Math.floor(n.sampleRate*1.5),t=n.createBuffer(1,e,n.sampleRate),i=t.getChannelData(0);let r=0;for(let s=0;s<e;s++){const o=Math.random()*2-1;r=r*.86+o*.14,i[s]=o*.72+r*.28}return t}function Gc(n){for(const e of n)try{e.disconnect()}catch{}}function ng(){let n=null,e=null,t=null,i=!1,r=null,s=null,o=null,a=null,l=null,c=null,u=null,d=null,f=!1,h=0,p=!1,x=0,m=0,g=!1,_=!1;const b={};function M(){return n?n.currentTime:0}function A(){!e||!n||e.gain.setValueAtTime(i?0:nf,n.currentTime)}function R(){return n!==null&&e!==null&&t!==null}function v(T){const I=T.createBuffer(1,1,22050),H=T.createBufferSource();H.buffer=I;const z=T.createGain();z.gain.value=1e-4,H.connect(z),z.connect(e??T.destination),H.start(0)}function S(){if(!R()||i)return;const T=M();U("square",1480,920,.05,.16,.002,T),U("triangle",1860,1240,.08,.2,.003,T+.03),U("sine",2480,1760,.11,.12,.004,T+.07),U("square",740,520,.06,.08,.002,T+.02)}function D(){if(!R()||i)return;const T=M();U("sine",660,660,.09,.28,.004,T),U("triangle",990,990,.12,.22,.005,T+.07),U("sine",1320,1180,.14,.16,.006,T+.14)}function L(){V(),Z(),_&&(_=!1,D())}function O(T){if(rf(),n)v(n);else{const H=jm();if(!H)return;n=new H,e=n.createGain(),e.gain.value=i?0:nf;const z=n.createDynamicsCompressor();z.threshold.value=-16,z.knee.value=10,z.ratio.value=3.4,z.attack.value=.003,z.release.value=.14,e.connect(z),z.connect(n.destination),t=tg(n),v(n)}const I=!g||!!(T?.chime&&!g);g=!0,I&&!i&&(_=!0),n.state!=="running"?n.resume().then(()=>L()).catch(()=>{}):L()}function V(){!n||!e||!t||f||(r=n.createGain(),r.gain.value=0,r.connect(e),s=n.createOscillator(),s.type="sine",s.frequency.value=oo,o=n.createGain(),o.gain.value=.42,s.connect(o),o.connect(r),s.start(),a=n.createOscillator(),a.type="square",a.frequency.value=oo*2,l=n.createGain(),l.gain.value=0,a.connect(l),l.connect(r),a.start(),c=n.createBufferSource(),c.buffer=t,c.loop=!0,u=n.createBiquadFilter(),u.type="lowpass",u.frequency.value=200,u.Q.value=.7,d=n.createGain(),d.gain.value=0,c.connect(u),u.connect(d),d.connect(r),c.start(),f=!0)}function Z(){if(!n||!f||!r||!s||!a||!l||!u||!d)return;const T=n.currentTime,I=h,H=p,z=I*(H?.5:.28);r.gain.setTargetAtTime(z,T,.08),l.gain.setTargetAtTime(H?.08+I*.12:0,T,.06),d.gain.setTargetAtTime(I*(H?.28:.07),T,.08),u.frequency.setTargetAtTime(H?980:210,T,.1),s.frequency.setTargetAtTime(H?46:oo+I*10,T,.12),a.frequency.setTargetAtTime(H?92+I*18:oo*2,T,.12)}function k(T,I,H,z){const oe=n.createGain(),ae=Math.max(.003,I),ce=Math.max(.01,H);return oe.gain.setValueAtTime(1e-4,z),oe.gain.exponentialRampToValueAtTime(Math.max(2e-4,T),z+ae),oe.gain.exponentialRampToValueAtTime(1e-4,z+ae+ce),oe.connect(e),oe}function Y(T,I,H,z,oe){const ae=n.createGain(),ce=Math.max(.003,I),xe=Math.max(.01,H),Le=Math.max(.02,z),le=Math.max(2e-4,T);return ae.gain.setValueAtTime(1e-4,oe),ae.gain.exponentialRampToValueAtTime(le,oe+ce),ae.gain.setValueAtTime(le,oe+ce+xe),ae.gain.exponentialRampToValueAtTime(1e-4,oe+ce+xe+Le),ae.connect(e),ae}function U(T,I,H,z,oe,ae=.004,ce=M()){if(!n)return;const xe=n.createOscillator();xe.type=T,xe.frequency.setValueAtTime(Math.max(20,I),ce),H!==null&&xe.frequency.exponentialRampToValueAtTime(Math.max(20,H),ce+z);const Le=k(oe,ae,z,ce);xe.connect(Le),xe.start(ce),xe.stop(ce+ae+z+.02),xe.onended=()=>Gc([xe,Le])}function G(T,I,H,z,oe,ae,ce=.012,xe=M()){if(!n)return;const Le=n.createOscillator();Le.type=T;const le=ce+z+oe;Le.frequency.setValueAtTime(Math.max(20,I),xe),H!==null&&Le.frequency.exponentialRampToValueAtTime(Math.max(20,H),xe+le);const Ue=Y(ae,ce,z,oe,xe);Le.connect(Ue),Le.start(xe),Le.stop(xe+le+.03),Le.onended=()=>Gc([Le,Ue])}function te(T,I,H,z,oe=1,ae=M()){K(T,I,H,z,z,oe,ae)}function K(T,I,H,z,oe,ae=1,ce=M(),xe=.003){if(!n||!t)return;const Le=n.createBufferSource();Le.buffer=t,Le.loop=!0;const le=n.createBiquadFilter();le.type=H,le.frequency.setValueAtTime(Math.max(40,z),ce),oe!==z&&le.frequency.exponentialRampToValueAtTime(Math.max(40,oe),ce+T),le.Q.value=ae;const Ue=k(I,xe,T,ce);Le.connect(le),le.connect(Ue),Le.start(ce),Le.stop(ce+T+.03),Le.onended=()=>Gc([Le,le,Ue])}function se(){U("sine",920,640,.05,.28),U("triangle",1380,980,.035,.12)}function fe(){const T=M();U("square",1480,2100,.028,.11,.002,T),U("sine",740,980,.04,.08,.003,T+.012)}function De(){const T=M();U("triangle",620,1240,.05,.16,.004,T),U("sine",1240,1860,.07,.12,.003,T+.03),te(.018,.12,"highpass",2800,.7,T)}function Ve(){const T=M();te(.055,.22,"highpass",1800,.8,T),U("sawtooth",380,2100,.07,.12,.003,T),U("square",1400,2400,.035,.06,.002,T+.02)}function ne(){const T=M();te(.028,.28,"highpass",2800,.7,T),U("square",1680,420,.045,.14,.002,T),U("sawtooth",740,180,.12,.12,.003,T+.012),U("triangle",220,90,.09,.08,.004,T+.02)}function ye(){const T=M();U("sine",180,90,.12,.34,.004,T),U("triangle",520,380,.07,.18,.003,T),te(.05,.18,"bandpass",900,1.2,T),U("sine",240,70,.16,.22,.006,T+.04)}function Re(){const T=M();te(.12,.28,"bandpass",1800,2.4,T),U("sawtooth",220,48,.22,.18,.004,T),U("square",880,140,.16,.1,.003,T+.02),K(.28,.16,"highpass",3200,400,1.6,T+.04)}function Be(){const T=M();U("sawtooth",90,42,.34,.28,.006,T),U("square",1400,220,.28,.12,.003,T),K(.32,.22,"bandpass",2400,280,2.2,T),te(.08,.18,"highpass",4200,.7,T+.02)}function Me(){const T=M();for(let I=0;I<3;I++){const H=T+I*.09;U("sine",160,48,.16,.28,.004,H),te(.1,.2,"lowpass",700,.8,H)}}function qe(){const T=M();U("triangle",520,980,.18,.16,.008,T),U("sine",1040,420,.22,.12,.006,T+.04),te(.14,.14,"bandpass",2600,1.8,T)}function Dt(){const T=M();for(let I=0;I<6;I++)te(.02,.16,"highpass",2800,.7,T+I*.035),U("square",180,70,.03,.1,.002,T+I*.035)}function ze(){const T=M();U("sine",1400,420,.22,.14,.01,T),U("triangle",880,220,.26,.12,.008,T+.03),te(.16,.12,"highpass",3600,.8,T)}function gt(){const T=M();U("square",196,160,.07,.12,.004,T),U("square",147,120,.09,.12,.004,T+.08)}function vt(){const T=M();te(.018,.3,"highpass",3200,.6,T),te(.038,.22,"bandpass",1400,1.6,T),U("sine",168,62,.055,.38,.002,T),U("square",92,48,.04,.1,.002,T),U("triangle",980,420,.028,.08,.002,T)}function et(){const T=M();te(.07,.32,"bandpass",2800,3.2,T),te(.05,.18,"highpass",3600,.8,T+.016),te(.045,.16,"bandpass",1900,2.6,T+.038),te(.04,.14,"highpass",4200,.7,T+.062),U("square",2650,1480,.038,.09,.002,T),U("sawtooth",3180,1720,.032,.07,.002,T+.022),U("square",2100,980,.028,.06,.002,T+.048),U("square",1420,640,.03,.05,.002,T+.07)}function Gt(){const T=M();U("sine",78,24,.28,.48,.004,T),U("sawtooth",2100,140,.14,.2,.002,T),U("square",420,70,.12,.1,.003,T),K(.12,.22,"bandpass",2400,700,1.8,T),te(.06,.16,"highpass",3800,.7,T),U("sine",46,22,.22,.16,.01,T+.04)}function Ot(){const T=M();U("sine",92,38,.16,.4,.004,T),U("triangle",150,70,.1,.12,.003,T),K(.18,.2,"bandpass",380,1600,1.1,T,.008),te(.08,.14,"lowpass",520,.8,T),U("sine",540,1280,.14,.07,.02,T+.03)}function tn(){const T=M();U("sine",2093,2480,.16,.16,.006,T),U("triangle",2637,2210,.18,.07,.008,T+.012),U("sine",3136,2790,.14,.05,.01,T+.028),U("sine",1760,1980,.12,.05,.008,T+.02),te(.09,.12,"highpass",5200,.6,T),K(.14,.1,"bandpass",6400,2800,2.4,T+.02)}function At(){const T=M();G("sawtooth",740,860,.1,.12,.18,.018,T),G("square",1480,1620,.08,.1,.04,.02,T),G("sine",370,390,.12,.1,.08,.02,T),K(.2,.08,"bandpass",1800,2600,3.4,T,.02),U("sine",2200,1800,.08,.04,.01,T+.04)}function Cn(){const T=M();te(.022,.16,"highpass",2400,.7,T),U("square",1860,920,.026,.1,.002,T),U("sine",240,110,.04,.1,.002,T)}function Nt(){const T=M();te(.09,.24,"bandpass",900,1.2,T),te(.05,.14,"highpass",2200,.7,T),U("sawtooth",380,62,.12,.16,.003,T),U("sine",140,42,.14,.18,.003,T),U("square",210,70,.07,.07,.003,T+.018)}function nn(){const T=M();te(.08,.22,"highpass",3400,.6,T),K(.16,.14,"bandpass",5200,1800,1.6,T);const I=[2480,3120,3760,1980,4210];for(let H=0;H<I.length;H++){const z=I[H];U("sine",z,z*.62,.07+H*.012,.07,.002,T+H*.016)}U("triangle",880,240,.12,.08,.003,T+.02)}function rn(){const T=M();U("sine",68,22,.42,.42,.005,T),U("triangle",110,36,.28,.16,.006,T),K(.38,.28,"lowpass",900,180,.7,T,.004),te(.08,.2,"bandpass",700,1.1,T),U("square",180,48,.1,.08,.003,T)}function sn(){const T=M();G("square",118,96,.08,.1,.16,.006,T),G("sawtooth",236,188,.07,.1,.08,.006,T),U("square",92,78,.1,.14,.004,T+.14),U("square",84,70,.12,.12,.004,T+.28),K(.46,.14,"bandpass",280,760,2.6,T),te(.18,.1,"highpass",1800,.8,T+.06)}function B(){const T=M();G("sawtooth",420,280,.16,.08,.22,.02,T),G("square",210,140,.16,.08,.12,.02,T),G("sawtooth",420,280,.16,.08,.22,.02,T+.22),G("square",210,140,.16,.08,.12,.02,T+.22),te(.2,.12,"bandpass",600,1.4,T)}function Kt(){const T=M();G("sawtooth",185,185,.18,.1,.28,.02,T),G("square",185,185,.18,.1,.1,.02,T),G("sawtooth",233,233,.22,.12,.3,.02,T+.22),G("square",233,233,.22,.12,.12,.02,T+.22),U("sine",92,92,.2,.16,.02,T),U("sine",116,116,.24,.16,.02,T+.22)}function Mt(){const T=M();U("sine",523,523,.09,.24,.004,T),U("sine",784,784,.11,.22,.004,T+.07),U("triangle",1046,988,.1,.12,.005,T+.12)}function yt(){const T=M();U("triangle",140,110,.12,.14,.01,T),te(.1,.1,"bandpass",600,1.5,T),U("sine",660,880,.08,.08,.004,T+.06)}function ve(){const T=M();U("sine",392,392,.08,.2,.004,T),U("sine",523,523,.08,.2,.004,T+.07),U("sine",659,659,.09,.2,.004,T+.14),U("sine",784,784,.14,.22,.005,T+.21),U("triangle",1568,1568,.1,.05,.006,T+.21),U("sine",1046,1318,.12,.04,.008,T+.24)}function It(){const T=M();U("sine",110,220,.28,.16,.02,T),te(.22,.16,"lowpass",420,.8,T);const I=[392,523,659,784,1046,1318];for(let H=0;H<I.length;H++){const z=I[H],oe=T+.08+H*.09;U("triangle",z,z,.2,.15,.008,oe),U("sine",z*2,z*2,.16,.05,.006,oe)}G("sine",523,523,.24,.34,.1,.02,T+.64),G("triangle",784,784,.22,.36,.1,.02,T+.64),U("sine",1568,2093,.22,.06,.01,T+.7)}function ke(){const T=M(),I=[392,494,587,784,988];for(let H=0;H<I.length;H++){const z=I[H],oe=T+H*.1;U("triangle",z,z,.18,.14,.01,oe),U("sine",z*2,z*2,.14,.05,.008,oe)}G("sine",392,392,.22,.28,.1,.02,T+.52),G("sine",494,494,.22,.28,.08,.02,T+.52),G("sine",587,587,.22,.28,.08,.02,T+.52),G("triangle",784,784,.2,.3,.1,.02,T+.52)}function We(){const T=M(),I=[392,330,262,196,147];for(let H=0;H<I.length;H++){const z=I[H];U("sawtooth",z,z*.9,.22,.1,.014,T+H*.15),U("sine",z*.5,z*.46,.24,.08,.016,T+H*.15)}U("sine",55,32,.4,.18,.02,T+.7)}function C(){const T=M();U("sine",64,26,.34,.5,.004,T),K(.22,.24,"lowpass",700,220,.7,T),U("square",196,72,.14,.12,.003,T),U("sawtooth",110,48,.18,.1,.004,T+.02),te(.08,.14,"bandpass",480,1.4,T)}function y(){const T=M();G("square",146,118,.1,.12,.18,.004,T),G("sawtooth",292,210,.09,.12,.1,.004,T),U("square",98,72,.12,.14,.003,T+.12),U("square",156,88,.1,.12,.003,T+.22),K(.38,.16,"bandpass",420,1400,2.8,T),te(.14,.12,"highpass",2600,.7,T+.04),te(.1,.1,"bandpass",780,2.2,T+.18)}function q(){const T=M();te(.022,.38,"highpass",3600,.6,T),U("square",2100,380,.038,.24,.002,T),U("sawtooth",960,140,.11,.14,.002,T+.008),U("triangle",280,70,.1,.1,.003,T+.018),K(.09,.12,"bandpass",2400,600,1.4,T+.01)}function he(T){if(!R()||i)return;n.state!=="running"&&n.resume().then(()=>L()).catch(()=>{});const I=M(),H=Qm[T];if(H!==void 0){const z=b[T]??-1;if(I-z<H)return;b[T]=I}switch(T){case"tap":se();break;case"chirp":fe();break;case"info":De();break;case"wire":Ve();break;case"unwire":ne();break;case"place":ye();break;case"deny":gt();break;case"pulse":vt();break;case"tesla":et();break;case"rail":Gt();break;case"mortar":Ot();break;case"cryo":tn();break;case"prism":At();break;case"hit":Cn();break;case"kill":Nt();break;case"shatter":nn();break;case"boom":rn();break;case"brownout":sn();break;case"overload":y();break;case"wiresnap":q();break;case"horn":Kt();break;case"claim":Mt();break;case"extract":yt();break;case"upgrade":ve();break;case"victory":ke();break;case"defeat":We();break;case"hqhit":C();break;case"chime":D();break;case"emp":Re();break;case"hyperbeam":Be();break;case"cluster":Me();break;case"flare":qe();break;case"storm":Dt();break;case"freeze":ze();break;case"basetier":It();break;case"klaxon":B();break;case"pickup":S();break}}function re(T){i=T,A(),!T&&R()&&D()}function pe(){return i}function ge(){return n?.state??"uninitialized"}function ee(T,I){h=eg(T),p=I,R()&&(V(),Z())}function ie(T){if(!R()||!f||!s||!a||!u)return;const I=T>0?T:0;if(x+=I,m+=I,m<.04)return;m=0;const H=n.currentTime,z=p,oe=z?8.5:2.1,ae=z?7:1.4,ce=z?46:oo+h*10,xe=Math.sin(x*oe)*ae;s.frequency.setTargetAtTime(Math.max(28,ce+xe),H,.04),z&&(a.frequency.setTargetAtTime(88+Math.sin(x*13)*14,H,.03),u.frequency.setTargetAtTime(820+Math.sin(x*11)*220,H,.05))}return rf(),{unlock:O,setMuted:re,muted:pe,contextState:ge,play:he,setHum:ee,tick:ie}}const Rs=.26,ko=4.8;function sf(n,e){return n>=2?e==="b"?"#10b981":"#f43f5e":n>=1?"#f59e0b":"#38bdf8"}const of=9,Rt=28,op=300,ig=140,rg=22,sg=0,po=140,Cs=15,Nn=3.05,Is=2.55,ap=4.6,qu=1800,Nl=[1,1.28,1.55],Ul=[0,22,40],cp=[0,6,12],An={1:{tier:1,name:"Copper Wire",short:"Copper",capacityW:600,range:2.45,lossPerHex:.045,costIron:0,costCrystal:0},2:{tier:2,name:"HV Armored Cable",short:"HV",capacityW:1800,range:3.45,lossPerHex:.012,costIron:10,costCrystal:1},3:{tier:3,name:"Superconductor Conduit",short:"SC",capacityW:5200,range:4.85,lossPerHex:0,costIron:18,costCrystal:4}},En=[{q:1,r:0},{q:1,r:-1},{q:0,r:-1},{q:-1,r:0},{q:-1,r:1},{q:0,r:1}];function de(n,e){return`${n},${e}`}function lp(n){const[e,t]=n.split(",").map(Number);return{q:e??0,r:t??0}}function Fl(n,e){return{q:n.q+e.q,r:n.r+e.r}}function we(n,e){const t=n.q-e.q,i=n.r-e.r,r=-t-i;return(Math.abs(t)+Math.abs(i)+Math.abs(r))/2}function Ct(n){return En.map(e=>Fl(n,e))}function Br(n,e){if(e<=0)return[{...n}];const t=[];let i=Fl(n,{q:En[4].q*e,r:En[4].r*e});for(let r=0;r<6;r++)for(let s=0;s<e;s++)t.push(i),i=Fl(i,En[r]);return t}function og(n,e){const t=[{...n}];for(let i=1;i<=e;i++)t.push(...Br(n,i));return t}function tt(n,e,t=Rt){const i=t*(Math.sqrt(3)*n+Math.sqrt(3)/2*e),r=t*(3/2*e);return{x:i,y:r}}function Xu(n,e,t=Rt){const i=(Math.sqrt(3)/3*n-.3333333333333333*e)/t,r=2/3*e/t;return ag(i,r)}function ag(n,e){const t=-n-e;let i=Math.round(n),r=Math.round(e);const s=Math.round(t),o=Math.abs(i-n),a=Math.abs(r-e),l=Math.abs(s-t);return o>a&&o>l?i=-r-s:a>l&&(r=-i-s),{q:i,r}}function $u(n,e,t=Rt){const i=[];for(let r=0;r<6;r++){const s=Math.PI/180*(60*r-30);i.push({x:n+t*Math.cos(s),y:e+t*Math.sin(s)})}return i}function On(n,e){return we(n,{q:0,r:0})<=e}function Gs(n,e){return n.get(de(e.q,e.r))}function Lr(n,e,t){return Math.max(e,Math.min(t,n))}function ut(n,e,t,i){const r=n-t,s=e-i;return Math.hypot(r,s)}function dn(n){const e=n<0?"-":"",t=Math.abs(n);return t>=1e3?`${e}${(t/1e3).toFixed(2)} kW`:`${e}${Math.round(t)} W`}function $n(n){return $n.n+=1,`${n}_${$n.n}_${Math.random().toString(36).slice(2,7)}`}$n.n=1;function gc(n){let e=n>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}function en(n,e,t){let i=t|0;return i=Math.imul(i^n*374761393,668265263),i=Math.imul(i^e*1274126177,2246822519),i^=i>>>13,(i>>>0)/4294967296}function Vc(n,e,t){const i=n*.55+e*.28,r=e*.62,s=Math.floor(i),o=Math.floor(r),a=i-s,l=r-o,c=a*a*(3-2*a),u=l*l*(3-2*l),d=en(s,o,t),f=en(s+1,o,t),h=en(s,o+1,t),p=en(s+1,o+1,t),x=d+(f-d)*c,m=h+(p-h)*c;return x+(m-x)*u}function Ps(n,e,t){return Vc(n,e,t)*.55+Vc(n*2.1,e*2.1,t+19)*.3+Vc(n*4.3,e*4.3,t+47)*.15}function lr(n,e){const t=e.slice();for(let i=t.length-1;i>0;i--){const r=Math.floor(n()*(i+1)),s=t[i];t[i]=t[r],t[r]=s}return t}const $e={q:0,r:0};function cg(n,e){const t=gc(n>>>0),i=new Map;for(const s of og($e,e)){const o=we(s,$e),a=o===0;i.set(de(s.q,s.r),{q:s.q,r:s.r,biome:a?"hq":"plains",resource:null,claimed:o<=1,portal:!1,structureId:a?"hq":null,elevation:a?.35:.3,impassable:!1,visible:!1,explored:!1,landmark:"none"})}lg(i,n,t,e),pg(i,n,t,e),Mg(i,n,t,e),uf(i,n,e),wg(i,n,t,e),qc(i),af(i),Xc(i,e),Ag(i),Xc(i,e),qg(i,n,e),Xc(i,e),Ig(i,n),uf(i,n,e),qc(i),af(i),Pg(i,n),Lg(i,n),hf(i,n);const r=Dg(i,t,e);return Ug(i,r,e),Fg(i,t,e),Hg(i,n),Gg(i,n,t,e),hf(i,n),Xg(i),qc(i),Og(i,t,e),{tiles:i,portals:r,radius:e}}function Qe(n,e){return n.get(de(e.q,e.r))}function ys(n){return!!n&&!n.impassable&&n.biome!=="ridge"}function qc(n){const e=n.get(de(0,0));e&&(e.biome="hq",e.resource=null,e.claimed=!0,e.portal=!1,e.structureId="hq",e.elevation=.35,e.impassable=!1)}function af(n){for(const e of n.values()){const t=we(e,$e);t!==0&&(e.claimed=t<=1,t<=1&&((e.biome==="ridge"||e.biome==="hq")&&(e.biome="plains"),e.impassable=!1,e.portal=!1,e.structureId=null))}}function Dr(n,e,t){return Ps(n,e,t+11)*.7+Ps(n,e,t+73)*.3}function or(n,e,t){return Ps(n,e,t+211)*.65+Ps(n,e,t+307)*.35}function lg(n,e,t,i){const r=[];for(const c of n.values())we(c,$e)>=2&&r.push({q:c.q,r:c.r});if(r.length===0)return;const s=r.map(c=>({h:c,n:Dr(c.q,c.r,e)})).sort((c,u)=>c.n-u.n),o=.18+t()*.08,a=Math.max(0,Math.min(s.length-1,Math.floor(s.length*(1-o)))),l=s[a]?.n??.58;for(const{h:c,n:u}of s)if(u>=l){const d=Qe(n,c);d&&(d.biome="desert")}ug(n,e,t,i),dg(n,i),fg(n,e,i),hg(n,e)}function ug(n,e,t,i){const r=[];for(const l of n.values()){const c=we(l,$e);c>=3&&c<=Math.max(3,i-1)&&r.push({q:l.q,r:l.r})}if(r.length===0)return;const s=lr(t,r).sort((l,c)=>Dr(c.q,c.r,e+91)-Dr(l.q,l.r,e+91)),o=2+(t()<.5?1:0),a=[];for(const l of s)if(!a.some(c=>we(c,l)<4)&&(a.push(l),a.length>=o))break;for(const l of a){const c=1.5+t()*1.1;for(const u of n.values()){if(we(u,$e)<2||u.biome==="hq")continue;const d=we(u,l);if(d>c+.5)continue;const f=Dr(u.q,u.r,e+91);(d<=c-.35||f>.48)&&(u.biome="desert")}}}function up(n){const e=new Set;for(const t of n.values())t.biome==="desert"&&e.add(de(t.q,t.r));return e}function Yu(n,e){const t=new Set;for(const i of n.values())i.biome===e&&t.add(de(i.q,i.r));return t}function zr(n){const e=new Set,t=[];for(const i of n){if(e.has(i))continue;const r=[],s=[i];for(e.add(i);s.length>0;){const o=s.pop();r.push(o);const[a,l]=o.split(","),c={q:Number(a),r:Number(l)};for(const u of Ct(c)){const d=de(u.q,u.r);n.has(d)&&!e.has(d)&&(e.add(d),s.push(d))}}t.push(r)}return t}function dg(n,e){for(const t of zr(up(n)))if(!(t.length>=3))for(const i of t){const r=n.get(i);r&&r.biome==="desert"&&(r.biome="plains")}for(const t of n.values()){if(t.biome!=="plains"||we(t,$e)<2)continue;let i=0;for(const r of Ct(t))On(r,e)&&Qe(n,r)?.biome==="desert"&&(i+=1);i>=5&&(t.biome="desert")}}function fg(n,e,t){const i=up(n);if((zr(i).sort((a,l)=>l.length-a.length)[0]?.length??0)>=8&&i.size>=12)return;let s=null,o=-1;for(const a of n.values()){const l=we(a,$e);if(l<3||l>Math.max(3,t-1))continue;const c=Dr(a.q,a.r,e+91);c>o&&(o=c,s={q:a.q,r:a.r})}if(s)for(const a of n.values())we(a,$e)<2||a.biome==="hq"||we(a,s)<=2&&(a.biome="desert")}function hg(n,e){const t=[...n.values()].filter(o=>o.biome==="desert"),i=[...n.values()].filter(o=>we(o,$e)>=2).length,r=Math.max(12,Math.floor(i*.32));if(t.length<=r)return;t.sort((o,a)=>Dr(o.q,o.r,e)-Dr(a.q,a.r,e));let s=t.length-r;for(const o of t){if(s<=0)break;let a=0;for(const l of Ct(o))Qe(n,l)?.biome==="desert"&&(a+=1);a<=3&&(o.biome="plains",s-=1)}}function pg(n,e,t,i){const r=Br($e,i);if(r.length<6)return;const s=t()<.48?2:3,o=r.length,a=Math.floor(t()*o),l=new Set,c=new Set;let u=0;for(let d=0;d<s*6&&u<s;d++){let h=(a+Math.round(u*o/s)+Math.floor((t()-.5)*3)+o)%o,p=0;for(;cf(c,h,o,4)&&p<o;)h=(h+1)%o,p+=1;const x=r[h];if(!x)continue;const m=Math.floor((t()-.5)*Math.max(2,Math.floor(i*.7)));let g=(h+Math.floor(o/2)+m+o)%o;for(p=0;cf(c,g,o,3)&&p<o;)g=(g+1)%o,p+=1;const _=r[g];if(!_||we(x,_)<i)continue;const b=gg(n,x,_,t,i,l),M=e+140+u*19+d,A=b?xg(za(x,b,i,M,l),za(b,_,i,M+3,l)):za(x,_,i,M,l);if(A.length<i+1||!vg(A))continue;const R=new Set(A.map(D=>de(D.q,D.r)));if(R.size<A.length*.9)continue;let v=0,S=0;for(const D of R){l.has(D)&&(v+=1);const[L,O]=D.split(","),V={q:Number(L),r:Number(O)};for(const Z of Ct(V))l.has(de(Z.q,Z.r))&&!R.has(de(Z.q,Z.r))&&(S+=1)}if(!(v>1||S>3)){for(const D of A){const L=Qe(n,D);!L||L.biome==="hq"||(L.biome="stream",l.add(de(D.q,D.r)))}c.add(h),c.add(g),u+=1}}u<2&&mg(n,e,i,l,u)}function mg(n,e,t,i,r){const s=Br($e,t),o=s.length;if(!(o<6))for(let a=r;a<2;a++){const l=s[Math.floor(a*o/3)%o],c=s[Math.floor(a*o/3+o/2)%o];if(!l||!c)continue;const u=za(l,c,t,e+900+a,i);for(const d of u){const f=Qe(n,d);!f||f.biome==="hq"||(f.biome="stream",i.add(de(d.q,d.r)))}}}function cf(n,e,t,i){for(const r of n)if(Math.min((e-r+t)%t,(r-e+t)%t)<i)return!0;return!1}function gg(n,e,t,i,r,s=new Set){const o={q:Math.round((e.q+t.q)/2),r:Math.round((e.r+t.r)/2)},a=we(e,t),l=[],c=[];for(const d of n.values()){const f=we(d,$e);if(f<2||f>Math.max(2,r-3)||d.biome==="hq")continue;const h={q:d.q,r:d.r};s.has(de(h.q,h.r))||we(h,e)<3||we(h,t)<3||we(h,o)>4||(c.push(h),we(e,h)+we(h,t)>=a+2&&l.push(h))}const u=l.length>0?l:c;return u.length===0?null:u[Math.floor(i()*u.length)]??null}function vg(n){for(let e=1;e<n.length;e++){const t=n[e-1],i=n[e];if(!t||!i||we(t,i)!==1)return!1}return n.length>0}function xg(n,e){if(n.length===0)return e;if(e.length===0)return n;const t=n.slice(),i=n[n.length-1],r=i&&e[0]&&i.q===e[0].q&&i.r===e[0].r?1:0;for(let s=r;s<e.length;s++){const o=e[s];o&&t.push(o)}return t}function Ku(n,e){if(n<0||e<0)return 0;const t=Math.min((e-n+6)%6,(n-e+6)%6);return t===0?0:t===1?.28:t===2?.85:1.6}function za(n,e,t,i,r){const s=de(e.q,e.r),o=`${n.q},${n.r},-1`,a=[{key:o,g:0,f:we(n,e)}],l=new Map,c=new Map;l.set(o,null),c.set(o,0);let u=null;for(;a.length>0;){let h=0;for(let _=1;_<a.length;_++)(a[_]?.f??1/0)<(a[h]?.f??1/0)&&(h=_);const p=a.splice(h,1)[0];if(!p)break;if(p.g>(c.get(p.key)??1/0))continue;const x=p.key.split(","),m={q:Number(x[0]),r:Number(x[1])},g=Number(x[2]);if(m.q===e.q&&m.r===e.r){u=p.key;break}for(let _=0;_<6;_++){const b=En[_];if(!b)continue;const M={q:m.q+b.q,r:m.r+b.r};if(!On(M,t)||M.q===0&&M.r===0)continue;const A=`${M.q},${M.r},${_}`,R=_g(M,m,n,e,t,i,r,g,_),v=p.g+R;v>=(c.get(A)??1/0)||(l.set(A,p.key),c.set(A,v),a.push({key:A,g:v,f:v+we(M,e)}))}}if(!u)return lf(n,e,t,i,r);const d=[];let f=u;for(;f;){const h=f.split(",");d.push({q:Number(h[0]),r:Number(h[1])}),f=l.get(f)??null}return d.reverse(),d[d.length-1]&&de(d[d.length-1].q,d[d.length-1].r)!==s?lf(n,e,t,i,r):d}function _g(n,e,t,i,r,s,o,a,l){const c=we(n,$e);let u=1+Ps(n.q,n.r,s)*1.35;u+=en(n.q,n.r,s+5)*.22,u+=Ku(a,l);const d=de(n.q,n.r),f=n.q===t.q&&n.r===t.r||n.q===i.q&&n.r===i.r;if(!f&&c>=r&&(u+=1.45),!f&&c===r-1&&(u+=.2),o.has(d))u+=1.8;else{let x=0;for(const m of Ct(n))m.q===e.q&&m.r===e.r||o.has(de(m.q,m.r))&&(x+=1);x>0&&(u+=1.35*x)}const h=we(e,i);return we(n,i)>h&&(u+=.4),u}function lf(n,e,t,i,r=new Set){const s=[{...n}],o=new Set([de(n.q,n.r)]);let a=n,l=-1;for(let c=0;c<t*4&&!(a.q===e.q&&a.r===e.r);c++){let u=null,d=-1,f=1/0;for(let h=0;h<6;h++){const p=En[h];if(!p)continue;const x={q:a.q+p.q,r:a.r+p.r};if(!On(x,t)||x.q===0&&x.r===0||o.has(de(x.q,x.r)))continue;const m=de(x.q,x.r),g=we(x,e)+Ps(x.q,x.r,i)*.35+Ku(l,h)+(r.has(m)?1.6:0);g<f&&(f=g,u=x,d=h)}if(!u)break;a=u,l=d,o.add(de(a.q,a.r)),s.push({...a})}return s}function Mg(n,e,t,i){const r=[];for(const l of n.values()){const c=we(l,$e);c<3||c>Math.max(3,i-1)||l.biome==="plains"&&r.push({q:l.q,r:l.r})}if(r.length===0)return;const s=lr(t,r).sort((l,c)=>or(c.q,c.r,e)-or(l.q,l.r,e)),o=2+(t()<.55?1:0),a=[];for(const l of s)if(!a.some(c=>we(c,l)<4)&&(a.push(l),a.length>=o))break;for(const l of a){const c=1.6+t()*1.15;for(const u of n.values()){if(u.biome!=="plains"||we(u,$e)<3)continue;const d=we(u,l);if(d>c+.45)continue;const f=or(u.q,u.r,e);(d<=c-.4||f>.5)&&(u.biome="highland")}}yg(n,i),Sg(n,e)}function uf(n,e,t){const i=Yu(n,"highland"),r=zr(i).sort((a,l)=>l.length-a.length);if(i.size>=12&&(r[0]?.length??0)>=6)return;let s=null,o=-1;for(const a of n.values()){if(a.biome!=="plains")continue;const l=we(a,$e);if(l<3||l>Math.max(3,t-1))continue;const c=or(a.q,a.r,e);c>o&&(o=c,s={q:a.q,r:a.r})}if(s)for(const a of n.values())a.biome==="plains"&&(we(a,$e)<3||we(a,s)<=2&&(a.biome="highland"))}function yg(n,e){for(const t of zr(Yu(n,"highland")))if(!(t.length>=4))for(const i of t){const r=n.get(i);r&&r.biome==="highland"&&(r.biome="plains")}for(const t of n.values()){if(t.biome!=="plains"||we(t,$e)<3)continue;let i=0;for(const r of Ct(t))On(r,e)&&Qe(n,r)?.biome==="highland"&&(i+=1);i>=5&&(t.biome="highland")}}function Sg(n,e){const t=[...n.values()].filter(s=>s.biome==="highland"),i=Math.max(10,Math.floor(n.size*.16));if(t.length<=i)return;t.sort((s,o)=>or(s.q,s.r,e)-or(o.q,o.r,e));let r=t.length-i;for(const s of t){if(r<=0)break;s.biome="plains",r-=1}}function Oo(n){return!(!n||n.biome==="hq"||n.biome==="stream"||n.biome==="ridge"||we(n,$e)<2)}function bg(n){const e=Math.sqrt(3)*n.q+Math.sqrt(3)/2*n.r,t=1.5*n.r;return Math.atan2(t,e)}function wg(n,e,t,i){const r=2+Math.floor(t()*3),s=new Set;let o=0;for(let a=0;a<36&&o<r;a++){const l=hp(n,e,t,i,s,o,r,a);l.length<4||fp(l)&&dp(n,l,s,i)&&(o+=1)}o<2&&Tg(n,e,t,i,s,o)}function dp(n,e,t,i){const r=e.map(s=>{const o=Qe(n,s);return{h:s,biome:o.biome,impassable:o.impassable}});for(const s of e){const o=Qe(n,s);o&&(o.biome="ridge",o.impassable=!0,o.resource=null,t.add(de(s.q,s.r)))}if(!Ju(n,i)){for(const s of r){const o=Qe(n,s.h);o&&(o.biome=s.biome,o.impassable=s.impassable,t.delete(de(s.h.q,s.h.r)))}return!1}return!0}function fp(n){if(n.length===0)return!1;const e=new Set(n.map(t=>de(t.q,t.r)));return(zr(e)[0]?.length??0)===e.size}function hp(n,e,t,i,r,s,o,a){const l=Eg(n,t,i,r,s,o,a);if(!l)return df(n,e,i,r,s,a);const c=[{...l}],u=new Set([de(l.q,l.r)]),d=4+Math.floor(t()*Math.min(4,Math.max(2,i-4))),f=t()<.5?1:-1;let h=l,p=-1;for(;c.length<d;){let x=null,m=-1,g=-1/0;for(let _=0;_<6;_++){const b=En[_];if(!b)continue;const M={q:h.q+b.q,r:h.r+b.r},A=de(M.q,M.r);if(!On(M,i)||u.has(A)||r.has(A)||!Oo(Qe(n,M))||Qa(M,r,2))continue;const v=2.4-Math.abs(we(M,$e)-we(l,$e))*.85-Ku(p,_)+(p<0?0:f*.05)+en(M.q,M.r,e+60+a)*.35;v>g&&(g=v,x=M,m=_)}if(!x)break;c.push(x),u.add(de(x.q,x.r)),h=x,p=m}if(c.length>=4&&t()<.55)for(const x of c.slice()){if(t()>.4)continue;const m=Ct(x).find(g=>{const _=de(g.q,g.r);return u.has(_)||r.has(_)||!On(g,i)||!Oo(Qe(n,g))?!1:!Qa(g,r,2)});m&&(c.push(m),u.add(de(m.q,m.r)))}return c.length>=4&&fp(c)?c:df(n,e,i,r,s,a)}function Eg(n,e,t,i,r,s,o){const a=r/Math.max(1,s)*Math.PI*2+(e()-.5)*.7,l=[];for(const u of n.values()){const d=we(u,$e);if(d<3||d>Math.max(3,t-1)||!Oo(u))continue;const f={q:u.q,r:u.r};if(Qa(f,i,2))continue;let h=bg(f)-a;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;l.push({h:f,score:Math.abs(h)+o*.001})}if(l.length===0)return null;l.sort((u,d)=>u.score-d.score);const c=l.slice(0,Math.min(8,l.length));return c[Math.floor(e()*c.length)]?.h??l[0]?.h??null}function df(n,e,t,i,r,s){const o=Math.min(t-1,4+(r+s)%Math.max(1,t-4)),a=Br($e,Math.max(3,o)),l=Math.floor(en(r,s,e+77)*a.length);let c=null;for(let h=0;h<a.length;h++){const p=a[(l+h)%a.length];if(p&&!i.has(de(p.q,p.r))&&Oo(Qe(n,p))&&!Qa(p,i,2)){c=p;break}}if(!c)return[];const u=[{...c}],d=new Set([de(c.q,c.r)]);let f=c;for(;u.length<5;){const h=Ct(f).find(p=>{const x=de(p.q,p.r);return d.has(x)||i.has(x)||!On(p,t)||!Oo(Qe(n,p))?!1:Math.abs(we(p,$e)-we(c,$e))<=1});if(!h)break;u.push(h),d.add(de(h.q,h.r)),f=h}return u}function Qa(n,e,t){for(const i of e){const[r,s]=i.split(",");if(we(n,{q:Number(r),r:Number(s)})<=t)return!0}return!1}function Tg(n,e,t,i,r,s){for(let o=s;o<2;o++){const a=hp(n,e,t,i,r,o,2,90+o);a.length<4||dp(n,a,r,i)}}function Ag(n){for(const e of zr(Yu(n,"ridge")))if(!(e.length>=3))for(const t of e){const i=n.get(t);!i||i.biome!=="ridge"||(i.biome="plains",i.impassable=!1)}}function pp(n){const e=Br($e,n),t=[];for(let i=0;i<6;i++)t.push(e.slice(i*n,(i+1)*n));return t}function Bo(n,e){const t=new Set,i=n.get(de(0,0));if(!ys(i))return t;const r=[{q:0,r:0}];for(t.add(de(0,0));r.length>0;){const s=r.pop();for(const o of Ct(s)){if(!On(o,e))continue;const a=de(o.q,o.r);t.has(a)||ys(Qe(n,o))&&(t.add(a),r.push(o))}}return t}function mp(n,e,t){let i=0;for(const r of n)ys(Qe(e,r))&&t.has(de(r.q,r.r))&&(i+=1);return i}function Ju(n,e){const t=Bo(n,e);if(!t.has(de(0,0)))return!1;for(const i of pp(e)){const r=Math.min(2,Math.max(1,i.length));if(mp(i,n,t)<r)return!1}return!0}function Xc(n,e){for(let t=0;t<96;t++){if(Ju(n,e))return;const i=Bo(n,e);let r=!1;for(const s of pp(e)){const o=Math.min(2,Math.max(1,s.length));if(!(mp(s,n,i)>=o)&&gp(n,e,s,i)){r=!0;break}}if(!r&&!Cg(n))return}}function gp(n,e,t,i){const r=t.filter(s=>{const o=Qe(n,s);return o&&o.biome!=="hq"});r.sort((s,o)=>{const a=ys(Qe(n,s))&&i.has(de(s.q,s.r))?1:0,l=ys(Qe(n,o))&&i.has(de(o.q,o.r))?1:0;return a-l});for(const s of r){if(ys(Qe(n,s))&&i.has(de(s.q,s.r)))continue;const o=Rg(n,$e,s,e);if(o.length===0)continue;let a=!1;for(const l of o){const c=Qe(n,l);c&&(c.biome==="ridge"||c.impassable)&&(c.biome=we(c,$e)>=3&&en(c.q,c.r,19)>.55?"highland":"plains",c.impassable=!1,a=!0)}if(a)return!0}return!1}function Rg(n,e,t,i){const r=de(e.q,e.r),s=de(t.q,t.r),o=[{key:r,g:0,f:we(e,t)}],a=new Map,l=new Map;a.set(r,null),l.set(r,0);let c=!1;for(;o.length>0;){let f=0;for(let g=1;g<o.length;g++)(o[g]?.f??1/0)<(o[f]?.f??1/0)&&(f=g);const h=o.splice(f,1)[0];if(!h)break;if(h.g>(l.get(h.key)??1/0))continue;if(h.key===s){c=!0;break}const[p,x]=h.key.split(","),m={q:Number(p),r:Number(x)};for(const g of Ct(m)){if(!On(g,i))continue;const _=Qe(n,g);if(!_)continue;const b=de(g.q,g.r),M=_.biome==="ridge"||_.impassable?6:1,A=h.g+M;A>=(l.get(b)??1/0)||(a.set(b,h.key),l.set(b,A),o.push({key:b,g:A,f:A+we(g,t)}))}}if(!c)return[];const u=[];let d=s;for(;d;){const[f,h]=d.split(",");u.push({q:Number(f),r:Number(h)}),d=a.get(d)??null}return u.reverse(),u}function Cg(n){for(const e of n.values())if(e.biome==="ridge"&&!(we(e,$e)<2))return e.biome="plains",e.impassable=!1,!0;return!1}function Ig(n,e){const t=[...n.values()].filter(a=>a.biome==="plains").length,i=Math.max(24,Math.floor(n.size*.28));if(t>=i)return;const r=[...n.values()].filter(a=>a.biome==="highland").sort((a,l)=>or(a.q,a.r,e)-or(l.q,l.r,e));let s=i-t,o=r.length;for(const a of r){if(s<=0||o<=12)break;a.biome="plains",o-=1,s-=1}}function Pg(n,e){for(const t of n.values()){const i=en(t.q,t.r,e+501),r=en(t.q,t.r,e+777);switch(t.biome){case"hq":t.elevation=.35,t.impassable=!1;break;case"stream":t.elevation=.05+i*.13,t.impassable=!1;break;case"desert":t.elevation=.12+i*.16,t.impassable=!1;break;case"plains":t.elevation=.22+i*.18,t.impassable=!1;break;case"highland":t.elevation=.55+i*.3,t.impassable=!1;break;case"ridge":t.elevation=.9+i*.35+r*.15,t.impassable=!0;break}}}function Lg(n,e){for(const t of n.values()){if(t.biome==="stream"||t.biome==="hq"||t.biome==="ridge")continue;let i=0;for(const s of Ct(t))Qe(n,s)?.biome==="stream"&&(i+=1);if(i===0)continue;const r=.06+en(t.q,t.r,e+909)*.05+Math.min(2,i)*.015;t.biome==="desert"?t.elevation=Lr(t.elevation+r,.16,.34):t.biome==="plains"?t.elevation=Lr(t.elevation+r,.28,.48):t.biome==="highland"&&(t.elevation=Lr(t.elevation+r*.5,.58,.88))}}function Dg(n,e,t){const i=[],r=Br($e,t).filter(u=>!(u.q===0&&u.r===0));if(r.length===0)return i;const s=Math.min(r.length,e()<.5?3:4),o=r.length,a=Math.floor(e()*o),l=new Set,c=Bo(n,t);for(let u=0;u<s;u++){let d=(a+Math.round(u*o/s))%o,f=0;for(;l.has(de(r[d].q,r[d].r))&&f<o;)d=(d+1)%o,f+=1;const h=Ng(n,r,d,l,c);if(!h)continue;const p=Qe(n,h);!p||p.biome==="hq"||(p.portal=!0,p.claimed=!1,p.resource=null,p.impassable=!1,l.add(de(h.q,h.r)),i.push({q:h.q,r:h.r}))}return i}function Ng(n,e,t,i,r){const s=e.length;for(let o=0;o<s;o++){const a=o===0?[0]:[o,-o];for(const l of a){const c=(t+l+s*4)%s,u=e[c];if(!u)continue;const d=de(u.q,u.r);if(i.has(d)||!r.has(d))continue;const f=Qe(n,u);if(!(!f||f.biome==="hq")&&!(f.biome==="ridge"||f.impassable))return u}}for(let o=0;o<s;o++){const a=e[(t+o)%s];if(!a)continue;const l=de(a.q,a.r);if(i.has(l)||!r.has(l))continue;const c=Qe(n,a);if(!(!c||c.biome==="hq"))return c.biome="plains",c.impassable=!1,a}return null}function Ug(n,e,t){const i=Br($e,t);for(let r=0;r<e.length;r++){const s=e[r];if(!s)continue;let o=Bo(n,t);if(o.has(de(s.q,s.r)))continue;const a=new Set(e.map(d=>de(d.q,d.r)));a.delete(de(s.q,s.r));let l=null,c=1/0;for(const d of i){const f=de(d.q,d.r);if(a.has(f)||!o.has(f))continue;const h=Qe(n,d);if(!h||h.biome==="ridge"||h.impassable)continue;const p=we(d,s);p<c&&(c=p,l=d)}const u=Qe(n,s);if(u&&(u.portal=!1),l){const d=Qe(n,l);d&&(d.portal=!0,d.claimed=!1,d.resource=null,d.impassable=!1),e[r]={q:l.q,r:l.r};continue}u&&(u.portal=!0),gp(n,t,[s],o),o=Bo(n,t),!o.has(de(s.q,s.r))&&u&&(u.biome=u.biome==="ridge"?"plains":u.biome,u.impassable=!1)}}function Fg(n,e,t){const i=3+Math.floor(e()*2),r=[];for(let c=0;c<i;c++){const u=yo(n,e,t,"iron",r,3);if(!u)break;r.push(u);const d=2+Math.floor(e()*3),f=zg(n,u,d,e,t,"iron");for(const h of f)si(n,h,"iron")}const s=4+Math.floor(e()*3),o=[];for(let c=0;c<s;c++){const u=yo(n,e,t,"crystal",o,2);if(!u)break;if(o.push(u),si(n,u,"crystal"),e()<.4){const d=lr(e,Ct(u)).find(f=>Ls(n,f,t,"crystal"));d&&si(n,d,"crystal")}}const a=2+Math.floor(e()*3),l=[];for(let c=0;c<a;c++){const u=yo(n,e,t,"rare",l,2);if(!u)break;l.push(u),si(n,u,"rare")}$c(n,e,t,"iron",6),$c(n,e,t,"crystal",4),$c(n,e,t,"rare",2),xp(n,e,t)}function vp(n){const e=new Set;for(const t of n.values())t.resource==="iron"&&e.add(de(t.q,t.r));return zr(e).map(t=>t.map(i=>{const[r,s]=i.split(",");return{q:Number(r),r:Number(s)}}))}function kg(n){return vp(n).some(e=>e.length>=2&&e.some(t=>we(t,$e)<=3&&we(t,$e)>=2))}function ff(n,e,t){if(!On(e,t))return!1;const i=we(e,$e);if(i<2||i>3)return!1;const r=Qe(n,e);return!(!r||r.biome==="hq"||r.biome==="ridge"||r.biome==="stream"||r.portal||r.impassable||r.resource)}function Og(n,e,t){if(kg(n))return;const i=[];for(const a of n.values()){const l={q:a.q,r:a.r};ff(n,l,t)&&we(l,$e)===2&&i.push(l)}if(i.length===0)for(const a of n.values()){const l={q:a.q,r:a.r};ff(n,l,t)&&i.push(l)}if(i.length===0)for(const a of n.values())we(a,$e)!==2||a.biome==="hq"||a.portal||(a.biome="plains",a.impassable=!1,a.resource=null,a.landmark="none",i.push({q:a.q,r:a.r}));lr(e,i);const r=i[0];if(!r)return;const s=Qe(n,r);s&&(s.resource=null,s.landmark="none",(s.biome==="ridge"||s.biome==="stream")&&(s.biome="plains"),s.impassable=!1),si(n,r,"iron");const o=lr(e,Ct(r)).find(a=>{const l=Qe(n,a);if(!l||l.biome==="hq"||l.portal)return!1;const c=we(a,$e);return c>=2&&c<=4&&l.biome!=="ridge"&&!l.impassable&&l.biome!=="stream"});if(o){const a=Qe(n,o);a&&(a.resource=null,a.landmark="none",a.biome==="ridge"&&(a.biome="plains"),a.impassable=!1),si(n,o,"iron")}xp(n,e,t)}function xp(n,e,t){for(const i of vp(n)){if(i.length>=2)continue;const r=i[0];if(!r)continue;const s=new Set([de(r.q,r.r)]),o=lr(e,Ct(r)).find(d=>Ls(n,d,t,"iron")&&!zo(n,d,s));if(o){si(n,o,"iron");continue}const a=Qe(n,r);a&&(a.resource=null);const l=yo(n,e,t,"iron",[],2);if(!l)continue;si(n,l,"iron");const c=new Set([de(l.q,l.r)]),u=Ct(l).find(d=>Ls(n,d,t,"iron")&&!zo(n,d,c));u&&si(n,u,"iron")}}function Bg(n,e){return n==="iron"?{min:3,max:Math.min(e,5)}:n==="crystal"?{min:Math.min(4,e),max:Math.min(e,7)}:{min:Math.min(e,6),max:e}}function yo(n,e,t,i,r,s){const o=Bg(i,t),a=[],l=[];for(const u of n.values()){const d={q:u.q,r:u.r};if(!Ls(n,d,t,i)||r.some(h=>we(h,d)<s)||i==="iron"&&zo(n,d,new Set))continue;const f=we(d,$e);l.push(d),f>=o.min&&f<=o.max&&a.push(d)}const c=a.length>0?a:l;return c.length===0?null:c[Math.floor(e()*c.length)]??null}function Ls(n,e,t,i){if(!On(e,t))return!1;const r=we(e,$e);if(i==="iron"?r<2:r<3)return!1;const s=Qe(n,e);if(!s||s.biome==="hq"||s.biome==="ridge"||s.portal||s.impassable||s.resource||s.biome==="stream"||i==="iron"&&r>Math.min(5,t))return!1;if(i==="crystal"){const o=Math.min(4,Math.max(3,t-2)),a=Math.min(t,7);if(r<o||r>a)return!1}return!(i==="rare"&&r<Math.min(6,t))}function zg(n,e,t,i,r,s){const o=[{...e}],a=new Set([de(e.q,e.r)]);for(;o.length<t;){const l=[];for(const u of o)for(const d of Ct(u)){const f=de(d.q,d.r);a.has(f)||Ls(n,d,r,s)&&(zo(n,d,a)||l.push(d))}if(l.length===0)break;const c=l[Math.floor(i()*l.length)];if(!c)break;o.push(c),a.add(de(c.q,c.r))}return o}function zo(n,e,t){for(const i of Ct(e)){const r=de(i.q,i.r);if(!t.has(r)&&Qe(n,i)?.resource==="iron")return!0}return!1}function si(n,e,t){const i=Qe(n,e);!i||i.biome==="hq"||i.biome==="ridge"||i.portal||(i.resource=t)}function $c(n,e,t,i,r){let s=0;for(const o of n.values())o.resource===i&&(s+=1);for(;s<r;){const o=yo(n,e,t,i,[],0);if(!o)break;if(si(n,o,i),s+=1,i==="iron"&&s<r){const a=Ct(o).find(l=>Ls(n,l,t,"iron")&&!zo(n,l,new Set([de(o.q,o.r)])));a&&(si(n,a,"iron"),s+=1)}}}function Hg(n,e){for(const t of n.values()){const i=we(t,$e);t.claimed=i<=1&&!t.portal,t.biome==="ridge"?(t.impassable=!0,t.resource=null,(t.elevation<1.6||t.elevation>2.4)&&(t.elevation=1.7+en(t.q,t.r,e+501)*.55)):t.impassable=!1,(t.biome==="hq"||t.portal||t.biome==="ridge")&&(t.resource=null),i!==0&&(t.structureId=null),t.landmark||(t.landmark="none")}}function hf(n,e){for(const t of n.values()){const i=en(t.q,t.r,e+1201);t.biome==="hq"?t.elevation=.42:t.biome==="stream"?t.elevation=.03+i*.05:t.biome==="highland"?t.elevation=1.28+i*.42:t.biome==="ridge"?t.elevation=1.78+i*.52:t.biome==="desert"?t.elevation=.18+i*.12:t.biome==="plains"&&(t.elevation=.26+i*.14)}}function Wg(n,e){return e.biome!=="stream"||e.portal?!1:Ct(e).filter(i=>{const r=Qe(n,i);return r&&r.biome!=="stream"&&r.biome!=="ridge"&&!r.impassable}).length>=2}function Gg(n,e,t,i){for(const c of n.values())c.landmark="none",c.biome==="desert"&&en(c.q,c.r,e+1303)>.28&&(c.landmark="saltflat"),c.biome==="stream"&&en(c.q,c.r,e+1409)>.52&&(c.landmark="rapids"),Wg(n,c)&&en(c.q,c.r,e+1511)>.42&&(c.landmark="bridge",c.elevation=.2);const r=[...n.values()].filter(c=>c.biome==="highland"&&we(c,$e)>=3&&!c.portal&&!c.resource);lr(t,r);let s=0;for(const c of r){if(s>=4)break;c.landmark="geothermal",s+=1}const o=[...n.values()].filter(c=>{const u=we(c,$e);return u>=4&&u<=i-1&&!c.portal&&!c.resource&&c.biome!=="ridge"&&c.biome!=="hq"&&c.biome!=="stream"&&c.landmark==="none"});lr(t,o),o.slice(0,5).forEach((c,u)=>{c.landmark=u<3?"relic":"capacitor"});const l=[...n.values()].filter(c=>we(c,$e)>=3&&c.biome==="plains"&&c.landmark==="none"&&!c.resource&&!c.portal&&!Vg(n,c)&&en(c.q,c.r,e+1703)>.74);for(const c of l)c.landmark="thicket"}function Vg(n,e){for(let t=0;t<3;t++){const i=Qe(n,{q:e.q+En[t].q,r:e.r+En[t].r}),r=Qe(n,{q:e.q+En[t+3].q,r:e.r+En[t+3].r}),s=o=>!!(o&&(o.biome==="ridge"||o.biome==="highland"));if(s(i)&&s(r))return!0}return!1}function qg(n,e,t){const i=[...n.values()].filter(s=>{const o=we(s,$e);return o>=3&&o<=t-2&&!s.portal&&s.biome!=="hq"&&s.biome!=="ridge"&&s.biome!=="stream"&&!s.resource}).sort((s,o)=>en(s.q,s.r,e+1811)-en(o.q,o.r,e+1811));let r=0;for(const s of i){if(r>=4)break;for(let o=0;o<3;o++){const a=En[o],l=En[o+3],c=Qe(n,{q:s.q+a.q,r:s.r+a.r}),u=Qe(n,{q:s.q+l.q,r:s.r+l.r});if(!c||!u||c.biome==="hq"||u.biome==="hq"||c.portal||u.portal||c.resource||u.resource||we(c,$e)<=2||we(u,$e)<=2||c.biome==="stream"||u.biome==="stream")continue;const d=[{tile:c,biome:c.biome,impassable:c.impassable},{tile:u,biome:u.biome,impassable:u.impassable}];if(c.biome="ridge",c.impassable=!0,u.biome="ridge",u.impassable=!0,s.biome!=="ridge"){if(!Ju(n,t)){for(const f of d)f.tile.biome=f.biome,f.tile.impassable=f.impassable;continue}r+=1;break}}}}function Xg(n){for(const e of n.values()){if(e.biome!=="stream"||e.landmark==="bridge")continue;Ct(e).some(i=>{const r=Qe(n,i);return!!(r&&(r.elevation>e.elevation+.32||r.biome==="ridge"||r.biome==="highland"))})&&(e.landmark="rapids")}}const $g=.2,Yg={1:2500,2:5e3,3:8e3},Kg={1:300,2:360,3:440,4:540},Jg={1:140,2:165,3:195,4:230},Zg={hq:1,waterMill:1,windTurbine:1,solarArray:1,pylon:1,extractor:1,pulse:1,tesla:1,capacitor:2,mortar:2,cryo:2,fusion:3,railgun:3,prism:3},Qg={1:1,2:2,3:3},jg={2:[{key:"wire2",icon:"wire",name:"HV Wire",blurb:"Heavy trunk cable rated for 1800 W."},{key:"capacitor",icon:"capacitor",name:"Capacitor",blurb:"Stores surplus joules to ride out a brownout."},{key:"mortar",icon:"mortar",name:"Plasma Mortar",blurb:"Lobs splash shells into packed enemy groups."},{key:"cryo",icon:"cryo",name:"Cryo Emitter",blurb:"Freezes enemies caught inside its chill radius."},{key:"upgrade2",icon:"upgrade",name:"Tier 2 Upgrades",blurb:"Structures can take their second combat tier."}],3:[{key:"wire3",icon:"wire",name:"Superconductor",blurb:"Zero-loss backbone cable rated for 5200 W."},{key:"fusion",icon:"fusion",name:"Fusion Reactor",blurb:"High-output plant fed by heat, water, and veins."},{key:"railgun",icon:"railgun",name:"Hyper Railgun",blurb:"Long-range lance that punches a firing line."},{key:"prism",icon:"prism",name:"Prism Laser",blurb:"Beam turret that forks into nearby targets."},{key:"upgrade3",icon:"upgrade",name:"Tier 3 Paths",blurb:"Turrets fork into Path A or Path B evolutions."}],4:[{key:"hq4",icon:"hq",name:"Core Overcharge",blurb:"HQ output climbs to 540 W with a tougher hull."}]};function ev(n){return n===2?["wire2","capacitor","mortar","cryo"]:n===3?["wire3","fusion","railgun","prism"]:[]}function Zo(n){return n>=4?4:n>=3?3:n>=2?2:1}function _p(n){return Kg[Zo(n)]}function tv(n){return Jg[Zo(n)]}function nv(n){return Zg[n]??1}function iv(n){return Qg[n]}function vc(n,e){return n.hqTier>=nv(e)}function xc(n,e){return n.hqTier>=iv(e)}function Qo(n){const e=Zo(n);return e===1||e===2||e===3?Yg[e]:null}function Mp(n){const e=Qo(n.hqTier);return e===null?1:Math.max(0,Math.min(1,n.hqChargeKJ/e))}function Ss(n){return Math.max(0,Math.round(n)).toLocaleString("en-US")}function yp(n){return n>=2?3:2}function rv(n){const e=n.structures.get("hq");if(!e||!e.powered||e.powerRatio<.999)return 0;const t=Math.max(0,e.netSupplyW||0),i=Math.max(0,e.netDemandW||0);return i>t+1e-6?0:Math.max(0,t-i)}function sv(n){const e=tt(0,0);for(let t=0;t<28;t++){const i=Math.PI*2*t/28;n.particles.push({x:e.x,y:e.y,vx:Math.cos(i)*(70+t%5*18),vy:Math.sin(i)*(70+t%5*18),life:.42+t%4*.05,maxLife:.62,size:2.6,color:t%2===0?"#7af0ff":"#fde68a",kind:"spark",z:8,vz:42})}for(const t of[18,28,40])n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.55,maxLife:.55,size:t,color:t>30?"#fde68a":"#7af0ff",kind:"ring",z:1.2});n.shake=Math.max(n.shake,1.15)}function ov(n){const e=n.structures.get("hq"),t=tv(n.hqTier),i=n.hqMaxHp;n.hqMaxHp=t,n.hqHp=Math.min(t,n.hqHp+Math.max(0,t-i)),e&&(e.tier=n.hqTier-1,e.maxHp=t,e.hp=Math.min(t,e.hp+Math.max(0,t-i)),e.flash=.9,e.dropT=.46)}function Sp(n){if(n.hqTier>=4)return!1;const e=Qo(n.hqTier);if(e===null||n.hqChargeKJ+1e-6<e)return!1;n.hqChargeKJ=Math.max(0,n.hqChargeKJ-e),n.hqTier=Zo(n.hqTier+1),ov(n);const t=n.hqTier;Array.isArray(n.pendingUnlocks)||(n.pendingUnlocks=[]),n.pendingUnlocks.push(t),Array.isArray(n.newTech)||(n.newTech=[]);for(const i of ev(t))n.newTech.includes(i)||n.newTech.push(i);return n.toast="",n.toastT=0,Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("basetier"),n.sfx.push("chime"),sv(n),!0}function Zu(n,e){if(n.hqTier>=4){n.hqChargeKJ=0;return}for(n.hqChargeKJ=Math.max(0,n.hqChargeKJ+e);Sp(n););}function av(n,e){if(n.phase!=="combat"||e<=0){n.hqChargeRateW=0;return}const t=rv(n);n.hqChargeRateW=t,!(t<=0)&&Zu(n,t*e*$g)}function cv(n,e){const t=Zo(e);for(;n.hqTier<t;){const i=Qo(n.hqTier);if(i===null||(n.hqChargeKJ=i,!Sp(n)))break}n.hqChargeKJ=0,n.hqChargeRateW=0}const lv=new Set(["pulse","tesla","railgun","mortar","cryo","prism"]),uv=new Set(["waterMill","windTurbine","solarArray","fusion"]);function Qu(n){return n?n.biome==="highland"||n.elevation>=.95:!1}function ju(n){return!!(n&&uv.has(n))}function dv(n){return Qu(n)?1.2:1}function fv(n){return Qu(n)?1.15:1}function pf(n){switch(n){case"geothermal":return"Geothermal Vent";case"saltflat":return"Solar Salt Flat";case"rapids":return"Hydro Rapids";case"bridge":return"River Bridge";case"relic":return"Ruined Relay Relic";case"capacitor":return"Ancient Capacitor";case"thicket":return"Dense Thicket";default:return""}}function ja(n,e,t){const i=En[(t+6)%6];return n.tiles.get(de(e.q+i.q,e.r+i.r))}function Cr(n,e){return En.map(t=>n.tiles.get(de(e.q+t.q,e.r+t.r))).filter(t=>!!t)}function ed(n){return Math.abs(n|0)%6}function hv(n){return(ed(n)+2)%6}function bs(n){return!!(n&&(n.biome==="ridge"||n.impassable))}function td(n){return!!(n&&(bs(n)||n.biome==="highland"||n.elevation>=1.15))}function kl(n,e){if(bs(e)||e.biome==="hq"||e.biome==="stream")return!1;for(let t=0;t<3;t++)if(bs(ja(n,e,t))&&bs(ja(n,e,t+3)))return!0;return!1}function pv(n,e){const t=ed(n.seed);return td(ja(n,e,t))}function mv(n,e){const t=hv(n.seed),i=ja(n,e,t);return i?(bs(i)||i.biome==="highland")&&i.elevation>e.elevation+.28:!1}function bp(n,e){return e.biome!=="stream"?!1:e.landmark==="rapids"?!0:Cr(n,e).some(t=>t.elevation>e.elevation+.32||t.biome==="ridge"||t.biome==="highland")}function gv(n,e){return e.biome!=="stream"?!1:Cr(n,e).filter(i=>td(i)||i.biome==="ridge").length>=2}function vv(n,e){return e.biome!=="stream"?!1:Cr(n,e).filter(i=>i.biome==="stream").length>=4&&!bp(n,e)}function xv(n,e){let t=99;for(const i of n.tiles.values())i.landmark==="geothermal"&&(t=Math.min(t,we(e,i)));return t}function So(n){return Math.max(0,Math.min(1,n))}function jo(n,e,t){if(e==="windTurbine"){if(t.biome==="stream"||t.biome==="ridge")return .08;let i=.5;return t.biome==="plains"&&(i=.52),t.biome==="desert"&&(i=.46),(t.biome==="highland"||t.elevation>=1.15)&&(i=.86),kl(n,t)&&(i=Math.max(i,.96)),pv(n,t)&&!kl(n,t)&&(i=Math.min(i,.18)),t.landmark==="thicket"&&(i=Math.min(i,.2)),Cr(n,t).filter(s=>!td(s)&&s.biome!=="stream").length<=2&&t.biome!=="highland"&&(i=Math.min(i,.28)),So(i)}if(e==="solarArray"){if(t.biome==="stream"||t.biome==="ridge")return .1;let i=.5;return t.biome==="plains"&&(i=.5),(t.biome==="desert"||t.landmark==="saltflat")&&(i=.9),(t.biome==="highland"||t.elevation>=1.15)&&(i=Math.max(i,.84)),mv(n,t)&&(i=Math.min(i,.16)),t.landmark==="thicket"&&(i=Math.min(i,.18)),Cr(n,t).filter(s=>bs(s)).length>=2&&(i=Math.min(i,.22)),So(i)}if(e==="waterMill")return t.biome!=="stream"?0:vv(n,t)?.22:bp(n,t)||gv(n,t)?.95:.52;if(e==="fusion"){const i=xv(n,t);let r=.34;t.landmark==="geothermal"?r=1:i<=1?r=.74:i<=2?r=.56:t.biome==="highland"&&(r=.48),t.biome==="stream"&&(r=Math.min(r,.18)),t.biome==="plains"&&i>2&&(r=Math.min(r,.3));const s=Cr(n,t).some(a=>a.biome==="stream"),o=Cr(n,t).some(a=>a.resource==="crystal"||a.resource==="rare")||!!t.resource;return s&&(r=Math.min(1,r+.16)),o&&(r=Math.min(1,r+.12)),!s&&t.biome!=="highland"&&t.landmark!=="geothermal"&&i>2&&(r=Math.min(r,.24)),So(r)}return .5}function wp(n){const e=So(n);return e<=.5?.4+e/.5*.6:1+(e-.5)/.5*.9}function Ep(n){const e=So(n),t=[{t:0,r:220,g:38,b:38},{t:.25,r:249,g:115,b:22},{t:.5,r:234,g:179,b:8},{t:.75,r:132,g:204,b:22},{t:1,r:34,g:197,b:94}];let i=0;for(;i<t.length-2&&e>t[i+1].t;)i+=1;const r=t[i],s=t[i+1],o=(e-r.t)/Math.max(1e-6,s.t-r.t);return{r:Math.round(r.r+(s.r-r.r)*o),g:Math.round(r.g+(s.g-r.g)*o),b:Math.round(r.b+(s.b-r.b)*o)}}function _v(n){const e=Ep(n);return e.r<<16|e.g<<8|e.b}function Mv(n){const e=Ep(n);return`rgb(${e.r} ${e.g} ${e.b})`}function yv(n,e,t,i){return Math.max(1,Math.round(i*wp(jo(n,e,t))))}function Sv(n,e){if(!e)return[];const t=[];return lv.has(n)&&Qu(e)&&(t.push("HIGH GROUND +20% RNG"),t.push("HIGH GROUND +15% DMG")),n==="extractor"&&e.resource&&t.push("RESOURCE VEIN"),t}function bv(n,e){return e.landmark==="relic"?(n.iron+=28,n.crystal+=6,e.landmark="none","Relay relic salvaged · +28 Fe · +6 ◆"):e.landmark==="capacitor"?(n.relicBonusW+=40,e.landmark="none","Ancient capacitor online · +40 W HQ bus"):null}const wv={hq:Ev("Command Core","HQ bus",0,0,1,1,0,99,0),pulse:{t1:Wt("Pulse Autocannon","Single-barrel rapid kinetic",40,80),t2:Wt("Twin-Link Shredder","Twin barrels + Armor Shred",70,150),t3a:Wt("Gatling Ricochet","Rotary burst that bounces to a second enemy",110,220),t3b:Wt("Heavy Gauss Repeater","Burst slugs punch through a line",130,250)},tesla:{t1:Wt("Arc Tesla Coil","Single arc",90,210),t2:Wt("Forked Arc","Chains +2 targets and micro-stuns",150,280),t3a:Wt("Storm Spire","Leaves an electrified ground zone",200,360),t3b:Wt("Siphon Coil","Slowing arcs boost nearby special charge",190,340)},railgun:{t1:Wt("Hyper Railgun","Long-range sniper shot",160,390),t2:Wt("Penetrator Rail","Pierces every enemy on the beam line",240,500),t3a:Wt("Singularity Rail","Pulls nearby enemies toward the impact line",320,600),t3b:Wt("Thermal Lance","Ignites pierced targets with plasma trails",340,640)},mortar:{t1:Wt("Plasma Mortar","Splash shell",80,180),t2:Wt("Cluster Shell","Splits into 3 bomblets on impact",130,250),t3a:Wt("Napalm Crater","Burning plasma puddle deals DoT",180,320),t3b:Wt("Concussion Siege","Shockwave knockback and slow",190,330)},cryo:{t1:Wt("Cryo Stasis Emitter","Chilling pulse",70,140),t2:Wt("Frost Nova","Periodic freeze ring chills the field",115,200),t3a:Wt("Shatter Field","Frozen kills explode into ice shards",155,250),t3b:Wt("Permafrost Beam","Locks the fastest target near a halt",160,260)},prism:{t1:Wt("Prism Beam Laser","Steady beam",110,310),t2:Wt("Ramp-Up Focus","Beam thickens and heats while locked",170,400),t3a:Wt("Split Prism","Three simultaneous beams",230,480),t3b:Wt("Solar Disintegrator","Melts armor and detonates on kill",240,500)},solarArray:ca("Solar Array","Fixed panels","Auto-tracking panels + brownout buffer","Biome boost + neighbor efficiency aura"),fusion:ca("Fusion Reactor","Geothermal core","Containment boost + brownout buffer","Biome boost + neighbor efficiency aura"),windTurbine:ca("Wind Turbine","Single rotor","Dual rotors + brownout buffer","Biome boost + neighbor efficiency aura"),waterMill:ca("Water Mill","Single wheel","Hydro-turbine overdrive + buffer","Biome boost + neighbor efficiency aura"),extractor:{t1:Ri("Ore Extractor","Single bore",40,1,3),t2:Ri("Dual-Bore Drill","Bonus rare/charged ore pulses",75,1.25,3),t3a:Ri("Refinery Head","Refined packets worth more down the pipe",120,1.45,3)},pylon:{t1:Ri("Relay Pylon","Links the local grid",5,1,4,0,0),t2:Ri("Long-Span Relay","Longer range and more simultaneous links",14,1,6,0,.35),t3a:Ri("Active Router","Active power routing and surge shield",26,1,8,0,.7)},capacitor:{t1:Ri("Capacitor Bank","Stores surplus joules",0,1,3,1800),t2:Ri("Discharge Bank","Faster discharge and a larger buffer",10,1,4,2600),t3a:Ri("Surge Shield Bank","Surge-shields the local grid",18,1,5,3400)}};function Wt(n,e,t,i){return{name:n,behavior:e,drawW:t,fireDrawW:i,genMult:1,extractMult:1,rangeBonus:0,linkCap:3,storeJ:0}}function Ri(n,e,t,i,r,s=0,o=0){return{name:n,behavior:e,drawW:t,fireDrawW:0,genMult:1,extractMult:i,rangeBonus:o,linkCap:r,storeJ:s}}function ca(n,e,t,i){return{t1:{name:n,behavior:e,drawW:0,fireDrawW:0,genMult:1,extractMult:1,rangeBonus:0,linkCap:4,storeJ:0},t2:{name:`${n} Mk II`,behavior:t,drawW:0,fireDrawW:0,genMult:1.35,extractMult:1,rangeBonus:0,linkCap:4,storeJ:500},t3a:{name:`${n} Mk III`,behavior:i,drawW:0,fireDrawW:0,genMult:1.75,extractMult:1,rangeBonus:0,linkCap:5,storeJ:900}}}function Ev(n,e,t,i,r,s,o,a,l){const c={name:n,behavior:e,drawW:t,fireDrawW:i,genMult:r,extractMult:s,rangeBonus:o,linkCap:a,storeJ:l};return{t1:c,t2:c,t3a:c}}function Tp(n){return n==="pulse"||n==="tesla"||n==="railgun"||n==="mortar"||n==="cryo"||n==="prism"}function $t(n){const e=wv[n.kind];return n.tier<=0?e.t1:n.tier===1?e.t2:n.branch==="b"&&e.t3b?e.t3b:e.t3a}function Ap(n,e){if(n.kind==="hq"||n.tier>=2)return null;if(n.tier<=0)return $t({kind:n.kind,tier:1,branch:null});if(Tp(n.kind)){const t=e??n.branch;return t?$t({kind:n.kind,tier:2,branch:t}):null}return $t({kind:n.kind,tier:2,branch:"a"})}function Rp(n){const e=$t(n);return e.drawW+e.fireDrawW}function Ha(n,e){const t=Ap(n,e);if(!t)return 0;const i=$t(n);return t.drawW+t.fireDrawW-(i.drawW+i.fireDrawW)}function bo(n){return n===0?"0W":`${n>0?"+":""}${n}W`}function Tv(n,e){if(n.tier>=2)return"Max tier";if(n.tier===1&&Tp(n.kind)&&!e&&!n.branch){const r=$t({kind:n.kind,tier:2,branch:"a"}),s=$t({kind:n.kind,tier:2,branch:"b"});return`Specialize · ${r.name} / ${s.name}`}const t=Ap(n,e);if(!t)return"Max tier";const i=Ha(n,e);return i===0&&t.drawW+t.fireDrawW===0?`${t.name} · ${t.behavior}`:`${bo(i)} · ${t.behavior}`}function mf(n,e){const t=$t({kind:n.kind,tier:2,branch:e}),i=$t(n),r=t.drawW+t.fireDrawW-(i.drawW+i.fireDrawW);return`${bo(r)} · ${t.behavior}`}function Vs(n){return Math.max(0,Math.min(1,n))}function _c(n){return $t(n).storeJ}const gf=.6,Ol=2,Av=.08,Cp=10,Rv=1,vf=220,Cv=500;function Yn(n,e,t){return{id:n,name:e,blurb:t}}const Iv={hq:{kind:"hq",name:"Headquarters",short:"HQ",blurb:"Command core. Surplus Watts during waves charge the next Base Tier.",costIron:0,costCrystal:0,maxHp:po,genW:op,drawW:0,fireDrawW:0,wireRange:Nn,pipeRange:Is,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:null,affinityMult:1,branches:null},waterMill:{kind:"waterMill",name:"Water Mill",short:"Mill",blurb:"River wheel. Output follows current, drop, and channel width.",costIron:28,costCrystal:0,maxHp:70,genW:180,drawW:0,fireDrawW:0,wireRange:Nn,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"stream",affinityMult:2.5,branches:null},windTurbine:{kind:"windTurbine",name:"Wind Turbine",short:"Wind",blurb:"Air turbine. Output follows exposure and channeled wind.",costIron:32,costCrystal:0,maxHp:65,genW:vf,drawW:0,fireDrawW:0,wireRange:Nn,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"highland",affinityMult:Cv/vf,branches:null},solarArray:{kind:"solarArray",name:"Solar Array",short:"Solar",blurb:"Panel field. Output follows open sky and shade.",costIron:36,costCrystal:4,maxHp:60,genW:250,drawW:0,fireDrawW:0,wireRange:Nn,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"desert",affinityMult:2.6,branches:null},fusion:{kind:"fusion",name:"Fusion Reactor",short:"Fusion",blurb:"Heat plant. Output follows vents, cooling water, and crystal veins.",costIron:52,costCrystal:10,maxHp:88,genW:420,drawW:0,fireDrawW:0,wireRange:Nn,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"highland",affinityMult:780/420,branches:null},pylon:{kind:"pylon",name:"Relay Pylon",short:"Pylon",blurb:"Extends wire range. Draws 5 W to stay live.",costIron:14,costCrystal:0,maxHp:40,genW:0,drawW:5,fireDrawW:0,wireRange:ap,pipeRange:3.4,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},capacitor:{kind:"capacitor",name:"Capacitor",short:"Cap",blurb:"Stores surplus joules to ride out a brownout.",costIron:24,costCrystal:3,maxHp:55,genW:0,drawW:0,fireDrawW:0,wireRange:Nn,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!1,affinity:null,affinityMult:1,branches:null},extractor:{kind:"extractor",name:"Extractor",short:"Mine",blurb:"Mines iron, crystal, or rare. Draws 40 W. Needs a resource hex.",costIron:26,costCrystal:0,maxHp:50,genW:0,drawW:40,fireDrawW:0,wireRange:Nn,pipeRange:Is,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},pulse:{kind:"pulse",name:"Pulse Autocannon",short:"Pulse",blurb:"Single-barrel rapid kinetic. 40 W idle, 120 W while firing.",costIron:20,costCrystal:0,maxHp:70,genW:0,drawW:40,fireDrawW:80,wireRange:Nn,pipeRange:0,attackRange:2.6,fireInterval:.45,damage:9,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Yn("a","Gatling Ricochet","Spinning rotary that bounces rounds to a second nearby enemy."),Yn("b","Heavy Gauss Repeater","Burst-fire piercing slugs punch through enemies in a line.")]},tesla:{kind:"tesla",name:"Arc Tesla Coil",short:"Tesla",blurb:"Single arc. 90 W idle, 300 W while firing.",costIron:34,costCrystal:3,maxHp:80,genW:0,drawW:90,fireDrawW:210,wireRange:Nn,pipeRange:0,attackRange:2.3,fireInterval:.7,damage:7,splash:0,chain:1,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Yn("a","Storm Spire","Leaves an electrified ground zone where the arc hits."),Yn("b","Siphon Coil","Chaining arcs slow enemies and boost nearby special charge.")]},railgun:{kind:"railgun",name:"Hyper Railgun",short:"Rail",blurb:"Long-range lance. 160 W idle, 550 W while firing.",costIron:48,costCrystal:8,maxHp:90,genW:0,drawW:160,fireDrawW:390,wireRange:Nn,pipeRange:0,attackRange:4.2,fireInterval:1.15,damage:28,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Yn("a","Singularity Rail","Pulls nearby enemies slightly inward toward the impact line."),Yn("b","Thermal Lance","Ignites pierced targets with burning plasma trails.")]},mortar:{kind:"mortar",name:"Plasma Mortar",short:"Mortar",blurb:"Splash shells. 80 W idle, 260 W while firing.",costIron:40,costCrystal:5,maxHp:75,genW:0,drawW:80,fireDrawW:180,wireRange:Nn,pipeRange:0,attackRange:3.4,fireInterval:1.35,damage:16,splash:1.15,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Yn("a","Napalm Crater","Leaves a burning plasma puddle that deals damage over time."),Yn("b","Concussion Siege","Massive shockwave knockback plus a lingering slow.")]},cryo:{kind:"cryo",name:"Cryo Stasis Emitter",short:"Cryo",blurb:"Chilling pulse, modest damage. 70 W idle, 210 W while firing.",costIron:36,costCrystal:4,maxHp:72,genW:0,drawW:70,fireDrawW:140,wireRange:Nn,pipeRange:0,attackRange:2.8,fireInterval:.9,damage:5,splash:1.45,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Yn("a","Shatter Field","Frozen enemies take bonus shatter damage and explode on death."),Yn("b","Permafrost Beam","Locks the fastest or strongest target into a near-halt.")]},prism:{kind:"prism",name:"Prism Beam Laser",short:"Prism",blurb:"Steady beam, strong vs armor. 110 W idle, 420 W while firing.",costIron:46,costCrystal:7,maxHp:78,genW:0,drawW:110,fireDrawW:310,wireRange:Nn,pipeRange:0,attackRange:3.2,fireInterval:.22,damage:6,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Yn("a","Split Prism","Refracts into 3 simultaneous beams hitting multiple targets."),Yn("b","Solar Disintegrator","Melts armor to zero and causes targets to detonate on kill.")]}},Pv={hq:{},waterMill:{},windTurbine:{},solarArray:{},fusion:{},pylon:{},capacitor:{},extractor:{},pulse:{a:{damage:1.18,range:1},b:{damage:1.22,range:1.08}},tesla:{a:{damage:.92,range:1.12},b:{damage:1.25,range:1}},railgun:{a:{damage:1.12,range:1.18},b:{damage:1.35,range:1}},mortar:{a:{damage:1.15,range:1.05},b:{damage:1.08,range:1.1}},cryo:{a:{damage:1.28,range:1},b:{damage:.9,range:1.22}},prism:{a:{damage:.88,range:1.1},b:{damage:1.3,range:1}}};function lt(n){return Iv[n]}function Mc(n){return n<0?0:n>Ol?Ol:Math.floor(n)}function Ip(n){return n.branch?Pv[n.kind][n.branch]??{damage:1,range:1}:{damage:1,range:1}}function ea(n,e,t){const i=lt(n.kind);if(!i.isGenerator)return 0;if(n.kind==="hq")return _p(n.tier+1);const r=$t(n),s=t?jo(t,n.kind,e):.5,o=wp(s);let a=i.genW*o*r.genMult;return n.tier>=2&&o>1&&(a*=1.18),Math.round(a)}function Ds(n){const e=$t(n);return lt(n.kind).isTurret&&n.firing?e.drawW+e.fireDrawW:e.drawW}function Lv(n,e,t){if(t.structureId)return!0;for(const i of n.structures.values())if(i.q===e.q&&i.r===e.r)return!0;return!1}function Dv(n){return n.impassable||n.biome==="ridge"}function Ur(n,e,t){if(e==="hq")return"HQ cannot be placed";if(!vc(n,e))return"Tech locked";if(!On(t,n.radius))return"Off the map";const i=Gs(n.tiles,t);if(!i)return"Off the map";if(!i.claimed)return"Hex is unclaimed";if(Dv(i))return"Hex is impassable";if(Lv(n,t,i))return"Hex is occupied";if(e==="extractor"&&!i.resource)return"Extractor needs a resource hex";if(e==="waterMill"&&i.biome!=="stream")return"Water Mill needs a river hex";const r=lt(e);return n.iron<r.costIron?"Not enough iron":n.crystal<r.costCrystal?"Not enough crystal":null}function nd(n){if(n.kind==="hq")return null;const e=n.tier+1;if(e>Ol)return null;const t=Ul[e];if(t===void 0)return null;if(e===1){const i=cp[1];return{iron:t,crystal:i}}return{iron:t,crystal:Cp,rare:Rv}}function Nv(n){const e=lt(n.kind);let t=e.costIron,i=e.costCrystal;const r=Mc(n.tier);return r>=1&&(t+=Ul[1],i+=cp[1]),r>=2&&(t+=Ul[2],i+=Cp),{iron:t,crystal:i}}function id(n){if(n.kind==="hq")return{iron:0,crystal:0};const e=Nv(n);return{iron:Math.round(e.iron*gf),crystal:Math.round(e.crystal*gf)}}function Pp(n,e){return e?.tiles.get(`${n.q},${n.r}`)}function Lp(n,e){const t=lt(n.kind);if(!t.isTurret)return 0;const i=1+Av*Mc(n.tier);return t.attackRange*i*Ip(n).range*dv(Pp(n,e))}function Dp(n,e){const t=lt(n.kind);if(!t.isTurret)return 0;const i=Nl[Mc(n.tier)]??1;return t.damage*i*Ip(n).damage*fv(Pp(n,e))}function Np(n){return lt(n).branches}function Bl(n){return lt(n.kind).isTurret&&Mc(n.tier)===1}const Uv=.15,Fv=.08,Up=1.5,kv=.42,Ov=.55,Bv=.9,zv=Math.max(0,ap-Nn),Fp="hq";function kp(n){return qs(n.wireTier)}function qs(n){return n===2||n===3?n:1}function Hr(n){return An[qs(n)]}function Hv(n){return lt(n)??null}function Wv(n,e){const t=n.tiles.get(de(e.q,e.r));return t||{q:e.q,r:e.r,biome:e.kind==="hq"?"hq":"plains",resource:null,claimed:!0,portal:!1,structureId:e.id,elevation:0,impassable:!1,visible:!0,explored:!0,landmark:"none"}}function Xs(n){return n.kind==="hq"||n.id===Fp?!0:!!Hv(n.kind)?.isGenerator}function Gv(n,e){if(!Xs(e))return 0;let t=0;try{t=ea(e,Wv(n,e),n)}catch{t=0}return Number.isFinite(t)||(t=0),e.kind==="hq"||e.id===Fp?Math.max(t+(n.relicBonusW||0),1):(e.tier>=2&&(t*=1+Vv(n,e)),Math.max(0,t))}function Vv(n,e){let t=0;for(const i of Ct({q:e.q,r:e.r})){const r=n.tiles.get(de(i.q,i.r));if(!r?.structureId)continue;const s=n.structures.get(r.structureId);s&&(s.tier<2||(lt(s.kind).isGenerator||s.kind==="pylon")&&(t+=.06))}return Math.min(.24,t)}function Op(n){try{const e=Ds(n),t=(n.empT??0)>0?28:0;return(Number.isFinite(e)?Math.max(0,e):0)+t}catch{return 0}}function wo(n){const e=_c(n);return e>0?e:n.kind==="capacitor"?qu:0}function xf(n,e){let t=0;for(const i of n.wires)(i.a===e||i.b===e)&&(t+=1);return t}function qv(n,e,t){for(const i of n.wires)if(i.a===e&&i.b===t||i.a===t&&i.b===e)return!0;return!1}function _f(n,e){const t=n.structures.get(e);return!t||t.kind!=="pylon"?0:zv+$t(t).rangeBonus}function Bp(n,e,t,i){return Hr(i).range+Math.max(_f(n,e),_f(n,t))}function rd(n,e,t){const i=n.structures.get(e),r=n.structures.get(t);return!i||!r?Number.POSITIVE_INFINITY:we({q:i.q,r:i.r},{q:r.q,r:r.r})}function sd(n,e){const t=Number.isFinite(n.iron)?n.iron:0,i=Number.isFinite(n.crystal)?n.crystal:0;return t<e.costIron?"Not enough iron":i<e.costCrystal?"Not enough crystal":null}function zp(n,e,t,i){if(e===t)return"Same node";const r=n.structures.get(e),s=n.structures.get(t);return!r||!s?"Missing structure":qv(n,e,t)?"Already wired":rd(n,e,t)>Bp(n,e,t,i)+1e-6?"Out of range":xf(n,e)>=$t(r).linkCap||xf(n,t)>=$t(s).linkCap?"Link capacity full":null}function Xv(n,e,t,i,r,s){const o=r-t,a=s-i,l=o*o+a*a;if(l<=1e-8)return ut(n,e,t,i);const c=Lr(((n-t)*o+(e-i)*a)/l,0,1);return ut(n,e,t+c*o,i+c*a)}function od(n){const e=qs(n.tier),t=Hr(e);n.tier=e,n.capacityW=t.capacityW,(!Number.isFinite(n.flowW)||n.flowW<0)&&(n.flowW=0),(!Number.isFinite(n.load)||n.load<0)&&(n.load=0),n.overloaded=!!n.overloaded,n.id||(n.id=$n("wire"))}function $v(n,e){const t=rd(n,e.a,e.b);return Number.isFinite(t)?Math.max(0,t):0}function Yv(n,e){if(qs(e.tier)!==1)return!1;const t=n.structures.get(e.a),i=n.structures.get(e.b);if(!t||!i)return!1;const r=tt(t.q,t.r),s=tt(i.q,i.r);for(const o of n.enemies){if(o.kind!=="leech"&&o.kind!=="boss"||(o.empT??0)<=0&&o.kind!=="leech")continue;const a=Math.hypot(o.x-r.x,o.y-r.y),l=Math.hypot(o.x-s.x,o.y-s.y);if(a<92||l<92)return!0}return!1}function Hp(n,e){const t=Hr(qs(e.tier)),i=$v(n,e)*t.lossPerHex,r=Yv(n,e)?.16:0;return Lr(i+r,0,Bv)}function Kv(n){return Math.max(1e-6,1-n)}function Jv(n){const e=new Map;for(const t of n.structures.keys())e.set(t,[]);for(const t of n.wires)!n.structures.has(t.a)||!n.structures.has(t.b)||(e.get(t.a).push(t.b),e.get(t.b).push(t.a));return e}function Zv(n,e){const t=new Set(e),i=new Map;for(const r of e)i.set(r,[]);for(const r of n.wires)!t.has(r.a)||!t.has(r.b)||!n.structures.has(r.a)||!n.structures.has(r.b)||(i.get(r.a).push({wire:r,other:r.b}),i.get(r.b).push({wire:r,other:r.a}));return i}function Qv(n,e){const t=new Set,i=[];for(const r of n.structures.keys()){if(t.has(r))continue;const s=[],o=[r];t.add(r);let a=0;for(;a<o.length;){const l=o[a];a+=1,s.push(l);const c=e.get(l);if(c)for(const u of c)t.has(u)||(t.add(u),o.push(u))}i.push(s)}return i}function jv(n,e,t){const i=new Map,r=[];for(const o of e){const a=n.structures.get(o);!a||!Xs(a)||(i.set(o,0),r.push(o))}let s=0;for(;s<r.length;){const o=r[s];s+=1;const a=i.get(o)??0,l=t.get(o);if(l)for(const c of l)i.has(c)||(i.set(c,a+1),r.push(c))}return i}function e1(n,e,t){if(n.length===0||e<=0||t<=0)return;let i=e;const r=n.filter(o=>o.storedJ<wo(o));if(r.length===0)return;const s=i/r.length;for(const o of r){const a=wo(o),l=(a-o.storedJ)/t,c=Math.min(s,l,i);c<=0||(o.storedJ=Math.min(a,o.storedJ+c*t),i-=c)}if(!(i<=1e-6))for(const o of r){if(i<=1e-6)break;const a=wo(o);if(o.storedJ>=a)continue;const l=(a-o.storedJ)/t,c=Math.min(l,i);o.storedJ=Math.min(a,o.storedJ+c*t),i-=c}}function t1(n,e,t){if(n.length===0||e<=0||t<=0)return 0;let i=e,r=0;const s=n.filter(a=>a.storedJ>0);if(s.length===0)return 0;const o=i/s.length;for(const a of s){const l=a.storedJ/t,c=Math.min(o,l,i);c<=0||(a.storedJ=Math.max(0,a.storedJ-c*t),i-=c,r+=c)}if(i<=1e-6)return r;for(const a of s){if(i<=1e-6)break;if(a.storedJ<=0)continue;const l=a.storedJ/t,c=Math.min(l,i);a.storedJ=Math.max(0,a.storedJ-c*t),i-=c,r+=c}return r}function Mf(n,e){for(const t of e.ids){const i=n.structures.get(t);if(i){if(i.netSupplyW=e.supplyW,i.netDemandW=e.demandW,i.powerFill==null&&(i.powerFill=0),i.specialCharge==null&&(i.specialCharge=0),i.specialReadyT==null&&(i.specialReadyT=0),i.overdriveT==null&&(i.overdriveT=0),Xs(i)){i.powered=!0,i.powerRatio=1;continue}if(!e.powered){i.powered=!1,i.powerRatio=0;continue}i.powered=!0,i.powerRatio=(i.empT??0)>0?e.powerRatio*.48:e.powerRatio}}}function n1(n,e){const t=e<=0?0:Math.min(1,e*2.6);for(const i of n.structures.values()){i.powerFill==null&&(i.powerFill=0);let r=0;if(Xs(i))r=1;else if(i.kind==="capacitor"){const s=wo(i);r=s>0?Math.max(0,Math.min(1,i.storedJ/s)):0,!i.powered&&i.storedJ<=0&&(r=0)}else r=i.powered?Math.max(0,Math.min(1,i.powerRatio)):0;if(e<=0){i.powerFill<=0&&r>0?i.powerFill=Math.min(r,.08):r<=0&&(i.powerFill=0);continue}i.powerFill+=(r-i.powerFill)*t,Math.abs(r-i.powerFill)<.004&&(i.powerFill=r)}}function i1(n){return n>=.85?3:n>=.35?2:1}function yf(n,e){return e*(kv+Lr(n,0,Up)*Ov)}function r1(n){if(n.speed>=0){for(;n.t>=1;)n.t-=1;for(;n.t<0;)n.t+=1}else{for(;n.t<=0;)n.t+=1;for(;n.t>1;)n.t-=1}}function s1(n,e,t){const i=new Map;for(const a of t)for(const l of a.ids)i.set(l,a);const r=new Map;for(const a of n.wires)r.set(a.id,a);const s=[],o=new Map;for(const a of n.pulses){const l=r.get(a.wireId);if(!l)continue;const c=i.get(l.a);!c||!c.powered||(a.t+=e*a.speed,r1(a),s.push(a),o.set(a.wireId,(o.get(a.wireId)??0)+1))}for(const a of n.wires){const l=i.get(a.a);if(!l?.powered)continue;const c=l.hop.get(a.a),u=l.hop.get(a.b);let d=1;c!==void 0&&u!==void 0?d=c<=u?1:-1:u!==void 0&&c===void 0&&(d=-1);const f=i1(a.load);let h=o.get(a.id)??0;for(;h>f;)for(let p=s.length-1;p>=0;p--)if(s[p].wireId===a.id){s.splice(p,1),h-=1;break}for(;h<f;){const p=yf(a.load,d);s.push({wireId:a.id,t:h/f,speed:p}),h+=1}for(const p of s){if(p.wireId!==a.id)continue;const x=Math.abs(yf(a.load,1));p.speed=d*x}o.set(a.id,h)}n.pulses=s.filter(a=>{const l=r.get(a.wireId);return l?!!i.get(l.a)?.powered:!1})}function Sf(n,e,t,i,r){if(e.has(n))return[n];const s=new Map,o=new Set([n]),a=[n];let l=0,c=null;for(;l<a.length;){const f=a[l];if(l+=1,e.has(f)&&f!==n){c=f;break}const h=t.get(f);if(h){for(const p of h)if(!o.has(p.other)){if(r){const x=Number.isFinite(p.wire.capacityW)?p.wire.capacityW:0;if(p.wire.flowW+i>x+1e-6)continue}o.add(p.other),s.set(p.other,{prev:f,wire:p.wire}),a.push(p.other)}}}if(!c)return null;const u=[c];let d=c;for(;d!==n;){const f=s.get(d);if(!f)return null;d=f.prev,u.push(d)}return u.reverse(),u}function o1(n,e,t){const i=n.get(e);if(!i)return null;for(const r of i)if(r.other===t)return r.wire;return null}function a1(n,e,t,i){if(e.length<2||t<=0)return;let r=t;for(let s=0;s<e.length-1;s++){const o=e[s],a=e[s+1],l=o1(i,o,a);if(!l)return;const c=r/Kv(Hp(n,l));l.flowW+=c,r=c}}function c1(n,e,t){const i=new Set,r=[];for(const s of e){const o=n.structures.get(s);if(!o)continue;Xs(o)&&i.add(s);const a=Op(o);a>0&&r.push({id:s,demandW:a})}if(i.size!==0){r.sort((s,o)=>o.demandW-s.demandW);for(const s of r){if(i.has(s.id))continue;const o=Sf(s.id,i,t,s.demandW,!0)??Sf(s.id,i,t,s.demandW,!1);o&&a1(n,o,s.demandW,t)}}}function l1(n,e){const t=new Set(e);let i=0;for(const r of n.wires)!t.has(r.a)||!t.has(r.b)||(i+=Math.max(0,r.flowW)*Hp(n,r));return i}function bf(n,e){const t=new Set(e);let i=!1,r=1;for(const s of n.wires){if(!t.has(s.a)||!t.has(s.b))continue;const o=s.capacityW>0?s.capacityW:Hr(qs(s.tier)).capacityW;s.capacityW=o,s.flowW=Math.max(0,Number.isFinite(s.flowW)?s.flowW:0),s.load=o>0?s.flowW/o:s.flowW>0?Up:0,s.overloaded=s.flowW>o+1e-6,s.overloaded&&(i=!0,r=Math.min(r,o/Math.max(s.flowW,1e-6)))}return{overload:i,throttle:r}}function u1(n,e,t,i){const r=jv(n,e,t);let s=0,o=0,a=!1;const l=[],c=Zv(n,e);for(const v of e){const S=n.structures.get(v);if(S){if(Xs(S)&&(a=!0,s+=Gv(n,S)),S.kind==="capacitor"||_c(S)>0){const D=wo(S);S.storedJ=Lr(Number.isFinite(S.storedJ)?S.storedJ:0,0,D),l.push(S)}o+=Op(S)}}for(const v of e){const S=c.get(v);if(S)for(const D of S)D.wire.flowW=0}let u=s,d=0,f=!1,h=!1,p=!1,x=0;if(!a){bf(n,e);const v={ids:e,supplyW:0,demandW:o,lineLossW:0,brownout:!1,overload:!1,powered:!1,powerRatio:0,hasGenerator:!1,hop:r};return Mf(n,v),v}c1(n,e,c);let m=l1(n,e);e.some(v=>{const S=n.structures.get(v);return!!(S&&S.kind==="pylon"&&S.tier>=2)})&&(m*=.72);const _=o+m,M=e.some(v=>{const S=n.structures.get(v);return!!(S&&S.tier>=2&&(S.kind==="pylon"||S.kind==="capacitor"))})?.38:Uv;if(_<=u)e1(l,u-_,i),d=m,u=Math.max(0,u-d),p=!0,x=1;else{const v=_-u;if(u+=t1(l,v,i),p=!0,_<=u)d=m,u=Math.max(0,u-d),x=1;else{const S=_>1e-6?u/_:0;d=m*S;const D=Math.max(0,u-d);u=D,f=o>D+1e-6,x=o>1e-6?Math.max(M,D/o):1}}const A=bf(n,e);A.overload&&(h=!0,x=Math.max(Fv,x*A.throttle)),o>u+1e-6&&(f=!0);const R={ids:e,supplyW:u,demandW:o,lineLossW:d,brownout:f,overload:h,powered:p,powerRatio:x,hasGenerator:a,hop:r};return Mf(n,R),R}function ad(n,e,t){const i=kp(n),r=zp(n,e,t,i);return r||sd(n,Hr(i))}function Wp(n,e,t){if(ad(n,e,t)!==null)return!1;const i=Hr(kp(n));return sd(n,i)!==null?!1:(n.iron-=i.costIron,n.crystal-=i.costCrystal,n.wires.push({id:$n("wire"),a:e,b:t,load:0,tier:i.tier,capacityW:i.capacityW,flowW:0,overloaded:!1}),!0)}function d1(n,e){const t=n.wires.find(a=>a.id===e);if(!t)return"Missing wire";if(od(t),t.tier>=3)return"Already max tier";const i=t.tier+1;if(n.hqTier<i)return"Tech locked";const r=Hr(i);if(!n.structures.has(t.a)||!n.structures.has(t.b))return"Missing structure";if(rd(n,t.a,t.b)>Bp(n,t.a,t.b,i)+1e-6)return"Out of range";const o=sd(n,r);return o||(n.iron-=r.costIron,n.crystal-=r.costCrystal,t.tier=i,t.capacityW=r.capacityW,t.overloaded=t.flowW>t.capacityW+1e-6,t.load=t.capacityW>0?t.flowW/t.capacityW:0,null)}function f1(n){let e=0,t=0;for(const i of[1,2,3]){if(i>n.tier)break;e+=An[i].costIron,t+=An[i].costCrystal}return{iron:e,crystal:t}}function cd(n,e){const t=n.wires.findIndex(i=>i.id===e);t<0||(n.wires.splice(t,1),n.pulses=n.pulses.filter(i=>i.wireId!==e))}function h1(n,e){const t=n.wires.find(r=>r.id===e);if(!t)return null;const i=f1(t);return cd(n,e),n.iron+=i.iron,n.crystal+=i.crystal,i}function p1(n,e,t,i){const r=n.wires.find(c=>c.id===e);if(!r)return!1;od(r);const s=t==="a"?r.b:r.a,o=t==="a"?r.a:r.b;if(i===s)return!1;if(i===o)return!0;if(!n.structures.has(i))return!1;const a=n.wires.findIndex(c=>c.id===e);return a<0?!1:(n.wires.splice(a,1),zp(n,s,i,r.tier)!==null?(n.wires.splice(a,0,r),!1):(t==="a"?r.a=i:r.b=i,n.wires.splice(a,0,r),!0))}function zl(n,e,t,i){let r=null;for(const s of n.wires){const o=n.structures.get(s.a),a=n.structures.get(s.b);if(!o||!a)continue;const l=tt(o.q,o.r),c=tt(a.q,a.r),u=Xv(e,t,l.x,l.y,c.x,c.y);if(u>i||r&&u>=r.d)continue;const d=ut(e,t,l.x,l.y),f=ut(e,t,c.x,c.y);r={wireId:s.id,end:d<=f?"a":"b",d:u}}return r?{wireId:r.wireId,end:r.end,dist:r.d}:null}function Ln(n,e){const t=Number.isFinite(e)?Math.max(0,e):0;Array.isArray(n.wires)||(n.wires=[]),Array.isArray(n.pulses)||(n.pulses=[]);for(const d of n.wires)od(d),d.flowW=0,d.load=0,d.overloaded=!1;const i=Jv(n),r=Qv(n,i),s=[];let o=0,a=0,l=0,c=!1,u=!1;for(const d of r){const f=u1(n,d,i,t);s.push(f),o+=f.supplyW,a+=f.demandW,l+=f.lineLossW,f.brownout&&(c=!0),f.overload&&(u=!0)}s1(n,t,s),n1(n,t),n.grid={supplyW:o,demandW:a,brownout:c,overload:u,networks:s.length,lineLossW:l}}const Gp=36;function m1(n){return n==="boss"?{size:"shower",amounts:[10,8,8,8,7,7]}:n==="brute"?{size:"core",amounts:[16]}:n==="shield"?{size:"core",amounts:[12]}:n==="splitter"?{size:"core",amounts:[8]}:n==="leech"?{size:"scrap",amounts:[5]}:n==="flanker"?{size:"scrap",amounts:[4]}:n==="shard"?{size:"scrap",amounts:[2]}:{size:"scrap",amounts:[3]}}function wf(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=36+Math.random()*70;n.particles.push({x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.28+Math.random()*.22,maxLife:.5,size:1.4+Math.random()*1.8,color:i,kind:"spark"})}}function g1(n,e){Array.isArray(n.drops)||(n.drops=[]);const t=m1(e.kind),i=Xu(e.x,e.y),r=tt(i.q,i.r);t.amounts.forEach((s,o)=>{const a=t.amounts.length>1?11:0,l=o/Math.max(1,t.amounts.length)*Math.PI*2+.4,c={id:$n("fe"),q:i.q,r:i.r,x:r.x+Math.cos(l)*a,y:r.y+Math.sin(l)*a,amount:s,size:t.size,age:0};n.drops.push(c)})}function v1(n,e){Array.isArray(n.drops)||(n.drops=[]);for(const t of n.drops)t.age+=e}function Hl(n,e,t,i=Gp){if(!Array.isArray(n.drops)||n.drops.length===0)return null;let r=null,s=i;for(const o of n.drops){const a=Math.hypot(o.x-e,o.y-t);a<=s&&(s=a,r=o)}return r}function Vp(n,e,t){return Array.isArray(n.drops)?n.drops.find(i=>i.q===e&&i.r===t)??null:null}function x1(n,e){const t=n.drops.findIndex(i=>i.id===e.id);t<0||(n.drops.splice(t,1),n.iron+=e.amount,n.floats.push({x:e.x,y:e.y-8,text:`+${e.amount} Fe`,life:1.25,color:"#ffe7a8",icon:"iron"}),wf(n,e.x,e.y,"#f6d48a",e.size==="shower"?14:e.size==="core"?10:7),wf(n,e.x,e.y,"#f8fafc",4),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("pickup"))}function _1(n,e,t){const i=tt(e.q,e.r),r=(t?Hl(n,t.x,t.y,Gp):null)??Hl(n,i.x,i.y,22)??Vp(n,e.q,e.r);return r?(x1(n,r),!0):!1}const yc={tesla:"EMP Chain Nova",railgun:"Orbital Hyper-Beam",mortar:"Cluster Barrage",prism:"Solar Flare",pulse:"Bullet Storm",cryo:"Flash Freeze Pulse"};function Sc(n){if(n.kind==="capacitor")return Math.max(_c(n),qu);const e=Rp(n);return e>0?e:Math.max(lt(n.kind).drawW,1)}function ld(n){if(n.kind==="capacitor")return Math.max(0,n.storedJ);const e=Sc(n),t=Ds(n),i=Math.max(t,e*.35);return Math.max(0,(n.powerFill??0)*i)}function bc(n){const e=lt(n.kind);return e.isLoad||n.kind==="capacitor"||e.isTurret}function ud(n,e,t){const i=Math.max(1,ea(e,t,n)),r=Math.max(0,e.netSupplyW||n.grid.supplyW),s=Math.max(0,e.netDemandW||0),o=r>1e-6?i/r:1,a=s*o,l=s>r+1e-6||n.grid.overload,c=a/i*100,u=l?Math.max(c,s/Math.max(1,r)*100):Math.max(0,Math.min(100,c)),d=lt(e.kind);let f=`${Math.round(i)} W output`;return e.kind==="hq"?f=`HQ core · ${Math.round(i)} W`:d.isGenerator?f=`${Math.round(i)} W · ${d.genW} W base`:d.affinity&&(f=`${d.blurb}`),{pct:u,drawnW:a,maxW:i,overload:l,affinity:f}}const Un=Rt*Math.sqrt(3),Wl=260,M1=.14,y1=.16,qi=.05,S1=7.5,wc=1.8,dd=300,qp=420,Xp=148,$p=210,Yp=160,b1=12,w1=11,Ef=13,E1=1.35,T1=E1*Un,A1=.2,R1=.16,C1=.08,I1=.52,Tf=.55,P1=4.4,Af=.98,L1=.7,D1=.52,N1=.94,fd="#3ee8ff",Wa="#9af7ff",Ns="#c084fc",ps="#ffe7a8",Ec="#fb923c",Tc="#ff6a2a",Vn="#7dd3fc",Ho="#f0abfc",U1="#e2e8f0",hd=new Set(["pulse","tesla","railgun","mortar","cryo","prism"]),Eo=[],Ga=[],ec=new Map,pd={pulse:{fireInterval:.45,damage:9,splash:0,chain:0,isTurret:!0},tesla:{fireInterval:.7,damage:7,splash:0,chain:1,isTurret:!0},railgun:{fireInterval:1.15,damage:28,splash:0,chain:0,isTurret:!0},mortar:{fireInterval:1.35,damage:16,splash:1.15,chain:0,isTurret:!0},cryo:{fireInterval:.34,damage:3.2,splash:0,chain:0,isTurret:!0},prism:{fireInterval:.08,damage:5.5,splash:0,chain:0,isTurret:!0}};function Ac(n,e){return Lp(n,e)*Rt*Math.sqrt(3)}function F1(n,e){e<=0||(k1(n,e),ax(n,e),O1(n,e),nx(n,e),dx(n))}function k1(n,e){for(const t of n.structures.values())md(t),t.flash=Math.max(0,t.flash-e),t.flash<=0&&t.kind!=="prism"&&(t.firing=!1),t.recoil=Math.max(0,t.recoil-e*S1),hd.has(t.kind)&&((!t.powered||t.powerRatio<=qi)&&(t.firing=!1,t.charge=Math.max(0,t.charge-e*wc)),t.overdriveT==null&&(t.overdriveT=0),t.specialCharge==null&&(t.specialCharge=0),t.overdriveT>0&&(t.overdriveT=Math.max(0,t.overdriveT-e)),(t.empT??0)>0&&(t.empT=Math.max(0,t.empT-e)));for(const t of n.enemies.slice())t.recoil==null&&(t.recoil=0),t.shred==null&&(t.shred=0),t.burn==null&&(t.burn=0),t.melt==null&&(t.melt=0),t.burn>0&&t.hp>0&&Tn(n,t,4.2*e,"napalm",0)}function md(n){n.recoil==null&&(n.recoil=0),n.charge==null&&(n.charge=0),n.branch===void 0&&(n.branch=null),n.powerFill==null&&(n.powerFill=0),n.specialCharge==null&&(n.specialCharge=0),n.specialReadyT==null&&(n.specialReadyT=0),n.overdriveT==null&&(n.overdriveT=0),n.netSupplyW==null&&(n.netSupplyW=0),n.netDemandW==null&&(n.netDemandW=0)}function O1(n,e){for(const t of n.structures.values()){if(!hd.has(t.kind)||t.hp<=0)continue;if(md(t),!t.powered||t.powerRatio<=qi){t.firing=!1,t.kind==="prism"&&(t.charge=Math.max(0,t.charge-e*wc));continue}const i=tt(t.q,t.r),r=Ac(t,n),s=Jp(n,i.x,i.y,r);if(s&&(t.angle=Math.atan2(s.y-i.y,s.x-i.x)),z1(n,t,i.x,i.y,r,e,s),t.kind==="cryo"){W1(n,t,i.x,i.y,r,e,s);continue}if(t.kind==="prism"){V1(n,t,i.x,i.y,r,e,s);continue}if(t.kind==="railgun"){$1(n,t,i.x,i.y,r,e,s);continue}const o=t.overdriveT>0?3:1;t.cooldown>0&&(t.cooldown-=e*Math.max(qi,t.powerRatio)*o),!(t.cooldown>0||!s)&&(Y1(n,t,s,i.x,i.y),t.cooldown=gd(t)/o,Rc(t),t.overdriveT>0&&yi(n,"pulse",i.x,i.y,s.x,s.y,.12,"#fef08a",s.id))}}function B1(n){return n.powered&&n.powerRatio>=Af&&(n.powerFill??0)>=Af}function z1(n,e,t,i,r,s,o){if(n.phase==="combat"){if(!B1(e)){e.specialCharge=Math.max(0,(e.specialCharge??0)-s*.12);return}if(e.specialCharge=Math.min(1,(e.specialCharge??0)+s/P1),e.specialCharge<1){e.specialReadyT=0;return}e.specialReadyT=(e.specialReadyT??0)+s,!(!o||e.specialReadyT<1.8)&&(Kp(n,e,t,i,r,o),e.specialCharge=0,e.specialReadyT=0)}}function H1(n,e){const t=n.structures.get(e);if(!t||!hd.has(t.kind))return"No turret selected";if(n.phase!=="combat")return"Specials fire during waves";if((t.specialCharge??0)<.995)return"Special still charging";if(md(t),!t.powered||t.powerRatio<=qi)return"Turret unpowered";const i=tt(t.q,t.r),r=Ac(t,n),s=Jp(n,i.x,i.y,r);return s?(Kp(n,t,i.x,i.y,r,s),t.specialCharge=0,t.specialReadyT=0,null):"No target in range"}function Kp(n,e,t,i,r,s){const o=yc[e.kind]??"Overcharge";if(Us(n,t,i-22,o,"#fde68a"),Rc(e,1.35),Array.isArray(n.sfx)||(n.sfx=[]),e.kind==="tesla"){n.sfx.push("emp"),cn(n,t,i,Ns,r*.42),cn(n,t,i,"#f5d0fe",r*.28),un(n,7.4);for(const a of n.enemies.slice())a.hp<=0||ut(t,i,a.x,a.y)>r||(e0(n,t,i,a.x,a.y,a.id),Xt(n,a.x,a.y,Ns,6),Tn(n,a,ki(e,n)*1.55,"tesla",Math.atan2(a.y-i,a.x-t)),a.slow=Math.max(a.slow,1.7));return}if(e.kind==="railgun"){n.sfx.push("hyperbeam");const a=Math.atan2(s.y-i,s.x-t);e.angle=a;const l=r*1.35,c=t+Math.cos(a)*l,u=i+Math.sin(a)*l;Cc(n,t,i,a,"#fff7d6"),yi(n,"rail",t,i,c,u,.28,"#fff4c2",s.id),yi(n,"gauss",t,i,c,u,.24,"#7af0ff",s.id),tc(n,t,i,c,u,"#fff4c2"),un(n,14.5);const d=_d(n,t,i,c,u,28);d.length===0&&d.push(s);for(const f of d)Tn(n,f,ki(e,n)*2.35,"rail",a),Xt(n,f.x,f.y,"#fff4c2",7);return}if(e.kind==="mortar"){n.sfx.push("cluster"),un(n,11.2);const a=Gl(n,t,i,r,3,""),l=a.length>0?a:[s];for(;l.length<3;)l.push(s);for(let c=0;c<3;c++){const u=l[c]??s;jp(n,t,i,u,ki(e,n)*1.15,1.35,!0,!1),cn(n,u.x,u.y,Ec,10)}return}if(e.kind==="prism"){n.sfx.push("flare"),un(n,6.8);const a=Gl(n,t,i,r,3,"");a.length===0&&a.push(s);for(const l of a)yi(n,"prism",t,i,l.x,l.y,.22,"#fdf4ff",l.id),yi(n,"prism",t,i,l.x,l.y,.18,Ho,l.id),tc(n,t,i,l.x,l.y,"#f0abfc"),Tn(n,l,ki(e,n)*2.1,"prism",Math.atan2(l.y-i,l.x-t));cn(n,t,i,"#fdf4ff",16);return}if(e.kind==="cryo"){n.sfx.push("freeze"),un(n,5.6),cn(n,t,i,Vn,r*.4),cn(n,t,i,"#e0f2fe",r*.26);for(const a of n.enemies.slice())a.hp<=0||ut(t,i,a.x,a.y)>r||(a.frozen=Math.max(a.frozen??0,2),a.slow=Math.max(a.slow,2),Tn(n,a,ki(e,n)*1.2,"cryo",Math.atan2(a.y-i,a.x-t)),Xt(n,a.x,a.y,Vn,5));return}n.sfx.push("storm"),e.overdriveT=1.35,un(n,4.2),cn(n,t,i,"#fef08a",12),Xt(n,t,i,fd,10)}function W1(n,e,t,i,r,s,o){const a=Vs(e.powerRatio);if(e.tier>=1&&(e.charge=(e.charge??0)+s*Math.max(qi,e.powerRatio),e.charge>=2.4)){e.charge=0;const c=r*(.72+.28*a);cn(n,t,i,Vn,c*.42),cn(n,t,i,"#e0f2fe",c*.26);for(const u of n.enemies.slice())u.hp<=0||ut(t,i,u.x,u.y)>c||(u.slow=Math.max(u.slow,1.35+.45*a),e.tier>=2&&e.branch==="a"&&(u.frozen=Math.max(u.frozen??0,.35*a)),Xt(n,u.x,u.y,Vn,2))}if(e.tier>=2&&e.branch==="b"){const c=G1(n,t,i,r);c&&(c.slow=Math.min(c.slow>0&&c.slow<=1?c.slow:1,.12+(1-a)*.3),c.frozen=Math.max(c.frozen??0,.18*a),e.angle=Math.atan2(c.y-i,c.x-t),yi(n,"cryo",t,i,c.x,c.y,.08,Vn,c.id),e.firing=!0)}if(e.cooldown>0&&(e.cooldown-=s*Math.max(qi,e.powerRatio)),!o){e.tier>=2&&e.branch==="b"&&e.firing||(e.firing=!1);return}if(e.firing=!0,e.flash=Math.max(e.flash,.08),e.cooldown>0)return;let l=ki(e,n);e.branch==="a"&&(o.frozen>0||o.slow>0)&&(l*=1.55+.4*a),tx(n,t,i,o,l,e.branch==="a"),o.slow=Math.max(o.slow,1.15+.25*a),Cc(n,t,i,e.angle,Vn),e.cooldown=gd(e),Rc(e,.55)}function G1(n,e,t,i){let r=null,s=-1;for(const o of n.enemies){if(o.hp<=0||ut(e,t,o.x,o.y)>i)continue;const a=o.speed*2+o.maxHp*.04+(o.kind==="boss"?40:o.kind==="brute"||o.kind==="splitter"?18:o.kind==="leech"?14:0);a>s&&(r=o,s=a)}return r}function V1(n,e,t,i,r,s,o){if(!o){e.firing=!1,e.charge=Math.max(0,e.charge-s*wc);return}const a=e.tier>=1,l=e.branch==="b"?Tf*1.55:Tf;a?e.charge=Math.min(1,e.charge+s*l*Math.max(qi,e.powerRatio)):e.charge=Math.max(.35,Math.min(.45,e.charge+s*.2)),e.firing=!0,e.flash=Math.max(e.flash,.06),e.recoil=Math.max(e.recoil,.22+e.charge*.35);const c=X1(n,e,t,i,r,o),u=ki(e,n),d=a?q1(e):1,f=u*d*(e.branch==="b"?1.12:1),h=a?.35+e.charge*1.15:.28;for(const p of c){const x=c.length>1?.62:1;let m=f*x*s*Math.max(.35,e.powerRatio);(p.kind==="brute"||p.kind==="boss")&&(m*=1.35),e.branch==="b"&&(p.melt=Math.min(8,(p.melt??0)+s*3.4*Vs(e.powerRatio)),m*=1+e.charge*.85),Tn(n,p,m,"prism",e.angle),yi(n,"prism",t,i,p.x,p.y,C1,Ho,p.id);const g=n.projectiles[n.projectiles.length-1];g&&(g.arc=h),Math.random()<.45&&tc(n,t,i,p.x,p.y,Ho)}e.charge>.72&&Math.random()<s*4&&un(n,.35)}function q1(n){const e=n.branch==="b"?.42:.55,t=n.branch==="b"?2.35:1.7;return e+(t-e)*n.charge}function X1(n,e,t,i,r,s){const o=[s];if(!(e.tier>=2&&e.branch==="a"))return o;const a=Vs(e.powerRatio)>=.55?2:1,l=Gl(n,t,i,r,3,s.id);for(const c of l){if(o.length>=1+a)break;o.push(c)}return o}function $1(n,e,t,i,r,s,o){if(e.cooldown>0&&(e.cooldown-=s*Math.max(qi,e.powerRatio)),!o){e.charge=Math.max(0,e.charge-s*wc),e.firing=!1;return}if(e.cooldown>0){e.charge=Math.max(0,e.charge-s*.4);return}e.firing=!0,e.flash=Math.max(e.flash,.05);const a=Math.max(qi,e.powerRatio)/I1;e.charge=Math.min(1,e.charge+s*a),!(e.charge<1)&&(Q1(n,e,o,t,i,r),e.charge=0,e.cooldown=gd(e),Rc(e,1))}function Y1(n,e,t,i,r){const s=ki(e,n);switch(Cc(n,i,r,e.angle,ux(e)),e.kind){case"pulse":K1(n,e,i,r,t,s),un(n,.7);break;case"tesla":J1(n,e,t,s,i,r),un(n,1.15);break;case"mortar":j1(n,e,i,r,t,s),un(n,6.2);break}}function K1(n,e,t,i,r,s){const o=Vs(e.powerRatio),a=e.tier>=2&&e.branch==="b",l=e.tier>=2&&e.branch==="a",c=e.tier>=1&&!l&&!a,u=a?"gauss":"pulse",d=a?Wa:fd,f=a?qp:dd,h=l?o>=.55?4:2:a?o>=.55?3:2:c?2:1,p=h===1?s:s*(l?.34:a?.42:.58),x=l?.06:a?.03:c?.08:0;if(a){const m=Math.atan2(r.y-i,r.x-t),g=Math.min(Ac(e,n),ut(t,i,r.x,r.y)+Un*1.4),_=t+Math.cos(m)*g,b=i+Math.sin(m)*g;yi(n,"gauss",t,i,_,b,.14,Wa,r.id);const M=_d(n,t,i,_,b,12);M.length===0&&M.push(r);for(let A=0;A<M.length;A++){const R=M[A];Tn(n,R,p*Math.max(.55,1-A*.1),"gauss",m),Xt(n,R.x,R.y,Wa,4)}return}for(let m=0;m<h;m++){const g=h===1?0:(m-(h-1)/2)*x;Md(n,u,t,i,r,p,f,d,g,1.5);const _=n.projectiles[n.projectiles.length-1];_&&((c||l)&&(_.shred=Math.max(1,Math.round(1+o))),l&&o>=.4&&(_.ricochet=!0))}}function J1(n,e,t,i,r,s){const o=Vs(e.powerRatio),a=Z1(e,o),l=new Set;let c=r,u=s,d=t,f=0;for(;d;){l.add(d.id),e0(n,c,u,d.x,d.y,d.id),Xt(n,d.x,d.y,Ns,5);const h=Math.max(.45,1-f*.08);if(Tn(n,d,i*h,"tesla",Math.atan2(d.y-u,d.x-c)),e.tier>=1&&(d.slow=Math.max(d.slow,.28+.22*o)),e.tier>=2&&e.branch==="b"&&(d.slow=Math.max(d.slow,1.15+.4*o)),e.tier>=2&&e.branch==="a"&&(Eo.push({x:d.x,y:d.y,radius:Un*(.55+.25*o),dps:Math.max(2.2,i*.22*o),life:1.6+.6*o}),cn(n,d.x,d.y,Ns,8)),c=d.x,u=d.y,f+=1,f>a)break;d=Zp(n,c,u,T1,l)}if(e.tier>=2&&e.branch==="b")for(const h of n.structures.values()){if(h.id===e.id||!lt(h.kind).isTurret)continue;const p=tt(h.q,h.r);ut(r,s,p.x,p.y)>Un*2.4||(h.specialCharge=Math.min(1,(h.specialCharge??0)+.08*o))}}function Z1(n,e){return n.tier<=0?1:n.tier===1?e>=.5?3:2:n.branch==="a"?e>=.55?4:3:e>=.5?3:2}function Q1(n,e,t,i,r,s){const o=ki(e,n),a=Vs(e.powerRatio),l=e.tier>=1,c=Math.atan2(t.y-r,t.x-i);e.angle=c;const u=l?s*1.08:Math.min(s,ut(i,r,t.x,t.y)+Un*.2),d=i+Math.cos(c)*u,f=r+Math.sin(c)*u,h=l?16:10;Cc(n,i,r,c,ps),yi(n,l?"gauss":"rail",i,r,d,f,R1,ps,t.id),tc(n,i,r,d,f,ps),Xt(n,t.x,t.y,ps,8),un(n,l?8.4:7.2);const p=l?_d(n,i,r,d,f,h):[t];p.length===0&&p.push(t);for(let x=0;x<p.length;x++){const m=p[x],g=o*Math.max(.55,1-x*(l?.08:.18));Tn(n,m,g,l?"gauss":"rail",c),e.tier>=2&&e.branch==="b"&&(m.burn=Math.max(m.burn??0,2.2*a),Xt(n,m.x,m.y,Tc,3)),Xt(n,m.x,m.y,ps,4),m.kind==="boss"&&un(n,9.5)}if(e.tier>=2&&e.branch==="a"){const x=Un*(1.15+.35*a);for(const m of n.enemies){if(m.hp<=0)continue;const g=Qp(m.x,m.y,i,r,d,f),_=i+(d-i)*g,b=r+(f-r)*g;ut(m.x,m.y,_,b)>x||t0(m,_,b,.18*a)}cn(n,t.x,t.y,"#c4b5fd",10)}}function j1(n,e,t,i,r,s){const o=vd(e.kind),a=Math.max(.7,o.splash||1.15)*(e.branch==="b"?1.18:1),l=e.tier>=2&&e.branch==="a";jp(n,t,i,r,s,a,l,!1);const u=n.projectiles[n.projectiles.length-1];u&&(u.cluster=e.tier>=1,u.concussion=e.tier>=2&&e.branch==="b")}function gd(n){const e=vd(n.kind);let t=e.fireInterval>0?e.fireInterval:pd[xd(n.kind)].fireInterval;return n.kind==="pulse"&&n.tier>=2&&n.branch==="a"&&(t*=.48),n.kind==="pulse"&&n.tier>=1&&n.branch!=="a"&&(t*=.92),n.kind==="cryo"&&n.branch==="b"&&(t*=.9),n.kind==="tesla"&&n.tier>=2&&n.branch==="a"&&(t*=1.08),t}function ki(n,e){const t=Dp(n,e);if(Number.isFinite(t)&&t>0)return t;const i=vd(n.kind),r=Math.max(0,Math.min(Nl.length-1,n.tier|0));return(i.damage>0?i.damage:pd[xd(n.kind)].damage)*(Nl[r]??1)}function vd(n){const e=lt(n);if(e&&e.isTurret)return e;const t=xd(n),i=pd[t];return{kind:n,name:n,short:n,blurb:"",costIron:0,costCrystal:0,maxHp:1,genW:0,drawW:0,fireDrawW:0,wireRange:0,pipeRange:0,attackRange:2.4,fireInterval:i.fireInterval,damage:i.damage,splash:i.splash,chain:i.chain,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:null}}function xd(n){return n==="tesla"||n==="railgun"||n==="mortar"||n==="cryo"||n==="prism"?n:"pulse"}function Rc(n,e=1){n.firing=!0,n.flash=M1,n.recoil=e}function Jp(n,e,t,i){let r=null,s=1/0,o=1/0;for(const a of n.enemies){if(a.hp<=0)continue;const l=ut(e,t,a.x,a.y);if(l>i)continue;const c=ex(a);(c<s-1e-6||Math.abs(c-s)<=1e-6&&l<o)&&(r=a,s=c,o=l)}return r}function ex(n){const e=Math.max(0,n.path.length-n.pathIndex),t=tt(0,0);return e*1e4+ut(n.x,n.y,t.x,t.y)}function Zp(n,e,t,i,r){let s=null,o=i;for(const a of n.enemies){if(a.hp<=0||r.has(a.id))continue;const l=ut(e,t,a.x,a.y);l<=o&&(s=a,o=l)}return s}function Gl(n,e,t,i,r,s){const o=[];for(const a of n.enemies){if(a.hp<=0||a.id===s)continue;const l=ut(e,t,a.x,a.y);l<=i&&o.push({e:a,d:l})}return o.sort((a,l)=>a.d-l.d),o.slice(0,r).map(a=>a.e)}function _d(n,e,t,i,r,s){const o=[];for(const a of n.enemies){if(a.hp<=0)continue;const l=Qp(a.x,a.y,e,t,i,r),c=e+(i-e)*l,u=t+(r-t)*l;ut(a.x,a.y,c,u)<=s&&o.push({e:a,t:l})}return o.sort((a,l)=>a.t-l.t),o.map(a=>a.e)}function Qp(n,e,t,i,r,s){const o=r-t,a=s-i,l=o*o+a*a;return l<=1e-6?0:Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/l))}function Md(n,e,t,i,r,s,o,a,l,c){const u=Math.atan2(r.y-i,r.x-t)+l;n.projectiles.push({id:$n(e),kind:e,x:t,y:i,tx:r.x,ty:r.y,vx:Math.cos(u)*o,vy:Math.sin(u)*o,damage:s,splash:0,life:c,targetId:r.id,color:a,arc:0})}function tx(n,e,t,i,r,s){Md(n,"cryo",e,t,i,r,$p,Vn,0,1.4);const o=n.projectiles[n.projectiles.length-1];o&&s&&(o.splash=.35)}function jp(n,e,t,i,r,s,o,a){const l=i.x-e,c=i.y-t,u=Math.hypot(l,c)||1,d=o?Yp:Xp,f=u/d,h=o?"napalm":"mortar",p=$n(h),x=36+Math.min(42,u*.18);ec.set(p,{ox:e,oy:t,total:u,peak:x,well:a}),n.projectiles.push({id:p,kind:h,x:e,y:t,tx:i.x,ty:i.y,vx:l/u*d,vy:c/u*d,damage:r,splash:s,life:f+.4,targetId:i.id,color:o?Tc:Ec,arc:0})}function yi(n,e,t,i,r,s,o,a,l){n.projectiles.push({id:$n(e),kind:e,x:t,y:i,tx:r,ty:s,vx:0,vy:0,damage:0,splash:0,life:o,targetId:l,color:a,arc:0})}function e0(n,e,t,i,r,s){const a=i-e,l=r-t,c=Math.hypot(a,l)||1,u=-l/c,d=a/c;let f=e,h=t;for(let p=1;p<=5;p++){const x=p/5,m=p===5?0:(Math.random()-.5)*16,g=e+a*x+u*m,_=t+l*x+d*m;yi(n,"arc",f,h,g,_,A1,Ns,s),f=g,h=_}}function nx(n,e){const t=[];for(const i of n.projectiles){if(i.arc==null&&(i.arc=0),i.kind==="rail"||i.kind==="arc"||i.kind==="prism"||i.kind==="gauss"&&i.damage<=0){i.life-=e,i.life>0&&t.push(i);continue}if(i.kind==="pulse"||i.kind==="gauss"){ix(n,i,e,i.kind==="gauss"?qp:dd,i.kind==="gauss"?w1:b1)&&t.push(i);continue}if(i.kind==="cryo"){rx(n,i,e)&&t.push(i);continue}if(i.kind==="mortar"||i.kind==="napalm"){sx(n,i,e)&&t.push(i);continue}t.push(i)}n.projectiles=t}function ix(n,e,t,i,r){const s=n0(n,e.targetId);s&&(e.tx=s.x,e.ty=s.y),yd(e,e.tx,e.ty,i),e.x+=e.vx*t,e.y+=e.vy*t,e.life-=t;const o=s&&ut(e.x,e.y,s.x,s.y)<=r?s:i0(n,e.x,e.y,r);if(o){const a=e.kind==="gauss"?"gauss":"pulse";if(Tn(n,o,e.damage,a,Math.atan2(e.vy,e.vx)),e.shred&&(o.shred=Math.min(8,(o.shred??0)+e.shred)),Xt(n,o.x,o.y,e.color,5),un(n,e.kind==="gauss"?1.1:.45),e.ricochet){const l=Zp(n,o.x,o.y,Un*1.6,new Set([o.id]));if(l){Md(n,"pulse",o.x,o.y,l,e.damage*.55,dd,e.color,0,1.1);const c=n.projectiles[n.projectiles.length-1];c&&(c.shred=e.shred)}}return!1}return e.life<=0?(Xt(n,e.x,e.y,e.color,3),!1):!0}function rx(n,e,t){const i=n0(n,e.targetId);i&&(e.tx=i.x,e.ty=i.y),yd(e,e.tx,e.ty,$p),e.x+=e.vx*t,e.y+=e.vy*t,e.life-=t;const r=i&&ut(e.x,e.y,i.x,i.y)<=Ef?i:i0(n,e.x,e.y,Ef);if(r){let s=e.damage;return e.splash>0&&r.slow>0&&(s*=1.12),Tn(n,r,s,"cryo",Math.atan2(e.vy,e.vx)),r.slow=Math.max(r.slow,1.5),e.splash>0&&(r.frozen=Math.max(r.frozen??0,.45)),Xt(n,r.x,r.y,Vn,4),cn(n,r.x,r.y,Vn,5),!1}return!(e.life<=0)}function sx(n,e,t){const i=Math.hypot(e.tx-e.x,e.ty-e.y),r=e.kind==="napalm"?Yp:Xp;e.life-=t;const s=ec.get(e.id);if(s){const o=ut(e.x,e.y,e.tx,e.ty),a=Math.max(0,Math.min(1,1-o/Math.max(1,s.total)));e.arc=s.peak*4*a*(1-a)}else e.arc=Math.max(e.arc,28);return i<=r*t+4||e.life<=0?(e.x=e.tx,e.y=e.ty,e.arc=0,ox(n,e),ec.delete(e.id),!1):(yd(e,e.tx,e.ty,r),e.x+=e.vx*t,e.y+=e.vy*t,!0)}function ox(n,e){const t=e.splash*Un,i=e.kind==="napalm",r=ec.get(e.id)?.well===!0;cn(n,e.x,e.y,e.color,i?10:8),Xt(n,e.x,e.y,e.color,12),s0(n,e.x,e.y,i?6:5),a0(n,e.x,e.y,i?Tc:"#c4b5a0",5),un(n,i?6.8:6.4),i?Eo.push({x:e.x,y:e.y,radius:t*.92,dps:Math.max(3.5,e.damage*.28),life:2.4}):r&&Ga.push({x:e.x,y:e.y,radius:t*1.15,life:.55,strength:86});const s=n.enemies.filter(o=>o.hp>0&&ut(e.x,e.y,o.x,o.y)<=t);for(const o of s){if(r&&t0(o,e.x,e.y,.42),Tn(n,o,e.damage,i?"napalm":"mortar",Math.atan2(o.y-e.y,o.x-e.x)),i&&(o.slow=Math.max(o.slow,2.1),o.burn=Math.max(o.burn??0,2.4)),e.concussion){const a=Math.atan2(o.y-e.y,o.x-e.x);o.x+=Math.cos(a)*16,o.y+=Math.sin(a)*16,o.slow=Math.max(o.slow,1.8)}Xt(n,o.x,o.y,e.color,3),o.kind==="boss"&&un(n,8)}if(e.cluster&&!e.concussion)for(let o=0;o<3;o++){const a=Math.PI*2*o/3+.4,l=e.x+Math.cos(a)*Un*.42,c=e.y+Math.sin(a)*Un*.42;cn(n,l,c,Ec,6);const u=n.enemies.filter(d=>d.hp>0&&ut(l,c,d.x,d.y)<=Un*.55);for(const d of u)Tn(n,d,e.damage*.38,"mortar",a)}}function ax(n,e){for(let t=Eo.length-1;t>=0;t--){const i=Eo[t];if(i.life-=e,i.life<=0){Eo.splice(t,1);continue}Math.random()<e*8&&s0(n,i.x,i.y,1);for(const r of n.enemies.slice())r.hp<=0||ut(i.x,i.y,r.x,r.y)>i.radius||(r.slow=Math.max(r.slow,1.35),Tn(n,r,i.dps*e,"napalm",0))}for(let t=Ga.length-1;t>=0;t--){const i=Ga[t];if(i.life-=e,i.life<=0){Ga.splice(t,1);continue}cn(n,i.x,i.y,"#c4b5fd",7);for(const r of n.enemies){if(r.hp<=0)continue;const s=ut(i.x,i.y,r.x,r.y);if(s>i.radius||s<1)continue;const o=i.strength*e*(1-s/i.radius)/Math.max(18,s);r.x+=(i.x-r.x)*o,r.y+=(i.y-r.y)*o}}}function t0(n,e,t,i){n.x+=(e-n.x)*i,n.y+=(t-n.y)*i}function yd(n,e,t,i){const r=e-n.x,s=t-n.y,o=Math.hypot(r,s)||1;n.vx=r/o*i,n.vy=s/o*i}function n0(n,e){if(e)return n.enemies.find(t=>t.id===e&&t.hp>0)}function i0(n,e,t,i){let r,s=i;for(const o of n.enemies){if(o.hp<=0)continue;const a=ut(e,t,o.x,o.y);a<=s&&(r=o,s=a)}return r}function Rf(n,e){if((n.melt??0)>=4)return 1;const t=e==="prism"||e==="gauss"||e==="rail";let i=1;n.kind==="brute"||n.kind==="splitter"?i=t?N1:L1:n.kind==="boss"&&(i=t?.9:D1),n.kind==="flanker"&&e==="cryo"&&(i*=1.35),(n.kind==="swarmer"||n.kind==="shard")&&(e==="pulse"||e==="mortar"||e==="napalm")&&(i*=1.2);const r=Math.max(0,n.shred??0);return r>0&&(i=Math.min(1,i+r*.06)),(n.melt??0)>0&&(i=Math.min(1,i+n.melt*.08)),i}function Tn(n,e,t,i,r){if(e.hp<=0||t<=0)return;let s=t*Rf(e,i);e.hitFlash=y1,e.recoil=Math.min(1.4,.55+t*.012),e.lastHit=i;const o=3.2+Math.min(7,t*.08);if(e.x+=Math.cos(r)*o*.15,e.y+=Math.sin(r)*o*.15,e.shield>0){const a=i==="tesla"?2.5:1,l=Math.min(e.shield,s*a);e.shield-=l,s-=l/a,e.shield<=0&&(cn(n,e.x,e.y,"#9ec4ff",11),Xt(n,e.x,e.y,"#dbeafe",12),Us(n,e.x,e.y-16,"SHIELD BREAK","#93c5fd"),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("shatter"))}s>0&&(e.hp-=s),(e.kind==="brute"||e.kind==="splitter")&&(i==="rail"||i==="prism"||i==="gauss")&&(e.shred=Math.min(8,(e.shred??0)+1.4),Xt(n,e.x,e.y,"#fde68a",5)),t>=1.2&&Us(n,e.x,e.y-10,`${Math.max(1,Math.round(t*Rf(e,i)))}`,i==="cryo"?Vn:"#f8fafc"),e.kind==="boss"&&t>=8&&un(n,3.6),e.hp<=0&&r0(n,e)}function r0(n,e){const t=n.enemies.indexOf(e);if(t<0)return;if(n.enemies.splice(t,1),n.kills+=1,Us(n,e.x,e.y-18,"KILL","#fde68a"),Xt(n,e.x,e.y,"#f8fafc",8),cn(n,e.x,e.y,"#fde68a",e.kind==="boss"?14:8),a0(n,e.x,e.y,cx(e),e.kind==="boss"?14:e.kind==="brute"?9:6),o0(n,e.x,e.y,"#fff7d6"),g1(n,e),e.kind==="boss"?(un(n,14),n.crystal+=8,Zu(n,480),Us(n,e.x,e.y-28,"+CORE BOUNTY","#7af0ff"),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("boom")):e.kind==="brute"&&un(n,2.4),e.kind==="splitter"&&(e.lastHit==="mortar"||e.lastHit==="napalm"||e.lastHit==="tesla"||e.lastHit==="cryo"||lx(n,e)),(e.frozen??0)>0||(e.slow??0)>0)for(const r of n.structures.values()){if(r.kind!=="cryo"||r.tier<2||r.branch!=="a")continue;const s=tt(r.q,r.r);if(!(ut(s.x,s.y,e.x,e.y)>Ac(r,n)+Un)){cn(n,e.x,e.y,Vn,12),Xt(n,e.x,e.y,Vn,10);for(const o of n.enemies.slice())o.hp<=0||ut(e.x,e.y,o.x,o.y)>Un*1.15||Tn(n,o,7+(r.powerRatio??0)*5,"cryo",Math.atan2(o.y-e.y,o.x-e.x));break}}if((e.melt??0)>=3){cn(n,e.x,e.y,Ho,14),Xt(n,e.x,e.y,"#fdf4ff",12),un(n,4.2);for(const r of n.enemies.slice())r.hp<=0||ut(e.x,e.y,r.x,r.y)>Un*1.05||Tn(n,r,9,"prism",Math.atan2(r.y-e.y,r.x-e.x))}}function cx(n){return n.kind==="boss"?"#fda4af":n.kind==="brute"?"#c45a4a":n.kind==="shield"?"#6a8cff":n.kind==="flanker"?"#ff8a3d":n.kind==="leech"?"#c084fc":n.kind==="splitter"||n.kind==="shard"?"#67e8f9":U1}function lx(n,e){for(let t=0;t<3;t++){const i=Math.PI*2*t/3,r=Math.max(10,Math.round(e.maxHp*.22));n.enemies.push({id:$n("e"),kind:"shard",x:e.x+Math.cos(i)*10,y:e.y+Math.sin(i)*10,hp:r,maxHp:r,shield:0,maxShield:0,speed:58,path:e.path.slice(),pathIndex:e.pathIndex,hitFlash:0,slow:0,frozen:0,recoil:0,shred:0,burn:0,melt:0,empT:0,lastHit:"",bossId:null,abilityT:0})}Us(n,e.x,e.y-20,"SPLIT","#67e8f9")}function un(n,e){n.shake=Math.max(n.shake,e)}function ux(n){return n.kind==="tesla"?Ns:n.kind==="railgun"?ps:n.kind==="mortar"?n.branch==="a"?Tc:Ec:n.kind==="cryo"?Vn:n.kind==="prism"?Ho:n.kind==="pulse"&&n.tier>=2&&n.branch==="b"?Wa:fd}function Us(n,e,t,i,r){n.floats.push({x:e,y:t,text:i,life:.85,color:r})}function Cc(n,e,t,i,r){Xt(n,e+Math.cos(i)*10,t+Math.sin(i)*10,r,3),o0(n,e+Math.cos(i)*12,t+Math.sin(i)*12,r)}function Xt(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=40+Math.random()*90;$s(n,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.18+Math.random()*.16,maxLife:.34,size:1.4+Math.random()*1.6,color:i,kind:"spark",z:2+Math.random()*6,vz:20+Math.random()*40})}}function s0(n,e,t,i=4){for(let r=0;r<i;r++)$s(n,{x:e+(Math.random()-.5)*8,y:t+(Math.random()-.5)*8,vx:(Math.random()-.5)*18,vy:-12-Math.random()*16,life:.35+Math.random()*.2,maxLife:.55,size:3+Math.random()*3,color:"#94a3b8",kind:"smoke",z:4+Math.random()*8,vz:10+Math.random()*18})}function cn(n,e,t,i,r=6){$s(n,{x:e,y:t,vx:0,vy:0,life:.28,maxLife:.28,size:r,color:i,kind:"ring",z:.4,vz:0})}function o0(n,e,t,i){$s(n,{x:e,y:t,vx:0,vy:0,life:.1,maxLife:.1,size:7,color:i,kind:"flash",z:6,vz:0})}function a0(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=30+Math.random()*110;$s(n,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.45+Math.random()*.4,maxLife:.85,size:1.8+Math.random()*2.6,color:i,kind:"debris",z:3+Math.random()*10,vz:50+Math.random()*90})}}function tc(n,e,t,i,r,s){const o=Math.random();$s(n,{x:e+(i-e)*o,y:t+(r-t)*o,vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,life:.12,maxLife:.12,size:2.2,color:s,kind:"beam",z:8,vz:4})}function $s(n,e){n.particles.length>=Wl&&n.particles.shift(),n.particles.push(e)}function dx(n){n.particles.length>Wl&&n.particles.splice(0,n.particles.length-Wl)}function fx(n){for(const e of n.enemies.slice())e.hp=0,r0(n,e)}const Sd={swarmer:{kind:"swarmer",name:"Volt Swarmer",role:"Fast scout pack",traits:"Fragile drones that flood slow sniper lanes.",counter:"Pulse Autocannon and Plasma Mortar splash.",color:"#ff5d7a"},brute:{kind:"brute",name:"Aegis Juggernaut",role:"Heavy armored walker",traits:"Thick plating cuts kinetic damage until shredded or melted.",counter:"Railgun, Prism Laser, or T2 Shredder.",color:"#c45a4a"},shield:{kind:"shield",name:"Shield Strider",role:"Energy-barrier mech",traits:"Hex shield drinks heavy single hits.",counter:"Arc Tesla Coil shreds shields at 2.5×.",color:"#6a8cff"},leech:{kind:"leech",name:"Grid Leech",role:"EMP saboteur drone",traits:"Purple EMP pulses sap nearby turrets and dim Copper wires.",counter:"HV / Superconductor, Capacitors, Railgun focus fire.",color:"#c084fc"},flanker:{kind:"flanker",name:"Phase Skimmer",role:"Hover flanker",traits:"Darts open ground and slips past slow guns.",counter:"Cryo Stasis Emitter slow and freeze fields.",color:"#ff8a3d"},splitter:{kind:"splitter",name:"Fracture Core",role:"Splitter construct",traits:"Breaks into 3 fast shards unless shattered by AoE.",counter:"Plasma Mortar splash or Tesla chain.",color:"#67e8f9"},shard:{kind:"shard",name:"Fracture Shard",role:"Mini shard",traits:"Fast leftover crystal from a Fracture Core.",counter:"Pulse Autocannon and splash.",color:"#a5f3fc"},boss:{kind:"boss",name:"Boss Mech",role:"Wave boss",traits:"Weak-point core, shield recharge, EMP shockwave.",counter:"Focus the glowing core with Rail / Prism after Tesla strips the shield.",color:"#ff4d6d"}};function hx(n){return n>=10?"leviathan":"titan"}function Ic(n){return n==="leviathan"?"Blackout Leviathan":"Kilowatt Titan"}function px(n,e){return n==="boss"?Ic(e):Sd[n].name}function mx(n){return n.phase==="combat"?Math.max(1,n.wave):Math.min(Cs,Math.max(1,n.wave+1))}const oi={q:0,r:0},Cf=5,gx=2.6,vx=9,xx={swarmer:4,brute:12,shield:7,flanker:6,leech:5,splitter:9,shard:3,boss:22},c0=new Set(["pulse","tesla","railgun","mortar","cryo","prism"]),If=[[{kind:"swarmer",count:8}],[{kind:"swarmer",count:12},{kind:"flanker",count:2}],[{kind:"swarmer",count:10},{kind:"brute",count:3}],[{kind:"swarmer",count:8},{kind:"shield",count:3},{kind:"flanker",count:3}],[{kind:"swarmer",count:10},{kind:"brute",count:2},{kind:"shield",count:2},{kind:"boss",count:1}],[{kind:"swarmer",count:12},{kind:"leech",count:3},{kind:"flanker",count:3}],[{kind:"swarmer",count:10},{kind:"splitter",count:3},{kind:"shield",count:3}],[{kind:"swarmer",count:14},{kind:"brute",count:4},{kind:"leech",count:3},{kind:"flanker",count:4}],[{kind:"swarmer",count:12},{kind:"splitter",count:3},{kind:"shield",count:4},{kind:"leech",count:3}],[{kind:"swarmer",count:14},{kind:"brute",count:4},{kind:"shield",count:3},{kind:"leech",count:3},{kind:"boss",count:1}],[{kind:"swarmer",count:16},{kind:"flanker",count:6},{kind:"splitter",count:4},{kind:"leech",count:3}],[{kind:"brute",count:6},{kind:"shield",count:5},{kind:"splitter",count:3},{kind:"leech",count:4}],[{kind:"swarmer",count:18},{kind:"flanker",count:6},{kind:"brute",count:5},{kind:"shield",count:4}],[{kind:"swarmer",count:16},{kind:"leech",count:5},{kind:"splitter",count:4},{kind:"flanker",count:5},{kind:"brute",count:4}],[{kind:"swarmer",count:18},{kind:"brute",count:6},{kind:"shield",count:5},{kind:"leech",count:4},{kind:"splitter",count:4},{kind:"flanker",count:5},{kind:"boss",count:1}]];function _x(n,e){switch(n){case"swarmer":return{hp:22+e*3,speed:52,shield:0};case"brute":return{hp:90+e*10,speed:26,shield:0};case"shield":return{hp:40+e*5,speed:32,shield:35+e*4};case"flanker":return{hp:28+e*4,speed:64,shield:0};case"leech":return{hp:36+e*5,speed:38,shield:0};case"splitter":return{hp:78+e*8,speed:28,shield:0};case"shard":return{hp:16+e*2,speed:58,shield:0};case"boss":return e>=15?{hp:1280+e*24,speed:14,shield:160}:e>=10?{hp:920+e*20,speed:15,shield:120}:{hp:420+e*16,speed:17,shield:70}}}function ai(n){return{q:n.q,r:n.r}}function Wr(n){return n.q===0&&n.r===0}function ta(n){return n<=0?1:n>Cs?Cs:n}function nc(n){const e=n[n.length-1];return!!e&&Wr(e)}function Mx(n){return n?n.impassable===!0||n.biome==="ridge":!0}function Ys(n,e){if(!On(e,n.radius))return!1;const t=Gs(n.tiles,e);return t?Wr(e)||t.portal||t.biome==="hq"?!0:!Mx(t):!1}function yx(n){const e=[];for(const t of n.tiles.values())t.portal&&e.push({q:t.q,r:t.r});return e.sort((t,i)=>{const r=tt(t.q,t.r),s=tt(i.q,i.r);return Math.atan2(r.y,r.x)-Math.atan2(s.y,s.x)}),e}function Sx(n){return n.slice().sort((e,t)=>{const i=tt(e.q,e.r),r=tt(t.q,t.r);return Math.atan2(i.y,i.x)-Math.atan2(r.y,r.x)})}function bx(n){const e=new Set;if(!Gs(n.tiles,oi))return e;const i=[ai(oi)];for(e.add(de(0,0));i.length>0;){const r=i.shift();for(const s of Ct(r)){const o=de(s.q,s.r);e.has(o)||!Ys(n,s)||(e.add(o),i.push(s))}}return e}function wx(n,e){let t=null,i=-1;for(const r of n.tiles.values()){const s={q:r.q,r:r.r};if(!Ys(n,s)||Wr(s)||!e.has(de(s.q,s.r)))continue;const o=we(s,oi);o>i&&(i=o,t=s)}return t}function Ex(n,e,t,i){let r=null,s=1/0;for(const o of n.tiles.values()){const a={q:o.q,r:o.r},l=de(a.q,a.r);if(t.has(l)||Wr(a)||!Ys(n,a)||!i.has(l))continue;const c=we(a,oi)>=n.radius?0:4,u=we(a,e)+c;u<s&&(s=u,r=a)}return r}function Pc(n){const e=yx(n),t=bx(n),i=[],r=new Set,s=o=>{const a=de(o.q,o.r);if(r.has(a))return;if(Ys(n,o)&&t.has(a)){i.push(ai(o)),r.add(a);return}const l=Ex(n,o,r,t);l&&(i.push(ai(l)),r.add(de(l.q,l.r)))};for(const o of e)s(o);if(i.length===0){const o=wx(n,t);return o?[o]:[ai(oi)]}return Sx(i)}function Tx(n,e){const t=Gs(n.tiles,e);if(!t?.structureId)return!1;const i=n.structures.get(t.structureId);return!!i&&c0.has(i.kind)}function Ax(n,e,t,i,r,s){const o=r-t,a=s-i,l=o*o+a*a;if(l<=1e-6)return ut(n,e,t,i);let c=((n-t)*o+(e-i)*a)/l;return c=Math.max(0,Math.min(1,c)),ut(n,e,t+o*c,i+a*c)}function l0(n,e,t){return t?0:Gs(n.tiles,e)?.claimed&&!Wr(e)?.38:0}function Rx(n,e,t,i,r,s){let o=1;const a=Wr(t);o+=l0(n,t,s),!s&&Tx(n,t)&&!a&&(o+=.95);const l=tt(e.q,e.r),c=tt(0,0),u=tt(t.q,t.r);return Ax(u.x,u.y,l.x,l.y,c.x,c.y)<Rt*1.35&&(o+=.62),((c.x-l.x)*(u.y-l.y)-(c.y-l.y)*(u.x-l.x))*i<0&&(o+=.38),o+=en(t.q,t.r,r)*.28,o}function Cx(n,e,t,i,r,s,o){const a=Gs(n.tiles,t);let l=0;return a?.biome==="stream"&&a.landmark!=="bridge"&&(l+=i==="flanker"?.15:1.15),a?.landmark==="bridge"&&(l-=.12),a?.biome==="highland"&&(l+=.18),i==="flanker"?Rx(n,e,t,r,s,o.ignoreClaimed)+l:1+l0(n,t,o.ignoreClaimed)+l}function Pf(n,e){const t=[];let i=e;for(;i;)t.push(lp(i)),i=n.get(i);return t.reverse(),t}function Lf(n,e,t,i){const r=de(e.q,e.r),s=de(0,0),o=ta(n.wave),l=gc(n.seed+o*9176+e.q*31+e.r*17>>>0)()<.5?-1:1,c=n.seed+o*131+(t==="flanker"?77:0)|0,u=[],d=new Map,f=new Map,h=new Set;d.set(r,0),u.push({key:r,g:0,f:we(e,oi)});let p=r,x=we(e,oi);for(;u.length>0;){let m=0;for(let A=1;A<u.length;A++){const R=u[A],v=u[m];(R.f<v.f||R.f===v.f&&R.g>v.g)&&(m=A)}const g=u.splice(m,1)[0];if(h.has(g.key))continue;const _=d.get(g.key);if(_!==void 0&&g.g>_)continue;h.add(g.key);const b=lp(g.key),M=we(b,oi);if(M<x&&(x=M,p=g.key),g.key===s)return Pf(f,s);for(const A of Ct(b)){if(!Ys(n,A))continue;const R=de(A.q,A.r);if(h.has(R))continue;const v=Cx(n,e,A,t,l,c,i),S=g.g+v,D=d.get(R);D!==void 0&&S>=D||(f.set(R,g.key),d.set(R,S),u.push({key:R,g:S,f:S+we(A,oi)}))}}return Pf(f,p)}function Fs(n,e,t){const i=ai(e);if(Wr(i))return[ai(oi)];const r=Lf(n,i,t,{ignoreClaimed:!1});if(nc(r))return r;const s=Lf(n,i,t,{ignoreClaimed:!0});return nc(s)||s.length>r.length?s:r.length>0?r:[i]}function u0(n){const e=ta(n)-1;return If[e]??If[0]}function Ix(n){const e=n.phase==="combat"?Math.max(1,n.wave):Math.min(Cs,Math.max(1,n.wave+1));return u0(e).map(t=>({kind:t.kind,count:t.count}))}function Px(n,e){return e.map(t=>Fs(n,t,"swarmer"))}function d0(n,e){const t=ta(e),i=Pc(n),r=gc(n.seed+t*4099>>>0),s=Math.floor(r()*Math.max(1,i.length)),o=[];let a=s;for(const c of u0(t)){const u=new Array(i.length).fill(0);for(let d=0;d<c.count;d++){const f=a%i.length;u[f]=(u[f]??0)+1,a+=1}for(let d=0;d<i.length;d++){const f=u[d]??0;f>0&&o.push({kind:c.kind,count:f,portal:d})}}const l=Px(n,i);return n.pathPreview=l,{index:t,enemies:o,preview:l}}function f0(n){const t=Pc(n).map(i=>Fs(n,i,"swarmer"));return n.pathPreview=t,t}function Lx(n,e,t){if(Ys(n,e)&&nc(Fs(n,e,t)))return ai(e);const i=Pc(n);for(const r of i)if(nc(Fs(n,r,t)))return ai(r);return i[0]?ai(i[0]):ai(e)}function h0(n,e,t){const i=ta(n.wave),r=_x(e,i),s=Lx(n,t,e),o=tt(s.q,s.r),a=Fs(n,s,e),l={id:$n("e"),kind:e,x:o.x,y:o.y,hp:r.hp,maxHp:r.hp,shield:r.shield,maxShield:r.shield,speed:r.speed,path:a,pathIndex:0,hitFlash:0,slow:0,frozen:0,recoil:0,shred:0,burn:0,melt:0,empT:0,lastHit:"",bossId:e==="boss"?hx(i):null,abilityT:e==="boss"?2.4:e==="leech"?1.1:0};n.enemies.push(l),e==="boss"&&(n.shake=Math.max(n.shake,8.5),n.toast=`${Ic(l.bossId)} inbound`,n.toastT=2.6,Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("klaxon"))}function Dx(n){n.wave===0&&(n.wave=1);const e=ta(n.wave);n.wave=e;const t=d0(n,e),i=Pc(n),r=gc(n.seed+e>>>0),s=[],o=[];for(const l of t.enemies){const c=i[l.portal]??i[0];for(let u=0;u<l.count;u++){const d={kind:l.kind,portal:ai(c)};l.kind==="boss"?o.push(d):s.push(d)}}for(let l=s.length-1;l>0;l--){const c=Math.floor(r()*(l+1)),u=s[l];s[l]=s[c],s[c]=u}n.spawnQueue=[];let a=.18+r()*.16;for(const l of s)n.spawnQueue.push({kind:l.kind,portal:l.portal,delay:a}),a+=.28+r()*.27;for(const l of o)a+=.55+r()*.35,n.spawnQueue.push({kind:l.kind,portal:l.portal,delay:a});n.pathPreview=t.preview,n.phase="combat"}function Nx(n){return(n.frozen??0)>0?0:n.slow<=0?1:n.slow<=1?Math.max(.25,n.slow):.45}function Ux(n,e){const t=xx[e.kind];n.hqHp=Math.max(0,n.hqHp-t);const i=e.kind==="boss"?16:e.kind==="brute"?11:7;n.shake=Math.max(n.shake,i);const r=tt(0,0);n.floats.push({x:r.x+(Math.random()-.5)*18,y:r.y-22,text:`-${t}`,life:1.15,color:"#ff6b5a"})}function Fx(n,e){n.hitFlash>0&&(n.hitFlash=Math.max(0,n.hitFlash-e)),n.recoil>0&&(n.recoil=Math.max(0,n.recoil-e*vx)),n.slow>1&&(n.slow=Math.max(0,n.slow-e)),(n.frozen??0)>0&&(n.frozen=Math.max(0,n.frozen-e)),(n.shred??0)>0&&(n.shred=Math.max(0,n.shred-e*.35)),(n.burn??0)>0&&(n.burn=Math.max(0,n.burn-e)),(n.melt??0)>0&&(n.melt=Math.max(0,n.melt-e*.2)),(n.empT??0)>0&&(n.empT=Math.max(0,n.empT-e)),(n.abilityT??0)>0&&(n.abilityT=Math.max(0,n.abilityT-e))}function kx(n){const e=Math.max(0,Math.min(n.pathIndex,n.path.length-1)),t=n.path[e];return t||oi}function Ox(n,e,t){e.path.length===0&&(e.path=Fs(n,kx(e),e.kind),e.pathIndex=0),Fx(e,t),zx(n,e);let i=e.speed*Nx(e)*t;for(;i>0&&e.pathIndex<e.path.length;){const o=e.path[e.pathIndex],a=tt(o.q,o.r),l=ut(e.x,e.y,a.x,a.y);if(l<=Cf||l<=i){e.x=a.x,e.y=a.y,i-=l,e.pathIndex+=1;continue}const c=1/l;e.x+=(a.x-e.x)*c*i,e.y+=(a.y-e.y)*c*i,i=0}const r=e.path[e.path.length-1];return(e.pathIndex>=e.path.length||r!==void 0&&r.q===0&&r.r===0&&e.pathIndex>=e.path.length-1&&ut(e.x,e.y,0,0)<=Cf)&&r&&r.q===0&&r.r===0?(Ux(n,e),!0):!1}function Df(n,e,t,i){for(const r of n.structures.values()){if(!Bx(r.kind))continue;const s=tt(r.q,r.r);ut(e.x,e.y,s.x,s.y)>t||(r.empT=Math.max(r.empT??0,i),r.flash=Math.max(r.flash,.28))}}function Bx(n){return c0.has(n)||n==="pylon"||n==="extractor"||n==="capacitor"}function zx(n,e){e.kind==="leech"&&(e.abilityT??0)<=0&&(e.abilityT=2.15,e.empT=.55,Df(n,e,118,1.45),n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.42,maxLife:.42,size:16,color:"#c084fc",kind:"ring",z:4}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("emp")),e.kind==="boss"&&(e.abilityT??0)<=0&&(e.abilityT=6.2,e.shield<e.maxShield*.55&&(e.shield=Math.min(e.maxShield,e.shield+e.maxShield*.38),n.floats.push({x:e.x,y:e.y-18,text:"SHIELD RECHARGE",life:.9,color:"#fda4af"})),Df(n,e,150,1.7),e.empT=.7,n.shake=Math.max(n.shake,5.4),n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.5,maxLife:.5,size:22,color:"#c084fc",kind:"ring",z:5}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("emp"))}function Hx(n){if(n.toast="Wave clear",n.toastT=gx,n.wave>=Cs){n.phase="victory",n.won=!0;return}n.phase="prep",n.prepLeft=0,f0(n)}function Wx(n,e){if(n.phase!=="combat"||e<=0)return;for(const i of n.spawnQueue)i.delay-=e;for(;n.spawnQueue.length>0&&(n.spawnQueue[0]?.delay??1)<=0;){const i=n.spawnQueue.shift();h0(n,i.kind,i.portal)}const t=[];for(const i of n.enemies){if(i.hp<=0)continue;Ox(n,i,e)||t.push(i)}if(n.enemies=t,n.hqHp<=0){n.phase="defeat",n.won=!1;return}n.enemies.length===0&&n.spawnQueue.length===0&&Hx(n)}const Gx=2;function bd(n){const e=[];for(const t of n.tiles.values())t.visible=!1,t.claimed&&e.push(t);for(const t of n.tiles.values())for(const i of e)if(we(t,i)<=Gx){t.visible=!0,t.explored=!0;break}}function wd(n){return!!n?.visible}function p0(n){return!!(n?.explored||n?.visible)}const tr="hq",Vx={q:0,r:0},m0=3.4,qx=1.6,Xx=.55,$x=.35,Yx=.2,Nf=96,Kx=.6,Jx=1;function Uf(n){return n.kind==="pylon"?m0:Is}function Zx(n,e,t){return n.pipes.some(i=>i.a===e&&i.b===t||i.a===t&&i.b===e)}function Qx(n,e){return n.kind==="pylon"||e.kind==="pylon"?m0:Math.max(Uf(n),Uf(e))}function jx(n,e,t,i,r,s){const o=r-t,a=s-i,l=o*o+a*a;if(l<=1e-8)return ut(n,e,t,i);const c=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/l));return ut(n,e,t+c*o,i+c*a)}function _s(n,e){if(e===tr)return[tr];if(!n.structures.has(e)||!n.structures.has(tr))return null;const t=new Map;for(const l of n.structures.keys())t.set(l,[]);for(const l of n.pipes)t.get(l.a)?.push(l.b),t.get(l.b)?.push(l.a);const i=new Map,r=[e];i.set(e,null);let s=0;for(;s<r.length;){const l=r[s++];if(l===tr)break;for(const c of t.get(l)??[])i.has(c)||!n.structures.has(c)||(i.set(c,l),r.push(c))}if(!i.has(tr))return null;const o=[];let a=tr;for(;a;)o.push(a),a=i.get(a)??null;return o.reverse(),o}function Ff(n,e,t){const i=_s(n,e.id);if(!i||i.length<2)return!1;const r=[];for(const l of i){const c=n.structures.get(l);if(!c)return!1;r.push(tt(c.q,c.r))}const s=r[0],o=e.tier>=2,a={x:s.x,y:s.y,path:r,index:1,kind:t,speed:o?Nf*1.18:Nf,value:o?2:1,refined:o};return n.packets.push(a),!0}function e_(n){return n==="iron"?qx:n==="crystal"?Xx:$x}function t_(n,e){const t=Math.max(1,e.value??1);e.kind==="iron"?n.iron+=t:e.kind==="crystal"?n.crystal+=t:n.rare+=t;const i=e.kind==="iron"?`+${t} iron`:e.kind==="crystal"?`+${t} crystal`:`+${t} rare`,r=e.kind==="iron"?"#dfe7f2":e.kind==="crystal"?"#e0b6ff":"#7dffd2";n.floats.push({x:e.x,y:e.y-12,text:i,life:.8,color:r})}function kf(n,e){const t=[];for(const i of n.packets){if(i.path.length<2)continue;let r=i.speed*e;for(;r>0&&i.index<i.path.length;){const s=i.path[i.index],o=ut(i.x,i.y,s.x,s.y);o<=r||o<.35?(i.x=s.x,i.y=s.y,r-=o,i.index+=1):(i.x+=(s.x-i.x)/o*r,i.y+=(s.y-i.y)/o*r,r=0)}i.index>=i.path.length?t_(n,i):t.push(i)}n.packets=t}function g0(n){const e=n.rare;return typeof e=="number"&&Number.isFinite(e)?e:0}function n_(n,e){const t=g0(e);return t>0?t:n.tier>=2?Math.round(Jx*Kx):0}function i_(n,e){const t=Number.isFinite(e)?Math.max(0,e):0;if(t<=0){kf(n,0);return}for(const i of n.structures.values()){if(i.kind!=="extractor")continue;const r=n.tiles.get(de(i.q,i.r));if(!r?.resource)continue;const s=$t(i);i.powered&&i.powerRatio>Yx&&(i.extractBuffer+=e_(r.resource)*s.extractMult*i.powerRatio*t,i.tier>=1&&i.powerRatio>=.7&&(i.charge=(i.charge??0)+t*.22*i.powerRatio,i.charge>=1&&(i.charge=0,Ff(n,i,(r.resource==="rare","rare"))))),!(i.extractBuffer<1)&&Ff(n,i,r.resource)&&(i.extractBuffer-=1)}kf(n,t)}function v0(n,e){return!!_s(n,e)}function r_(n,e){const t=n.structures.get(e);if(!t||t.kind!=="extractor")return!1;if(_s(n,e)||rc(n,e,tr))return!0;const i=[...n.structures.values()].filter(r=>r.id!==e&&(r.kind==="hq"||r.kind==="pylon"||r.kind==="extractor"));i.sort((r,s)=>we(t,r)-we(t,s));for(const r of i)if(!(!_s(n,r.id)&&r.kind!=="hq")&&rc(n,e,r.id))return!!_s(n,e);return!!_s(n,e)}function ic(n){return n==="hq"||n==="extractor"||n==="pylon"}function Lc(n,e,t){if(e===t)return"Same node";const i=n.structures.get(e),r=n.structures.get(t);return!i||!r?"Missing structure":!ic(i.kind)||!ic(r.kind)?"Pipes link Extractors, Relays, and HQ":Zx(n,e,t)?"Already piped":we({q:i.q,r:i.r},{q:r.q,r:r.r})>Qx(i,r)+1e-6?"Out of pipe range":null}function rc(n,e,t){return Lc(n,e,t)!==null?!1:(n.pipes.push({id:$n("pipe"),a:e,b:t}),!0)}function Ed(n,e){n.pipes=n.pipes.filter(t=>t.id!==e)}function s_(n,e,t,i){const r=n.pipes.find(c=>c.id===e);if(!r)return!1;const s=t==="a"?r.b:r.a,o=t==="a"?r.a:r.b;if(i===s)return!1;if(i===o)return!0;if(!n.structures.has(i))return!1;const a=n.pipes.findIndex(c=>c.id===e);return a<0?!1:(n.pipes.splice(a,1),Lc(n,s,i)!==null?(n.pipes.splice(a,0,r),!1):(t==="a"?r.a=i:r.b=i,n.pipes.splice(a,0,r),!0))}function x0(n,e,t,i){let r=null;for(const s of n.pipes){const o=n.structures.get(s.a),a=n.structures.get(s.b);if(!o||!a)continue;const l=tt(o.q,o.r),c=tt(a.q,a.r),u=jx(e,t,l.x,l.y,c.x,c.y);if(u>i||r&&u>=r.d)continue;const d=ut(e,t,l.x,l.y),f=ut(e,t,c.x,c.y);r={pipeId:s.id,end:d<=f?"a":"b",d:u}}return r?{pipeId:r.pipeId,end:r.end,dist:r.d}:null}function Vl(n,e){const t=we(e,Vx);return{iron:8+t*3,crystal:t>=6?1:0}}function _0(n,e){if(!On(e,n.radius))return"Off the map";const t=n.tiles.get(de(e.q,e.r));if(!t)return"Off the map";if(t.claimed)return"Already claimed";if(!Ct(e).some(o=>n.tiles.get(de(o.q,o.r))?.claimed))return"Must expand from claimed land";const r=Vl(n,e);if(n.iron<r.iron)return"Not enough iron";if(n.crystal<r.crystal)return"Not enough crystal";n.iron-=r.iron,n.crystal-=r.crystal,t.claimed=!0,bd(n);const s=bv(n,t);return s&&(n.toast=s,n.toastT=2.8),null}function M0(n,e,t){const i=Ur(n,e,t);if(i)return i;const r=lt(e);if(n.iron<r.costIron)return"Not enough iron";if(n.crystal<r.costCrystal)return"Not enough crystal";const s=n.tiles.get(de(t.q,t.r));if(!s)return"Off the map";n.iron-=r.costIron,n.crystal-=r.costCrystal;const o=$n(e),a={id:o,kind:e,q:t.q,r:t.r,hp:r.maxHp,maxHp:r.maxHp,tier:0,branch:null,powered:r.isGenerator,powerRatio:r.isGenerator?1:0,firing:!1,cooldown:0,storedJ:0,extractBuffer:0,angle:0,flash:0,recoil:0,charge:0,powerFill:0,specialCharge:0,specialReadyT:0,overdriveT:0,netSupplyW:0,netDemandW:0,dropT:.46,empT:0};n.structures.set(o,a),s.structureId=o,n.built+=1;const l=tt(t.q,t.r);for(let c=0;c<14;c++){const u=Math.PI*2*c/14;n.particles.push({x:l.x,y:l.y,vx:Math.cos(u)*(40+c%3*18),vy:Math.sin(u)*(40+c%3*18),life:.28+c%4*.04,maxLife:.4,size:2.2,color:c%2===0?"#7af0ff":"#fde68a",kind:"spark",z:4,vz:30})}return n.particles.push({x:l.x,y:l.y,vx:0,vy:0,life:.32,maxLife:.32,size:16,color:"#7af0ff",kind:"ring",z:.6}),bd(n),null}function Td(n,e,t){const i=n.structures.get(e);if(!i)return"No structure";const r=nd(i);if(!r)return"Cannot upgrade";const s=yp(i.tier+1);if(n.hqTier<s)return"Tech locked";const o=g0(r);if(n.iron<r.iron)return"Not enough iron";if(n.crystal<r.crystal)return"Not enough crystal";if(n.rare<o)return"Not enough rare";if(Bl(i)&&!t)return n.pendingBranchId=e,"Choose a Tier 3 specialization";n.iron-=r.iron,n.crystal-=r.crystal,n.rare-=o,Bl(i)&&t?(i.branch=t,i.tier=2):i.tier+=1,i.flash=.7,i.dropT=.46,n.pendingBranchId===e&&(n.pendingBranchId=null);const a=tt(i.q,i.r),l=i.tier>=2?i.branch==="b"?"#10b981":"#f43f5e":"#f59e0b";for(let c=0;c<18;c++){const u=Math.PI*2*c/18;n.particles.push({x:a.x,y:a.y,vx:Math.cos(u)*(52+c%4*16),vy:Math.sin(u)*(52+c%4*16),life:.32+c%5*.04,maxLife:.48,size:2.4,color:c%2===0?l:"#f8fafc",kind:"spark",z:6,vz:42})}return n.particles.push({x:a.x,y:a.y,vx:0,vy:0,life:.38,maxLife:.38,size:20,color:l,kind:"ring",z:.8}),n.particles.push({x:a.x,y:a.y,vx:0,vy:0,life:.16,maxLife:.16,size:12,color:"#fff7d6",kind:"flash",z:8}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("upgrade"),null}function o_(n,e){if(e===tr)return;const t=n.structures.get(e);if(!t||t.kind==="hq")return;const i=id(t);n.iron+=i.iron,n.crystal+=i.crystal,n.rare+=n_(t,i);const r=n.wires.filter(a=>a.a===e||a.b===e).map(a=>a.id);for(const a of r)cd(n,a);const s=n.pipes.filter(a=>a.a===e||a.b===e).map(a=>a.id);for(const a of s)Ed(n,a);const o=n.tiles.get(de(t.q,t.r));o&&o.structureId===e&&(o.structureId=null),n.structures.delete(e),n.selectedStructureId===e&&(n.selectedStructureId=null),n.wireFromId===e&&(n.wireFromId=null),n.pipeFromId===e&&(n.pipeFromId=null),n.pendingBranchId===e&&(n.pendingBranchId=null)}function sc(n=Math.random()*1e9|0){const e=cg(n,of),t={id:"hq",kind:"hq",q:0,r:0,hp:po,maxHp:po,tier:0,powered:!0,powerRatio:1,firing:!1,cooldown:0,storedJ:0,extractBuffer:0,angle:0,flash:0,branch:null,recoil:0,charge:0,powerFill:1,specialCharge:0,specialReadyT:0,overdriveT:0,netSupplyW:op,netDemandW:0,dropT:0,empT:0},i={seed:n,radius:of,tiles:e.tiles,structures:new Map([["hq",t]]),wires:[],pipes:[],enemies:[],projectiles:[],particles:[],floats:[],drops:[],packets:[],pulses:[],iron:ig,crystal:rg,rare:sg,hqHp:po,hqMaxHp:po,hqTier:1,hqChargeKJ:0,hqChargeRateW:0,relicBonusW:0,pendingUnlocks:[],newTech:[],wave:0,maxWaves:Cs,phase:"prep",prepLeft:0,speed:1,hoverHex:null,spawnQueue:[],grid:{supplyW:_p(1),demandW:0,brownout:!1,overload:!1,networks:1,lineLossW:0},time:0,kills:0,built:0,toast:"",toastT:0,selectedHex:null,selectedStructureId:null,wireFromId:null,pipeFromId:null,mode:"inspect",buildKind:null,wireTier:1,selectedWireId:null,selectedPipeId:null,pendingBranchId:null,pathPreview:[],shake:0,won:!1,sfx:[],pendingBuildHex:null},r=i.tiles.get(de(0,0));return r&&(r.structureId="hq"),bd(i),i.pathPreview=f0(i),Ln(i,0),i}function a_(n,e){if(n.phase==="victory"||n.phase==="defeat"){Of(n,e);return}const t=e*n.speed;n.time+=t,n.toastT>0&&(n.toastT-=e),n.shake>0&&(n.shake=Math.max(0,n.shake-e*8)),F1(n,t),Wx(n,t),v1(n,t),i_(n,t),Ln(n,t),av(n,t),Of(n,t),n.hqHp<=0&&(n.phase="defeat",n.toast="HQ offline",n.toastT=4)}function Of(n,e){for(const t of n.particles)t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vy+=18*e;n.particles=n.particles.filter(t=>t.life>0).slice(-240);for(const t of n.floats)t.life-=e,t.y-=22*e;n.floats=n.floats.filter(t=>t.life>0);for(const t of n.enemies)t.recoil>0&&(t.recoil=Math.max(0,t.recoil-e*5));for(const t of n.structures.values())t.flash>0&&(t.flash=Math.max(0,t.flash-e)),t.recoil>0&&(t.recoil=Math.max(0,t.recoil-e*6)),t.firing&&t.flash<=0&&(t.firing=!1),(t.dropT??0)>0&&(t.dropT=Math.max(0,t.dropT-e*2.4))}function Dn(n){return n.phase==="combat"}function ql(n,e){const t=n.tiles.get(de(e.q,e.r));return!t||t.claimed?!1:Ct(e).some(i=>n.tiles.get(de(i.q,i.r))?.claimed)}function y0(n){if(n.phase!=="prep")return;n.wave+=1;const e=d0(n,n.wave);n.pathPreview=e.preview,Dx(n),n.mode="inspect",n.buildKind=null,n.pendingBuildHex=null,n.wireFromId=null,n.pipeFromId=null,n.toast=`Wave ${n.wave} inbound`,n.toastT=2.4}function To(n,e){if(Dn(n)&&e!=="inspect"){n.toast="Wave Active — Build Locked",n.toastT=1.8;return}n.mode=e,n.wireFromId=null,n.pipeFromId=null,e!=="build"&&(n.buildKind=null,n.pendingBuildHex=null)}function c_(n){n.speed=n.speed===1?2:1}function Yc(n){n.selectedHex=null,n.selectedStructureId=null,n.selectedWireId=null,n.selectedPipeId=null,n.pendingBranchId=null}function l_(n,e){const t=n.tiles.get(de(e.q,e.r));if(!t){n.selectedHex=null,n.selectedStructureId=null;return}n.selectedHex=e,n.selectedStructureId=t.structureId,n.selectedWireId=null,n.selectedPipeId=null}function S0(n){if(n.mode!=="build"||!n.buildKind||!n.pendingBuildHex)return"Select a valid hex";if(Dn(n))return"Wave Active — Build Locked";const e=n.pendingBuildHex,t=M0(n,n.buildKind,e);if(t)return t;const i=lt(n.buildKind);return n.pendingBuildHex=null,n.buildKind=null,n.mode="inspect",Ln(n,0),`${i.name} online`}function u_(n){n.pendingBuildHex=null,n.buildKind=null,(n.mode==="build"||n.mode==="wire"||n.mode==="pipe")&&(n.mode="inspect"),n.wireFromId=null,n.pipeFromId=null}function b0(n){if(Dn(n))return"Wave Active — Build Locked";if(!n.selectedHex)return"Select a frontier hex";const e=_0(n,n.selectedHex);return e||(Ln(n,0),n.toast&&/relic|capacitor/i.test(n.toast)?n.toast:"Territory claimed")}function d_(n){if(Dn(n))return"Wave Active — Build Locked";const e=n.selectedStructureId,t=e?n.structures.get(e):void 0;return!t||t.kind!=="extractor"?"Select an extractor":r_(n,t.id)?"Pipe locked":"No pipe route to HQ"}function f_(n,e){n.wires.find(i=>i.id===e)&&(n.selectedWireId=e,n.selectedPipeId=null,n.selectedHex=null,n.selectedStructureId=null,n.pendingBranchId=null)}function h_(n,e){n.pipes.find(i=>i.id===e)&&(n.selectedPipeId=e,n.selectedWireId=null,n.selectedHex=null,n.selectedStructureId=null,n.pendingBranchId=null)}function w0(n){if(Dn(n))return"Wave Active — Build Locked";if(!n.selectedPipeId)return"Select a pipe";const e=n.pipes.find(t=>t.id===n.selectedPipeId);return e?(Ed(n,e.id),n.selectedPipeId=null,"Pipe deleted"):"Missing pipe"}function E0(n){if(Dn(n))return"Wave Active — Build Locked";if(!n.selectedWireId)return"Select a wire";const e=h1(n,n.selectedWireId);return e?(n.selectedWireId=null,Ln(n,0),e.iron||e.crystal?`Wire deleted · +${e.iron} Fe${e.crystal?` · +${e.crystal} ◆`:""}`:"Wire deleted"):"Missing wire"}function Xl(n,e,t,i,r){const s=n.tiles.get(de(e.q,e.r));if(!s||_1(n,e,t))return null;if(n.mode==="inspect"){const o=t??tt(e.q,e.r),a=tt(e.q,e.r);if(!(!!s.structureId&&Math.hypot(o.x-a.x,o.y-a.y)<11)){const c=zl(n,o.x,o.y,22),u=x0(n,o.x,o.y,20);let d=null;if(i&&r?d=(r.dist??0)<=(i.dist??0)?"pipe":"wire":r?d="pipe":i?d="wire":c&&u?d=u.dist<=c.dist?"pipe":"wire":u?d="pipe":c&&(d="wire"),d==="pipe"){const f=r??u;if(f)return h_(n,f.pipeId),"Resource Pipe selected"}if(d==="wire"){const f=i??c;if(f){f_(n,f.wireId);const h=n.wires.find(x=>x.id===f.wireId),p=h?An[h.tier]:null;return h&&p?`${p.name} · ${Math.round(h.flowW)} / ${p.capacityW} W`:"Wire selected"}}}}if(l_(n,e),Dn(n)&&n.mode!=="inspect")return"Wave Active — Build Locked";if(n.mode==="build"&&n.buildKind){if(!s.visible)return"Shrouded in fog";const o=Ur(n,n.buildKind,e);return o||(n.pendingBuildHex={q:e.q,r:e.r},null)}if(n.mode==="wire"){if(!s.structureId){const a=t??tt(e.q,e.r),l=zl(n,a.x,a.y,18);if(l){n.selectedWireId=l.wireId;const c=n.wires.find(d=>d.id===l.wireId),u=c?An[c.tier]:null;return u?`${u.name} · ${u.capacityW} W`:"Wire selected"}return n.wireFromId=null,"Need node"}if(!n.wireFromId)return n.wireFromId=s.structureId,`${An[n.wireTier].short} · ●`;if(n.wireFromId===s.structureId)return n.wireFromId=null,null;const o=ad(n,n.wireFromId,s.structureId);return o||(Wp(n,n.wireFromId,s.structureId),n.wireFromId=s.structureId,Ln(n,0),"Wire locked")}if(n.mode==="pipe"){if(!s.structureId)return n.pipeFromId=null,"Need node";if(!n.pipeFromId){const a=n.structures.get(s.structureId);return!a||!ic(a.kind)?"Need Extractor, Relay, or HQ":(n.pipeFromId=s.structureId,"PIPE · ●")}if(n.pipeFromId===s.structureId)return n.pipeFromId=null,null;const o=Lc(n,n.pipeFromId,s.structureId);return o||(rc(n,n.pipeFromId,s.structureId),n.pipeFromId=s.structureId,"Conduit locked")}return null}function p_(n,e){if(Dn(n))return"Wave Active — Build Locked";if(n.selectedWireId&&!n.selectedStructureId)return T0(n,n.selectedWireId);if(!n.selectedStructureId)return"Select a structure";const t=Td(n,n.selectedStructureId,e);return t||Ln(n,0),t||(n.pendingBranchId?"Choose a Tier 3 specialization":"Tech tier increased")}function m_(n,e){if(Dn(n))return"Wave Active — Build Locked";const t=n.pendingBranchId??n.selectedStructureId;if(!t)return"Select a turret";const i=Td(n,t,e);return i||(Ln(n,0),n.pendingBranchId=null),i??"Specialization locked"}function g_(n,e){if(Dn(n)){n.toast="Wave Active — Build Locked",n.toastT=1.8;return}if(!xc(n,e)){n.toast="Tech locked",n.toastT=1.8;return}n.wireTier=e}function T0(n,e){if(Dn(n))return"Wave Active — Build Locked";const t=d1(n,e);if(t)return t;const i=n.wires.find(r=>r.id===e);return n.selectedWireId=e,Ln(n,0),i?`${An[i.tier].name} online`:"Cable upgraded"}function v_(n){return Dn(n)?"Wave Active — Build Locked":!n.selectedStructureId||n.selectedStructureId==="hq"?"Cannot sell HQ":(o_(n,n.selectedStructureId),n.selectedStructureId=null,Ln(n,0),"Structure recycled")}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ad="187",x_=0,Bf=1,__=2,Ao=1,M_=2,mo=3,ur=0,kn=1,jt=2,ws=0,Ro=1,Fr=2,zf=3,Hf=4,y_=5,ms=100,S_=101,b_=102,w_=103,E_=104,T_=200,A_=201,R_=202,C_=203,A0=204,R0=205,I_=206,P_=207,L_=208,D_=209,N_=210,U_=211,F_=212,k_=213,O_=214,$l=0,Yl=1,Kl=2,Wo=3,Jl=4,Zl=5,Ql=6,jl=7,C0=0,B_=1,z_=2,Hi=0,I0=1,P0=2,L0=3,Dc=4,D0=5,N0=6,U0=7,F0=300,ks=301,Go=302,Kc=303,Jc=304,Vo=1e3,zi=1001,eu=1002,Mn=1003,H_=1004,la=1005,Fn=1006,Zc=1007,rr=1008,Gn=1009,k0=1010,O0=1011,qo=1012,Rd=1013,Ei=1014,Si=1015,Ti=1016,Cd=1017,Id=1018,Os=1020,B0=35902,z0=35899,H0=1021,W0=1022,bi=1023,dr=1026,sr=1027,G0=1028,Pd=1029,kr=1030,Ld=1031,Dd=1033,Va=33776,qa=33777,Xa=33778,$a=33779,tu=35840,nu=35841,iu=35842,ru=35843,su=36196,ou=37492,au=37496,cu=37488,lu=37489,oc=37490,uu=37491,du=37808,fu=37809,hu=37810,pu=37811,mu=37812,gu=37813,vu=37814,xu=37815,_u=37816,Mu=37817,yu=37818,Su=37819,bu=37820,wu=37821,Eu=36492,Tu=36494,Au=36495,Ru=36283,Cu=36284,ac=36285,Iu=36286,W_=3200,Pu=0,G_=1,ir="",Pn="srgb",cc="srgb-linear",lc="linear",Tt="srgb",Qc=7680,V_=519,q_=512,X_=513,$_=514,V0=515,Y_=516,K_=517,q0=518,X0=519,J_=35044,Wf="300 es",ci=2e3,Xo=2001;function Z_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function uc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q_(){const n=uc("canvas");return n.style.display="block",n}const Gf={};function Vf(...n){const e="THREE."+n.shift();console.log(e,...n)}function $0(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=$0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function bt(...n){n=$0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ya(...n){const e=n.join(" ");e in Gf||(Gf[e]=!0,Ge(...n))}function j_(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const eM={[$l]:$l,[Kl]:Ql,[Jl]:Jl,[Wo]:Zl,[Yl]:Yl,[Ql]:Kl,[jl]:jl,[Zl]:Wo};class Gr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qf=1234567;const Co=Math.PI/180,$o=180/Math.PI;function Ks(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Nd(n,e){return(n%e+e)%e}function tM(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function nM(n,e,t){return n!==e?(t-n)/(e-n):0}function Io(n,e,t){return(1-t)*n+t*e}function iM(n,e,t,i){return Io(n,e,1-Math.exp(-t*i))}function rM(n,e=1){return e-Math.abs(Nd(n,e*2)-e)}function sM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function oM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function aM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cM(n,e){return n+Math.random()*(e-n)}function lM(n){return n*(.5-Math.random())}function uM(n){n!==void 0&&(qf=n);let e=qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dM(n){return n*Co}function fM(n){return n*$o}function hM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function pM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Y0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mM(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),h=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*h,a*u,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ud(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function K0(n,e){if(e.constructor===Float32Array)return n;const t=Ud(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function J0(n,e){if(e.constructor===Float32Array)return n;const t=Ud(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const gM={DEG2RAD:Co,RAD2DEG:$o,generateUUID:Ks,clamp:ct,euclideanModulo:Nd,mapLinear:tM,inverseLerp:nM,lerp:Io,damp:iM,pingpong:rM,smoothstep:sM,smootherstep:oM,randInt:aM,randFloat:cM,randFloatSpread:lM,seededRandom:uM,degToRad:dM,radToDeg:fM,isPowerOfTwo:hM,ceilPowerOfTwo:pM,floorPowerOfTwo:Y0,setQuaternionFromProperEuler:mM,normalize:J0,denormalize:K0};class Oe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],p=s[o+2],x=s[o+3];if(d!==x||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*x;m<0&&(f=-f,h=-h,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){const _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b,l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+x*a}else{l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+x*a;const _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-a*h,e[t+2]=c*p+u*h+a*f-l*d,e[t+3]=u*p-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),h=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){const h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jc=new N,Xf=new Vr;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],x=r[0],m=r[3],g=r[6],_=r[1],b=r[4],M=r[7],A=r[2],R=r[5],v=r[8];return s[0]=o*x+a*_+l*A,s[3]=o*m+a*b+l*R,s[6]=o*g+a*M+l*v,s[1]=c*x+u*_+d*A,s[4]=c*m+u*b+d*R,s[7]=c*g+u*M+d*v,s[2]=f*x+h*_+p*A,s[5]=f*m+h*b+p*R,s[8]=f*g+h*M+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,p=t*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ya("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return Ya("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return Ya("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const el=new Je,$f=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vM(){const n={enabled:!0,workingColorSpace:cc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=Es(r.r),r.g=Es(r.g),r.b=Es(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ir?lc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cc]:{primaries:e,whitePoint:i,transfer:lc,toXYZ:$f,fromXYZ:Yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:$f,fromXYZ:Yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}const pt=vM();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let es;class xM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{es===void 0&&(es=uc("canvas")),es.width=e.width,es.height=e.height;const r=es.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=uc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _M=0;class Fd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(tl(r[o].image)):s.push(tl(r[o]))}else s=tl(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function tl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xM.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let MM=0;const nl=new N;class Rn extends Gr{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,i=zi,r=zi,s=Fn,o=rr,a=bi,l=Gn,c=Rn.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=Ks(),this.name="",this.source=new Fd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vo:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case eu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vo:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case eu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=F0;Rn.DEFAULT_ANISOTROPY=1;class Vt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,M=(h+1)/2,A=(g+1)/2,R=(u+f)/4,v=(d+x)/4,S=(p+m)/4;return b>M&&b>A?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=R/i,s=v/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=R/r,s=S/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=v/s,r=S/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yM extends Gr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fd(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends yM{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Z0 extends Rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class SM extends Rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Lt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,f,h,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,h,p,x,m)}set(e,t,i,r,s,o,a,l,c,u,d,f,h,p,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ts.setFromMatrixColumn(e,0).length(),s=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,h=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,p=c*u,x=c*d;t[0]=f+x*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,p=c*u,x=c*d;t[0]=f-x*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,h=o*d,p=a*u,x=a*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,h=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-x*d}else if(e.order==="XZY"){const f=o*l,h=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bM,e,wM)}lookAt(e,t,i){const r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ji.crossVectors(i,zn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ji.crossVectors(i,zn)),Ji.normalize(),ua.crossVectors(zn,Ji),r[0]=Ji.x,r[4]=ua.x,r[8]=zn.x,r[1]=Ji.y,r[5]=ua.y,r[9]=zn.y,r[2]=Ji.z,r[6]=ua.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],b=i[7],M=i[11],A=i[15],R=r[0],v=r[4],S=r[8],D=r[12],L=r[1],O=r[5],V=r[9],Z=r[13],k=r[2],Y=r[6],U=r[10],G=r[14],te=r[3],K=r[7],se=r[11],fe=r[15];return s[0]=o*R+a*L+l*k+c*te,s[4]=o*v+a*O+l*Y+c*K,s[8]=o*S+a*V+l*U+c*se,s[12]=o*D+a*Z+l*G+c*fe,s[1]=u*R+d*L+f*k+h*te,s[5]=u*v+d*O+f*Y+h*K,s[9]=u*S+d*V+f*U+h*se,s[13]=u*D+d*Z+f*G+h*fe,s[2]=p*R+x*L+m*k+g*te,s[6]=p*v+x*O+m*Y+g*K,s[10]=p*S+x*V+m*U+g*se,s[14]=p*D+x*Z+m*G+g*fe,s[3]=_*R+b*L+M*k+A*te,s[7]=_*v+b*O+M*Y+A*K,s[11]=_*S+b*V+M*U+A*se,s[15]=_*D+b*Z+M*G+A*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*h-c*f,b=a*h-c*d,M=a*f-l*d,A=o*h-c*u,R=o*f-l*u,v=o*d-a*u;return t*(x*_-m*b+g*M)-i*(p*_-m*A+g*R)+r*(p*b-x*A+g*v)-s*(p*M-x*R+m*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*a-i*o,b=t*l-r*o,M=t*c-s*o,A=i*l-r*a,R=i*c-s*a,v=r*c-s*l,S=u*x-d*p,D=u*m-f*p,L=u*g-h*p,O=d*m-f*x,V=d*g-h*x,Z=f*g-h*m,k=_*Z-b*V+M*O+A*L-R*D+v*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/k;return e[0]=(a*Z-l*V+c*O)*Y,e[1]=(r*V-i*Z-s*O)*Y,e[2]=(x*v-m*R+g*A)*Y,e[3]=(f*R-d*v-h*A)*Y,e[4]=(l*L-o*Z-c*D)*Y,e[5]=(t*Z-r*L+s*D)*Y,e[6]=(m*M-p*v-g*b)*Y,e[7]=(u*v-f*M+h*b)*Y,e[8]=(o*V-a*L+c*S)*Y,e[9]=(i*L-t*V-s*S)*Y,e[10]=(p*R-x*M+g*_)*Y,e[11]=(d*M-u*R-h*_)*Y,e[12]=(a*D-o*O-l*S)*Y,e[13]=(t*O-i*D+r*S)*Y,e[14]=(x*b-p*A-m*_)*Y,e[15]=(u*A-d*b+f*_)*Y,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,p=s*d,x=o*u,m=o*d,g=a*d,_=l*c,b=l*u,M=l*d,A=i.x,R=i.y,v=i.z;return r[0]=(1-(x+g))*A,r[1]=(h+M)*A,r[2]=(p-b)*A,r[3]=0,r[4]=(h-M)*R,r[5]=(1-(f+g))*R,r[6]=(m+_)*R,r[7]=0,r[8]=(p+b)*v,r[9]=(m-_)*v,r[10]=(1-(f+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ts.set(r[0],r[1],r[2]).length();const a=ts.set(r[4],r[5],r[6]).length(),l=ts.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ei.copy(this);const c=1/o,u=1/a,d=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ci,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===ci)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Xo)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ci,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r);let p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===ci)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Xo)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ts=new N,ei=new Lt,bM=new N(0,0,0),wM=new N(1,1,1),Ji=new N,ua=new N,zn=new N,Kf=new Lt,Jf=new Vr;class fr{constructor(e=0,t=0,i=0,r=fr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fr.DEFAULT_ORDER="XYZ";class kd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let EM=0;const Zf=new N,ns=new Vr,Ci=new Lt,da=new N,ao=new N,TM=new N,AM=new Vr,Qf=new N(1,0,0),jf=new N(0,1,0),eh=new N(0,0,1),th={type:"added"},RM={type:"removed"},is={type:"childadded",child:null},il={type:"childremoved",child:null};class Yt extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:EM++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new N,t=new fr,i=new Vr,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Je}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?da.copy(e):da.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(ao,da,this.up):Ci.lookAt(da,ao,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),ns.setFromRotationMatrix(Ci),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),is.child=e,this.dispatchEvent(is),is.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(RM),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,TM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,AM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new N(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class He extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const CM={type:"move"};class rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(CM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new He;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ot{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=pt.workingColorSpace){if(e=Nd(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sl(o,s,e+1/3),this.g=sl(o,s,e),this.b=sl(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pn){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){const i=Q0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return pt.workingToColorSpace(bn.copy(this),e),Math.round(ct(bn.r*255,0,255))*65536+Math.round(ct(bn.g*255,0,255))*256+Math.round(ct(bn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(bn.copy(this),t);const i=bn.r,r=bn.g,s=bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Pn){pt.workingToColorSpace(bn.copy(this),e);const t=bn.r,i=bn.g,r=bn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(fa);const i=Io(Zi.h,fa.h,t),r=Io(Zi.s,fa.s,t),s=Io(Zi.l,fa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new ot;ot.NAMES=Q0;class Od{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ot(e),this.near=t,this.far=i}clone(){return new Od(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class j0 extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ti=new N,Ii=new N,ol=new N,Pi=new N,rs=new N,ss=new N,nh=new N,al=new N,cl=new N,ll=new N,ul=new Vt,dl=new Vt,fl=new Vt;class ii{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ti.subVectors(e,t),r.cross(ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ti.subVectors(r,t),Ii.subVectors(i,t),ol.subVectors(e,t);const o=ti.dot(ti),a=ti.dot(Ii),l=ti.dot(ol),c=Ii.dot(Ii),u=Ii.dot(ol),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return s.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,i),fl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ul,s.x),o.addScaledVector(dl,s.y),o.addScaledVector(fl,s.z),o}static isFrontFacing(e,t,i,r){return ti.subVectors(i,t),Ii.subVectors(e,t),ti.cross(Ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ti.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return ii.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;rs.subVectors(r,i),ss.subVectors(s,i),al.subVectors(e,i);const l=rs.dot(al),c=ss.dot(al);if(l<=0&&c<=0)return t.copy(i);cl.subVectors(e,r);const u=rs.dot(cl),d=ss.dot(cl);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(rs,o);ll.subVectors(e,s);const h=rs.dot(ll),p=ss.dot(ll);if(p>=0&&h<=p)return t.copy(s);const x=h*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(ss,a);const m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return nh.subVectors(s,r),a=(d-u)/(d-u+(h-p)),t.copy(r).addScaledVector(nh,a);const g=1/(m+x+f);return o=x*g,a=f*g,t.copy(i).addScaledVector(rs,o).addScaledVector(ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Js{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(s,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),pa.subVectors(this.max,co),os.subVectors(e.a,co),as.subVectors(e.b,co),cs.subVectors(e.c,co),Qi.subVectors(as,os),ji.subVectors(cs,as),Sr.subVectors(os,cs);let t=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-Sr.z,Sr.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,Sr.z,0,-Sr.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-Sr.y,Sr.x,0];return!hl(t,os,as,cs,pa)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,os,as,cs,pa))?!1:(ma.crossVectors(Qi,ji),t=[ma.x,ma.y,ma.z],hl(t,os,as,cs,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new N,new N,new N,new N,new N,new N,new N,new N],ni=new N,ha=new Js,os=new N,as=new N,cs=new N,Qi=new N,ji=new N,Sr=new N,co=new N,pa=new N,ma=new N,br=new N;function hl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){br.fromArray(n,s);const a=r.x*Math.abs(br.x)+r.y*Math.abs(br.y)+r.z*Math.abs(br.z),l=e.dot(br),c=t.dot(br),u=i.dot(br);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Jt=new N,ga=new Oe;let IM=0;class Nr extends Gr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:IM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=J_,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?Ud(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):K0(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):J0(e,this.array)}}class em extends Nr{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class tm extends Nr{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends Nr{constructor(e,t,i){super(new Float32Array(e),t,i)}}const PM=new Js,lo=new N,pl=new N;class Nc{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):PM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);const t=lo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(pl)),this.expandByPoint(lo.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let LM=0;const Kn=new Lt,ml=new Yt,ls=new N,Hn=new Js,uo=new Js,vn=new N;class mn extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LM++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z_(e)?tm:em)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(Hn.min,uo.min),Hn.expandByPoint(vn),vn.addVectors(Hn.max,uo.max),Hn.expandByPoint(vn)):(Hn.expandByPoint(uo.min),Hn.expandByPoint(uo.max))}Hn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)vn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(vn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)vn.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(e,c),vn.add(ls)),r=Math.max(r,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Nr(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new N,l[D]=new N;const u=new N,d=new N,f=new N,h=new Oe,p=new Oe,x=new Oe,m=new N,g=new N;function _(D,L,O){c[D]=c[L]=c[O]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,O),h.fromBufferAttribute(s,D),p.fromBufferAttribute(s,L),x.fromBufferAttribute(s,O),d.sub(u),f.sub(u),p.sub(h),x.sub(h);const V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(V),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(V),a[D].add(m),a[L].add(m),a[O].add(m),l[D].add(g),l[L].add(g),l[O].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,L=b.length;D<L;++D){const O=b[D],V=O.start,Z=O.count;for(let k=V,Y=V+Z;k<Y;k+=3)_(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const M=new N,A=new N,R=new N,v=new N;function S(D){R.fromBufferAttribute(r,D),v.copy(R);const L=a[D];M.copy(L),M.sub(R.multiplyScalar(R.dot(L))).normalize(),A.crossVectors(v,L);const V=A.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,V)}for(let D=0,L=i.count;D<L;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let f=0,h=e.count;f<h;f+=3){const p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let h=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new Nr(f,u,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gl=new N,DM=new N,NM=new Je;class Ui{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=gl.subVectors(i,t).cross(DM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(gl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||NM.getNormalMatrix(e),r=this.coplanarPoint(gl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let UM=0;class Zs extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Ro,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=A0,this.blendDst=R0,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=V_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qc,this.stencilZFail=Qc,this.stencilZPass=Qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Di=new N,vl=new N,va=new N,xa=new N;class Bd{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){vl.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(vl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=xa.dot(this.direction),l=-xa.dot(va),c=xa.lengthSq(),u=Math.abs(1-o*o);let d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=s*u,d>=0)if(f>=-p)if(f<=p){const x=1/u;d*=x,f*=x,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(vl).addScaledVector(va,f),h}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);const i=Di.dot(this.direction),r=Di.dot(Di)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=i.x-o.x,_=i.y-o.y,b=i.z-o.z,M=Math.abs(l),A=Math.abs(c),R=Math.abs(u);let v,S,D,L,O,V,Z,k,Y,U,G,te;if(M>=A&&M>=R?(D=l,V=d,Y=p,te=g,l>=0?(v=c,S=u,L=f,O=h,Z=x,k=m,U=_,G=b):(v=u,S=c,L=h,O=f,Z=m,k=x,U=b,G=_)):A>=R?(D=c,V=f,Y=x,te=_,c>=0?(v=u,S=l,L=h,O=d,Z=m,k=p,U=b,G=g):(v=l,S=u,L=d,O=h,Z=p,k=m,U=g,G=b)):(D=u,V=h,Y=m,te=b,u>=0?(v=l,S=c,L=d,O=f,Z=p,k=x,U=g,G=_):(v=c,S=l,L=f,O=d,Z=x,k=p,U=_,G=g)),D===0)return null;const K=v/D,se=S/D,fe=1/D,De=L-K*V,Ve=O-se*V,ne=Z-K*Y,ye=k-se*Y,Re=U-K*te,Be=G-se*te,Me=Re*ye-Be*ne,qe=De*Be-Ve*Re,Dt=ne*Ve-ye*De;if(r){if(Me<0||qe<0||Dt<0)return null}else if((Me<0||qe<0||Dt<0)&&(Me>0||qe>0||Dt>0))return null;const ze=Me+qe+Dt;if(ze===0)return null;const gt=fe*(Me*V+qe*Y+Dt*te);return(ze>0?gt<0:gt>0)?null:this.at(gt/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fn extends Zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=C0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ih=new Lt,wr=new Bd,_a=new Nc,rh=new N,Ma=new N,ya=new N,Sa=new N,xl=new N,ba=new N,sh=new N,wa=new N;class _t extends Yt{constructor(e=new mn,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(xl.fromBufferAttribute(d,e),o?ba.addScaledVector(xl,u):ba.addScaledVector(xl.sub(t),u))}t.add(ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(_a.containsPoint(wr.origin)===!1&&(wr.intersectSphere(_a,rh)===null||wr.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(ih.copy(s).invert(),wr.copy(e.ray).applyMatrix4(ih),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,A=b;M<A;M+=3){const R=a.getX(M),v=a.getX(M+1),S=a.getX(M+2);r=Ea(this,g,e,i,c,u,d,R,v,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){const _=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=Ea(this,o,e,i,c,u,d,_,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,A=b;M<A;M+=3){const R=M,v=M+1,S=M+2;r=Ea(this,g,e,i,c,u,d,R,v,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){const _=m,b=m+1,M=m+2;r=Ea(this,o,e,i,c,u,d,_,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function FM(n,e,t,i,r,s,o,a){let l;if(e.side===kn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ur,a),l===null)return null;wa.copy(a),wa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:n}}function Ea(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ma),n.getVertexPosition(l,ya),n.getVertexPosition(c,Sa);const u=FM(n,e,t,i,Ma,ya,Sa,sh);if(u){const d=new N;ii.getBarycoord(sh,Ma,ya,Sa,d),r&&(u.uv=ii.getInterpolatedAttribute(r,a,l,c,d,new Oe)),s&&(u.uv1=ii.getInterpolatedAttribute(s,a,l,c,d,new Oe)),o&&(u.normal=ii.getInterpolatedAttribute(o,a,l,c,d,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new N,materialIndex:0};ii.getNormal(Ma,ya,Sa,f.normal),u.face=f,u.barycoord=d}return u}class kM extends Rn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Mn,u=Mn,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Er=new Nc,OM=new Oe(.5,.5),Ta=new N;class Yo{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],b=s[13],M=s[14],A=s[15];if(r[0].setComponents(c-o,h-u,g-p,A-_).normalize(),r[1].setComponents(c+o,h+u,g+p,A+_).normalize(),r[2].setComponents(c+a,h+d,g+x,A+b).normalize(),r[3].setComponents(c-a,h-d,g-x,A-b).normalize(),i)r[4].setComponents(l,f,m,M).normalize(),r[5].setComponents(c-l,h-f,g-m,A-M).normalize();else if(r[4].setComponents(c-l,h-f,g-m,A-M).normalize(),t===ci)r[5].setComponents(c+l,h+f,g+m,A+M).normalize();else if(t===Xo)r[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);const t=OM.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ta.x=r.normal.x>0?e.max.x:e.min.x,Ta.y=r.normal.y>0?e.max.y:e.min.y,Ta.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const oh=new Lt;class zd{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];oh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Yo),i[r].setFromProjectionMatrix(oh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yo),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new zd().copy(this)}}class Uc extends Zs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dc=new N,fc=new N,ah=new Lt,fo=new Bd,Aa=new Nc,_l=new N,ch=new N;class Hd extends Yt{constructor(e=new mn,t=new Uc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)dc.fromBufferAttribute(t,r-1),fc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=dc.distanceTo(fc);e.setAttribute("lineDistance",new mt(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(r),Aa.radius+=s,e.ray.intersectsSphere(Aa)===!1)return;ah.copy(r).invert(),fo.copy(e.ray).applyMatrix4(ah);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=h,m=p-1;x<m;x+=c){const g=u.getX(x),_=u.getX(x+1),b=Ra(this,e,fo,l,g,_,x);b&&t.push(b)}if(this.isLineLoop){const x=u.getX(p-1),m=u.getX(h),g=Ra(this,e,fo,l,x,m,p-1);g&&t.push(g)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,m=p-1;x<m;x+=c){const g=Ra(this,e,fo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=Ra(this,e,fo,l,p-1,h,p-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ra(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(dc.fromBufferAttribute(a,r),fc.fromBufferAttribute(a,s),t.distanceSqToSegment(dc,fc,_l,ch)>i)return;_l.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(_l);if(!(c<e.near||c>e.far))return{distance:c,point:ch.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const lh=new N,uh=new N;class BM extends Hd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)lh.fromBufferAttribute(t,r),uh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+lh.distanceTo(uh);e.setAttribute("lineDistance",new mt(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zM extends Hd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class nm extends Rn{constructor(e=[],t=ks,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dh extends Rn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bs extends Rn{constructor(e,t,i=Ei,r,s,o,a=Mn,l=Mn,c,u=dr,d=1){if(u!==dr&&u!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class im extends Bs{constructor(e,t=Ei,i=ks,r,s,o=Mn,a=Mn,l,c=dr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class rm extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qr extends mn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,h=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function p(x,m,g,_,b,M,A,R,v,S,D){const L=M/v,O=A/S,V=M/2,Z=A/2,k=R/2,Y=v+1,U=S+1;let G=0,te=0;const K=new N;for(let se=0;se<U;se++){const fe=se*O-Z;for(let De=0;De<Y;De++){const Ve=De*L-V;K[x]=Ve*_,K[m]=fe*b,K[g]=k,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[g]=R>0?1:-1,u.push(K.x,K.y,K.z),d.push(De/v),d.push(1-se/S),G+=1}}for(let se=0;se<S;se++)for(let fe=0;fe<v;fe++){const De=f+fe+Y*se,Ve=f+fe+Y*(se+1),ne=f+(fe+1)+Y*(se+1),ye=f+(fe+1)+Y*se;l.push(De,Ve,ye),l.push(Ve,ne,ye),te+=6}a.addGroup(h,te,D),h+=te,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Wd extends mn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new N,u=new Oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const h=i+d/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wd(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xr extends mn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],h=[];let p=0;const x=[],m=i/2;let g=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(h,2));function _(){const M=new N,A=new N;let R=0;const v=(t-e)/i;for(let S=0;S<=s;S++){const D=[],L=S/s,O=L*(t-e)+e;for(let V=0;V<=r;V++){const Z=V/r,k=Z*l+a,Y=Math.sin(k),U=Math.cos(k);A.x=O*Y,A.y=-L*i+m,A.z=O*U,d.push(A.x,A.y,A.z),M.set(Y,v,U).normalize(),f.push(M.x,M.y,M.z),h.push(Z,1-L),D.push(p++)}x.push(D)}for(let S=0;S<r;S++)for(let D=0;D<s;D++){const L=x[D][S],O=x[D+1][S],V=x[D+1][S+1],Z=x[D][S+1];(e>0||D!==0)&&(u.push(L,O,Z),R+=3),(t>0||D!==s-1)&&(u.push(O,V,Z),R+=3)}c.addGroup(g,R,0),g+=R}function b(M){const A=p,R=new Oe,v=new N;let S=0;const D=M===!0?e:t,L=M===!0?1:-1;for(let V=1;V<=r;V++)d.push(0,m*L,0),f.push(0,L,0),h.push(.5,.5),p++;const O=p;for(let V=0;V<=r;V++){const k=V/r*l+a,Y=Math.cos(k),U=Math.sin(k);v.x=D*U,v.y=m*L,v.z=D*Y,d.push(v.x,v.y,v.z),f.push(0,L,0),R.x=Y*.5+.5,R.y=U*.5*L+.5,h.push(R.x,R.y),p++}for(let V=0;V<r;V++){const Z=A+V,k=O+V;M===!0?u.push(k,k+1,Z):u.push(k+1,k,Z),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gd extends Xr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gd(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends mn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const b=new N,M=new N,A=new N;for(let R=0;R<t.length;R+=3)h(t[R+0],b),h(t[R+1],M),h(t[R+2],A),l(b,M,A,_)}function l(_,b,M,A){const R=A+1,v=[];for(let S=0;S<=R;S++){v[S]=[];const D=_.clone().lerp(M,S/R),L=b.clone().lerp(M,S/R),O=R-S;for(let V=0;V<=O;V++)V===0&&S===R?v[S][V]=D:v[S][V]=D.clone().lerp(L,V/O)}for(let S=0;S<R;S++)for(let D=0;D<2*(R-S)-1;D++){const L=Math.floor(D/2);D%2===0?(f(v[S][L+1]),f(v[S+1][L]),f(v[S][L])):(f(v[S][L+1]),f(v[S+1][L+1]),f(v[S+1][L]))}}function c(_){const b=new N;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(_),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function u(){const _=new N;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];const M=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;o.push(M,1-A)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){const b=o[_+0],M=o[_+2],A=o[_+4],R=Math.max(b,M,A),v=Math.min(b,M,A);R>.9&&v<.1&&(b<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function h(_,b){const M=_*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){const _=new N,b=new N,M=new N,A=new N,R=new Oe,v=new Oe,S=new Oe;for(let D=0,L=0;D<s.length;D+=9,L+=6){_.set(s[D+0],s[D+1],s[D+2]),b.set(s[D+3],s[D+4],s[D+5]),M.set(s[D+6],s[D+7],s[D+8]),R.set(o[L+0],o[L+1]),v.set(o[L+2],o[L+3]),S.set(o[L+4],o[L+5]),A.copy(_).add(b).add(M).divideScalar(3);const O=m(A);x(R,L+0,_,O),x(v,L+2,b,O),x(S,L+4,M,O)}}function x(_,b,M,A){A<0&&_.x===1&&(o[b]=_.x-1),M.x===0&&M.z===0&&(o[b]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.vertices,e.indices,e.radius,e.detail)}}class Vd extends Qs{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vd(e.radius,e.detail)}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Oe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],o=[],a=new N,l=new Lt;for(let h=0;h<=e;h++){const p=h/e;r[h]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ct(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ct(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class sm extends Xi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Oe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class HM extends sm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qd(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const fh=new N,hh=new N,Ml=new qd,yl=new qd,Sl=new qd;class Ko extends Xi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(hh.subVectors(r[0],r[1]).add(r[0]),c=hh);const d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(fh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=fh),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ml.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,x,m),yl.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,x,m),Sl.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),yl.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Sl.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Ml.calc(l),yl.calc(l),Sl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ph(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function WM(n,e){const t=1-n;return t*t*e}function GM(n,e){return 2*(1-n)*n*e}function VM(n,e){return n*n*e}function Po(n,e,t,i){return WM(n,e)+GM(n,t)+VM(n,i)}function qM(n,e){const t=1-n;return t*t*t*e}function XM(n,e){const t=1-n;return 3*t*t*n*e}function $M(n,e){return 3*(1-n)*n*n*e}function YM(n,e){return n*n*n*e}function Lo(n,e,t,i,r){return qM(n,e)+XM(n,t)+$M(n,i)+YM(n,r)}class KM extends Xi{constructor(e=new Oe,t=new Oe,i=new Oe,r=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Oe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Lo(e,r.x,s.x,o.x,a.x),Lo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class JM extends Xi{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Lo(e,r.x,s.x,o.x,a.x),Lo(e,r.y,s.y,o.y,a.y),Lo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ZM extends Xi{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class QM extends Xi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jM extends Xi{constructor(e=new Oe,t=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Oe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Po(e,r.x,s.x,o.x),Po(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class om extends Xi{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Po(e,r.x,s.x,o.x),Po(e,r.y,s.y,o.y),Po(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e2 extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(ph(a,l.x,c.x,u.x,d.x),ph(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Oe().fromArray(r))}return this}}var t2=Object.freeze({__proto__:null,ArcCurve:HM,CatmullRomCurve3:Ko,CubicBezierCurve:KM,CubicBezierCurve3:JM,EllipseCurve:sm,LineCurve:ZM,LineCurve3:QM,QuadraticBezierCurve:jM,QuadraticBezierCurve3:om,SplineCurve:e2});class Xd extends Qs{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xd(e.radius,e.detail)}}class Fc extends Qs{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fc(e.radius,e.detail)}}class kc extends mn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,h=[],p=[],x=[],m=[];for(let g=0;g<u;g++){const _=g*f-o;for(let b=0;b<c;b++){const M=b*d-s;p.push(M,-_,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){const b=_+c*g,M=_+c*(g+1),A=_+1+c*(g+1),R=_+1+c*g;h.push(b,M,R),h.push(M,A,R)}this.setIndex(h),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.width,e.height,e.widthSegments,e.heightSegments)}}class hr extends mn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let d=e;const f=(t-e)/r,h=new N,p=new Oe;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const g=s+m/i*o;h.x=d*Math.cos(g),h.y=d*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}d+=f}for(let x=0;x<r;x++){const m=x*(i+1);for(let g=0;g<i;g++){const _=g+m,b=_,M=_+i+1,A=_+i+2,R=_+1;a.push(b,M,R),a.push(M,A,R)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jo extends mn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new N,f=new N,h=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){const _=[],b=g/i,M=o+b*a,A=e*Math.cos(M),R=Math.sqrt(e*e-A*A);let v=0;g===0&&o===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const D=S/t,L=r+D*s;d.x=-R*Math.cos(L),d.y=A,d.z=R*Math.sin(L),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(D+v,1-b),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){const b=u[g][_+1],M=u[g][_],A=u[g+1][_],R=u[g+1][_+1];(g!==0||o>0)&&h.push(b,M,R),(g!==i-1||l<Math.PI)&&h.push(M,A,R)}this.setIndex(h),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $d extends Qs{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $d(e.radius,e.detail)}}class Oc extends mn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],d=[],f=new N,h=new N,p=new N;for(let x=0;x<=i;x++){const m=o+x/i*a;for(let g=0;g<=r;g++){const _=g/r*s;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){const g=(r+1)*x+m-1,_=(r+1)*(x-1)+m-1,b=(r+1)*(x-1)+m,M=(r+1)*x+m;l.push(g,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Mi extends mn{constructor(e=new om(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,c=new Oe;let u=new N;const d=[],f=[],h=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(h,2));function x(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),_(),g()}function m(b){u=e.getPointAt(b/t,u);const M=o.normals[b],A=o.binormals[b];for(let R=0;R<=r;R++){const v=R/r*Math.PI*2,S=Math.sin(v),D=-Math.cos(v);l.x=D*M.x+S*A.x,l.y=D*M.y+S*A.y,l.z=D*M.z+S*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let M=1;M<=r;M++){const A=(r+1)*(b-1)+(M-1),R=(r+1)*b+(M-1),v=(r+1)*b+M,S=(r+1)*(b-1)+M;p.push(A,R,S),p.push(R,v,S)}}function _(){for(let b=0;b<=t;b++)for(let M=0;M<=r;M++)c.x=b/t,c.y=M/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Mi(new t2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function zs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(mh(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(mh(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function In(n){const e={};for(let t=0;t<n.length;t++){const i=zs(n[t]);for(const r in i)e[r]=i[r]}return e}function mh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function n2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function am(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const i2={clone:zs,merge:In};var r2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends Zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r2,this.fragmentShader=s2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=n2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(r.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class o2 extends Or{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qn extends Zs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class a2 extends Zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class c2 extends Zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yd extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class cm extends Yd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const bl=new Lt,gh=new N,vh=new N;class lm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(gh),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bl,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Xo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ca=new N,Ia=new Vr,pi=new N;class um extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ca,Ia,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ia,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ca,Ia,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ia,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const er=new N,xh=new Oe,_h=new Oe;class Wn extends um{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,xh,_h),t.subVectors(_h,xh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Co*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class l2 extends lm{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}}class u2 extends Yd{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new l2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class dm extends um{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class d2 extends lm{constructor(){super(new dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ts extends Yd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new d2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const us=-90,ds=1;class Lu extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wn(us,ds,e,t);r.layers=this.layers,this.add(r);const s=new Wn(us,ds,e,t);s.layers=this.layers,this.add(s);const o=new Wn(us,ds,e,t);o.layers=this.layers,this.add(o);const a=new Wn(us,ds,e,t);a.layers=this.layers,this.add(a);const l=new Wn(us,ds,e,t);l.layers=this.layers,this.add(l);const c=new Wn(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class f2 extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Mh=new Lt;class h2{constructor(e,t,i=0,r=1/0){this.ray=new Bd(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new kd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mh),this}intersectObject(e,t=!0,i=[]){return Du(e,this,i,t),i.sort(yh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Du(e[r],this,i,t);return i.sort(yh),i}}function yh(n,e){return n.distance-e.distance}function Du(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Du(s[o],e,t,!0)}}function Sh(n,e,t,i){const r=p2(i);switch(t){case H0:return n*e;case G0:return n*e/r.components*r.byteLength;case Pd:return n*e/r.components*r.byteLength;case kr:return n*e*2/r.components*r.byteLength;case Ld:return n*e*2/r.components*r.byteLength;case W0:return n*e*3/r.components*r.byteLength;case bi:return n*e*4/r.components*r.byteLength;case Dd:return n*e*4/r.components*r.byteLength;case Va:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nu:case ru:return Math.max(n,16)*Math.max(e,8)/4;case tu:case iu:return Math.max(n,8)*Math.max(e,8)/2;case su:case ou:case cu:case lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case au:case oc:case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _u:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Eu:case Tu:case Au:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ru:case Cu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ac:case Iu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p2(n){switch(n){case Gn:case k0:return{byteLength:1,components:1};case qo:case O0:case Ti:return{byteLength:2,components:1};case Cd:case Id:return{byteLength:2,components:4};case Ei:case Rd:case Si:return{byteLength:4,components:1};case B0:case z0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ad}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ad);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fm(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function m2(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){const p=d[f],x=d[h];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){const x=d[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var g2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v2=`#ifdef USE_ALPHAHASH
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
#endif`,x2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S2=`#ifdef USE_AOMAP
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
#endif`,b2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w2=`#ifdef USE_BATCHING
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
#endif`,E2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C2=`#ifdef USE_IRIDESCENCE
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
#endif`,I2=`#ifdef USE_BUMPMAP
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
#endif`,P2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B2=`#define PI 3.141592653589793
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
} // validated`,z2=`vec3 transformedNormal = objectNormal;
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
#endif`,H2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q2="gl_FragColor = linearToOutputTexel( gl_FragColor );",X2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K2=`#ifdef USE_ENVMAP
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
#endif`,J2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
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
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ay=`#ifdef USE_ENVMAP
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
#endif`,cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fy=`PhysicalMaterial material;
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
#endif`,hy=`uniform sampler2D dfgLUT;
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
}`,py=`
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ey=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eS=`float getShadowMask() {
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
}`,tS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nS=`#ifdef USE_SKINNING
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
#endif`,iS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rS=`#ifdef USE_SKINNING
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
#endif`,sS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lS=`#ifdef USE_TRANSMISSION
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
#endif`,uS=`#ifdef USE_TRANSMISSION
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
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gS=`uniform sampler2D t2D;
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
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xS=`uniform float backgroundBlurriness;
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
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yS=`#include <common>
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
}`,SS=`#if DEPTH_PACKING == 3200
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
}`,bS=`#define DISTANCE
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
}`,wS=`#define DISTANCE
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
}`,ES=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`uniform float scale;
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
}`,RS=`uniform vec3 diffuse;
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
}`,CS=`#include <common>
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
}`,IS=`uniform vec3 diffuse;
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
}`,PS=`#define LAMBERT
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
}`,LS=`#define LAMBERT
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
}`,DS=`#define MATCAP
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
}`,NS=`#define MATCAP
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
}`,US=`#define NORMAL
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
}`,FS=`#define NORMAL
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
}`,kS=`#define PHONG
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
}`,OS=`#define PHONG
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
}`,BS=`#define STANDARD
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
}`,zS=`#define STANDARD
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
}`,HS=`#define TOON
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
}`,WS=`#define TOON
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
}`,GS=`uniform float size;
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
}`,VS=`uniform vec3 diffuse;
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
}`,qS=`#include <common>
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
}`,XS=`uniform vec3 color;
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
}`,$S=`uniform float rotation;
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
}`,YS=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:g2,alphahash_pars_fragment:v2,alphamap_fragment:x2,alphamap_pars_fragment:_2,alphatest_fragment:M2,alphatest_pars_fragment:y2,aomap_fragment:S2,aomap_pars_fragment:b2,batching_pars_vertex:w2,batching_vertex:E2,begin_vertex:T2,beginnormal_vertex:A2,bsdfs:R2,iridescence_fragment:C2,bumpmap_pars_fragment:I2,clipping_planes_fragment:P2,clipping_planes_pars_fragment:L2,clipping_planes_pars_vertex:D2,clipping_planes_vertex:N2,color_fragment:U2,color_pars_fragment:F2,color_pars_vertex:k2,color_vertex:O2,common:B2,defaultnormal_vertex:z2,displacementmap_pars_vertex:H2,displacementmap_vertex:W2,emissivemap_fragment:G2,emissivemap_pars_fragment:V2,colorspace_fragment:q2,colorspace_pars_fragment:X2,envmap_fragment:$2,envmap_common_pars_fragment:Y2,envmap_pars_fragment:K2,envmap_pars_vertex:J2,envmap_physical_pars_fragment:ay,envmap_vertex:Z2,fog_vertex:Q2,fog_pars_vertex:j2,fog_fragment:ey,fog_pars_fragment:ty,gradientmap_pars_fragment:ny,lightmap_pars_fragment:iy,lights_lambert_fragment:ry,lights_lambert_pars_fragment:sy,lights_pars_begin:oy,lights_toon_fragment:cy,lights_toon_pars_fragment:ly,lights_phong_fragment:uy,lights_phong_pars_fragment:dy,lights_physical_fragment:fy,lights_physical_pars_fragment:hy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,lightprobes_pars_fragment:vy,logdepthbuf_fragment:xy,logdepthbuf_pars_fragment:_y,logdepthbuf_pars_vertex:My,logdepthbuf_vertex:yy,map_fragment:Sy,map_pars_fragment:by,map_particle_fragment:wy,map_particle_pars_fragment:Ey,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Ry,morphcolor_vertex:Cy,morphnormal_vertex:Iy,morphtarget_pars_vertex:Py,morphtarget_vertex:Ly,normal_fragment_begin:Dy,normal_fragment_maps:Ny,normal_pars_fragment:Uy,normal_pars_vertex:Fy,normal_vertex:ky,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:Wy,opaque_fragment:Gy,packing:Vy,premultiplied_alpha_fragment:qy,project_vertex:Xy,dithering_fragment:$y,dithering_pars_fragment:Yy,roughnessmap_fragment:Ky,roughnessmap_pars_fragment:Jy,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Qy,shadowmap_vertex:jy,shadowmask_pars_fragment:eS,skinbase_vertex:tS,skinning_pars_vertex:nS,skinning_vertex:iS,skinnormal_vertex:rS,specularmap_fragment:sS,specularmap_pars_fragment:oS,tonemapping_fragment:aS,tonemapping_pars_fragment:cS,transmission_fragment:lS,transmission_pars_fragment:uS,uv_pars_fragment:dS,uv_pars_vertex:fS,uv_vertex:hS,worldpos_vertex:pS,background_vert:mS,background_frag:gS,backgroundCube_vert:vS,backgroundCube_frag:xS,cube_vert:_S,cube_frag:MS,depth_vert:yS,depth_frag:SS,distance_vert:bS,distance_frag:wS,equirect_vert:ES,equirect_frag:TS,linedashed_vert:AS,linedashed_frag:RS,meshbasic_vert:CS,meshbasic_frag:IS,meshlambert_vert:PS,meshlambert_frag:LS,meshmatcap_vert:DS,meshmatcap_frag:NS,meshnormal_vert:US,meshnormal_frag:FS,meshphong_vert:kS,meshphong_frag:OS,meshphysical_vert:BS,meshphysical_frag:zS,meshtoon_vert:HS,meshtoon_frag:WS,points_vert:GS,points_frag:VS,shadow_vert:qS,shadow_frag:XS,sprite_vert:$S,sprite_frag:YS},Te={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},_i={basic:{uniforms:In([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:In([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:In([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:In([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:In([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ot(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:In([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:In([Te.points,Te.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:In([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:In([Te.common,Te.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:In([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:In([Te.sprite,Te.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:In([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:In([Te.lights,Te.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};_i.physical={uniforms:In([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Pa={r:0,b:0,g:0},KS=new Lt,hm=new Je;hm.set(-1,0,0,0,1,0,0,0,1);function JS(n,e,t,i,r,s){const o=new ot(0);let a=r===!0?0:1,l,c,u=null,d=0,f=null;function h(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){const M=_.backgroundBlurriness>0;b=e.get(b,M)}return b}function p(_){let b=!1;const M=h(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,b){const M=h(b);M&&M.isCubeTexture?(c===void 0&&(c=new _t(new qr(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:zs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(KS.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hm),c.material.toneMapped=pt.getTransfer(M.colorSpace)!==Tt,(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new _t(new kc(2,2),new Or({name:"BackgroundMaterial",uniforms:zs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,b){_.getRGB(Pa,am(n)),t.buffers.color.setClear(Pa.r,Pa.g,Pa.b,b,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function ZS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(O,V,Z,k,Y){let U=!1;const G=d(O,k,Z,V);s!==G&&(s=G,c(s.object)),U=h(O,k,Z,Y),U&&p(O,k,Z,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(O,V,Z,k),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function u(O){return n.deleteVertexArray(O)}function d(O,V,Z,k){const Y=k.wireframe===!0;let U=i[V.id];U===void 0&&(U={},i[V.id]=U);const G=O.isInstancedMesh===!0?O.id:0;let te=U[G];te===void 0&&(te={},U[G]=te);let K=te[Z.id];K===void 0&&(K={},te[Z.id]=K);let se=K[Y];return se===void 0&&(se=f(l()),K[Y]=se),se}function f(O){const V=[],Z=[],k=[];for(let Y=0;Y<t;Y++)V[Y]=0,Z[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:k,object:O,attributes:{},index:null}}function h(O,V,Z,k){const Y=s.attributes,U=V.attributes;let G=0;const te=Z.getAttributes();for(const K in te)if(te[K].location>=0){const fe=Y[K];let De=U[K];if(De===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(De=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(De=O.instanceColor)),fe===void 0||fe.attribute!==De||De&&fe.data!==De.data)return!0;G++}return s.attributesNum!==G||s.index!==k}function p(O,V,Z,k){const Y={},U=V.attributes;let G=0;const te=Z.getAttributes();for(const K in te)if(te[K].location>=0){let fe=U[K];fe===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(fe=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(fe=O.instanceColor));const De={};De.attribute=fe,fe&&fe.data&&(De.data=fe.data),Y[K]=De,G++}s.attributes=Y,s.attributesNum=G,s.index=k}function x(){const O=s.newAttributes;for(let V=0,Z=O.length;V<Z;V++)O[V]=0}function m(O){g(O,0)}function g(O,V){const Z=s.newAttributes,k=s.enabledAttributes,Y=s.attributeDivisors;Z[O]=1,k[O]===0&&(n.enableVertexAttribArray(O),k[O]=1),Y[O]!==V&&(n.vertexAttribDivisor(O,V),Y[O]=V)}function _(){const O=s.newAttributes,V=s.enabledAttributes;for(let Z=0,k=V.length;Z<k;Z++)V[Z]!==O[Z]&&(n.disableVertexAttribArray(Z),V[Z]=0)}function b(O,V,Z,k,Y,U,G){G===!0?n.vertexAttribIPointer(O,V,Z,Y,U):n.vertexAttribPointer(O,V,Z,k,Y,U)}function M(O,V,Z,k){x();const Y=k.attributes,U=Z.getAttributes(),G=V.defaultAttributeValues;for(const te in U){const K=U[te];if(K.location>=0){let se=Y[te];if(se===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(se=O.instanceColor)),se!==void 0){const fe=se.normalized,De=se.itemSize,Ve=e.get(se);if(Ve===void 0)continue;const ne=Ve.buffer,ye=Ve.type,Re=Ve.bytesPerElement,Be=ye===n.INT||ye===n.UNSIGNED_INT||se.gpuType===Rd;if(se.isInterleavedBufferAttribute){const Me=se.data,qe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Dt=se.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let ze=0;ze<K.locationSize;ze++)g(K.location+ze,Me.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ze=0;ze<K.locationSize;ze++)m(K.location+ze);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ze=0;ze<K.locationSize;ze++)b(K.location+ze,De/K.locationSize,ye,fe,qe*Re,(Dt+De/K.locationSize*ze)*Re,Be)}else{if(se.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)g(K.location+Me,se.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Me=0;Me<K.locationSize;Me++)m(K.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Me=0;Me<K.locationSize;Me++)b(K.location+Me,De/K.locationSize,ye,fe,De*Re,De/K.locationSize*Me*Re,Be)}}else if(G!==void 0){const fe=G[te];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(K.location,fe);break;case 3:n.vertexAttrib3fv(K.location,fe);break;case 4:n.vertexAttrib4fv(K.location,fe);break;default:n.vertexAttrib1fv(K.location,fe)}}}}_()}function A(){D();for(const O in i){const V=i[O];for(const Z in V){const k=V[Z];for(const Y in k){const U=k[Y];for(const G in U)u(U[G].object),delete U[G];delete k[Y]}}delete i[O]}}function R(O){if(i[O.id]===void 0)return;const V=i[O.id];for(const Z in V){const k=V[Z];for(const Y in k){const U=k[Y];for(const G in U)u(U[G].object),delete U[G];delete k[Y]}}delete i[O.id]}function v(O){for(const V in i){const Z=i[V];for(const k in Z){const Y=Z[k];if(Y[O.id]===void 0)continue;const U=Y[O.id];for(const G in U)u(U[G].object),delete U[G];delete Y[O.id]}}}function S(O){for(const V in i){const Z=i[V],k=O.isInstancedMesh===!0?O.id:0,Y=Z[k];if(Y!==void 0){for(const U in Y){const G=Y[U];for(const te in G)u(G[te].object),delete G[te];delete Y[U]}delete Z[k],Object.keys(Z).length===0&&delete i[V]}}}function D(){L(),o=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function QS(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function jS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==bi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const S=v===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==Si&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:R}}function eb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ui,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{const _=s?0:i,b=_*4;let M=g.clippingState||null;l.value=M,M=u(p,f,b,h);for(let A=0;A!==b;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=h+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=h;b!==x;++b,M+=4)o.copy(d[b]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class Kd extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new nm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qr(5,5,5),s=new Or({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:ws});s.uniforms.tEquirect.value=t;const o=new _t(r,s),a=t.minFilter;return t.minFilter===rr&&(t.minFilter=Fn),new Lu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const bh=256,tb=3,nb=20,pm=256,mm=16,ib=3,rb=new N,sb=new ot;class hc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lu(1,10,null),this._boxMesh=new _t(new qr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=rb}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(sb));const m=new Lu(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bh,Y0(e))}_fromTexture(e,t){e.mapping===ks||e.mapping===Go?this._setSize(e.image.length===0?bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=wh(e,!1,!1),i=Math.log2(e)-tb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ks||e.mapping===Go?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ob(),this._integrationMaterial=ab());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/mm);for(let o=0;o<=i;o++){const a=hc.lodToRoughness(o,i);if(o>i-ib)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(pm*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function wh(n,e,t){return new Kd(n,{minFilter:rr,generateMipmaps:e,type:Ti,colorSpace:cc,depthBuffer:t})}function na(n,e,t){return new Or({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:kn,blending:ws,depthTest:!1,depthWrite:!1})}function ob(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pm}u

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
	`)}function ab(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mm}},`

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
	`)}function cb(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nb}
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
	`)}function Eh(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?o(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Kc||h===Jc)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Kd(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,p=h===Kc||h===Jc,x=h===ks||h===Go;if(p||x){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new hc(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new hc(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===Kc?f.mapping=ks:h===Jc&&(f.mapping=Go),f}function l(f){let h=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&h++;return h===p}function c(f){const h=f.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function ub(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ya("WebGLRenderer: "+i+" extension not supported."),r}}}function db(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);const x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){const x=p.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=x!==null?x.array.length:m.array.length/3-1,b=m.count>=65535?tm:em,M=new b(Math.ceil(_/3)*6,1),A=M.array;if(x!==null){const v=x.array;g=x.version;for(let S=0,D=0;S<_;S+=3){const L=v[S+0],O=v[S+1],V=v[S+2];A[D++]=L,A[D++]=O,A[D++]=O,A[D++]=V,A[D++]=V,A[D++]=L}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){const D=v+0,L=v+1,O=v+2;A[S++]=D,A[S++]=L,A[S++]=L,A[S++]=O,A[S++]=O,A[S++]=D}}M.version=g;const R=s.get(p);R&&e.remove(R),s.set(p,M)}function f(p){const x=s.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return s.get(p)}function h(){for(const p in r){const x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function fb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*o,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let x=0;for(let m=0;m<h;m++)x+=f[m];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:bt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function pb(n,e,t){const i=new WeakMap,r=new Vt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let L=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",L)};var h=L;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let A=a.attributes.position.count*M,R=1;A>e.maxTextureSize&&(R=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const v=new Float32Array(A*R*4*d),S=new Z0(v,A,R,d);S.type=Si,S.needsUpdate=!0;const D=M*4;for(let O=0;O<d;O++){const V=g[O],Z=_[O],k=b[O],Y=A*R*4*O;for(let U=0;U<V.count;U++){const G=U*D;p===!0&&(r.fromBufferAttribute(V,U),v[Y+G+0]=r.x,v[Y+G+1]=r.y,v[Y+G+2]=r.z,v[Y+G+3]=0),x===!0&&(r.fromBufferAttribute(Z,U),v[Y+G+4]=r.x,v[Y+G+5]=r.y,v[Y+G+6]=r.z,v[Y+G+7]=0),m===!0&&(r.fromBufferAttribute(k,U),v[Y+G+8]=r.x,v[Y+G+9]=r.y,v[Y+G+10]=r.z,v[Y+G+11]=k.itemSize===4?r.w:1)}}f={count:d,texture:S,size:new Oe(A,R)},i.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function mb(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const gb={[I0]:"LINEAR_TONE_MAPPING",[P0]:"REINHARD_TONE_MAPPING",[L0]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[N0]:"AGX_TONE_MAPPING",[U0]:"NEUTRAL_TONE_MAPPING",[D0]:"CUSTOM_TONE_MAPPING"};function vb(n,e,t,i,r,s){const o=new wi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new mn;u.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mt([0,2,0,0,2,0],2));const d=new o2({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _t(u,d),h=new dm(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,_=null,b=[],M=!1;this.setSize=function(A,R){o.setSize(A,R),a!==null&&a.setSize(A,R),l!==null&&l.setSize(A,R);for(let v=0;v<b.length;v++){const S=b[v];S.setSize&&S.setSize(A,R)}},this.setEffects=function(A){b=A,M=b.length>0&&b[0].isRenderPass===!0;const R=o.width,v=o.height;b.length>0&&a===null&&(a=new wi(R,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new wi(R,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&b.some(D=>D.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Bs(R,v),s===!0&&(c.format=sr,c.type=Os)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let D=0;D<b.length;D++){const L=b[D];L.setSize&&L.setSize(R,v),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,R){if(m||A.toneMapping===Hi&&b.length===0)return!1;if(_=R,R!==null){const v=R.width,S=R.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return M===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=Hi,!0},this.hasRenderPass=function(){return M},this.end=function(A,R){A.toneMapping=g,m=!0;let v=o,S=a;for(let D=0;D<b.length;D++){const L=b[D];L.enabled!==!1&&(L.render(A,S,v,R),L.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,d.defines={},pt.getTransfer(p)===Tt&&(d.defines.SRGB_TRANSFER="");const D=gb[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(_),A.render(f,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const gm=new Rn,vm=new Bs(1,1),xm=new im(1),_m=new Z0,Mm=new SM,ym=new nm,Ah=[],Rh=[],Ch=new Float32Array(16),Ih=new Float32Array(9),Ph=new Float32Array(4);function js(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ah[r];if(s===void 0&&(s=new Float32Array(r),Ah[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bc(n,e){let t=Rh[e];t===void 0&&(t=new Int32Array(e),Rh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function Sb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,i))return;Ph.set(i),n.uniformMatrix2fv(this.addr,!1,Ph),pn(t,i)}}function bb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,i))return;Ih.set(i),n.uniformMatrix3fv(this.addr,!1,Ih),pn(t,i)}}function wb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,i))return;Ch.set(i),n.uniformMatrix4fv(this.addr,!1,Ch),pn(t,i)}}function Eb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function Ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function Rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function Cb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function Pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function zc(n){return n.version===0&&(n.compareFunction=X0,n.needsUpdate=!0),n}function Db(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=zc(vm):s=gm,t.setTexture2D(e||s,r)}function Nb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Mm,r)}function Ub(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=zc(xm):s=ym,t.setTextureCube(e||s,r)}function Fb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_m,r)}function kb(n){switch(n){case 5126:return xb;case 35664:return _b;case 35665:return Mb;case 35666:return yb;case 35674:return Sb;case 35675:return bb;case 35676:return wb;case 5124:case 35670:return Eb;case 35667:case 35671:return Tb;case 35668:case 35672:return Ab;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Ib;case 36295:return Pb;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Fb}}function Ob(n,e){n.uniform1fv(this.addr,e)}function Bb(n,e){const t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function zb(n,e){const t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function Hb(n,e){const t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function Wb(n,e){const t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gb(n,e){const t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Vb(n,e){const t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qb(n,e){n.uniform1iv(this.addr,e)}function Xb(n,e){n.uniform2iv(this.addr,e)}function $b(n,e){n.uniform3iv(this.addr,e)}function Yb(n,e){n.uniform4iv(this.addr,e)}function Kb(n,e){n.uniform1uiv(this.addr,e)}function Jb(n,e){n.uniform2uiv(this.addr,e)}function Zb(n,e){n.uniform3uiv(this.addr,e)}function Qb(n,e){n.uniform4uiv(this.addr,e)}function jb(n,e,t){const i=this.cache,r=e.length,s=Bc(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=zc(vm):o=gm;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function ew(n,e,t){const i=this.cache,r=e.length,s=Bc(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Mm,s[o])}function tw(n,e,t){const i=this.cache,r=e.length,s=Bc(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=zc(xm):o=ym;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function nw(n,e,t){const i=this.cache,r=e.length,s=Bc(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_m,s[o])}function iw(n){switch(n){case 5126:return Ob;case 35664:return Bb;case 35665:return zb;case 35666:return Hb;case 35674:return Wb;case 35675:return Gb;case 35676:return Vb;case 5124:case 35670:return qb;case 35667:case 35671:return Xb;case 35668:case 35672:return $b;case 35669:case 35673:return Yb;case 5125:return Kb;case 36294:return Jb;case 36295:return Zb;case 36296:return Qb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return ew;case 35680:case 36300:case 36308:case 36293:return tw;case 36289:case 36303:case 36311:case 36292:return nw}}class rw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kb(t.type)}}class sw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iw(t.type)}}class ow{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function Lh(n,e){n.seq.push(e),n.map[e.id]=e}function aw(n,e,t){const i=n.name,r=i.length;for(wl.lastIndex=0;;){const s=wl.exec(i),o=wl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Lh(t,c===void 0?new rw(a,n,e):new sw(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new ow(a),Lh(t,d)),t=d}}}class Ka{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);aw(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Dh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const cw=37297;let lw=0;function uw(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Nh=new Je;function dw(n){pt._getMatrix(Nh,pt.workingColorSpace,n);const e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case lc:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Uh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+uw(n.getShaderSource(e),a)}else return s}function fw(n,e){const t=dw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const hw={[I0]:"Linear",[P0]:"Reinhard",[L0]:"Cineon",[Dc]:"ACESFilmic",[N0]:"AgX",[U0]:"Neutral",[D0]:"Custom"};function pw(n,e){const t=hw[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const La=new N;function mw(){pt.getLuminanceCoefficients(La);const n=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function vw(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xw(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function go(n){return n!==""}function Fh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _w=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(n){return n.replace(_w,Mw)}function Mw(n,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nu(t)}const yw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(n){return n.replace(yw,Sw)}function Sw(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const bw={[Ao]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};function ww(n){return bw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ew={[Go]:"ENVMAP_MODE_REFRACTION"};function Tw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ew[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Aw={[C0]:"ENVMAP_BLENDING_MULTIPLY",[B_]:"ENVMAP_BLENDING_MIX",[z_]:"ENVMAP_BLENDING_ADD"};function Rw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Aw[n.combine]||"ENVMAP_BLENDING_NONE"}function Cw(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ww(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Tw(t),d=Rw(t),f=gw(t),h=vw(s),p=r.createProgram();let x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(go).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(go).join(`
`),m.length>0&&(m+=`
`)):(x=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?pw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,fw("linearToOutputTexel",t.outputColorSpace),mw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=Nu(o),o=Fh(o,t),o=kh(o,t),a=Nu(a),a=Fh(a,t),a=kh(a,t),o=Oh(o),a=Oh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+x+o,b=g+m+a,M=Dh(r,r.VERTEX_SHADER,_),A=Dh(r,r.FRAGMENT_SHADER,b);r.attachShader(p,M),r.attachShader(p,A),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function R(L){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(p)||"",V=r.getShaderInfoLog(M)||"",Z=r.getShaderInfoLog(A)||"",k=O.trim(),Y=V.trim(),U=Z.trim();let G=!0,te=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,M,A);else{const K=Uh(r,M,"vertex"),se=Uh(r,A,"fragment");bt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+K+`
`+se)}else k!==""?Ge("WebGLProgram: Program Info Log:",k):(Y===""||U==="")&&(te=!1);te&&(L.diagnostics={runnable:G,programLog:k,vertexShader:{log:Y,prefix:x},fragmentShader:{log:U,prefix:m}})}r.deleteShader(M),r.deleteShader(A),v=new Ka(r,p),S=xw(r,p)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(p,cw)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}let Iw=0;class Pw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Lw(e),t.set(e,i)),i}}class Lw{constructor(e){this.id=Iw++,this.code=e,this.usedTimes=0}}function Dw(n){return n===kr||n===oc||n===ac}function Nw(n,e,t,i,r,s){const o=new kd,a=new Pw,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,D,L,O,V){const Z=L.fog,k=O.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||Y,U),te=f[v.type];let K=i.precision;v.precision!==null&&(K=i.getMaxPrecision(v.precision),K!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));const se=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,fe=se!==void 0?se.length:0;let De=0;k.morphAttributes.position!==void 0&&(De=1),k.morphAttributes.normal!==void 0&&(De=2),k.morphAttributes.color!==void 0&&(De=3);let Ve,ne,ye,Re;if(te){const Se=_i[te];Ve=Se.vertexShader,ne=Se.fragmentShader}else{Ve=v.vertexShader,ne=v.fragmentShader;const Se=a.getVertexShaderStage(v),St=a.getFragmentShaderStage(v);a.update(v,Se,St),ye=Se.id,Re=St.id}const Be=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),qe=O.isInstancedMesh===!0,Dt=O.isBatchedMesh===!0,ze=!!v.map,gt=!!v.matcap,vt=!!G,et=vt&&G.isPMREMTexture===!0,Gt=!!v.aoMap,Ot=!!v.lightMap,tn=!!v.bumpMap&&v.wireframe===!1,At=!!v.normalMap,Cn=!!v.displacementMap,Nt=!!v.emissiveMap,nn=!!v.metalnessMap,rn=!!v.roughnessMap,sn=v.anisotropy>0,B=v.clearcoat>0,Kt=v.diffuseRoughness>0,Mt=v.dispersion>0,yt=v.retroreflectivity>0,ve=v.iridescence>0,It=v.sheen>0,ke=v.transmission>0,We=sn&&!!v.anisotropyMap,C=B&&!!v.clearcoatMap,y=B&&!!v.clearcoatNormalMap,q=B&&!!v.clearcoatRoughnessMap,he=Kt&&!!v.diffuseRoughnessMap,re=ve&&!!v.iridescenceMap,pe=ve&&!!v.iridescenceThicknessMap,ge=It&&!!v.sheenColorMap,ee=It&&!!v.sheenRoughnessMap,ie=!!v.specularMap,T=!!v.specularColorMap,I=!!v.specularIntensityMap,H=ke&&!!v.transmissionMap,z=ke&&!!v.thicknessMap,oe=!!v.gradientMap,ae=!!v.alphaMap,ce=v.alphaTest>0,xe=!!v.alphaHash,Le=!!v.extensions;let le=Hi;v.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(le=n.toneMapping);const Ue=et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ye={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:Ve,fragmentShader:ne,defines:v.defines,customVertexShaderID:ye,customFragmentShaderID:Re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:Dt,batchingColor:Dt&&O._colorsTexture!==null,instancing:qe,instancingColor:qe&&O.instanceColor!==null,instancingMorph:qe&&O.morphTexture!==null,outputColorSpace:Be===null?n.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ze,matcap:gt,envMap:vt,envMapMode:vt&&G.mapping,envMapPMREM:et,envMapMaxLod:et?Ue.length-1:null,envMapSize:et?Ue[0].width:null,aoMap:Gt,lightMap:Ot,bumpMap:tn,normalMap:At,displacementMap:Cn,emissiveMap:Nt,normalMapObjectSpace:At&&v.normalMapType===G_,normalMapTangentSpace:At&&v.normalMapType===Pu,packedNormalMap:At&&v.normalMapType===Pu&&Dw(v.normalMap.format),metalnessMap:nn,roughnessMap:rn,anisotropy:sn,anisotropyMap:We,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:q,diffuseRoughness:Kt,diffuseRoughnessMap:he,dispersion:Mt,retroreflection:yt,iridescence:ve,iridescenceMap:re,iridescenceThicknessMap:pe,sheen:It,sheenColorMap:ge,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:T,specularIntensityMap:I,transmission:ke,transmissionMap:H,thicknessMap:z,gradientMap:oe,opaque:v.transparent===!1&&v.blending===Ro&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:xe,combine:v.combine,mapUv:ze&&h(v.map.channel),aoMapUv:Gt&&h(v.aoMap.channel),lightMapUv:Ot&&h(v.lightMap.channel),bumpMapUv:tn&&h(v.bumpMap.channel),normalMapUv:At&&h(v.normalMap.channel),displacementMapUv:Cn&&h(v.displacementMap.channel),emissiveMapUv:Nt&&h(v.emissiveMap.channel),metalnessMapUv:nn&&h(v.metalnessMap.channel),roughnessMapUv:rn&&h(v.roughnessMap.channel),anisotropyMapUv:We&&h(v.anisotropyMap.channel),clearcoatMapUv:C&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&h(v.sheenRoughnessMap.channel),specularMapUv:ie&&h(v.specularMap.channel),specularColorMapUv:T&&h(v.specularColorMap.channel),specularIntensityMapUv:I&&h(v.specularIntensityMap.channel),transmissionMapUv:H&&h(v.transmissionMap.channel),thicknessMapUv:z&&h(v.thicknessMap.channel),alphaMapUv:ae&&h(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(At||sn),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(ze||ae),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&At===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:De,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:V.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:ze&&v.map.isVideoTexture===!0&&pt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:Nt&&v.emissiveMap.isVideoTexture===!0&&pt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===jt,flipSided:v.side===kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){const S=f[v.type];let D;if(S){const L=_i[S];D=i2.clone(L.uniforms)}else D=v.uniforms;return D}function b(v,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new Cw(n,S,v,r),c.push(D),u.set(S,D)),D}function M(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function R(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:R}}function Uw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Fw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,x,m,g){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[e]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=p,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,h,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);const b=a(f,h,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?r.push(b):t.push(b)}function c(f,h,p,x,m,g){const _=a(f,h,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(f,h){t.length>1&&t.sort(f||Fw),i.length>1&&i.sort(h||zh),r.length>1&&r.sort(h||zh)}function d(){for(let f=e,h=n.length;f<h;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function kw(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Hh,n.set(i,[o])):r>=s.length?(o=new Hh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ow(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ot};break;case"SpotLight":t={position:new N,direction:new N,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Bw(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let zw=0;function Hw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ww(n){const e=new Ow,t=Bw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const r=new N,s=new Lt,o=new Lt;function a(c){let u=0,d=0,f=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let h=0,p=0,x=0,m=0,g=0,_=0,b=0,M=0,A=0,R=0,v=0,S=0,D=0,L=0;c.sort(Hw);for(let V=0,Z=c.length;V<Z;V++){const k=c[V],Y=k.color,U=k.intensity,G=k.distance;let te=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===kr?te=k.shadow.map.texture:te=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=Y.r*U,d+=Y.g*U,f+=Y.b*U;else if(k.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(k.sh.coefficients[K],U);L++}else if(k.isSunLight){const K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const se=k.shadow,fe=t.get(k);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[p]=fe,i.sunShadowMap[p]=te;const De=se.getViewportCount();for(let Ve=0;Ve<De;Ve++)i.sunShadowMatrix[x+Ve]=se.getMatrix(Ve),i.sunShadowCascade[x+Ve]=se._cascadeData[Ve];x+=De,p++}i.sun[h]=K,h++}else if(k.isDirectionalLight){const K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const se=k.shadow,fe=t.get(k);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,i.directionalShadow[m]=fe,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=k.shadow.matrix,A++}i.directional[m]=K,m++}else if(k.isSpotLight){const K=e.get(k);K.position.setFromMatrixPosition(k.matrixWorld),K.color.copy(Y).multiplyScalar(U),K.distance=G,K.coneCos=Math.cos(k.angle),K.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),K.decay=k.decay,i.spot[_]=K;const se=k.shadow;if(k.map&&(i.spotLightMap[S]=k.map,S++,se.updateMatrices(k),k.castShadow&&D++),i.spotLightMatrix[_]=se.matrix,k.castShadow){const fe=t.get(k);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,i.spotShadow[_]=fe,i.spotShadowMap[_]=te,v++}_++}else if(k.isRectAreaLight){const K=e.get(k);K.color.copy(Y).multiplyScalar(U),K.halfWidth.set(k.width*.5,0,0),K.halfHeight.set(0,k.height*.5,0),i.rectArea[b]=K,b++}else if(k.isPointLight){const K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),K.distance=k.distance,K.decay=k.decay,k.castShadow){const se=k.shadow,fe=t.get(k);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,fe.shadowCameraNear=se.camera.near,fe.shadowCameraFar=se.camera.far,i.pointShadow[g]=fe,i.pointShadowMap[g]=te,i.pointShadowMatrix[g]=k.shadow.matrix,R++}i.point[g]=K,g++}else if(k.isHemisphereLight){const K=e.get(k);K.skyColor.copy(k.color).multiplyScalar(U),K.groundColor.copy(k.groundColor).multiplyScalar(U),i.hemi[M]=K,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const O=i.hash;(O.sunLength!==h||O.directionalLength!==m||O.pointLength!==g||O.spotLength!==_||O.rectAreaLength!==b||O.hemiLength!==M||O.numSunShadows!==p||O.numDirectionalShadows!==A||O.numPointShadows!==R||O.numSpotShadows!==v||O.numSpotMaps!==S||O.numLightProbes!==L)&&(i.sun.length=h,i.directional.length=m,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=L,O.sunLength=h,O.directionalLength=m,O.pointLength=g,O.spotLength=_,O.rectAreaLength=b,O.hemiLength=M,O.numSunShadows=p,O.numDirectionalShadows=A,O.numPointShadows=R,O.numSpotShadows=v,O.numSpotMaps=S,O.numLightProbes=L,i.version=zw++)}function l(c,u){let d=0,f=0,h=0,p=0,x=0,m=0;const g=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){const M=c[_];if(M.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),f++}else if(M.isSpotLight){const A=i.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Wh(n){const e=new Ww(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gw(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Wh(n),e.set(r,[a])):s>=o.length?(a=new Wh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qw=`uniform sampler2D shadow_pass;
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
}`,Xw=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],$w=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Gh=new Lt,ho=new N,El=new N;function Yw(n,e,t){let i=new Yo;const r=new Oe,s=new Oe,o=new Vt,a=new a2,l=new c2,c={},u=t.maxTextureSize,d={[ur]:kn,[kn]:ur,[jt]:jt},f=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Vw,fragmentShader:qw}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const p=new mn;p.setAttribute("position",new Nr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new _t(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let g=this.type;this.render=function(R,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===M_&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);const D=n.getRenderTarget(),L=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),V=n.state;V.setBlending(ws),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Z=g!==this.type;Z&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Y=>Y.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Y=R.length;k<Y;k++){const U=R[k],G=U.shadow;if(G===void 0){Ge("WebGLShadowMap:",U,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const te=G.getFrameExtents();r.multiply(te),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,G.mapSize.y=s.y));const K=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||Z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===mo){if(U.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new wi(r.x,r.y,{format:kr,type:Ti,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),G.map.texture.name=U.name+".shadowMap",G.map.depthTexture=new Bs(r.x,r.y,Si),G.map.depthTexture.name=U.name+".shadowMapDepth",G.map.depthTexture.format=dr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn}else U.isPointLight?(G.map=new Kd(r.x),G.map.depthTexture=new im(r.x,Ei)):(G.map=new wi(r.x,r.y),G.map.depthTexture=new Bs(r.x,r.y,Ei)),G.map.depthTexture.name=U.name+".shadowMap",G.map.depthTexture.format=dr,this.type===Ao?(G.map.depthTexture.compareFunction=K?q0:V0,G.map.depthTexture.minFilter=Fn,G.map.depthTexture.magFilter=Fn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const se=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();U.isPointLight!==!0&&G.updateMatrices(U,S);const fe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let De=0;De<se;De++){const Ve=G.getCamera(De);if(U.isPointLight){const ne=G.camera,ye=G.matrix,Re=U.distance||ne.far;Re!==ne.far&&(ne.far=Re,ne.updateProjectionMatrix()),ho.setFromMatrixPosition(U.matrixWorld),ne.position.copy(ho),El.copy(ne.position),El.add(Xw[De]),ne.up.copy($w[De]),ne.lookAt(El),ne.updateMatrixWorld(),ye.makeTranslation(-ho.x,-ho.y,-ho.z),Gh.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Gh,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,De),n.clear();else{De===0&&(n.setRenderTarget(G.map),n.clear());const ne=G.getViewport(De);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),V.viewport(o)}i=G.getFrustum(De),M(v,S,Ve,U,fe,this.type)}G.isPointLightShadow!==!0&&this.type===mo&&_(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(D,L,O)};function _(R,v){const S=e.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null?R.mapPass=new wi(r.x,r.y,{format:kr,type:Ti}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(v,null,S,f,x,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(v,null,S,h,x,null)}function b(R,v,S,D){let L=null;const O=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)L=O;else if(L=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const V=L.uuid,Z=v.uuid;let k=c[V];k===void 0&&(k={},c[V]=k);let Y=k[Z];Y===void 0&&(Y=L.clone(),k[Z]=Y,v.addEventListener("dispose",A)),L=Y}if(L.visible=v.visible,L.wireframe=v.wireframe,D===mo?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:d[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const V=n.properties.get(L);V.light=S}return L}function M(R,v,S,D,L,O){if(R.visible===!1)return;if(R.layers.test(L)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&O===mo)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);const k=e.update(R),Y=R.material;if(Array.isArray(Y)){const U=k.groups;for(let G=0,te=U.length;G<te;G++){const K=U[G],se=Y[K.materialIndex];if(se&&se.visible){const fe=b(R,se,D,O);R.onBeforeShadow(n,R,v,S,k,fe,K),n.renderBufferDirect(S,null,k,fe,R,K),R.onAfterShadow(n,R,v,S,k,fe,K)}}}else if(Y.visible){const U=b(R,Y,D,O);R.onBeforeShadow(n,R,v,S,k,U,null),n.renderBufferDirect(S,null,k,U,R,null),R.onAfterShadow(n,R,v,S,k,U,null)}}const Z=R.children;for(let k=0,Y=Z.length;k<Y;k++)M(Z[k],v,S,D,L,O)}function A(R){R.target.removeEventListener("dispose",A);for(const S in c){const D=c[S],L=R.target.uuid;L in D&&(D[L].dispose(),delete D[L])}}}function Kw(n,e){function t(){let I=!1;const H=new Vt;let z=null;const oe=new Vt(0,0,0,0);return{setMask:function(ae){z!==ae&&!I&&(n.colorMask(ae,ae,ae,ae),z=ae)},setLocked:function(ae){I=ae},setClear:function(ae,ce,xe,Le,le){le===!0&&(ae*=Le,ce*=Le,xe*=Le),H.set(ae,ce,xe,Le),oe.equals(H)===!1&&(n.clearColor(ae,ce,xe,Le),oe.copy(H))},reset:function(){I=!1,z=null,oe.set(-1,0,0,0)}}}function i(){let I=!1,H=!1,z=null,oe=null,ae=null;return{setReversed:function(ce){if(H!==ce){const xe=e.get("EXT_clip_control");ce?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),H=ce;const Le=ae;ae=null,this.setClear(Le)}},getReversed:function(){return H},setTest:function(ce){ce?Me(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(ce){z!==ce&&!I&&(n.depthMask(ce),z=ce)},setFunc:function(ce){if(H&&(ce=eM[ce]),oe!==ce){switch(ce){case $l:n.depthFunc(n.NEVER);break;case Yl:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case Wo:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case Zl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=ce}},setLocked:function(ce){I=ce},setClear:function(ce){ae!==ce&&(ae=ce,H&&(ce=1-ce),n.clearDepth(ce))},reset:function(){I=!1,z=null,oe=null,ae=null,H=!1}}}function r(){let I=!1,H=null,z=null,oe=null,ae=null,ce=null,xe=null,Le=null,le=null;return{setTest:function(Ue){I||(Ue?Me(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ue){H!==Ue&&!I&&(n.stencilMask(Ue),H=Ue)},setFunc:function(Ue,Ye,Se){(z!==Ue||oe!==Ye||ae!==Se)&&(n.stencilFunc(Ue,Ye,Se),z=Ue,oe=Ye,ae=Se)},setOp:function(Ue,Ye,Se){(ce!==Ue||xe!==Ye||Le!==Se)&&(n.stencilOp(Ue,Ye,Se),ce=Ue,xe=Ye,Le=Se)},setLocked:function(Ue){I=Ue},setClear:function(Ue){le!==Ue&&(n.clearStencil(Ue),le=Ue)},reset:function(){I=!1,H=null,z=null,oe=null,ae=null,ce=null,xe=null,Le=null,le=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,M=null,A=null,R=null,v=null,S=new ot(0,0,0),D=0,L=!1,O=null,V=null,Z=null,k=null,Y=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,te=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=te>=1):K.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=te>=2);let se=null,fe={};const De=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),ne=new Vt().fromArray(De),ye=new Vt().fromArray(Ve);function Re(I,H,z,oe){const ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(I,ce),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<z;xe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(H,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(H+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}const Be={};Be[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Be[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Be[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(Wo),tn(!1),At(Bf),Me(n.CULL_FACE),Gt(ws);function Me(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function qe(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Dt(I,H){return f[I]!==H?(n.bindFramebuffer(I,H),f[I]=H,I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=H),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=H),!0):!1}function ze(I,H){let z=p,oe=!1;if(I){z=h.get(H),z===void 0&&(z=[],h.set(H,z));const ae=I.textures;if(z.length!==ae.length||z[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,xe=ae.length;ce<xe;ce++)z[ce]=n.COLOR_ATTACHMENT0+ce;z.length=ae.length,oe=!0}}else z[0]!==n.BACK&&(z[0]=n.BACK,oe=!0);oe&&n.drawBuffers(z)}function gt(I){return x!==I?(n.useProgram(I),x=I,!0):!1}const vt={[ms]:n.FUNC_ADD,[S_]:n.FUNC_SUBTRACT,[b_]:n.FUNC_REVERSE_SUBTRACT};vt[w_]=n.MIN,vt[E_]=n.MAX;const et={[T_]:n.ZERO,[A_]:n.ONE,[R_]:n.SRC_COLOR,[A0]:n.SRC_ALPHA,[N_]:n.SRC_ALPHA_SATURATE,[L_]:n.DST_COLOR,[I_]:n.DST_ALPHA,[C_]:n.ONE_MINUS_SRC_COLOR,[R0]:n.ONE_MINUS_SRC_ALPHA,[D_]:n.ONE_MINUS_DST_COLOR,[P_]:n.ONE_MINUS_DST_ALPHA,[U_]:n.CONSTANT_COLOR,[F_]:n.ONE_MINUS_CONSTANT_COLOR,[k_]:n.CONSTANT_ALPHA,[O_]:n.ONE_MINUS_CONSTANT_ALPHA};function Gt(I,H,z,oe,ae,ce,xe,Le,le,Ue){if(I===ws){m===!0&&(qe(n.BLEND),m=!1);return}if(m===!1&&(Me(n.BLEND),m=!0),I!==y_){if(I!==g||Ue!==L){if((_!==ms||A!==ms)&&(n.blendEquation(n.FUNC_ADD),_=ms,A=ms),Ue)switch(I){case Ro:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fr:n.blendFunc(n.ONE,n.ONE);break;case zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:bt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zf:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",I);break}b=null,M=null,R=null,v=null,S.set(0,0,0),D=0,g=I,L=Ue}return}ae=ae||H,ce=ce||z,xe=xe||oe,(H!==_||ae!==A)&&(n.blendEquationSeparate(vt[H],vt[ae]),_=H,A=ae),(z!==b||oe!==M||ce!==R||xe!==v)&&(n.blendFuncSeparate(et[z],et[oe],et[ce],et[xe]),b=z,M=oe,R=ce,v=xe),(Le.equals(S)===!1||le!==D)&&(n.blendColor(Le.r,Le.g,Le.b,le),S.copy(Le),D=le),g=I,L=!1}function Ot(I,H){I.side===jt?qe(n.CULL_FACE):Me(n.CULL_FACE);let z=I.side===kn;H&&(z=!z),tn(z),I.blending===Ro&&I.transparent===!1?Gt(ws):Gt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const oe=I.stencilWrite;a.setTest(oe),oe&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Nt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function tn(I){O!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),O=I)}function At(I){I!==x_?(Me(n.CULL_FACE),I!==V&&(I===Bf?n.cullFace(n.BACK):I===__?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),V=I}function Cn(I){I!==Z&&(G&&n.lineWidth(I),Z=I)}function Nt(I,H,z){I?(Me(n.POLYGON_OFFSET_FILL),(k!==H||Y!==z)&&(k=H,Y=z,o.getReversed()&&(H=-H,z=-z),n.polygonOffset(H,z))):qe(n.POLYGON_OFFSET_FILL)}function nn(I){I?Me(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function rn(I){I===void 0&&(I=n.TEXTURE0+U-1),se!==I&&(n.activeTexture(I),se=I)}function sn(I,H,z){z===void 0&&(se===null?z=n.TEXTURE0+U-1:z=se);let oe=fe[z];oe===void 0&&(oe={type:void 0,texture:void 0},fe[z]=oe),(oe.type!==I||oe.texture!==H)&&(se!==z&&(n.activeTexture(z),se=z),n.bindTexture(I,H||Be[I]),oe.type=I,oe.texture=H)}function B(){const I=fe[se];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Kt(){try{n.compressedTexImage2D(...arguments)}catch(I){bt("WebGLState:",I)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(I){bt("WebGLState:",I)}}function yt(){try{n.texSubImage2D(...arguments)}catch(I){bt("WebGLState:",I)}}function ve(){try{n.texSubImage3D(...arguments)}catch(I){bt("WebGLState:",I)}}function It(){try{n.compressedTexSubImage2D(...arguments)}catch(I){bt("WebGLState:",I)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(I){bt("WebGLState:",I)}}function We(){try{n.texStorage2D(...arguments)}catch(I){bt("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){bt("WebGLState:",I)}}function y(){try{n.texImage2D(...arguments)}catch(I){bt("WebGLState:",I)}}function q(){try{n.texImage3D(...arguments)}catch(I){bt("WebGLState:",I)}}function he(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function re(I,H){d[I]!==H&&(n.pixelStorei(I,H),d[I]=H)}function pe(I){ne.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ne.copy(I))}function ge(I){ye.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function ee(I,H){let z=c.get(H);z===void 0&&(z=new WeakMap,c.set(H,z));let oe=z.get(I);oe===void 0&&(oe=n.getUniformBlockIndex(H,I.name),n.uniformBlockBinding(H,oe,oe),z.set(I,oe))}function ie(I,H,z){const ae=c.get(H).get(I);l[ae]!==z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,z),l[ae]=z)}function T(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},se=null,fe={},f={},l={},h=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,M=null,A=null,R=null,v=null,S=new ot(0,0,0),D=0,L=!1,O=null,V=null,Z=null,k=null,Y=null,ne.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Me,disable:qe,bindFramebuffer:Dt,drawBuffers:ze,useProgram:gt,setBlending:Gt,setMaterial:Ot,setFlipSided:tn,setCullFace:At,setLineWidth:Cn,setPolygonOffset:Nt,setScissorTest:nn,activeTexture:rn,bindTexture:sn,unbindTexture:B,compressedTexImage2D:Kt,compressedTexImage3D:Mt,texImage2D:y,texImage3D:q,pixelStorei:re,getParameter:he,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:We,texStorage3D:C,texSubImage2D:yt,texSubImage3D:ve,compressedTexSubImage2D:It,compressedTexSubImage3D:ke,scissor:pe,viewport:ge,reset:T}}function Jw(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,d=new Set;let f;const h=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return m?new OffscreenCanvas(C,y):uc("canvas")}function _(C,y,q){let he=1;const re=We(C);if((re.width>q||re.height>q)&&(he=q/Math.max(re.width,re.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pe=Math.floor(he*re.width),ge=Math.floor(he*re.height);f===void 0&&(f=g(pe,ge));const ee=y?g(pe,ge):f;return ee.width=pe,ee.height=ge,ee.getContext("2d").drawImage(C,0,0,pe,ge),Ge("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+pe+"x"+ge+")."),ee}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function b(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(C,y,q,he,re,pe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ge;he&&(ge=e.get("EXT_texture_norm16"),ge||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=y;if(y===n.RED&&(q===n.FLOAT&&(ee=n.R32F),q===n.HALF_FLOAT&&(ee=n.R16F),q===n.UNSIGNED_BYTE&&(ee=n.R8),q===n.UNSIGNED_SHORT&&ge&&(ee=ge.R16_EXT),q===n.SHORT&&ge&&(ee=ge.R16_SNORM_EXT)),y===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.R8UI),q===n.UNSIGNED_SHORT&&(ee=n.R16UI),q===n.UNSIGNED_INT&&(ee=n.R32UI),q===n.BYTE&&(ee=n.R8I),q===n.SHORT&&(ee=n.R16I),q===n.INT&&(ee=n.R32I)),y===n.RG&&(q===n.FLOAT&&(ee=n.RG32F),q===n.HALF_FLOAT&&(ee=n.RG16F),q===n.UNSIGNED_BYTE&&(ee=n.RG8),q===n.UNSIGNED_SHORT&&ge&&(ee=ge.RG16_EXT),q===n.SHORT&&ge&&(ee=ge.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RG8UI),q===n.UNSIGNED_SHORT&&(ee=n.RG16UI),q===n.UNSIGNED_INT&&(ee=n.RG32UI),q===n.BYTE&&(ee=n.RG8I),q===n.SHORT&&(ee=n.RG16I),q===n.INT&&(ee=n.RG32I)),y===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),q===n.UNSIGNED_INT&&(ee=n.RGB32UI),q===n.BYTE&&(ee=n.RGB8I),q===n.SHORT&&(ee=n.RGB16I),q===n.INT&&(ee=n.RGB32I)),y===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),q===n.UNSIGNED_INT&&(ee=n.RGBA32UI),q===n.BYTE&&(ee=n.RGBA8I),q===n.SHORT&&(ee=n.RGBA16I),q===n.INT&&(ee=n.RGBA32I)),y===n.RGB&&(q===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGB16_EXT),q===n.SHORT&&ge&&(ee=ge.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),y===n.RGBA){const ie=pe?lc:pt.getTransfer(re);q===n.FLOAT&&(ee=n.RGBA32F),q===n.HALF_FLOAT&&(ee=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ee=ie===Tt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGBA16_EXT),q===n.SHORT&&ge&&(ee=ge.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(C,y){let q;return C?y===null||y===Ei||y===Os?q=n.DEPTH24_STENCIL8:y===Si?q=n.DEPTH32F_STENCIL8:y===qo&&(q=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ei||y===Os?q=n.DEPTH_COMPONENT24:y===Si?q=n.DEPTH_COMPONENT32F:y===qo&&(q=n.DEPTH_COMPONENT16),q}function S(C,y){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Mn&&C.minFilter!==Fn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function D(C){const y=new WeakRef(C);i.get(C).__ref=y,p.add(y),x.register(C,y,y)}function L(C){const y=i.get(C).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function O(C){Z(C.target)}function V(C){k(C.target)}function Z(C){C.removeEventListener("dispose",O),L(C),U(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function k(C){C.removeEventListener("dispose",V),L(C),te(C)}function Y(){for(const C of p){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):Z(y))}p.clear(),d.clear()}function U(C){const y=i.get(C);if(y.__webglInit===void 0)return;const q=C.source,he=h.get(q);if(he){const re=he[y.__cacheKey];re.usedTimes--,re.usedTimes===0&&G(C),Object.keys(he).length===0&&h.delete(q)}i.remove(C)}function G(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const q=C.source,he=h.get(q);delete he[y.__cacheKey],o.memory.textures--}function te(C){const y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const q=C.depthTexture;if(q&&q.renderTarget===C&&Z(q),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(y.__webglFramebuffer[re]))for(let pe=0;pe<y.__webglFramebuffer[re].length;pe++)n.deleteFramebuffer(y.__webglFramebuffer[re][pe]);else n.deleteFramebuffer(y.__webglFramebuffer[re]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[re])}else{if(Array.isArray(y.__webglFramebuffer))for(let re=0;re<y.__webglFramebuffer.length;re++)n.deleteFramebuffer(y.__webglFramebuffer[re]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let re=0;re<y.__webglColorRenderbuffer.length;re++)y.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[re]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const he=C.textures;for(let re=0,pe=he.length;re<pe;re++){const ge=i.get(he[re]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(he[re])}i.remove(C)}let K=0;function se(){K=0}function fe(){return K}function De(C){K=C}function Ve(){const C=K;return C>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,C}function ne(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function ye(C,y){const q=i.get(C);if(C.isVideoTexture&&It(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){const he=C.image;if(he===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(q,C,y);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+y)}function Re(C,y){const q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Ot(q,C,y);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+y)}function Be(C,y){const q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Ot(q,C,y);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+y)}function Me(C,y){const q=i.get(C);if(C.version>0&&q.__version!==C.version){tn(q,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+y)}const qe={[Vo]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[eu]:n.MIRRORED_REPEAT},Dt={[Mn]:n.NEAREST,[H_]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[rr]:n.LINEAR_MIPMAP_LINEAR},ze={[q_]:n.NEVER,[X0]:n.ALWAYS,[X_]:n.LESS,[V0]:n.LEQUAL,[$_]:n.EQUAL,[q0]:n.GEQUAL,[Y_]:n.GREATER,[K_]:n.NOTEQUAL};function gt(C,y){if(y.type===Si&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Fn||y.magFilter===Zc||y.magFilter===la||y.magFilter===rr||y.minFilter===Fn||y.minFilter===Zc||y.minFilter===la||y.minFilter===rr)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,qe[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,qe[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,qe[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Dt[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Dt[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ze[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Mn||y.minFilter!==la&&y.minFilter!==rr||y.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function vt(C,y){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",O),D(y));const he=y.source;let re=h.get(he);re===void 0&&(re={},h.set(he,re));const pe=ne(y);if(pe!==C.__cacheKey){re[pe]===void 0&&(re[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),re[pe].usedTimes++;const ge=re[C.__cacheKey];ge!==void 0&&(re[C.__cacheKey].usedTimes--,ge.usedTimes===0&&G(y)),C.__cacheKey=pe,C.__webglTexture=re[pe].texture}return q}function et(C,y,q){return Math.floor(Math.floor(C/q)/y)}function Gt(C,y,q,he){const pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,q,he,y.data);else{pe.sort((I,H)=>I.start-H.start);let ge=0;for(let I=1;I<pe.length;I++){const H=pe[ge],z=pe[I],oe=H.start+H.count,ae=et(z.start,y.width,4),ce=et(H.start,y.width,4);z.start<=oe+1&&ae===ce&&et(z.start+z.count-1,y.width,4)===ae?H.count=Math.max(H.count,z.start+z.count-H.start):(++ge,pe[ge]=z)}pe.length=ge+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),T=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let I=0,H=pe.length;I<H;I++){const z=pe[I],oe=Math.floor(z.start/4),ae=Math.ceil(z.count/4),ce=oe%y.width,xe=Math.floor(oe/y.width),Le=ae,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(n.TEXTURE_2D,0,ce,xe,Le,le,q,he,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,T)}}function Ot(C,y,q){let he=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(he=n.TEXTURE_3D);const re=vt(C,y),pe=y.source;t.bindTexture(he,C.__webglTexture,n.TEXTURE0+q);const ge=i.get(pe);if(pe.version!==ge.__version||re===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const le=pt.getPrimaries(pt.workingColorSpace),Ue=y.colorSpace===ir?null:pt.getPrimaries(y.colorSpace),Ye=y.colorSpace===ir||le===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ie=_(y.image,!1,r.maxTextureSize);ie=ke(y,ie);const T=s.convert(y.format,y.colorSpace),I=s.convert(y.type);let H=R(y.internalFormat,T,I,y.normalized,y.colorSpace,y.isVideoTexture);gt(he,y);let z;const oe=y.mipmaps,ae=y.isVideoTexture!==!0,ce=ge.__version===void 0||re===!0,xe=pe.dataReady,Le=S(y,ie);if(y.isDepthTexture)H=v(y.format===sr,y.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,H,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,H,ie.width,ie.height,0,T,I,null));else if(y.isDataTexture)if(oe.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Le,H,oe[0].width,oe[0].height);for(let le=0,Ue=oe.length;le<Ue;le++)z=oe[le],ae?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,z.width,z.height,T,I,z.data):t.texImage2D(n.TEXTURE_2D,le,H,z.width,z.height,0,T,I,z.data);y.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,Le,H,ie.width,ie.height),xe&&Gt(y,ie,T,I)):t.texImage2D(n.TEXTURE_2D,0,H,ie.width,ie.height,0,T,I,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,H,oe[0].width,oe[0].height,ie.depth);for(let le=0,Ue=oe.length;le<Ue;le++)if(z=oe[le],y.format!==bi)if(T!==null)if(ae){if(xe)if(y.layerUpdates.size>0){const Ye=Sh(z.width,z.height,y.format,y.type);for(const Se of y.layerUpdates){const St=z.data.subarray(Se*Ye/z.data.BYTES_PER_ELEMENT,(Se+1)*Ye/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Se,z.width,z.height,1,T,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,z.width,z.height,ie.depth,T,z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,H,z.width,z.height,ie.depth,0,z.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,z.width,z.height,ie.depth,T,I,z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,H,z.width,z.height,ie.depth,0,T,I,z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Le,H,oe[0].width,oe[0].height);for(let le=0,Ue=oe.length;le<Ue;le++)z=oe[le],y.format!==bi?T!==null?ae?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,z.width,z.height,T,z.data):t.compressedTexImage2D(n.TEXTURE_2D,le,H,z.width,z.height,0,z.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,z.width,z.height,T,I,z.data):t.texImage2D(n.TEXTURE_2D,le,H,z.width,z.height,0,T,I,z.data)}else if(y.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,H,ie.width,ie.height,ie.depth),xe)if(y.layerUpdates.size>0){const le=Sh(ie.width,ie.height,y.format,y.type);for(const Ue of y.layerUpdates){const Ye=ie.data.subarray(Ue*le/ie.data.BYTES_PER_ELEMENT,(Ue+1)*le/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,ie.width,ie.height,1,T,I,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,T,I,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,ie.width,ie.height,ie.depth,0,T,I,ie.data);else if(y.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,Le,H,ie.width,ie.height,ie.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,T,I,ie.data)):t.texImage3D(n.TEXTURE_3D,0,H,ie.width,ie.height,ie.depth,0,T,I,ie.data);else if(y.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,Le,H,ie.width,ie.height);else{let le=ie.width,Ue=ie.height;for(let Ye=0;Ye<Le;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,H,le,Ue,0,T,I,null),le>>=1,Ue>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ie.parentNode!==le){le.appendChild(ie),d.add(y),le.onpaint=Ue=>{const Ye=Ue.changedElements;for(const Se of d)Ye.includes(Se.image)&&(Se.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const Ye=n.RGBA,Se=n.RGBA,St=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,Se,St,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ae&&ce){const le=We(oe[0]);t.texStorage2D(n.TEXTURE_2D,Le,H,le.width,le.height)}for(let le=0,Ue=oe.length;le<Ue;le++)z=oe[le],ae?xe&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,T,I,z):t.texImage2D(n.TEXTURE_2D,le,H,T,I,z);y.generateMipmaps=!1}else if(ae){if(ce){const le=We(ie);t.texStorage2D(n.TEXTURE_2D,Le,H,le.width,le.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,T,I,ie)}else t.texImage2D(n.TEXTURE_2D,0,H,T,I,ie);b(y)&&y.mipmapsAutoUpdate===!0&&M(he),ge.__version=pe.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function tn(C,y,q){if(y.image.length!==6)return;const he=vt(C,y),re=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);const pe=i.get(re);if(re.version!==pe.__version||he===!0){t.activeTexture(n.TEXTURE0+q);const ge=pt.getPrimaries(pt.workingColorSpace),ee=y.colorSpace===ir?null:pt.getPrimaries(y.colorSpace),ie=y.colorSpace===ir||ge===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const T=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,H=[];for(let Se=0;Se<6;Se++)!T&&!I?H[Se]=_(y.image[Se],!0,r.maxCubemapSize):H[Se]=I?y.image[Se].image:y.image[Se],H[Se]=ke(y,H[Se]);const z=H[0],oe=s.convert(y.format,y.colorSpace),ae=s.convert(y.type);let ce=R(y.internalFormat,oe,ae,y.normalized,y.colorSpace);const xe=y.isVideoTexture!==!0,Le=pe.__version===void 0||he===!0,le=re.dataReady;let Ue=S(y,z);gt(n.TEXTURE_CUBE_MAP,y);let Ye;if(y.isDepthTexture){if(ce=v(y.format===sr,y.type),Le)if(xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,z.width,z.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ce,z.width,z.height,0,oe,ae,null)}else if(T){xe&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ce,z.width,z.height);for(let Se=0;Se<6;Se++){Ye=H[Se].mipmaps;for(let St=0;St<Ye.length;St++){const Bt=Ye[St];y.format!==bi?oe!==null?xe?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,Bt.width,Bt.height,oe,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,ce,Bt.width,Bt.height,0,Bt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,Bt.width,Bt.height,oe,ae,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,ce,Bt.width,Bt.height,0,oe,ae,Bt.data)}}}else{if(Ye=y.mipmaps,xe&&Le){Ye.length>0&&Ue++;const Se=We(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,ce,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(I){xe?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,H[Se].width,H[Se].height,oe,ae,H[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ce,H[Se].width,H[Se].height,0,oe,ae,H[Se].data);for(let St=0;St<Ye.length;St++){const di=Ye[St].image[Se].image;xe?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,di.width,di.height,oe,ae,di.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,ce,di.width,di.height,0,oe,ae,di.data)}}else{xe?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,oe,ae,H[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ce,oe,ae,H[Se]);for(let St=0;St<Ye.length;St++){const Bt=Ye[St];xe?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,oe,ae,Bt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,ce,oe,ae,Bt.image[Se])}}}b(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pe.__version=re.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function At(C,y,q,he,re,pe){const ge=s.convert(q.format,q.colorSpace),ee=s.convert(q.type),ie=R(q.internalFormat,ge,ee,q.normalized,q.colorSpace),T=i.get(y),I=i.get(q);if(I.__renderTarget=y,!T.__hasExternalTextures){const H=Math.max(1,y.width>>pe),z=Math.max(1,y.height>>pe);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,pe,ie,H,z,y.depth,0,ge,ee,null):t.texImage2D(re,pe,ie,H,z,0,ge,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ve(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,re,I.__webglTexture,0,yt(y)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,re,I.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Cn(C,y,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const he=y.depthTexture,re=he&&he.isDepthTexture?he.type:null,pe=v(y.stencilBuffer,re),ge=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(y),pe,y.width,y.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(y),pe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,pe,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,C)}else{const he=y.textures;for(let re=0;re<he.length;re++){const pe=he[re],ge=s.convert(pe.format,pe.colorSpace),ee=s.convert(pe.type),ie=R(pe.internalFormat,ge,ee,pe.normalized,pe.colorSpace);ve(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(y),ie,y.width,y.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(y),ie,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ie,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(C,y,q){const he=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(y.depthTexture);re.__renderTarget=y;const pe=he?y.depthTexture.image[0]:y.depthTexture.image;(!re.__webglTexture||pe.width!==y.width||pe.height!==y.height)&&(pe.width=y.width,pe.height=y.height,y.depthTexture.needsUpdate=!0),he?Me(y.depthTexture,0):ye(y.depthTexture,0);const ge=re.__webglTexture,ee=yt(y),ie=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,T=y.depthTexture.format===sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===dr)ve(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,ie,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,T,ie,ge,0);else if(y.depthTexture.format===sr)ve(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,ie,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,T,ie,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(C){const y=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const he=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),he){const re=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,he.removeEventListener("dispose",re)};he.addEventListener("dispose",re),y.__depthDisposeCallback=re}y.__boundDepthTexture=he}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(q)for(let he=0;he<6;he++)Nt(y.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],C,0):Nt(y.__webglFramebuffer,C,0);else if(q){y.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[he]),y.__webglDepthbuffer[he]===void 0)y.__webglDepthbuffer[he]=n.createRenderbuffer(),Cn(y.__webglDepthbuffer[he],C,!1);else{const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=y.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Cn(y.__webglDepthbuffer,C,!1);else{const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(C,y,q){const he=i.get(C);y!==void 0&&At(he.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&nn(C)}function sn(C){const y=C.texture,q=i.get(C),he=i.get(y);C.addEventListener("dispose",V),D(C);const re=C.textures,pe=C.isWebGLCubeRenderTarget===!0,ge=re.length>1;if(ge||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=y.version,o.memory.textures++),pe){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let ie=0;ie<y.mipmaps.length;ie++)q.__webglFramebuffer[ee][ie]=n.createFramebuffer()}else q.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(y.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<y.mipmaps.length;ee++)q.__webglFramebuffer[ee]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ge)for(let ee=0,ie=re.length;ee<ie;ee++){const T=i.get(re[ee]);T.__webglTexture===void 0&&(T.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ve(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){const ie=re[ee];q.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);const T=s.convert(ie.format,ie.colorSpace),I=s.convert(ie.type),H=R(ie.internalFormat,T,I,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),z=yt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,z,H,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Cn(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),gt(n.TEXTURE_CUBE_MAP,y);for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)At(q.__webglFramebuffer[ee][ie],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else At(q.__webglFramebuffer[ee],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);b(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ee=0,ie=re.length;ee<ie;ee++){const T=re[ee],I=i.get(T);let H=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,I.__webglTexture),gt(H,T),At(q.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0+ee,H,0),b(T)&&M(H)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,he.__webglTexture),gt(ee,y),y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)At(q.__webglFramebuffer[ie],C,y,n.COLOR_ATTACHMENT0,ee,ie);else At(q.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,ee,0);b(y)?M(ee):y.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&nn(C)}function B(C){const y=C.textures;for(let q=0,he=y.length;q<he;q++){const re=y[q];if(b(re)&&re.mipmapsAutoUpdate===!0){const pe=A(C),ge=i.get(re).__webglTexture;t.bindTexture(pe,ge),M(pe),t.unbindTexture()}}}const Kt=[];function Mt(C){if(C.samples>0){if(ve(C)===!1){const y=C.textures,q=C.width,he=C.height;let re=n.COLOR_BUFFER_BIT;const pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(C),ee=y.length>1;if(ee)for(let T=0;T<y.length;T++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+T,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+T,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let T=0;T<y.length;T++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[T]);const I=i.get(y[T]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,q,he,0,0,q,he,re,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+T),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Kt.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let T=0;T<y.length;T++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+T,n.RENDERBUFFER,ge.__webglColorRenderbuffer[T]);const I=i.get(y[T]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+T,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function yt(C){return Math.min(r.maxSamples,C.samples)}function ve(C){const y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function It(C){const y=o.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function ke(C,y){const q=C.colorSpace,he=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==cc&&q!==ir&&(pt.getTransfer(q)===Tt?(he!==bi||re!==Gn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",q)),y}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=se,this.getTextureUnits=fe,this.setTextureUnits=De,this.setTexture2D=ye,this.setTexture2DArray=Re,this.setTexture3D=Be,this.setTextureCube=Me,this.rebindTextures=rn,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ve,this.dispose=Y}function Zw(n,e){function t(i,r=ir){let s;const o=pt.getTransfer(r);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Cd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Id)return n.UNSIGNED_SHORT_5_5_5_1;if(i===B0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===z0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===k0)return n.BYTE;if(i===O0)return n.SHORT;if(i===qo)return n.UNSIGNED_SHORT;if(i===Rd)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===H0)return n.ALPHA;if(i===W0)return n.RGB;if(i===bi)return n.RGBA;if(i===dr)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===G0)return n.RED;if(i===Pd)return n.RED_INTEGER;if(i===kr)return n.RG;if(i===Ld)return n.RG_INTEGER;if(i===Dd)return n.RGBA_INTEGER;if(i===Va||i===qa||i===Xa||i===$a)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tu||i===nu||i===iu||i===ru)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===iu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ru)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===su||i===ou||i===au||i===cu||i===lu||i===oc||i===uu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===su||i===ou)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===au)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===cu)return s.COMPRESSED_R11_EAC;if(i===lu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===oc)return s.COMPRESSED_RG11_EAC;if(i===uu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===du||i===fu||i===hu||i===pu||i===mu||i===gu||i===vu||i===xu||i===_u||i===Mu||i===yu||i===Su||i===bu||i===wu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===du)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_u)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Su)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eu||i===Tu||i===Au)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Eu)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Au)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ru||i===Cu||i===ac||i===Iu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ru)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Cu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Iu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Qw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jw=`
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

}`;class eE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new rm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Or({vertexShader:Qw,fragmentShader:jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new kc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tE extends Gr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null;const x=typeof XRWebGLBinding<"u",m=new eE,g={},_=t.getContextAttributes();let b=null,M=null;const A=[],R=[],v=new Oe;let S=null,D=null;const L=new Wn;L.viewport=new Vt;const O=new Wn;O.viewport=new Vt;const V=[L,O],Z=new f2;let k=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ye=A[ne];return ye===void 0&&(ye=new rl,A[ne]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ne){let ye=A[ne];return ye===void 0&&(ye=new rl,A[ne]=ye),ye.getGripSpace()},this.getHand=function(ne){let ye=A[ne];return ye===void 0&&(ye=new rl,A[ne]=ye),ye.getHandSpace()};function U(ne){const ye=R.indexOf(ne.inputSource);if(ye===-1)return;const Re=A[ye];Re!==void 0&&(Re.update(ne.inputSource,ne.frame,c||o),Re.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",te);for(let ne=0;ne<A.length;ne++){const ye=R[ne];ye!==null&&(R[ne]=null,A[ne].disconnect(ye))}k=null,Y=null,m.reset();for(const ne in g)delete g[ne];if(e.setRenderTarget(b),h=null,f=null,d=null,r=null,M=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),D!==null){const ne=D.camera;ne.fov=D.fov,ne.zoom=D.zoom,ne.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",G),r.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=_.stencil?sr:dr,Be=_.stencil?Os:Ei);const qe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(qe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new wi(f.textureWidth,f.textureHeight,{format:bi,type:Gn,depthTexture:new Bs(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new wi(h.framebufferWidth,h.framebufferHeight,{format:bi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(ne){for(let ye=0;ye<ne.removed.length;ye++){const Re=ne.removed[ye],Be=R.indexOf(Re);Be>=0&&(R[Be]=null,A[Be].disconnect(Re))}for(let ye=0;ye<ne.added.length;ye++){const Re=ne.added[ye];let Be=R.indexOf(Re);if(Be===-1){for(let qe=0;qe<A.length;qe++)if(qe>=R.length){R.push(Re),Be=qe;break}else if(R[qe]===null){R[qe]=Re,Be=qe;break}if(Be===-1)break}const Me=A[Be];Me&&Me.connect(Re)}}function K(ne,ye){ye===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ye.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let ye=ne.near,Re=ne.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),Z.near=O.near=L.near=ye,Z.far=O.far=L.far=Re,(k!==Z.near||Y!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),k=Z.near,Y=Z.far),Z.layers.mask=ne.layers.mask|6,L.layers.mask=Z.layers.mask&-5,O.layers.mask=Z.layers.mask&-3;const Be=ne.parent,Me=Z.cameras;K(Z,Be);for(let qe=0;qe<Me.length;qe++)K(Me[qe],Be);Z.projectionMatrix.copy(L.projectionMatrix),Z.projectionMatrixInverse.copy(L.projectionMatrixInverse),D===null&&ne.isPerspectiveCamera&&(D={camera:ne,fov:ne.fov,zoom:ne.zoom}),se(ne,Z,Be)};function se(ne,ye,Re){Re===null?ne.matrix.copy(ye.matrixWorld):(ne.matrix.copy(Re.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ye.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ye.projectionMatrix),ne.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=$o*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(ne){return g[ne]};let fe=null;function De(ne,ye){if(u=ye.getViewerPose(c||o),p=ye,u!==null){const Re=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Be=!1;Re.length!==Z.cameras.length&&(Z.cameras.length=0,Be=!0);for(let ze=0;ze<Re.length;ze++){const gt=Re[ze];let vt=null;if(h!==null)vt=h.getViewport(gt);else{const Gt=d.getViewSubImage(f,gt);vt=Gt.viewport,ze===0&&(e.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(M))}let et=V[ze];et===void 0&&(et=new Wn,et.layers.enable(ze),et.viewport=new Vt,V[ze]=et),et.matrix.fromArray(gt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(gt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(vt.x,vt.y,vt.width,vt.height),ze===0&&(Z.matrix.copy(et.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Be===!0&&Z.cameras.push(et)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const ze=d.getDepthInformation(Re[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,r.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let ze=0;ze<Re.length;ze++){const gt=Re[ze].camera;if(gt){let vt=g[gt];vt||(vt=new rm,g[gt]=vt);const et=d.getCameraImage(gt);vt.sourceTexture=et}}}}for(let Re=0;Re<A.length;Re++){const Be=R[Re],Me=A[Re];Be!==null&&Me!==void 0&&Me.update(Be,ye,c||o)}fe&&fe(ne,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),p=null}const Ve=new fm;Ve.setAnimationLoop(De),this.setAnimationLoop=function(ne){fe=ne},this.dispose=function(){}}}const nE=new Lt,Sm=new Je;Sm.set(-1,0,0,0,1,0,0,0,1);function iE(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,am(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===kn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===kn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),b=_.envMap,M=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(nE.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function rE(n,e,t,i){let r={},s={};function o(_,b){const M=b.program;i.uniformBlockBinding(_,M,r[_.id])}function a(_,b){let M=r[_.id];M===void 0&&(p(_),M=l(_),r[_.id]=M,_.addEventListener("dispose",m));const A=b.program;i.updateUBOMapping(_,A);const R=e.render.frame;s[_.id]!==R&&(c(_),s[_.id]=R)}function l(_){const b=n.createBuffer(),M=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){const b=r[_.id],M=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let R=0,v=M.length;R<v;R++){const S=M[R];if(Array.isArray(S))for(let D=0,L=S.length;D<L;D++)u(S[D],R,D,A);else u(S,R,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,b,M,A){if(f(_,b,M,A)===!0){const R=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let D=0;D<v.length;D++){const L=v[D],O=x(L,!0);d(L,_.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,_.__data)}}function d(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function f(_,b,M,A){const R=_.value,v=b+"_"+M;if(Array.isArray(R)){A[v]===void 0&&(A[v]=[]);const S=A[v];let D=!1;for(let L=0;L<R.length;L++)h(R[L],S,L)===!0&&(D=!0);return D}return h(R,A,v)}function h(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{const A=b[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){const b=_.uniforms;let M=0;const A=16;for(let v=0,S=b.length;v<S;v++){const D=Array.isArray(b[v])?b[v]:[b[v]];for(let L=0,O=D.length;L<O;L++){const V=D[L],Z=Array.isArray(V.value)?V.value:[V.value],k=Array.isArray(b[v])||Array.isArray(V.value);let Y=M;for(let G=0,te=Z.length;G<te;G++){const K=Z[G],se=x(K,k),fe=M%A,De=fe%se.boundary,Ve=fe+De;M+=De,Ve!==0&&A-Ve<se.storage&&(M+=A-Ve),G===0&&(Y=M),M+=se.storage}const U=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new U((M-Y)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Y}}const R=M%A;return R>0&&(M+=A-R),_.__size=M,_.__cache={},this}function x(_,b){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const b=_.target;b.removeEventListener("dispose",m),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(const _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:g}}const sE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function oE(){return mi===null&&(mi=new kM(sE,16,16,kr,Ti),mi.name="DFG_LUT",mi.minFilter=Fn,mi.magFilter=Fn,mi.wrapS=zi,mi.wrapT=zi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class bm{constructor(e={}){const{canvas:t=Q_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Gn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const x=h,m=new Set([Dd,Ld,Pd]),g=new Set([Gn,Ei,qo,Os,Cd,Id]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let A=null,R=null;const v=[],S=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let O=!1,V=null,Z=null,k=null,Y=null;this._outputColorSpace=Pn;let U=0,G=0,te=null,K=-1,se=null;const fe=new Vt,De=new Vt;let Ve=null;const ne=new ot(0);let ye=0,Re=t.width,Be=t.height,Me=1,qe=null,Dt=null;const ze=new Vt(0,0,Re,Be),gt=new Vt(0,0,Re,Be);let vt=!1;const et=new Yo,Gt=new zd;let Ot=!1,tn=!1;const At=new Lt,Cn=new N,Nt=new Vt,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rn=!1;function sn(){return te===null?Me:1}let B=i;function Kt(w,F){return t.getContext(w,F)}let Mt,yt,ve,It,ke,We,C,y,q,he,re,pe,ge,ee,ie,T,I,H,z,oe,ae,ce,xe;try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ad}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){const F="webgl2";if(B=Kt(F,w),B===null)throw Kt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(w){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),bt("WebGLRenderer: "+w.message),w}function Le(){Mt=new ub(B),Mt.init(),ae=new Zw(B,Mt),yt=new jS(B,Mt,e,ae),ve=new Kw(B,Mt),yt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Z=B.createFramebuffer(),k=B.createFramebuffer(),Y=B.createFramebuffer(),It=new hb(B),ke=new Uw,We=new Jw(B,Mt,ve,ke,yt,ae,It),C=new lb(L),y=new m2(B),ce=new ZS(B,y),q=new db(B,y,It,ce),he=new mb(B,q,y,ce,It),H=new pb(B,yt,We),ie=new eb(ke),re=new Nw(L,C,Mt,yt,ce,ie),pe=new iE(L,ke),ge=new kw,ee=new Gw(Mt),I=new JS(L,C,ve,he,p,l),T=new Yw(L,he,yt),xe=new rE(B,It,yt,ve),z=new QS(B,Mt,It),oe=new fb(B,Mt,It),It.programs=re.programs,L.capabilities=yt,L.extensions=Mt,L.properties=ke,L.renderLists=ge,L.shadowMap=T,L.state=ve,L.info=It}x!==Gn&&(D=new vb(x,t.width,t.height,a,r,s));const le=new tE(L,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=Mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w!==void 0&&(Me=w,this.setSize(Re,Be,!1))},this.getSize=function(w){return w.set(Re,Be)},this.setSize=function(w,F,J=!0){if(le.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,Be=F,t.width=Math.floor(w*Me),t.height=Math.floor(F*Me),J===!0&&(t.style.width=w+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Re*Me,Be*Me).floor()},this.setDrawingBufferSize=function(w,F,J){Re=w,Be=F,Me=J,t.width=Math.floor(w*J),t.height=Math.floor(F*J),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(x===Gn){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(fe)},this.getViewport=function(w){return w.copy(ze)},this.setViewport=function(w,F,J,X){w.isVector4?ze.set(w.x,w.y,w.z,w.w):ze.set(w,F,J,X),ve.viewport(fe.copy(ze).multiplyScalar(sn()).round())},this.getScissor=function(w){return w.copy(gt)},this.setScissor=function(w,F,J,X){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,F,J,X),ve.scissor(De.copy(gt).multiplyScalar(sn()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(w){ve.setScissorTest(vt=w)},this.setOpaqueSort=function(w){qe=w},this.setTransparentSort=function(w){Dt=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,J=!0){let X=0;if(w){let $=!1;if(te!==null){const _e=te.texture.format;$=m.has(_e)}if($){const _e=te.texture.type,Ce=g.has(_e),me=I.getClearColor(),Ee=I.getClearAlpha(),Ne=me.r,Xe=me.g,rt=me.b;Ce?(_[0]=Ne,_[1]=Xe,_[2]=rt,_[3]=Ee,B.clearBufferuiv(B.COLOR,0,_)):(b[0]=Ne,b[1]=Xe,b[2]=rt,b[3]=Ee,B.clearBufferiv(B.COLOR,0,b))}else X|=B.COLOR_BUFFER_BIT}F&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),I.dispose(),ge.dispose(),ee.dispose(),We.dispose(),ke.dispose(),C.dispose(),he.dispose(),q.dispose(),ce.dispose(),xe.dispose(),re.dispose(),le.dispose(),le.removeEventListener("sessionstart",Yr),le.removeEventListener("sessionend",no),fi.stop()};function Ue(w){w.preventDefault(),Vf("WebGLRenderer: Context Lost."),O=!0}function Ye(){Vf("WebGLRenderer: Context Restored."),O=!1;const w=It.autoReset,F=T.enabled,J=T.autoUpdate,X=T.needsUpdate,$=T.type;Le(),It.autoReset=w,T.enabled=F,T.autoUpdate=J,T.needsUpdate=X,T.type=$}function Se(w){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function St(w){const F=w.target;F.removeEventListener("dispose",St),Bt(F)}function Bt(w){di(w),ke.remove(w)}function di(w){const F=ke.get(w).programs;F!==void 0&&(F.forEach(function(J){re.releaseProgram(J)}),w.isShaderMaterial&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,J,X,$,_e){F===null&&(F=nn);const Ce=$.isMesh&&$.matrixWorld.determinantAffine()<0,me=sa(w,F,J,X,$);ve.setMaterial(X,Ce);let Ee=J.index,Ne=1;if(X.wireframe===!0){if(Ee=q.getWireframeAttribute(J),Ee===void 0)return;Ne=2}const Xe=J.drawRange,rt=J.attributes.position;let Pe=Xe.start*Ne,Ke=(Xe.start+Xe.count)*Ne;_e!==null&&(Pe=Math.max(Pe,_e.start*Ne),Ke=Math.min(Ke,(_e.start+_e.count)*Ne)),Ee!==null?(Pe=Math.max(Pe,0),Ke=Math.min(Ke,Ee.count)):rt!=null&&(Pe=Math.max(Pe,0),Ke=Math.min(Ke,rt.count));const zt=Ke-Pe;if(zt<0||zt===1/0)return;ce.setup($,X,me,J,Ee);let Et,wt=z;if(Ee!==null&&(Et=y.get(Ee),wt=oe,wt.setIndex(Et)),$.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*sn()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if($.isLine){let on=X.linewidth;on===void 0&&(on=1),ve.setLineWidth(on*sn()),$.isLineSegments?wt.setMode(B.LINES):$.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else $.isPoints?wt.setMode(B.POINTS):$.isSprite&&wt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))wt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const on=$._multiDrawStarts,Ie=$._multiDrawCounts,gn=$._multiDrawCount,ft=Ee?y.get(Ee).bytesPerElement:1,Qn=ke.get(X).currentProgram.getUniforms();for(let an=0;an<gn;an++)Qn.setValue(B,"_gl_DrawID",an),wt.render(on[an]/ft,Ie[an])}else if($.isInstancedMesh)wt.renderInstances(Pe,zt,$.count);else if(J.isInstancedBufferGeometry){const on=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ie=Math.min(J.instanceCount,on);wt.renderInstances(Pe,zt,Ie)}else wt.render(Pe,zt)};function to(w,F,J,X){V!==null&&w.isNodeMaterial&&V.setObject(X,w),Ot===!0&&ie.setState(w,J,!1),w.transparent===!0&&w.side===jt&&w.forceSinglePass===!1?(w.side=kn,w.needsUpdate=!0,Ki(w,F,X),w.side=ur,w.needsUpdate=!0,Ki(w,F,X),w.side=jt):Ki(w,F,X)}this.compile=function(w,F,J=null){J===null&&(J=w),V!==null&&V.renderStart(w,F,J),R=ee.get(J),R.init(F),S.push(R),J.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),w!==J&&w.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(R.pushLight($),$.castShadow&&R.pushShadow($))}),R.setupLights(),V!==null&&V.updateLights(R.state.lightsArray),tn=this.localClippingEnabled,Ot=ie.init(this.clippingPlanes,tn),Ot===!0&&ie.setGlobalState(this.clippingPlanes,F),V!==null&&T.render(R.state.shadowsArray,J,F);const X=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const _e=$.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){const me=_e[Ce];to(me,J,F,$),X.add(me)}else to(_e,J,F,$),X.add(_e)}),R=S.pop(),V!==null&&V.renderEnd(),X},this.compileAsync=function(w,F,J=null){const X=this.compile(w,F,J);return new Promise($=>{function _e(){if(X.forEach(function(Ce){const Ee=ke.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&X.delete(Ce)}),X.size===0){$(w);return}setTimeout(_e,10)}Mt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Mr=null;function ia(w){Mr&&Mr(w)}function Yr(){fi.stop()}function no(){fi.start()}const fi=new fm;fi.setAnimationLoop(ia),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(w){Mr=w,le.setAnimationLoop(w),w===null?fi.stop():fi.start()},le.addEventListener("sessionstart",Yr),le.addEventListener("sessionend",no),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(w,F);const J=le.enabled===!0&&le.isPresenting===!0,X=D!==null&&(te===null||J)&&D.begin(L,te);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,F,te),R=ee.get(w,S.length),R.init(F),R.state.textureUnits=We.getTextureUnits(),S.push(R),At.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Gt.setFromArrayCamera(F):et.setFromProjectionMatrix(At,ci,F.reversedDepth),tn=this.localClippingEnabled,Ot=ie.init(this.clippingPlanes,tn),A=ge.get(w,v.length),A.init(),v.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ce=L.xr.getDepthSensingMesh();Ce!==null&&Kr(Ce,F,-1/0,L.sortObjects)}Kr(w,F,0,L.sortObjects),A.finish(),V!==null&&V.updateLights(R.state.lightsArray),L.sortObjects===!0&&A.sort(qe,Dt),rn=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,rn&&I.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&ie.beginShadows();const $=R.state.shadowsArray;if(T.render($,w,F),Ot===!0&&ie.endShadows(),(X&&D.hasRenderPass())===!1){const Ce=A.opaque,me=A.transmissive;if(R.setupLights(),F.isArrayCamera){const Ee=F.cameras;if(me.length>0)for(let Ne=0,Xe=Ee.length;Ne<Xe;Ne++){const rt=Ee[Ne];ro(Ce,me,w,rt)}rn&&I.render(w);for(let Ne=0,Xe=Ee.length;Ne<Xe;Ne++){const rt=Ee[Ne];io(A,w,rt,rt.viewport)}}else me.length>0&&ro(Ce,me,w,F),rn&&I.render(w),io(A,w,F)}te!==null&&G===0&&(We.updateMultisampleRenderTarget(te),We.updateRenderTargetMipmap(te)),X&&D.end(L),w.isScene===!0&&w.onAfterRender(L,w,F),ce.resetDefaultState(),K=-1,se=null,S.pop(),S.length>0?(R=S[S.length-1],We.setTextureUnits(R.state.textureUnits),Ot===!0&&ie.setGlobalState(L.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,V!==null&&V.renderEnd()};function Kr(w,F,J,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)R.pushLight(w),w.castShadow&&R.pushShadow(w);else if(w.isSprite){const Ce=F.isArrayCamera?Gt:et;if(!w.frustumCulled||w.intersectsFrustum(Ce)){X&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);const me=he.update(w),Ee=w.material;Ee.visible&&A.push(w,me,Ee,J,Nt.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){const Ce=F.isArrayCamera?Gt:et;if(!w.frustumCulled||w.intersectsFrustum(Ce)){const me=he.update(w),Ee=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Nt.copy(me.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(Ee)){const Ne=me.groups;for(let Xe=0,rt=Ne.length;Xe<rt;Xe++){const Pe=Ne[Xe],Ke=Ee[Pe.materialIndex];Ke&&Ke.visible&&A.push(w,me,Ke,J,Nt.z,Pe,F)}}else Ee.visible&&A.push(w,me,Ee,J,Nt.z,null,F)}}}const _e=w.children;for(let Ce=0,me=_e.length;Ce<me;Ce++)Kr(_e[Ce],F,J,X)}function io(w,F,J,X){const{opaque:$,transmissive:_e,transparent:Ce}=w;R.setupLightsView(J),Ot===!0&&ie.setGlobalState(L.clippingPlanes,J),X&&ve.viewport(fe.copy(X)),$.length>0&&Yi($,F,J),_e.length>0&&Yi(_e,F,J),Ce.length>0&&Yi(Ce,F,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ro(w,F,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[X.id]===void 0){const Pe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[X.id]=new wi(1,1,{generateMipmaps:!0,type:Pe?Ti:Gn,minFilter:rr,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const _e=R.state.transmissionRenderTarget[X.id],Ce=X.viewport||fe;_e.setSize(Ce.z*L.transmissionResolutionScale,Ce.w*L.transmissionResolutionScale);const me=L.getRenderTarget(),Ee=L.getActiveCubeFace(),Ne=L.getActiveMipmapLevel();L.setRenderTarget(_e),L.getClearColor(ne),ye=L.getClearAlpha(),ye<1&&L.setClearColor(16777215,.5),L.clear(),rn&&I.render(J);const Xe=L.toneMapping;L.toneMapping=Hi;const rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),R.setupLightsView(X),Ot===!0&&ie.setGlobalState(L.clippingPlanes,X),Yi(w,J,X),We.updateMultisampleRenderTarget(_e),We.updateRenderTargetMipmap(_e),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ke=0,zt=F.length;Ke<zt;Ke++){const Et=F[Ke],{object:wt,geometry:on,material:Ie,group:gn}=Et;if(Ie.side===jt&&wt.layers.test(X.layers)){const ft=Ie.side;Ie.side=kn,Ie.needsUpdate=!0,yr(wt,J,X,on,Ie,gn),Ie.side=ft,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(We.updateMultisampleRenderTarget(_e),We.updateRenderTargetMipmap(_e))}L.setRenderTarget(me,Ee,Ne),L.setClearColor(ne,ye),rt!==void 0&&(X.viewport=rt),L.toneMapping=Xe}function Yi(w,F,J){const X=F.isScene===!0?F.overrideMaterial:null;for(let $=0,_e=w.length;$<_e;$++){const Ce=w[$],{object:me,geometry:Ee,group:Ne}=Ce;let Xe=Ce.material;Xe.allowOverride===!0&&X!==null&&(Xe=X),me.layers.test(J.layers)&&yr(me,F,J,Ee,Xe,Ne)}}function yr(w,F,J,X,$,_e){V!==null&&$.isNodeMaterial&&V.setObject(w,$),w.onBeforeRender(L,F,J,X,$,_e),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(L,F,J,X,w,_e),$.transparent===!0&&$.side===jt&&$.forceSinglePass===!1?($.side=kn,$.needsUpdate=!0,L.renderBufferDirect(J,F,X,$,w,_e),$.side=ur,$.needsUpdate=!0,L.renderBufferDirect(J,F,X,$,w,_e),$.side=jt):L.renderBufferDirect(J,F,X,$,w,_e),w.onAfterRender(L,F,J,X,$,_e)}function Jr(w){let F=0;for(const J of w)J.texture!==null&&F++;return F}function Ki(w,F,J){F.isScene!==!0&&(F=nn);const X=ke.get(w),$=R.state.lights,_e=R.state.shadowsArray,Ce=$.state.version,me=re.getParameters(w,$.state,_e,F,J,R.state.lightProbeGridArray),Ee=re.getProgramCacheKey(me);let Ne=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;const Xe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=C.get(w.envMap||X.environment,Xe),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",St),Ne=new Map,X.programs=Ne,X.programVariants=new Map);let rt=Ne.get(Ee);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===Ce)return Zr(w,me),rt}else me.uniforms=re.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,J,me),w.onBeforeCompile(me,L),rt=re.acquireProgram(me,Ee),Ne.set(Ee,rt),X.uniforms=me.uniforms;const Pe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=ie.uniform),Zr(w,me),X.needsLights=aa(w),X.lightsStateVersion=Ce,X.needsLights&&(Pe.ambientLightColor.value=$.state.ambient,Pe.lightProbe.value=$.state.probe,Pe.sunLights.value=$.state.sun,Pe.sunLightShadows.value=$.state.sunShadow,Pe.directionalLights.value=$.state.directional,Pe.directionalLightShadows.value=$.state.directionalShadow,Pe.spotLights.value=$.state.spot,Pe.spotLightShadows.value=$.state.spotShadow,Pe.rectAreaLights.value=$.state.rectArea,Pe.ltc_1.value=$.state.rectAreaLTC1,Pe.ltc_2.value=$.state.rectAreaLTC2,Pe.pointLights.value=$.state.point,Pe.pointLightShadows.value=$.state.pointShadow,Pe.hemisphereLights.value=$.state.hemi,Pe.sunShadowMatrix.value=$.state.sunShadowMatrix,Pe.sunShadowCascade.value=$.state.sunShadowCascade,Pe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Pe.spotLightMatrix.value=$.state.spotLightMatrix,Pe.spotLightMap.value=$.state.spotLightMap,Pe.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=Jr(R.state.lightProbeGridArray),X.currentProgram=rt,X.uniformsList=null,rt}function ra(w,F,J,X,$){const _e=ke.get(w),Ce=_e.currentProgram.id+","+X+","+$;let me=_e.programVariants.get(Ce);return me===void 0?(me=Ki(w,F,J),_e.programVariants.set(Ce,me)):(_e.currentProgram=me,_e.uniformsList=null,_e.outputColorSpace=X,_e.toneMapping=$),me}function so(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Ka.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Zr(w,F){const J=ke.get(w);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function sa(w,F,J,X,$){F.isScene!==!0&&(F=nn),We.resetTextureUnits();const _e=F.fog,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,me=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:pt.workingColorSpace,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ne=C.get(X.envMap||Ce,Ee),Xe=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,rt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!J.morphAttributes.position,Ke=!!J.morphAttributes.normal,zt=!!J.morphAttributes.color;let Et=Hi;X.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Et=L.toneMapping);const wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,on=wt!==void 0?wt.length:0,Ie=ke.get(X),gn=R.state.lights;if(Ot===!0&&(tn===!0||w!==se)){const Ze=w===se&&X.id===K;ie.setState(X,w,Ze)}let ft=!1,Qn=!1;X.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==gn.state.version||$.isBatchedMesh&&Ie.batching===!1||!$.isBatchedMesh&&Ie.batching===!0||$.isBatchedMesh&&Ie.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ie.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ie.instancing===!1||!$.isInstancedMesh&&Ie.instancing===!0||$.isSkinnedMesh&&Ie.skinning===!1||!$.isSkinnedMesh&&Ie.skinning===!0||$.isInstancedMesh&&Ie.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ie.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ie.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ie.instancingMorph===!1&&$.morphTexture!==null||Ie.envMap!==Ne||X.fog===!0&&Ie.fog!==_e||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ie.numPlanes||Ie.numIntersection!==ie.numIntersection)||Ie.vertexAlphas!==Xe||Ie.vertexTangents!==rt||Ie.morphTargets!==Pe||Ie.morphNormals!==Ke||Ie.morphColors!==zt||Ie.morphTargetsCount!==on||Ie.numLightProbeGrids!==Jr(R.state.lightProbeGridArray)?ft=!0:(Ie.outputColorSpace!==me||Ie.toneMapping!==Et)&&(Qn=!0):(ft=!0,Ie.__version=X.version);let an=Ie.currentProgram;(ft===!0||Qn===!0)&&(an=Qn===!0?ra(X,F,$,me,Et):Ki(X,F,$),V&&X.isNodeMaterial&&V.onUpdateProgram(X,an,Ie));let jr=!1,jn=!1,hi=!1;const at=an.getUniforms(),be=Ie.uniforms;if(ve.useProgram(an.program)&&(jr=!0,jn=!0,hi=!0),X.id!==K&&(K=X.id,jn=!0),jr||se!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(B,"projectionMatrix",w.projectionMatrix),at.setValue(B,"viewMatrix",w.matrixWorldInverse);const Ht=at.map.cameraPosition;Ht!==void 0&&Ht.setValue(B,Cn.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&at.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&at.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),se!==w&&(se=w,jn=!0,hi=!0)}if(Ie.needsLights&&(gn.state.sunShadowMap.length>0&&at.setValue(B,"sunShadowMap",gn.state.sunShadowMap,We),gn.state.directionalShadowMap.length>0&&at.setValue(B,"directionalShadowMap",gn.state.directionalShadowMap,We),gn.state.spotShadowMap.length>0&&at.setValue(B,"spotShadowMap",gn.state.spotShadowMap,We),gn.state.pointShadowMap.length>0&&at.setValue(B,"pointShadowMap",gn.state.pointShadowMap,We)),$.isSkinnedMesh){at.setOptional(B,$,"bindMatrix"),at.setOptional(B,$,"bindMatrixInverse");const Ze=$.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),at.setValue(B,"boneTexture",Ze.boneTexture,We))}$.isBatchedMesh&&(at.setOptional(B,$,"batchingTexture"),at.setValue(B,"batchingTexture",$._matricesTexture,We),at.setOptional(B,$,"batchingIdTexture"),at.setValue(B,"batchingIdTexture",$._indirectTexture,We),at.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&at.setValue(B,"batchingColorTexture",$._colorsTexture,We));const ht=J.morphAttributes;if((ht.position!==void 0||ht.normal!==void 0||ht.color!==void 0)&&H.update($,J,an),(jn||Ie.receiveShadow!==$.receiveShadow)&&(Ie.receiveShadow=$.receiveShadow,at.setValue(B,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(be.envMapIntensity.value=F.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=oE()),jn){if(at.setValue(B,"toneMappingExposure",L.toneMappingExposure),Ie.needsLights&&oa(be,hi),_e&&X.fog===!0&&pe.refreshFogUniforms(be,_e),pe.refreshMaterialUniforms(be,X,Me,Be,R.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Ze=M;let Ht=0;for(const Ai of R.state.lightProbeGridArray)Ai.texture!==null&&(Ze.textures[Ht]=Ai.texture,Ze.min[Ht]=Ai.boundingBox.min,Ze.max[Ht]=Ai.boundingBox.max,Ze.resolution[Ht]=Ai.resolution,Ht++);for(const Ai in Ze)Ze[Ai].length=Ht;be.probesSH.value=Ze.textures,be.probesMin.value=Ze.min,be.probesMax.value=Ze.max,be.probesResolution.value=Ze.resolution}Ka.upload(B,so(Ie),be,We)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ka.upload(B,so(Ie),be,We),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&at.setValue(B,"center",$.center),at.setValue(B,"modelViewMatrix",$.modelViewMatrix),at.setValue(B,"normalMatrix",$.normalMatrix),at.setValue(B,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){const Ze=X.uniformsGroups;for(let Ht=0,Ai=Ze.length;Ht<Ai;Ht++){const tf=Ze[Ht];xe.update(tf,an),xe.bind(tf,an)}}return an}function oa(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function aa(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(w,F,J){const X=ke.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ke.get(w.texture).__webglTexture=F,ke.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const J=ke.get(w);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,J=0){te=w,U=F,G=J;let X=null,$=!1,_e=!1;if(w){const me=ke.get(w);if(me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(B.FRAMEBUFFER,me.__webglFramebuffer),fe.copy(w.viewport),De.copy(w.scissor),Ve=w.scissorTest,ve.viewport(fe),ve.scissor(De),ve.setScissorTest(Ve),K=-1;return}else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(me.__hasExternalTextures)We.rebindTextures(w,ke.get(w.texture).__webglTexture,ke.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Xe=w.depthTexture;if(me.__boundDepthTexture!==Xe){if(Xe!==null&&ke.has(Xe)&&(w.width!==Xe.image.width||w.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}const Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);const Ne=ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?X=Ne[F][J]:X=Ne[F],$=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?X=ke.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?X=Ne[J]:X=Ne,fe.copy(w.viewport),De.copy(w.scissor),Ve=w.scissorTest}else fe.copy(ze).multiplyScalar(Me).floor(),De.copy(gt).multiplyScalar(Me).floor(),Ve=vt;if(J!==0&&(X=Z),ve.bindFramebuffer(B.FRAMEBUFFER,X)&&ve.drawBuffers(w,X),ve.viewport(fe),ve.scissor(De),ve.setScissorTest(Ve),$){const me=ke.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,me.__webglTexture,J)}else if(_e){const me=F;for(let Ee=0;Ee<w.textures.length;Ee++){const Ne=ke.get(w.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,J,me)}}else if(w!==null&&J!==0){const me=ke.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,J)}K=-1};function Qr(w){const F=ke.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=yt.textureFormatReadable(w.format),F.__typeReadable=yt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,J,X,$,_e,Ce,me=0){if(!(w&&w.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ve.bindFramebuffer(B.FRAMEBUFFER,Ee);try{const Ne=w.textures[me],Xe=Ne.format,rt=Ne.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);const Pe=Qr(Ne);if(Pe.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&J>=0&&J<=w.height-$&&B.readPixels(F,J,X,$,ae.convert(Xe),ae.convert(rt),_e)}finally{const Ne=te!==null?ke.get(te).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,F,J,X,$,_e,Ce,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(F>=0&&F<=w.width-X&&J>=0&&J<=w.height-$){ve.bindFramebuffer(B.FRAMEBUFFER,Ee);const Ne=w.textures[me],Xe=Ne.format,rt=Ne.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);const Pe=Qr(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ke),B.bufferData(B.PIXEL_PACK_BUFFER,_e.byteLength,B.STREAM_READ),B.readPixels(F,J,X,$,ae.convert(Xe),ae.convert(rt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const zt=te!==null?ke.get(te).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,zt);const Et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await j_(B,Et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_e),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ke),B.deleteSync(Et),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,J=0){const X=Math.pow(2,-J),$=Math.floor(w.image.width*X),_e=Math.floor(w.image.height*X),Ce=F!==null?F.x:0,me=F!==null?F.y:0;We.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Ce,me,$,_e),ve.unbindTexture()},this.copyTextureToTexture=function(w,F,J=null,X=null,$=0,_e=0){let Ce,me,Ee,Ne,Xe,rt,Pe,Ke,zt;const Et=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(J!==null)Ce=J.max.x-J.min.x,me=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,Ne=J.min.x,Xe=J.min.y,rt=J.isBox3?J.min.z:0;else{const at=Math.pow(2,-$);Ce=Math.floor(Et.width*at),me=Math.floor(Et.height*at),w.isDataArrayTexture?Ee=Et.depth:w.isData3DTexture?Ee=Math.floor(Et.depth*at):Ee=1,Ne=0,Xe=0,rt=0}X!==null?(Pe=X.x,Ke=X.y,zt=X.z):(Pe=0,Ke=0,zt=0);const wt=ae.convert(F.format),on=ae.convert(F.type);let Ie;F.isData3DTexture?(We.setTexture3D(F,0),Ie=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(We.setTexture2DArray(F,0),Ie=B.TEXTURE_2D_ARRAY):(We.setTexture2D(F,0),Ie=B.TEXTURE_2D),ve.activeTexture(B.TEXTURE0),ve.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const gn=ve.getParameter(B.UNPACK_ROW_LENGTH),ft=ve.getParameter(B.UNPACK_IMAGE_HEIGHT),Qn=ve.getParameter(B.UNPACK_SKIP_PIXELS),an=ve.getParameter(B.UNPACK_SKIP_ROWS),jr=ve.getParameter(B.UNPACK_SKIP_IMAGES);ve.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,Ne),ve.pixelStorei(B.UNPACK_SKIP_ROWS,Xe),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,rt);const jn=w.isDataArrayTexture||w.isData3DTexture,hi=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const at=ke.get(w),be=ke.get(F),ht=ke.get(at.__renderTarget),Ze=ke.get(be.__renderTarget);ve.bindFramebuffer(B.READ_FRAMEBUFFER,ht.__webglFramebuffer),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Ht=0;Ht<Ee;Ht++)jn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(w).__webglTexture,$,rt+Ht),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(F).__webglTexture,_e,zt+Ht)),B.blitFramebuffer(Ne,Xe,Ne+Ce,Xe+me,Pe,Ke,Pe+Ce,Ke+me,B.DEPTH_BUFFER_BIT,B.NEAREST);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||ke.has(w)){const at=ke.get(w),be=ke.get(F);ve.bindFramebuffer(B.READ_FRAMEBUFFER,k),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,Y);for(let ht=0;ht<Ee;ht++)jn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,at.__webglTexture,$,rt+ht):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,at.__webglTexture,$),hi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.__webglTexture,_e,zt+ht):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,_e),$!==0?B.blitFramebuffer(Ne,Xe,Ne+Ce,Xe+me,Pe,Ke,Pe+Ce,Ke+me,B.COLOR_BUFFER_BIT,B.NEAREST):hi?B.copyTexSubImage3D(Ie,_e,Pe,Ke,zt+ht,Ne,Xe,Ce,me):B.copyTexSubImage2D(Ie,_e,Pe,Ke,Ne,Xe,Ce,me);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else hi?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ie,_e,Pe,Ke,zt,Ce,me,Ee,wt,on,Et.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,_e,Pe,Ke,zt,Ce,me,Ee,wt,Et.data):B.texSubImage3D(Ie,_e,Pe,Ke,zt,Ce,me,Ee,wt,on,Et):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_e,Pe,Ke,Ce,me,wt,on,Et.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_e,Pe,Ke,Et.width,Et.height,wt,Et.data):B.texSubImage2D(B.TEXTURE_2D,_e,Pe,Ke,Ce,me,wt,on,Et);ve.pixelStorei(B.UNPACK_ROW_LENGTH,gn),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ft),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,Qn),ve.pixelStorei(B.UNPACK_SKIP_ROWS,an),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,jr),_e===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ie),ve.unbindTexture()},this.initRenderTarget=function(w){ke.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){U=0,G=0,te=null,ve.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}const Pt=Rt,Vh=new Map,qh=new Map;function ui(n,e){let t=Vh.get(n);return t||(t=e(),Vh.set(n,t)),t}function ue(n,e,t){return ui(`box:${n}:${e}:${t}`,()=>new qr(n,e,t))}function Ae(n,e,t,i=8){return ui(`cyl:${n}:${e}:${t}:${i}`,()=>new Xr(n,e,t,i))}function Gi(n,e){return ui(`hex:${n}:${e}`,()=>new Xr(n,n*1.04,e,6,1))}function qt(n,e=10,t=8){return ui(`sph:${n}:${e}:${t}`,()=>new Jo(n,e,t))}function li(n,e,t=7){return ui(`cone:${n}:${e}:${t}`,()=>new Gd(n,e,t))}function je(n,e,t=8,i=16){return ui(`tor:${n}:${e}:${t}:${i}`,()=>new Oc(n,e,t,i))}function Ut(n){return ui(`oct:${n}`,()=>new Fc(n,0))}function pr(n){return ui(`ico:${n}`,()=>new Xd(n,0))}function mr(n){return ui(`tet:${n}`,()=>new $d(n,0))}function Qt(n){return ui(`dod:${n}`,()=>new Vd(n,0))}function W(n,e={}){const t=e.opacity,i=t!==void 0&&t<1,r=new qn({color:n,metalness:e.metal??.42,roughness:e.rough??.4,emissive:e.emissive??0,emissiveIntensity:e.eInt??(e.emissive?.55:0),transparent:i,opacity:t??1,side:e.side??ur,depthWrite:i?(t??1)>.55:!0});return r.userData.baseColor=n,r.userData.baseEmissive=e.emissive??0,r.userData.baseEmissiveIntensity=r.emissiveIntensity,r.userData.baseOpacity=t??1,r}function E(n,e,t=0,i=0,r=0,s=!0){const o=new _t(n,e);return o.position.set(t,i,r),o.castShadow=s,o.receiveShadow=s,o}function yn(n,e){return n.add(e),e}function Bn(n,e){const t=new Yt;t.name="anchor",t.position.set(0,e,0),n.add(t)}function kt(n,e,t){n.name="spin",n.userData.spinAxis=e,n.userData.spinSpeed=t}const wm=new Vr().setFromAxisAngle(new N(1,0,0),Math.PI/2),aE=new N(0,1,0);function Xn(n,e,t){n.name=e,n.userData.flatRing=!0,n.userData.spinAxis="y",n.userData.spinSpeed=t,n.quaternion.copy(wm)}function Tr(n,e,t,i,r,s,o,a){const l=i-n,c=r-e,u=s-t,d=Math.max(.001,Math.hypot(l,c,u)),f=E(ue(o,d,o),a,(n+i)/2,(e+r)/2,(t+s)/2);return f.quaternion.setFromUnitVectors(new N(0,1,0),new N(l/d,c/d,u/d)),f}function Tl(n,e,t){const i=Math.PI/180*(60*n-30);return new N(e*Math.cos(i),t,e*Math.sin(i))}function pc(n,e,t,i,r){const s=new N().subVectors(i,t),o=new N().subVectors(r,t),a=new N().crossVectors(s,o).normalize();n.push(t.x,t.y,t.z,i.x,i.y,i.z,r.x,r.y,r.z),e.push(a.x,a.y,a.z,a.x,a.y,a.z,a.x,a.y,a.z)}function Xh(n,e,t,i,r,s){pc(n,e,t,i,r),pc(n,e,t,r,s)}function cE(){const n=[],e=[],s=.33999999999999997,o=.5,a=1-.16,l=[],c=[],u=[];for(let p=0;p<6;p++)l.push(Tl(p,1,-.5)),c.push(Tl(p,1,s)),u.push(Tl(p,a,o));const d=new N(0,-.5,0),f=new N(0,o,0);for(let p=0;p<6;p++){const x=(p+1)%6;pc(n,e,d,l[x],l[p]),Xh(n,e,l[p],l[x],c[x],c[p]),Xh(n,e,c[p],c[x],u[x],u[p]),pc(n,e,f,u[p],u[x])}const h=new mn;return h.setAttribute("position",new mt(n,3)),h.setAttribute("normal",new mt(e,3)),h.computeBoundingSphere(),h}function lE(){return ui("hexPrismUnit",cE)}const $h=new Map;function Uu(n,e,t){const i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)}function Yh(n,e){const t=document.createElement("canvas");t.width=64,t.height=64;const i=t.getContext("2d",{willReadFrequently:!0});if(!i)return t;const r=n==="stream"?e?"#6a6a6a":"#2f86a8":n==="desert"?e?"#c8b48a":"#d7a24c":n==="highland"?e?"#8a8070":"#b08458":n==="ridge"?e?"#9a9084":"#7a7066":n==="hq"?e?"#6a7388":"#2c4268":e?"#7d8a62":"#3f8f58";i.fillStyle=r,i.fillRect(0,0,64,64);for(let s=0;s<64;s++)for(let o=0;o<64;o++){const a=Uu(o,s,n.length+(e?9:3)),l=n==="highland"||n==="ridge"?Math.sin(s*.55+a*2)*18:0,c=Math.floor((a-.5)*(e?70:46)+l),u=i.getImageData(o,s,1,1);u.data[0]=Math.max(0,Math.min(255,(u.data[0]??0)+c)),u.data[1]=Math.max(0,Math.min(255,(u.data[1]??0)+c)),u.data[2]=Math.max(0,Math.min(255,(u.data[2]??0)+Math.floor(c*.7))),i.putImageData(u,o,s)}if(!e&&(n==="plains"||n==="highland")){i.fillStyle="rgba(20, 48, 24, 0.18)";for(let s=0;s<18;s++)i.fillRect(s*17%64,s*29%64,2,3)}if(!e&&n==="desert"){i.strokeStyle="rgba(255, 236, 190, 0.28)";for(let s=0;s<5;s++)i.beginPath(),i.moveTo(0,8+s*12),i.bezierCurveTo(20,4+s*12,40,14+s*12,64,8+s*12),i.stroke()}return t}function Fu(n){const e=$h.get(n);if(e)return e;const t=new dh(Yh(n,!1)),i=new dh(Yh(n,!0));for(const s of[t,i])s.wrapS=Vo,s.wrapT=Vo,s.repeat.set(2.4,2.4),s.needsUpdate=!0;t.colorSpace=Pn;const r={map:t,rough:i};return $h.set(n,r),r}function uE(n){const e=qh.get(n);if(e)return e;let t;switch(n){case"stream":t=W(3820114,{metal:.16,rough:.62,emissive:1192e3,eInt:.12});break;case"desert":t=W(13935178,{metal:.08,rough:.72,emissive:8014352,eInt:.1});break;case"highland":t=W(9070664,{metal:.08,rough:.78,emissive:3811352,eInt:.08});break;case"ridge":t=W(5130306,{metal:.12,rough:.9,emissive:2761240,eInt:.06});break;case"hq":t=W(2768226,{metal:.42,rough:.34,emissive:1192010,eInt:.22});break;default:t=W(3109704,{metal:.04,rough:.82});break}const i=Fu(n);return t.map=i.map,t.roughnessMap=i.rough,t.color.setHex(16777215),qh.set(n,t),t}function dE(n,e,t){const i=uE(n).clone(),r=Uu(e,t,4);return i.color.setHex(16777215),i.color.offsetHSL((r-.5)*.03,(r-.5)*.08,(Uu(e,t,8)-.5)*.1),i.map=Fu(n).map,i.roughnessMap=Fu(n).rough,i}function $i(n,e,t){return E(Gi(n,e),W(t,{metal:.55,rough:.38}),0,e/2,0)}const fE=[5104895,16756768,16722565,16317180];function hE(n=0){const e=Math.max(0,Math.min(3,Math.floor(n))),t=fE[e]??5104895,i=new He;i.userData.kind="hq",i.userData.hqTier=e;const r=W(2899548,{metal:.68,rough:.3}),s=W(4019320,{metal:.62,rough:.28}),o=W(1713206,{metal:.5,rough:.42}),a=W(9085112,{metal:.75,rough:.25}),l=W(t,{emissive:t,eInt:.85+e*.18,metal:.22,rough:.2});i.add($i(Pt*.78,2.4,1845308)),i.add(E(Gi(Pt*.62,5.2),r,0,5,0)),i.add(E(Gi(Pt*.48,4.4),s,0,9.6,0)),i.add(E(Gi(Pt*.32,3.6+e*.6),r,0,13.6+e*.4,0)),i.add(E(Ae(3.4,4.2,2.2,8),o,0,16.4+e*.5,0));for(let p=0;p<6;p++){const x=Math.PI/3*p+Math.PI/6,m=Math.cos(x)*Pt*.58,g=Math.sin(x)*Pt*.58;i.add(E(ue(3.2,7.4+e*1.1,3.2),s,m,5.6+e*.4,g)),i.add(E(ue(2.2,1.4,2.2),a,m,9.6+e*.8,g)),i.add(E(ue(.5,1.6+e*.4,1.8),l,m*1.08,6.4,g*1.08,!1))}if(e>=1)for(let p=0;p<6;p++){const x=Math.PI/3*p,m=Math.cos(x)*Pt*.42,g=Math.sin(x)*Pt*.42;i.add(E(Ae(.38,.5,8.4,6),a,m,14.8,g)),i.add(E(ue(.42,5.2,.42),l,m*1.12,12.4,g*1.12,!1))}if(e>=2)for(let p=0;p<4;p++){const x=Math.PI/2*p+Math.PI/4,m=Math.cos(x)*Pt*.7,g=Math.sin(x)*Pt*.7;i.add(E(Ae(1.15,1.45,16.5,7),s,m,10.4,g)),i.add(E(Ut(1.15),l,m,19.2,g,!1)),i.add(E(ue(.38,9.4,.38),l,m*.72,12.8,g*.72,!1))}if(e>=3){i.add(E(Ae(1.6,2.1,18.5,8),r,-Pt*.28,12.2,Pt*.22)),i.add(E(Ae(1.6,2.1,18.5,8),r,Pt*.28,12.2,-Pt*.22));const p=E(je(7.4,.28,8,20),W(16317180,{emissive:8057087,eInt:1.35,metal:.2}),0,22.4,0,!1);p.rotation.x=Math.PI/2,kt(p,"y",.85),i.add(p)}const c=E(pr(3.6+e*.35),W(10155775,{metal:.15,rough:.12,emissive:t,eInt:1.35+e*.12}),0,18.6+e*.8,0,!1);c.name="core",i.add(c);const u=E(je(4.6+e*.3,.28,6,14),W(t,{emissive:t,eInt:.8,metal:.3}),0,18.6+e*.8,0,!1);u.rotation.x=Math.PI/2,i.add(u);const d=E(je(Pt*.5,.38,8,20),W(t,{metal:.35,rough:.22,emissive:t,eInt:.95}),0,12.2,0,!1);Xn(d,"ring0",.9);const f=E(je(Pt*.34,.3,8,18),W(e>=2?t:16765562,{metal:.4,rough:.22,emissive:e>=2?t:16756768,eInt:.85}),0,16.8+e*.4,0,!1);Xn(f,"ring1",-1.35),i.add(d,f);const h=E(je(Pt*.78,.72,8,28),W(t,{metal:.18,rough:.16,emissive:t,eInt:1.15,opacity:.72}),0,3.35,0,!1);return Xn(h,"chargeRing",.55),i.add(h),i.add(E(Ae(.45,.7,6.5+e*1.4,6),a,0,22.4+e*1.1,0)),i.add(E(Ut(1.1+e*.12),l,0,26+e*1.6,0,!1)),Bn(i,26.4+e*1.8),i}function pE(n,e,t){const i=n.getObjectByName("chargeRing");if(!i)return;const r=Math.max(0,Math.min(1,e)),s=.72+Math.sin(t*(2.1+r*4.4))*(.16+r*.38);i.scale.setScalar(.9+r*.16);const o=i;o.isMesh&&o.material instanceof qn&&(o.material.transparent=!0,o.material.opacity=.55+r*.4,o.material.emissiveIntensity=(.95+r*2.1)*s)}function mE(n){const e=new He;e.userData.kind="waterMill";const t=W(4873320,{metal:.28,rough:.62}),i=W(6968128,{metal:.12,rough:.7}),r=W(9085104,{metal:.7,rough:.3});e.add($i(Pt*.62,1.6,2372668)),e.add(E(ue(11,7.2,8.4),t,-2.2,5.2,0)),e.add(E(ue(11.6,1.1,9),i,-2.2,9.2,0)),e.add(E(ue(3.2,2.4,2.2),W(1716288,{metal:.3,rough:.4}),-2.2,6.4,4.4)),e.add(E(ue(8.5,1.2,2.4),r,6.4,3.4,0));const s=new He;s.position.set(7.6,8.2,0);const o=E(je(6.1,.42,6,14),r,0,0,0);o.rotation.y=Math.PI/2,s.add(o),yn(s,E(Ae(.7,.7,2.4,8),r,0,0,0)).rotation.z=Math.PI/2;for(let a=0;a<8;a++){const l=E(ue(.45,5.4,1.7),i,0,0,0);l.rotation.x=a*Math.PI/4,l.position.y=Math.cos(a*Math.PI/4)*3.1,l.position.z=Math.sin(a*Math.PI/4)*3.1,s.add(l)}if(kt(s,"x",1.7),e.add(s),n>=1){e.add(E(ue(4.2,3.4,3.6),t,-6.4,4,4.6)),e.add(E(Ae(1.1,1.1,3.2,8),W(7001343,{emissive:2263210,eInt:.55,metal:.3}),1.4,10.6,-2.2));const a=new He;a.position.set(7.6,8.2,-5.4);const l=E(je(4.6,.34,6,12),r,0,0,0);l.rotation.y=Math.PI/2,a.add(l);for(let c=0;c<6;c++){const u=E(ue(.38,4.2,1.3),i,0,0,0);u.rotation.x=c*Math.PI/3,u.position.y=Math.cos(c*Math.PI/3)*2.3,u.position.z=Math.sin(c*Math.PI/3)*2.3,a.add(u)}kt(a,"x",2.15),e.add(a),e.add(E(Ae(1.4,1.6,2.8,8),W(7001343,{emissive:2263210,eInt:.7,metal:.3}),-.4,11.2,3.4))}if(n>=2){e.add(E(ue(12.4,.7,9.6),r,-2.2,10,0));const a=E(qt(1.3,8,6),W(7001343,{emissive:5104895,eInt:.9}),-2.2,11.4,0,!1);a.name="core",e.add(a);const l=E(je(8.4,.22,6,16),W(7001343,{emissive:5104895,eInt:.8}),0,2.2,0,!1);l.rotation.x=Math.PI/2,kt(l,"y",.8),e.add(l)}return Bn(e,12.5),e}function gE(n){const e=new He;e.userData.kind="windTurbine";const t=38,i=W(14542574,{metal:.35,rough:.38}),r=W(2765636,{metal:.55,rough:.35});e.add($i(Pt*.42,1.8,2371624));const s=E(Ae(1.15,2.15,t,8),i,0,t/2+1.2,0);s.name="mast",e.add(s),e.add(E(Ae(2.6,3.1,2.2,8),r,0,2.4,0));const o=new He;o.name="hub",o.position.set(0,t+1.4,1.6),o.add(E(ue(3.4,2.6,4.6),r,0,0,-1.4)),o.add(E(qt(1.5,8,6),i,0,0,1.1));const a=new He;a.position.set(0,0,1.5);const l=13.5+n*1.4;for(let c=0;c<3;c++){const u=new He;u.rotation.z=c*Math.PI*2/3,u.add(E(ue(1.15,l,.28),i,0,l*.48,0)),u.add(E(ue(1.6,2.2,.4),r,0,1.4,0)),a.add(u)}if(kt(a,"z",2.6),o.add(a),e.add(o),n>=1){e.add(E(ue(2.2,1.1,2.2),W(12056008,{emissive:4050056,eInt:.45}),0,8,0,!1));const c=new He;c.position.set(0,t-6.5,-1.8),c.add(E(ue(2.6,2,3.2),r,0,0,.6));const u=new He;u.position.set(0,0,-1.4);const d=10.5;for(let f=0;f<3;f++){const h=new He;h.rotation.z=f*Math.PI*2/3+.4,h.add(E(ue(.9,d,.24),i,0,d*.48,0)),u.add(h)}kt(u,"z",-2.9),c.add(u),e.add(c)}if(n>=2){yn(e,E(je(2.4,.22,6,12),W(12056008,{emissive:6160304,eInt:.7}),0,t*.55,0,!1)).rotation.x=Math.PI/2;const c=E(je(7.6,.2,6,16),W(12056008,{emissive:6160304,eInt:.75}),0,3.2,0,!1);c.rotation.x=Math.PI/2,kt(c,"y",.7),e.add(c)}return Bn(e,t+3.2),e.userData.mastH=t,e}function vE(n){const e=new He;e.userData.kind="solarArray";const t=W(2765640,{metal:.6,rough:.35}),i=W(1718890,{metal:.92,rough:.12,emissive:2245768,eInt:.22}),r=W(3828394,{metal:.88,rough:.1,emissive:3368618,eInt:.18});e.add($i(Pt*.66,1.4,2761752)),e.add(E(ue(2.2,4.4,2.2),t,0,3.2,0)),yn(e,E(Ae(.45,.45,10,6),t,-6.2,4.2,3.4)).rotation.z=.5,yn(e,E(Ae(.45,.45,10,6),t,6.2,4.2,3.4)).rotation.z=-.5;const s=new He;s.position.set(0,7.4,0),s.rotation.x=-.52;const o=n>=2?3:2,a=2;for(let l=0;l<a;l++)for(let c=0;c<o;c++){const u=(c-(o-1)/2)*6.4,d=(l-(a-1)/2)*5.2;s.add(E(ue(6,.28,4.8),i,u,0,d)),s.add(E(ue(5.4,.08,4.2),r,u,.2,d,!1))}if(s.add(E(ue(o*6.4+.6,.35,a*5.2+.6),t,0,-.22,0)),n>=1&&kt(s,"y",.35),e.add(s),n>=1){const l=E(Ut(1.2),W(16765562,{emissive:16756768,eInt:.8}),0,5.4,-4.2,!1);l.name="core",e.add(l),e.add(E(Ae(.7,.9,3.4,8),t,0,6.2,0)),e.add(E(ue(2.4,.4,2.4),W(16765562,{emissive:16756768,eInt:.55}),0,8.1,0,!1))}if(n>=2){const l=E(je(9.2,.22,6,16),W(16765562,{emissive:16756768,eInt:.8}),0,2,0,!1);l.rotation.x=Math.PI/2,kt(l,"y",.65),e.add(l)}return Bn(e,11.5),e}function xE(n){const e=new He;e.userData.kind="fusion";const t=W(2765640,{metal:.62,rough:.32}),i=W(1712688,{metal:.5,rough:.4}),r=W(16742973,{metal:.18,rough:.16,emissive:16738850,eInt:1.15});e.add($i(Pt*.7,1.8,2365456)),e.add(E(Ae(7.4,8.2,4.2,8),t,0,3.4,0)),e.add(E(Ae(5.2,6,5.6,8),i,0,8,0));const s=E(qt(2.8,12,10),r,0,8.4,0,!1);s.name="core",e.add(s);const o=E(je(4.4,.28,6,16),W(16765562,{emissive:16756768,eInt:.9}),0,8.4,0,!1);if(o.rotation.x=Math.PI/2,kt(o,"y",1.1),e.add(o),e.add(E(Ae(1.1,1.4,7.2,7),t,-5.4,7.2,3.2)),e.add(E(Ae(1.1,1.4,7.2,7),t,5.4,7.2,-3.2)),n>=1&&(e.add(E(Ae(1.3,1.6,9.4,7),t,5.2,8.4,3.4)),e.add(E(Ae(1.3,1.6,9.4,7),t,-5.2,8.4,-3.4)),e.add(E(je(6.2,.22,6,16),r,0,5.6,0,!1)).rotation.x=Math.PI/2),n>=2){const a=E(je(9.4,.24,6,18),W(16765562,{emissive:16747069,eInt:.95}),0,2.2,0,!1);a.rotation.x=Math.PI/2,kt(a,"y",.7),e.add(a),e.add(E(Ut(1.3),r,0,13.4,0,!1))}return Bn(e,14.2),e}function _E(n){const e=new He;e.userData.kind="pylon";const t=W(9085112,{metal:.78,rough:.28}),i=W(3819096,{metal:.6,rough:.4}),r=36+n*3;e.add($i(Pt*.4,1.5,2238512));const s=7.2,o=2.1,a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[u,d]of a)e.add(Tr(u*s,1.5,d*s,u*o,r,d*o,.55,t));const l=5;for(let u=1;u<=l;u++){const d=u/(l+.4),f=1.5+(r-1.5)*d,h=s+(o-s)*d;if(e.add(Tr(-h,f,-h,h,f,-h,.32,i)),e.add(Tr(h,f,-h,h,f,h,.32,i)),e.add(Tr(h,f,h,-h,f,h,.32,i)),e.add(Tr(-h,f,h,-h,f,-h,.32,i)),u<l){const p=(u+1)/(l+.4),x=1.5+(r-1.5)*p,m=s+(o-s)*p;e.add(Tr(-h,f,-h,m,x,-m,.22,t)),e.add(Tr(h,f,h,-m,x,m,.22,t))}}e.add(E(ue(6.4,.5,.7),t,0,r-1.2,0)),e.add(E(ue(.7,.5,6.4),t,0,r-1.2,0));for(const u of[-2.4,0,2.4])e.add(E(Ae(.35,.45,2.4,6),W(13227232,{metal:.3,rough:.25}),u,r+.4,0)),e.add(E(qt(.55,6,5),W(5104895,{emissive:5104895,eInt:.7}),u,r+1.8,0,!1));const c=E(Ut(1),W(8057087,{emissive:5104895,eInt:.9}),0,r+2.6,0,!1);if(c.name="core",e.add(c),n>=1){e.add(E(ue(9.2,.45,.7),t,0,r-6.4,0)),e.add(E(ue(.7,.45,9.2),t,0,r-6.4,0));for(const u of[-3.6,3.6])e.add(E(Ae(.32,.4,2.2,6),W(13227232,{metal:.3,rough:.25}),u,r-5.2,0))}if(n>=2){const u=E(Ae(2.4,.4,1.1,10),W(8057087,{emissive:5104895,eInt:.7,metal:.3}),0,r+4.2,0,!1);kt(u,"y",1.4),e.add(u);const d=E(je(3.6,.2,6,14),W(8057087,{emissive:5104895,eInt:.85}),0,r+3.4,0,!1);d.rotation.x=Math.PI/2,kt(d,"y",1.1),e.add(d)}return Bn(e,r+2.2),e}function ME(n){const e=new He;e.userData.kind="capacitor";const t=W(2765640,{metal:.58,rough:.36}),i=W(9081763,{metal:.75,rough:.28});e.add($i(Pt*.58,1.6,1844272)),e.add(E(ue(12.5,6.5,9.5),t,0,4.8,0)),e.add(E(ue(13.2,.8,10.2),i,0,8.3,0)),e.add(E(Ae(1.6,1.8,5.5,8),i,-4.2,11.2,0)),e.add(E(Ae(1.6,1.8,5.5,8),i,4.2,11.2,0));const r=3+(n>=1?1:0);for(let s=0;s<r;s++){const o=(s-(r-1)/2)*3.1,a=E(Ae(1.15,1.15,5.8,8),W(8057087,{metal:.2,rough:.18,emissive:5104895,eInt:.85,opacity:.88}),o,6.2,5.4,!1);s===0&&(a.name="core"),e.add(a),e.add(E(Ae(1.3,1.3,.4,8),i,o,9.2,5.4))}if(n>=1){const s=E(je(5.8,.22,6,14),W(5104895,{emissive:5104895,eInt:.7}),0,12.6,0,!1);s.rotation.x=Math.PI/2,kt(s,"y",1.3),e.add(s)}if(n>=2){yn(e,E(je(5.4,.28,6,14),W(5104895,{emissive:5104895,eInt:.75}),0,10.4,0,!1)).rotation.x=Math.PI/2,e.add(E(Ae(1.8,2,6.4,8),i,0,12.4,0));const s=E(je(7.2,.26,6,16),W(8057087,{emissive:5104895,eInt:.9}),0,3.4,0,!1);s.rotation.x=Math.PI/2,kt(s,"y",.9),e.add(s)}return Bn(e,14.5),e}function yE(n){const e=new He;e.userData.kind="extractor";const t=W(6968376,{metal:.4,rough:.5}),i=W(11581632,{metal:.72,rough:.28});e.add($i(Pt*.6,1.5,2761752)),e.add(E(ue(11,4.2,9),t,-1.2,3.6,0)),e.add(E(ue(5.5,3.4,5.5),W(3813416,{metal:.45,rough:.45}),-3.4,7.2,0)),e.add(E(Ae(1.8,2.2,3.2,8),i,3.6,6.4,0)),e.add(E(ue(2.2,5.5,2.2),t,3.6,9.4,0));const r=new He;r.position.set(3.6,4.2,0),r.add(E(li(1.7,6.4,7),i,0,-1.2,0)),r.add(E(Ae(.45,.7,3.2,6),i,0,2.4,0));for(let s=0;s<3;s++){const o=E(ue(.35,2.4,.7),i,0,-2.4,0);o.rotation.y=s*Math.PI*2/3,o.position.x=Math.cos(s*Math.PI*2/3)*1.1,o.position.z=Math.sin(s*Math.PI*2/3)*1.1,r.add(o)}if(kt(r,"y",4.2),e.add(r),yn(e,E(Ae(.7,.7,6.5,6),i,-5.4,6.8,3.2)).rotation.z=.7,n>=1){e.add(E(ue(3.4,2.2,3.4),t,5.2,3.4,-3.6));const s=new He;s.position.set(-3.8,4,-3.2),s.add(E(li(1.35,5.2,7),i,0,-1,0)),s.add(E(Ae(.38,.55,2.6,6),i,0,2,0)),kt(s,"y",-4.6),e.add(s),e.add(E(Ae(1.4,1.7,2.6,8),i,-3.8,6.2,-3.2))}if(n>=2){const s=E(Ut(1.15),W(14729360,{emissive:13213802,eInt:.7}),-3.4,9.4,0,!1);s.name="core",e.add(s),e.add(E(ue(4.6,3.8,4.2),W(3813416,{metal:.5,rough:.4}),4.8,8.6,2.6)),e.add(E(Ae(.7,.9,3.4,8),W(8257490,{emissive:3462041,eInt:.85}),4.8,11.4,2.6,!1))}return Bn(e,13.2),e}function $r(n){switch(n){case"tesla":return{body:3811928,accent:12616956,glow:13808895};case"railgun":return{body:3814432,accent:16769162,glow:16770984};case"mortar":return{body:3811874,accent:16751194,glow:16486972};case"cryo":return{body:1979204,accent:10148095,glow:8246268};case"prism":return{body:3809344,accent:16739029,glow:15772668};default:return{body:1979204,accent:8057087,glow:4122879}}}function Jn(n,e,t,i,r,s,o,a="barrel"){const l=new He;l.name=a,l.position.set(r,s,o),l.userData.restX=r,l.userData.restY=s,l.userData.restZ=o;const c=E(Ae(t*.85,t,e,8),i,0,0,e/2);return c.rotation.x=Math.PI/2,l.add(c),n.add(l),l}function Hs(n,e,t){const i=new Yt;i.name="muzzle",i.position.set(0,0,e);const r=E(qt(.55,6,5),W(t,{emissive:t,eInt:.9,metal:.1,rough:.2}),0,0,0,!1);r.name="muzzleGlow",i.add(r),n.add(i)}function eo(n,e){const t=$r(n),i=new He;i.userData.kind=n,i.add($i(Pt*.5,1.6,1449e3)),i.add(E(Ae(6.4,7.6,3.4,8),W(1778739,{metal:.58,rough:.36}),0,3.2,0)),i.add(E(Ae(4.6,5.2,2.2,8),W(t.body,{metal:.55,rough:.34}),0,5.8,0)),e>=1&&i.add(E(ue(10.4,1.1,10.4),W(4477030,{metal:.7,rough:.3}),0,5,0));const r=new He;return r.name="head",r.position.y=8.2,i.add(r),{root:i,head:r}}function SE(n,e){const{root:t,head:i}=eo("pulse",n),r=$r("pulse"),s=W(9085112,{metal:.72,rough:.26}),o=W(r.accent,{metal:.45,rough:.22,emissive:r.glow,eInt:.55});i.add(E(ue(5.6,3.2,5.2),W(r.body,{metal:.55,rough:.32}),0,.4,0)),i.add(E(ue(4.2,1.1,3.4),s,0,2.2,-.4));const a=n>=2&&e==="b",l=n>=2&&e==="a",c=n>=1&&!l&&!a,u=a?16:11+n*.8,d=a?.7:1.05,f=Jn(i,u,d,s,c?-1.15:0,.5,2.2);if(yn(f,E(Ae(d*1.25,d*1.25,1.4,8),o,0,0,1.2)).rotation.x=Math.PI/2,Hs(f,u+.4,r.glow),c){const h=Jn(i,u*.96,d*.92,s,1.15,.5,2.2,"barrelR");yn(h,E(Ae(d*1.15,d*1.15,1.2,8),o,0,0,1.1)).rotation.x=Math.PI/2,Hs(h,u*.96+.3,r.glow),i.add(E(ue(6.4,2.4,1.1),s,0,.2,-2.6)),i.add(E(ue(1.1,2.8,3.6),s,-3.4,.4,-.4)),i.add(E(ue(1.1,2.8,3.6),s,3.4,.4,-.4))}if(l){const h=new He;h.position.set(0,.5,2);for(let p=0;p<6;p++){const x=p*Math.PI/3,m=Jn(h,u*.88,.48,s,Math.cos(x)*1.55,Math.sin(x)*1.55,0,`barrel${p}`);m.userData.restX=Math.cos(x)*1.55,m.userData.restY=Math.sin(x)*1.55}kt(h,"z",8.5),i.add(h),yn(i,E(Ae(2.5,2.5,1.8,8),o,0,.5,1.4)).rotation.x=Math.PI/2}if(a){f.add(E(ue(.35,.35,u*.9),o,.9,0,u*.45,!1)),f.add(E(ue(.35,.35,u*.9),o,-.9,0,u*.45,!1));const h=E(Ut(1.5),W(10156031,{emissive:4122879,eInt:1,metal:.15}),0,2.6,-1.2,!1);h.name="core",i.add(h),i.add(E(ue(7.2,1.4,2.2),s,0,-1.4,-1.8))}else n>=1&&!c&&i.add(E(ue(6.4,2.4,1.1),s,0,.2,-2.6));return Bn(t,14),t}function bE(n,e){const{root:t,head:i}=eo("tesla",n),r=$r("tesla"),s=W(9075370,{metal:.65,rough:.3}),o=W(r.accent,{metal:.35,rough:.22,emissive:r.glow,eInt:.8});i.add(E(Ae(2.4,3,2.6,8),W(r.body,{metal:.5,rough:.34}),0,.2,0));const a=n>=2&&e==="a",l=n>=2&&e==="b",c=n>=1&&!a&&!l,u=l?14:10+n*1.2,d=new He;d.name="barrel",d.position.set(0,1.4,0),d.userData.restX=0,d.userData.restY=1.4,d.userData.restZ=0,d.userData.recoilAxis="y",d.add(E(Ae(.7,1.1,u,7),s,0,u/2,0));const f=3+n+(a?2:0);for(let m=0;m<f;m++){const g=2.2+m*(u/(f+.4)),_=E(je(1.7+m%2*.25,.22,6,12),o,0,g,0,!1);_.rotation.x=Math.PI/2,d.add(_)}const h=l?2.6:1.7+n*.2,p=E(pr(h),W(r.glow,{emissive:r.glow,eInt:1.15,metal:.15,rough:.12}),0,u+.6,0,!1);p.name="core",d.add(p),i.add(d);const x=new Yt;if(x.name="muzzle",x.position.set(0,u+.6,0),d.add(x),c){for(const m of[-2.6,2.6])i.add(E(Ae(.35,.5,7.2,6),s,m,3.8,.4)),i.add(E(qt(.75,7,6),o,m,7.6,.4,!1));yn(i,E(je(2.8,.2,6,12),o,0,2,0,!1)).rotation.x=Math.PI/2}if(a){for(const m of[-3.2,3.2])i.add(E(Ae(.4,.55,6.5,6),s,m,3.4,0)),i.add(E(qt(.9,7,6),o,m,6.8,0,!1));i.add(E(Ae(.4,.55,6.5,6),s,0,3.4,-3.2)),i.add(E(qt(.9,7,6),o,0,6.8,-3.2,!1))}if(l){yn(i,E(je(3.4,.28,6,14),o,0,2.2,0,!1)).rotation.x=Math.PI/2;const m=E(je(4.2,.18,6,14),o,0,4.4,0,!1);m.rotation.x=Math.PI/2,kt(m,"y",1.6),i.add(m)}return Bn(t,8.2+u+3),t}function wE(n,e){const{root:t,head:i}=eo("railgun",n),r=$r("railgun"),s=W(10133672,{metal:.78,rough:.24}),o=W(r.accent,{metal:.5,rough:.2,emissive:r.glow,eInt:.6});i.add(E(ue(6.2,3.4,6.4),W(r.body,{metal:.55,rough:.32}),0,.3,-.4));const a=n>=2&&e==="a",l=n>=2&&e==="b",c=a?20:15+n,u=new He;if(u.name="barrel",u.position.set(0,.6,2.4),u.userData.restX=0,u.userData.restY=.6,u.userData.restZ=2.4,u.add(E(ue(.45,.7,c),s,-1.15,0,c/2)),u.add(E(ue(.45,.7,c),s,1.15,0,c/2)),u.add(E(ue(1.6,.35,c*.92),o,0,0,c/2,!1)),u.add(E(ue(3.4,1.6,2.2),s,0,0,1)),Hs(u,c+.3,r.glow),i.add(u),n>=1){i.add(E(ue(1.2,2.8,5.4),s,-3.4,.2,.4)),i.add(E(ue(1.2,2.8,5.4),s,3.4,.2,.4));for(let d=0;d<4;d++)i.add(E(ue(.28,2.2,1.6),s,-4.2,.4,-1.6+d*1.1)),i.add(E(ue(.28,2.2,1.6),s,4.2,.4,-1.6+d*1.1))}if(l){const d=E(Ae(1.3,1.3,4.2,8),o,-2.8,2.4,-1.6,!1),f=E(Ae(1.3,1.3,4.2,8),o,2.8,2.4,-1.6,!1);d.name="core",i.add(d,f),u.add(E(ue(2.2,.28,c*.8),W(16742986,{emissive:16733474,eInt:.9}),0,.7,c*.45,!1))}else if(a){yn(u,E(li(.7,2.4,6),o,0,0,c+.6)).rotation.x=Math.PI/2;const d=E(je(2.2,.18,6,12),W(12891645,{emissive:9133302,eInt:.9}),0,0,c*.55,!1);kt(d,"z",2.4),u.add(d)}return Bn(t,14.5),t}function EE(n,e){const{root:t,head:i}=eo("mortar",n),r=$r("mortar"),s=W(9076856,{metal:.6,rough:.34}),o=n>=2&&e==="a",a=n>=2&&e==="b",l=o?16738858:r.accent,c=W(l,{metal:.4,rough:.24,emissive:l,eInt:.6});i.add(E(Ae(3.4,4,2.4,8),W(r.body,{metal:.5,rough:.36}),0,.2,0));const u=new He;u.name="barrel",u.position.set(0,1.2,.4),u.rotation.x=-.85,u.userData.restX=0,u.userData.restY=1.2,u.userData.restZ=.4;const d=a?2.5:2+n*.15,f=7.5+n*.6,h=E(Ae(d*.82,d,f,8),s,0,0,f/2);if(h.rotation.x=Math.PI/2,u.add(h),u.add(E(je(d*.95,.22,6,12),c,0,0,f,!1)),Hs(u,f+.2,l),i.add(u),n>=1){i.add(E(ue(8.2,2.6,1),s,0,.6,-3.4)),Jn(i,5.4,1.05,s,-2.3,1,.2,"barrelL"),Jn(i,5.4,1.05,s,2.3,1,.2,"barrelR");const p=i.getObjectByName("barrelL"),x=i.getObjectByName("barrelR");p&&(p.rotation.x=-.85),x&&(x.rotation.x=-.85)}if(o){i.add(E(Ae(1.2,1.2,3.6,8),c,-3.4,1.6,-1.2)),i.add(E(Ae(1.2,1.2,3.6,8),c,3.4,1.6,-1.2)),Jn(i,6.2,1.3,s,0,1,.2,"barrelB");const p=i.getObjectByName("barrelB");p&&(p.rotation.x=-.85)}if(a){const p=E(qt(1.8,8,6),W(6963370,{emissive:8930559,eInt:1,metal:.2}),0,3.4,-1.6,!1);p.name="core",i.add(p),i.add(E(je(2.6,.2,6,12),c,0,3.4,-1.6,!1));const x=E(je(4.4,.22,6,14),c,0,.6,0,!1);x.rotation.x=Math.PI/2,kt(x,"y",1.5),i.add(x)}return Bn(t,15),t}function TE(n,e){const{root:t,head:i}=eo("cryo",n),r=$r("cryo"),s=W(11060436,{metal:.55,rough:.28}),o=W(r.accent,{metal:.2,rough:.16,emissive:r.glow,eInt:.75});i.add(E(ue(5.8,3,5),W(r.body,{metal:.48,rough:.32}),0,.3,0)),i.add(E(Ae(1.3,1.3,3.4,8),o,-2.6,1.8,-1.4,!1)),i.add(E(Ae(1.3,1.3,3.4,8),o,2.6,1.8,-1.4,!1));const a=n>=2&&e==="a",l=n>=2&&e==="b",c=l?9:11+n*.5,u=Jn(i,c,l?1.6:1.15,s,0,.5,2);if(yn(u,E(li(l?2.4:1.5,2.2,7),o,0,0,c+.4,!1)).rotation.x=Math.PI/2,Hs(u,c+1.2,r.glow),n>=1){const d=E(Ut(1.35),o,0,2.6,-1.6,!1);d.name="core",i.add(d);const f=E(je(3.8,.22,6,14),o,0,.5,.6,!1);f.rotation.x=Math.PI/2,kt(f,"y",1.2),i.add(f)}if(a)for(let d=0;d<4;d++){const f=E(mr(.9),o,0,0,0,!1),h=d*Math.PI/2;f.position.set(Math.cos(h)*1.8,1.6,1.2),i.add(f)}if(l){i.add(E(je(3.6,.24,6,14),o,0,.4,1.2,!1)),Jn(i,7.5,.7,s,-2.2,.4,1.6,"barrelL"),Jn(i,7.5,.7,s,2.2,.4,1.6,"barrelR");const d=E(Ae(2.2,.5,.8,10),o,0,3.2,-1.8,!1);kt(d,"y",1.8),i.add(d)}return Bn(t,14),t}function AE(n,e){const{root:t,head:i}=eo("prism",n),r=$r("prism"),s=W(9072792,{metal:.6,rough:.28}),o=n>=2&&e==="a",a=n>=2&&e==="b",l=a?16742986:r.glow,c=W(l,{metal:.12,rough:.1,emissive:l,eInt:1.05});i.add(E(ue(5.4,3,5.4),W(r.body,{metal:.5,rough:.3}),0,.3,0));const u=1.5+n*.35+(a?.7:0),d=E(Ut(u),c,0,2.4,-.4,!1);d.name="core",i.add(d);const f=10+n,h=Jn(i,f,.7,s,0,.6,2.2);if(h.add(E(Ut(1.05),c,0,0,f+.2,!1)),Hs(h,f+.8,l),n>=1&&(yn(i,E(je(2.4,.2,6,12),c,0,2.4,-.4,!1)).rotation.x=Math.PI/2,yn(i,E(je(3.1,.16,6,12),c,0,2.4,-.4,!1)).rotation.x=Math.PI/2,i.add(E(ue(.35,2.6,.35),s,-2.6,1.4,-1.8)),i.add(E(ue(.35,2.6,.35),s,2.6,1.4,-1.8))),o&&(Jn(i,f*.85,.5,s,-2,.5,1.8,"barrelL"),Jn(i,f*.85,.5,s,2,.5,1.8,"barrelR"),i.add(E(Ut(.9),c,-2,1.8,.4,!1)),i.add(E(Ut(.9),c,2,1.8,.4,!1))),a){i.add(E(Ae(1.6,1.8,2.4,8),W(16742986,{emissive:16733474,eInt:.9}),0,.2,-2.6,!1));const p=E(Ut(2.1),W(16769162,{emissive:16756768,eInt:1.15}),0,4.2,-.4,!1);p.name="core",i.add(p)}return Bn(t,15),t}function Em(n,e){return n>=2?e==="b"?1096065:16007006:n>=1?16096779:3718648}function RE(n,e){const t=Em(n,e),i=new He;i.name="tierKit";const r=E(je(12.4,.72,8,24),W(t,{metal:.22,rough:.14,emissive:t,eInt:2.15}),0,.7,0,!1);r.rotation.x=Math.PI/2,r.name="tierRing",i.add(r);const s=E(je(8.2,.22,6,18),W(t,{metal:.4,rough:.2,emissive:t,eInt:1.25}),0,3.1,0,!1);s.rotation.x=Math.PI/2,s.name="tierTrim",i.add(s);const o=n>=2?3:n>=1?2:1;for(let a=0;a<o;a++){const l=-Math.PI/2+(a-(o-1)/2)*.46,c=E(Ut(1.15),W(t,{metal:.3,rough:.18,emissive:t,eInt:1.7}),Math.cos(l)*11.2,1.7,Math.sin(l)*11.2,!1);c.name=`tierPip${a}`,i.add(c)}return i}function Jd(n,e,t){const r=Math.max(0,Math.min(n==="hq"?3:2,Math.floor(e)));let s;switch(n){case"hq":s=hE(r);break;case"waterMill":s=mE(r);break;case"windTurbine":s=gE(r);break;case"solarArray":s=vE(r);break;case"fusion":s=xE(Math.min(2,r));break;case"pylon":s=_E(r);break;case"capacitor":s=ME(r);break;case"extractor":s=yE(r);break;case"pulse":s=SE(r,t);break;case"tesla":s=bE(r,t);break;case"railgun":s=wE(r,t);break;case"mortar":s=EE(r,t);break;case"cryo":s=TE(r,t);break;case"prism":s=AE(r,t);break}return s.add(RE(Math.min(2,r),t)),s.userData.tier=r,s.userData.branch=t,s}function CE(n){const e=new He;if(e.userData.kind=`resource:${n}`,n==="iron"){const t=W(2764854,{metal:.72,rough:.42}),i=W(9279395,{metal:.88,rough:.28,emissive:7175308,eInt:.22}),r=W(14016232,{metal:.94,rough:.16,emissive:12043990,eInt:.38}),s=W(16756810,{metal:.28,rough:.22,emissive:16742936,eInt:1.55}),o=W(12964060,{metal:.7,rough:.22,emissive:9085112,eInt:.55});e.add(E(Gi(8.6,1.6),W(1843752,{metal:.4,rough:.7}),0,.8,0));const a=[[.2,4.6,.1,4.6,5.4,4.2],[3.8,3.4,1.6,3.2,3.8,2.8],[-3.6,3.1,-1.2,3,3.4,2.7],[1.5,2.8,-3.4,2.6,2.8,2.4],[-2.4,2.5,3.2,2.4,2.6,2.2],[.4,6.8,-.6,2.2,3.2,2]];for(const[c,u,d,f,h,p]of a){const x=E(Qt(1),i,c,u,d);x.scale.set(f,h,p),x.rotation.set(c*.08,d*.12,u*.04),e.add(x);const m=E(pr(.7),r,c*.7,u+h*.42,d*.7,!1);m.scale.set(f*.42,h*.22,p*.42),e.add(m)}const l=[[.4,5.2,1.6,.2],[-1.8,3.8,.4,-.5],[2.2,3.6,-1.4,.7],[-.6,6.4,-1.1,.1]];for(const[c,u,d,f]of l){const h=E(ue(3.4,.28,.42),s,c,u,d,!1);h.rotation.y=f,h.name="core",e.add(h),e.add(E(ue(2.2,.16,.22),o,c,u+.22,d,!1))}e.add(E(Qt(1.5),t,4.6,1.6,-2.8)),e.add(E(Qt(1.2),t,-4.4,1.4,2.6))}else if(n==="crystal"){const t=W(14137087,{metal:.12,rough:.08,emissive:11889663,eInt:1.2,opacity:.82}),i=W(10155775,{metal:.1,rough:.08,emissive:2282478,eInt:1.05,opacity:.78}),r=W(1709092,{metal:.28,rough:.7});e.add(E(Gi(7.8,1.5),r,0,.75,0)),e.add(E(Qt(2.4),r,-2.6,1.8,1.4)),e.add(E(Qt(2.1),r,2.8,1.6,-1.6));const s=[[.1,8.4,0,1.5,9.6,t],[3.1,6.2,1.2,1.05,6.8,i],[-3,5.8,-1.1,1,6.2,t],[1.3,5.4,-3,.85,5.4,i],[-1.5,5,3,.8,5,t],[2.2,4.4,2.6,.7,4.2,i]];for(const[o,a,l,c,u,d]of s){const f=E(Ut(c),d,o,a,l,!1);f.scale.set(.55,u/(c*2),.55),f.rotation.z=o*.06,f.rotation.x=l*.05,o===.1&&(f.name="core"),e.add(f)}}else{const t=W(8257490,{metal:.18,rough:.1,emissive:3014584,eInt:1.35}),i=W(16769162,{metal:.78,rough:.16,emissive:16760896,eInt:.7});e.add(E(Gi(8,2.2),W(1454120,{metal:.45,rough:.36}),0,1.1,0)),e.add(E(Ae(1.15,1.7,10.5,6),i,0,7.2,0));const r=E(pr(3.6),t,0,14.6,0,!1);r.name="core",e.add(r);const s=E(je(5,.28,8,18),t,0,14.6,0,!1);Xn(s,"ring0",1.1),e.add(s);const o=E(je(3.6,.18,6,16),i,0,14.6,0,!1);Xn(o,"ring1",-1.4),e.add(o),e.add(E(Ut(1.6),i,3.6,10.4,.6,!1)),e.add(E(Ut(1.4),t,-3.2,9.6,-.8,!1))}return e.scale.setScalar(1.28),e}function IE(n,e,t,i,r,s,o){const a=E(Ae(.28,.42,i*.42,5),o,e,i*.2,t,!1);a.rotation.z=r,n.add(a);const l=3;for(let c=0;c<l;c++){const u=E(li(1.7-c*.28,i*.38,6),s,e+r*1.4,i*.38+c*i*.2,t,!1);u.rotation.z=r*.6,n.add(u)}}function PE(n){if(n==="plains"){const e=new He;e.userData.kind="landmark:plains";const t=W(6205016,{metal:.03,rough:.86,emissive:2381864,eInt:.12}),i=W(8244328,{metal:.03,rough:.8}),r=W(9077880,{metal:.08,rough:.9});for(let o=0;o<7;o++){const a=o/7*Math.PI*2+.3,l=3.2+o%3*1.5,c=E(li(.55,2.1+o%3*.35,4),o%2?t:i,Math.cos(a)*l,1.05,Math.sin(a)*l,!1);c.rotation.z=Math.cos(a)*.28,c.rotation.x=Math.sin(a)*.16,e.add(c)}e.add(E(Qt(.7),r,4.4,.45,-2.2,!1)),e.add(E(Qt(.5),r,-3.8,.35,3.1,!1)),e.add(E(pr(.42),r,1.2,.3,4.6,!1));const s=E(qt(3.4,7,5),W(4028997,{metal:.03,rough:.9}),-1.2,.15,-.6,!1);return s.scale.set(1.3,.18,1.05),e.add(s),e}if(n==="stream"){const e=new He;e.userData.kind="landmark:stream";const t=W(6969928,{metal:.08,rough:.88}),i=W(9274488,{metal:.1,rough:.84}),r=W(7002367,{metal:.28,rough:.08,emissive:3061482,eInt:.95,opacity:.86}),s=W(14153471,{metal:.05,rough:.1,emissive:8246268,eInt:.7,opacity:.45}),o=E(ue(3.2,1.5,12.5),t,-6.2,.35,0,!1);o.rotation.z=.28;const a=E(ue(3.2,1.5,12.5),t,6.2,.35,0,!1);a.rotation.z=-.28,e.add(o,a);const l=E(Ae(6.4,6.8,.22,14),r,0,.15,0,!1);l.name="water",e.add(l);for(let u=0;u<3;u++){const d=E(ue(4.6,.06,.28),s,-1.2+u*1.1,.32,-2.4+u*2.2,!1);d.name="flow",d.userData.flow=u,e.add(d)}e.add(E(Qt(.7),i,-5.4,.7,3.4,!1)),e.add(E(Qt(.55),i,5.2,.62,-2.8,!1)),e.add(E(pr(.4),i,4.6,.5,3.6,!1));const c=W(3111512,{metal:.04,rough:.74});return e.add(E(Ae(.16,.22,4.4,4),c,-5.6,2.2,-3.2,!1)),e.add(E(Ae(.14,.2,3.6,4),c,5.5,1.9,2.4,!1)),e}if(n==="highland"){const e=new He;e.userData.kind="landmark:highland";const t=W(11569496,{metal:.06,rough:.82}),i=W(4866104,{metal:.12,rough:.86}),r=W(12886122,{metal:.08,rough:.7}),s=[[0,1.1,7.4],[0,2.5,6.6],[0,3.8,5.7]];for(const[a,l,c]of s)e.add(E(Ae(c,c*1.04,1.15,6),l>3?r:l>2?t:i,a,l,.2,!1));const o=E(ue(11.5,.7,1.3),r,0,4.5,5.2,!1);return e.add(o),e.add(E(ue(1.2,.7,10.2),i,-5.4,4.4,0,!1)),e.add(E(Qt(1.5),i,3.4,4.8,-2.2,!1)),e.add(E(Qt(1.1),t,-2.8,4.6,2.4,!1)),e}return null}function LE(){const n=new He;n.userData.kind="portal";const e=W(16735610,{metal:.15,rough:.18,emissive:16724821,eInt:1.15,opacity:.82}),t=W(16747168,{metal:.1,rough:.12,emissive:16733559,eInt:.9,opacity:.35,side:jt});n.add(E(Gi(6.4,1.2),W(2757664,{metal:.4,rough:.4}),0,.6,0));for(let l=0;l<3;l++){const c=l*Math.PI*2/3;n.add(E(ue(1.1,8.5,1.1),W(4857904,{metal:.5,rough:.35}),Math.cos(c)*6.2,5,Math.sin(c)*6.2))}const i=E(je(7.4,.42,8,22),e,0,9.2,0,!1);Xn(i,"ring0",.8);const r=E(je(5.6,.28,8,18),e,0,9.2,0,!1);Xn(r,"ring1",-1.2);const s=E(Ae(5.2,5.2,.18,16),t,0,9.2,0,!1),o=E(pr(1.6),W(16765148,{emissive:16735610,eInt:1.3,metal:.1}),0,9.2,0,!1);o.name="core";const a=new He;return kt(a,"y",.55),a.position.y=9.2,a.add(E(ue(.25,.25,10.4),e,0,0,0,!1)),a.add(E(ue(10.4,.25,.25),e,0,0,0,!1)),n.add(i,r,s,o,a),n}function DE(n,e=null){const t=new He;switch(t.userData.kind=n,t.userData.bossId=e,n){case"swarmer":{const r=W(16735610,{metal:.42,rough:.32,emissive:11149892,eInt:.48}),s=W(2757144,{metal:.5,rough:.38});t.add(E(ue(5.4,1.5,7.2),r,0,3.4,0)),t.add(E(ue(3.2,1.2,2.4),s,0,4.5,1.6)),t.add(E(qt(.7,6,5),W(16769256,{emissive:16735610,eInt:1.1}),0,4.4,3.4,!1));const o=new He;o.position.y=5.6;for(const[a,l]of[[-2.8,-2.2],[2.8,-2.2],[-2.8,2.2],[2.8,2.2]])o.add(E(Ae(1.45,1.45,.14,8),s,a,0,l));kt(o,"y",12),t.add(o);break}case"brute":{const r=W(12077628,{metal:.68,rough:.28}),s=W(4857884,{metal:.55,rough:.36}),o=W(15253626,{metal:.72,rough:.22,emissive:9067032,eInt:.22});t.add(E(ue(9.2,6,11.4),r,0,5.6,0)),t.add(E(ue(7,2.8,5.6),s,0,9.4,1)),t.add(E(ue(11.2,1.6,3.4),o,0,7.2,.2)),t.add(E(ue(2.6,4.4,2.6),s,-4,2.6,3.2)),t.add(E(ue(2.6,4.4,2.6),s,4,2.6,3.2)),t.add(E(ue(2.6,4.4,2.6),s,-4,2.6,-3.2)),t.add(E(ue(2.6,4.4,2.6),s,4,2.6,-3.2)),t.add(E(ue(1.6,.7,3),W(16746598,{emissive:16729122,eInt:.85}),0,9.6,3.8,!1));break}case"shield":{const r=W(6982911,{metal:.45,rough:.3,emissive:3364266,eInt:.35});t.add(E(Ae(2.6,3.2,4.8,6),r,0,3.8,0)),t.add(E(Gi(3.6,1.4),W(2767464,{metal:.5,rough:.35}),0,6.6,0));const s=E(qt(6.4,6,5),W(10405119,{metal:.08,rough:.08,emissive:6988031,eInt:.7,opacity:.3,side:jt}),0,5.2,0,!1);s.name="shield",t.add(s);const o=E(je(6.6,.18,6,6),W(12178687,{emissive:6988031,eInt:.9}),0,5.2,0,!1);Xn(o,"ring0",.7),t.add(o);break}case"flanker":{const r=W(16747069,{metal:.42,rough:.28,emissive:11158544,eInt:.35}),s=W(4859920,{metal:.5,rough:.38}),o=E(li(2.1,10.4,5),r,0,5.4,1);o.rotation.x=Math.PI/2,t.add(o),t.add(E(ue(8.8,.28,2.2),r,0,5.2,-.4)),t.add(E(Ae(1.6,1.8,.5,10),W(8057087,{emissive:2282478,eInt:.8,opacity:.55}),0,3.6,0,!1)),t.add(E(ue(1.4,1.2,2.8),s,0,5.8,-2.6)),t.add(E(qt(.5,6,5),W(16769200,{emissive:16747069,eInt:1}),0,5.6,4.8,!1));break}case"leech":{const r=W(8141549,{metal:.4,rough:.3,emissive:5972406,eInt:.55}),s=W(3018852,{metal:.5,rough:.36});t.add(E(Ut(3.4),r,0,5,0)),t.add(E(Ae(.5,.7,4.8,6),s,0,2.4,0));const o=E(je(4.6,.22,8,16),W(12616956,{emissive:11032055,eInt:1.1}),0,5,0,!1);o.name="emp",Xn(o,"ring0",1.6),t.add(o),t.add(E(qt(.8,6,5),W(16109822,{emissive:12616956,eInt:1.2}),0,5.2,2.8,!1));break}case"splitter":{const r=W(6809849,{metal:.18,rough:.16,emissive:2282478,eInt:.7}),s=W(1461859,{metal:.4,rough:.32});t.add(E(Ut(4.2),r,0,6.2,0)),t.add(E(ue(3.2,4.6,3.2),s,-3.4,3.2,0)),t.add(E(ue(3.2,4.6,3.2),s,3.4,3.2,0)),t.add(E(mr(2.2),r,0,11.2,0,!1));break}case"shard":{const r=W(10875900,{metal:.16,rough:.14,emissive:6809849,eInt:.85});t.add(E(mr(2.4),r,0,3.6,0,!1)),t.add(E(Ut(1.3),r,0,2.2,0));break}case"boss":{const r=e==="leviathan",s=W(r?1973067:6955056,{metal:.7,rough:.28}),o=W(r?988970:2756632,{metal:.55,rough:.38}),a=W(r?8490232:16731501,{metal:.25,rough:.2,emissive:r?6514417:16724821,eInt:.95});t.add(E(ue(14.5,6.2,22),s,0,6,0)),t.add(E(ue(10.2,3.6,9),o,0,10.2,-1.4)),t.add(E(ue(16.5,2.4,4.8),s,0,6.8,2.2)),t.add(E(ue(3.6,2.8,7.2),o,-8,6.2,1)),t.add(E(ue(3.6,2.8,7.2),o,8,6.2,1)),yn(t,E(Ae(1.2,1.5,6.2,7),o,-4.6,7,9.2)).rotation.x=Math.PI/2,yn(t,E(Ae(1.2,1.5,6.2,7),o,4.6,7,9.2)).rotation.x=Math.PI/2;const l=E(pr(2.6),a,0,12.6,-1.2,!1);l.name="core",t.add(l);const c=E(je(4.8,.3,6,14),a,0,12.6,-1.2,!1);Xn(c,"ring0",1.4),t.add(c);const u=E(qt(13.4,12,8),W(r?10859772:16747168,{metal:.05,rough:.1,emissive:r?6514417:16731501,eInt:.4,opacity:.18,side:jt}),0,7.6,0,!1);u.name="shield",t.add(u);break}}const i=n==="boss"?1.62:n==="brute"||n==="splitter"?1.32:n==="shard"?.95:1.22;return t.scale.setScalar(i),t}function NE(n){if(n==="none")return null;const e=new He;if(e.userData.kind=`landmark:${n}`,n==="geothermal"){const t=W(4860444,{metal:.16,rough:.82}),i=W(6961700,{metal:.12,rough:.74}),r=W(16734751,{metal:.08,rough:.28,emissive:16726784,eInt:1.25}),s=W(16756832,{metal:.05,rough:.2,emissive:16742944,eInt:.9,opacity:.55});for(let l=0;l<7;l++){const c=l/7*Math.PI*2,u=E(Qt(1.7),l%2?t:i,Math.cos(c)*5.2,1.3,Math.sin(c)*5.2,!1);u.scale.set(1.15,.7,.9),u.rotation.y=c,e.add(u)}const o=E(Ae(2.4,2.8,.7,8),r,0,.7,0,!1);o.name="core",e.add(o);const a=E(ue(6.4,.22,.45),r,.4,1.05,.2,!1);a.rotation.y=.6,a.name="core",e.add(a),e.add(E(ue(4.2,.18,.35),r,-.6,1.02,-1.1,!1)).rotation.y=-.8;for(let l=0;l<3;l++){const c=E(qt(1.3-l*.18,6,5),s,(l-1)*1.1,3.2+l*1.3,l%2*.6,!1);c.name="steam",c.userData.steam=l,e.add(c)}return e}if(n==="saltflat"){const t=W(16052194,{metal:.18,rough:.22,emissive:16115376,eInt:.28}),i=W(15194024,{metal:.12,rough:.4}),r=W(9073496,{metal:.1,rough:.8}),s=E(Ae(7.2,7.4,.28,6),i,0,.2,0,!1);return e.add(s),e.add(E(Ut(1.5),t,2.6,1.1,-1.4,!1)),e.add(E(Ut(1.15),t,-2.4,.9,1.8,!1)),e.add(E(mr(1.05),t,.3,1.2,2.4,!1)),e.add(E(ue(3.2,.18,.7),t,-.4,.42,-2.6,!1)),e.add(E(Qt(1.3),r,4.2,1,2.6,!1)),e.add(E(Qt(.9),r,-4,.8,-2.2,!1)),e}if(n==="rapids"){const t=W(15268863,{metal:.04,rough:.16,emissive:12578815,eInt:.75,opacity:.78}),i=W(14218495,{metal:.02,rough:.1,emissive:10148080,eInt:.35,opacity:.32}),r=[[2.2,.85,-1.4,1.5],[-2.4,.7,1.6,1.2],[.4,1,2.4,1.05],[-.8,.8,-2.2,.9],[1.4,.75,.6,.8]];for(const[o,a,l,c]of r){const u=E(qt(c,6,5),t,o,a,l,!1);u.name="foam",e.add(u)}const s=E(qt(2.4,7,5),i,.2,2.2,.1,!1);return s.name="steam",e.add(s),e}if(n==="thicket"){const t=W(3811356,{metal:.06,rough:.9}),i=W(1727548,{metal:.03,rough:.8,emissive:867112,eInt:.12}),r=W(2058840,{metal:.03,rough:.78,emissive:1265220,eInt:.1}),s=W(4020792,{metal:.04,rough:.88});[[.2,-.4,8.4,.04],[3.4,1.6,6.6,-.12],[-3.2,1.8,7.2,.1],[2.2,-3.2,5.8,.16],[-2.6,-2.8,6.4,-.08],[4.4,-1.4,5.2,.06],[-4.2,-.6,5.6,-.14]].forEach(([l,c,u,d],f)=>IE(e,l,c,u,d,f%2?i:r,t));const a=E(Qt(1.5),s,1.1,1,2.4,!1);return a.scale.set(1.2,.7,1),e.add(a),e.add(E(Qt(1.05),s,-2.2,.7,-1.2,!1)),e}if(n==="bridge"){const t=W(9077112,{metal:.28,rough:.55}),i=W(8057087,{emissive:2282478,eInt:.8});return e.add(E(ue(16.5,1.1,6.4),t,0,1.1,0)),e.add(E(ue(16.8,.22,.35),i,0,1.8,3,!1)),e.add(E(ue(16.8,.22,.35),i,0,1.8,-3,!1)),e}if(n==="relic"){const t=W(9071178,{metal:.45,rough:.5}),i=W(16639626,{emissive:16096779,eInt:.7});return e.add(E(Ae(1.4,1.8,7.2,6),t,0,3.8,0)),e.add(E(ue(5.4,.5,.5),t,0,6.4,0)),e.add(E(Ut(1.3),i,0,8,0,!1)),e}if(n==="capacitor"){const t=W(3359061,{metal:.55,rough:.32}),i=W(8057087,{emissive:2282478,eInt:.9});e.add(E(Ae(2.4,2.6,6.4,8),t,0,3.4,0));const r=E(je(2.8,.18,8,14),i,0,4.6,0,!1);return Xn(r,"ring0",1.1),e.add(r),e}return null}function UE(){const n=new fn({color:16056063,transparent:!0,opacity:.95,blending:Fr,depthWrite:!1}),e=new _t(Ut(2.15),n);return e.scale.set(.85,.85,1.85),e}function FE(){const n=new He;n.userData.kind="ridgeRock";const e=W(6051406,{metal:.1,rough:.92}),t=W(4077876,{metal:.12,rough:.9}),i=W(8226446,{metal:.16,rough:.7}),r=W(15199988,{metal:.04,rough:.55,emissive:12965088,eInt:.18}),s=E(li(4.6,16.5,5),e,.2,8.4,.1);s.rotation.y=.35;const o=E(li(3.2,12.2,5),t,4.2,6.4,-2.4);o.rotation.set(.08,.7,.12);const a=E(mr(4.4),i,-3.8,6.6,2.2);a.scale.set(1,1.7,.85),a.rotation.z=.18,n.add(s,o,a);const l=E(li(1.7,3.2,5),r,.2,15.4,.1,!1),c=E(li(1.2,2.4,5),r,4.1,11.6,-2.3,!1);n.add(l,c);const u=E(ue(3.2,5.4,2.2),t,-1.6,2.8,-3.4);u.rotation.y=.4,n.add(u),n.add(E(ue(2.4,3.6,1.8),e,2.6,2,3.2));const d=[[5.4,1.1,2.2,1.3],[-5.2,.9,-1.6,1.1],[1.4,.8,5,.9],[-2.2,.7,4.4,.75]];for(const[f,h,p,x]of d){const m=E(Qt(x),t,f,h,p,!1);m.scale.set(1.1,.7,.9),n.add(m)}return n}function kE(){const n=new He;n.userData.kind="dune";const e=W(12882506,{metal:.04,rough:.88}),t=W(14727274,{metal:.03,rough:.8}),i=W(9071176,{metal:.08,rough:.84}),r=E(qt(5.4,8,6),e,0,1.5,0,!1);r.scale.set(1.55,.42,.72),r.rotation.y=.45;const s=E(qt(3.8,7,5),t,2.4,1.15,-2.2,!1);s.scale.set(1.35,.36,.62),s.rotation.y=-.3;const o=E(ue(8.2,.45,1.3),t,-.6,.7,2.4,!1);return o.rotation.y=.35,n.add(r,s,o),n.add(E(Qt(1.4),i,-3.6,1.1,-2.4,!1)),n.add(E(mr(1.1),i,4.2,.9,2.2,!1)),n}function OE(n){const e=new He;e.userData.kind="cliff";const t=Math.max(3.2,n),i=[W(5916214,{metal:.08,rough:.9}),W(7231040,{metal:.07,rough:.86}),W(4865074,{metal:.1,rough:.92})],r=3;for(let s=0;s<r;s++){const o=t/r,a=E(ue(Pt*.98,o*.96,2.4),i[s],0,-t+o*(s+.5),0,!1);e.add(a)}return e}function BE(n){const e=new He;e.userData.kind="salvage";const t=W(15003125,{metal:.92,rough:.18,emissive:12965092,eInt:.7}),i=W(6977156,{metal:.8,rough:.3,emissive:3819092,eInt:.25}),r=W(16765065,{metal:.45,rough:.16,emissive:16756800,eInt:1.25}),s=n==="shower"?2.15:n==="core"?2.45:1.85,o=new He;if(o.name="spin",o.userData.spinAxis="y",o.userData.spinSpeed=n==="scrap"?1.6:1.15,n==="scrap"){const d=E(Qt(3.1),t,0,.4,0,!1);d.scale.set(1.2,.78,.95),o.add(d),o.add(E(mr(1.7),i,1.8,.6,.5,!1))}else if(n==="core"){const d=E(ue(5.6,2.3,2.9),t,0,.5,0,!1);d.rotation.y=.3,o.add(d),o.add(E(ue(4.1,1.7,2.3),i,.4,2.1,.2,!1)),o.add(E(Ut(1.4),r,-1.6,1.8,.7,!1))}else o.add(E(ue(4.6,1.9,2.5),t,0,.5,0,!1)),o.add(E(Qt(1.9),i,2.1,.9,.9,!1)),o.add(E(mr(1.5),r,-1.8,1.1,-.6,!1));const a=E(ue(1.6,.12,.18),r,.4,1.1,.7,!1);a.name="core",o.add(a),e.add(o);const l=E(je(n==="core"?3.6:2.9,.18,6,16),W(16765065,{metal:.3,rough:.2,emissive:16757322,eInt:.95,opacity:.85}),0,-1.4,0,!1);Xn(l,"ring0",1.3),e.add(l);const c=E(je(n==="core"?4.3:3.5,.1,6,16),W(14148334,{metal:.4,rough:.18,emissive:12965092,eInt:.55,opacity:.55}),0,-1.2,0,!1);Xn(c,"ring1",-.8),e.add(c);const u=E(qt(1.15,8,6),W(16770992,{metal:.1,rough:.12,emissive:16760918,eInt:1.4,opacity:.9}),0,2.6,0,!1);return u.name="core",e.add(u),e.scale.setScalar(s),e}function zE(n,e){n.traverse(t=>{const i=t;if(!i.isMesh)return;const r=Array.isArray(i.material)?i.material:[i.material];for(const s of r)s instanceof qn&&e(s,i)})}function HE(n,e){const t=n.userData.spinSpeed??2.2;if(n.userData.flatRing){n.quaternion.setFromAxisAngle(aE,e*t),n.quaternion.multiply(wm);return}const i=n.userData.spinAxis??"z";n.rotation[i]=e*t}function WE(n){if(n.userData.kind!=="windTurbine")return;const e=n.userData.biome==="highland"||n.position.y>=9.2,t=n.getObjectByName("mast"),i=n.getObjectByName("hub"),r=n.getObjectByName("anchor"),s=n.userData.mastH??38,o=e?1.38:1;t&&(t.scale.y=o,t.position.y=s*o/2+1.2),i&&(i.position.y=s*o+1.4),r&&(r.position.y=s*o+3.2)}function Hc(n,e,t,i){WE(n),n.traverse(d=>{if((d.name==="spin"||d.name==="ring0"||d.name==="ring1")&&HE(d,e),d.name==="water"){d.position.y=.15+Math.sin(e*2.2+d.id)*.06;const f=d.material;f instanceof qn&&(f.emissiveIntensity=.5+Math.sin(e*3.1)*.16)}if(d.name==="flow"){const f=d.userData.flow??0;d.position.z=-2.4+(e*3.4+f*2.2)%7-1.2}if(d.name==="foam"){d.userData.baseY===void 0&&(d.userData.baseY=d.position.y);const f=.86+Math.sin(e*5.2+d.id)*.16;d.scale.setScalar(f),d.position.y=d.userData.baseY+Math.sin(e*4.4+d.id)*.12}if(d.name==="steam"){const f=d.userData.steam??0;d.position.y=3.1+f*1.25+(e*1.4+f)%2.4;const h=d.material;h instanceof qn&&(h.opacity=.22+Math.sin(e*2.4+f)*.1,h.transparent=!0)}});const r=.72+Math.sin(e*3.1)*.28,s=[];n.traverse(d=>{d.name==="core"&&s.push(d)});for(const d of s){d.userData.baseScaleX===void 0&&(d.userData.baseScaleX=d.scale.x,d.userData.baseScaleY=d.scale.y,d.userData.baseScaleZ=d.scale.z);const f=.94+r*.1;d.scale.set(d.userData.baseScaleX*f,d.userData.baseScaleY*f,d.userData.baseScaleZ*f);const h=d;if(h.isMesh&&h.material instanceof qn){const p=h.material.userData.baseEmissiveIntensity??1;h.material.emissiveIntensity=p*(.75+r*.55)}}const o=n.getObjectByName("head");o&&i?.angle!==void 0&&(o.rotation.y=Math.PI/2-i.angle);const a=i?.recoil??0;n.traverse(d=>{if(d.name!=="barrel"&&!d.name.startsWith("barrel"))return;const f=d.userData.restX??d.position.x,h=d.userData.restY??d.position.y,p=d.userData.restZ??d.position.z;d.userData.restX=f,d.userData.restY=h,d.userData.restZ=p,d.position.set(f,h,p);const x=a*2.6;d.userData.recoilAxis==="y"?d.position.y-=x*.45:d.translateZ(-x)});const l=i?.firing??!1,c=i?.unpowered??!1;(c||l||!!n.userData.wasUnpowered||!!n.userData.wasFiring)&&zE(n,(d,f)=>{const h=d.userData.baseEmissiveIntensity??d.emissiveIntensity,p=d.userData.baseColor??d.color.getHex();f.name!=="core"&&(d.emissiveIntensity=h),d.color.setHex(p),l&&(f.name==="muzzleGlow"||f.parent?.name==="muzzle")&&(d.emissiveIntensity=h*1.8+.4),c&&(d.emissiveIntensity*=.12,d.color.multiplyScalar(.42))}),n.userData.wasUnpowered=c,n.userData.wasFiring=l}let Ft=null;const Ws=new Map,xi=new Map,Ir=new Map,Da=new Map,vo=new Map,xo=new Map,Na=new Map,Ua=[],Ni=new He,_n=new He,vi=new He,ar=new He,gs=new He;let gi=null,Al="";const Vi=new h2,Zn=new Oe,Tm=new Ui(new N(0,1,0),0);let Am=-1,Kh="",fs=0;function gr(n,e,t=0){const i=tt(n,e);return new N(i.x,t*18,i.y)}function vr(n){return(n?.elevation??.25)*(26/18)}function Ja(n){if(!Ft)return;const e=Math.min(window.devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;Ft.renderer.setPixelRatio(e),Ft.renderer.setSize(t,i,!1),Ft.camera.aspect=t/Math.max(1,i),Ft.camera.updateProjectionMatrix()}function GE(){return{x:0,y:0,zoom:.78,zoomTarget:.78,tilt:.98}}function VE(n){if(Ft&&Ft.canvas===n)return Ft;const e=new bm({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});e.setClearColor(461586,1),e.shadowMap.enabled=!0,e.shadowMap.type=Ao,e.outputColorSpace=Pn,e.toneMapping=Dc,e.toneMappingExposure=1.28;const t=new j0;t.fog=new Od(461586,1600,4200);const i=new Wn(48,1,2,3200);t.add(vi,ar,gs,Ni,_n);const r=new cm(12049663,2759696,.78);t.add(r);const s=new Ts(16769720,1.72);s.position.set(180,320,90),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=20,s.shadow.camera.far=900,s.shadow.camera.left=-420,s.shadow.camera.right=420,s.shadow.camera.top=420,s.shadow.camera.bottom=-420,t.add(s);const o=new Ts(9099519,.52);o.position.set(-160,90,-140),t.add(o);const a=new Ts(16761994,.22);return a.position.set(40,60,180),t.add(a),Ft={renderer:e,scene:t,camera:i,canvas:n},Ja(n),Ft}function qE(n){vi.clear(),Ws.clear(),xi.clear();const e=lE();for(const t of n.tiles.values()){const i=Math.max(.08,t.elevation),r=new _t(e,dE(t.biome,t.q,t.r)),s=gr(t.q,t.r,0),o=Math.max(7,i*26);r.position.set(s.x,o*.5,s.z),r.scale.set(Rt*.985,o,Rt*.985),r.receiveShadow=!0,r.castShadow=t.impassable,r.userData.hex={q:t.q,r:t.r};const a=r.material;r.userData.baseColor=a.color.clone(),r.userData.baseEmissive=a.emissive.clone(),r.userData.fog=t.visible?0:t.explored?.42:1,vi.add(r),Ws.set(de(t.q,t.r),r);const l=i*26;if(t.resource){const c=CE(t.resource);c.scale.multiplyScalar(t.resource==="iron"?1.35:1.12),c.position.set(s.x,l,s.z),vi.add(c),xi.set(`res_${t.q}_${t.r}`,c)}if(t.portal){const c=LE();c.position.set(s.x,l,s.z),vi.add(c),xi.set(`portal_${t.q}_${t.r}`,c)}if(t.biome==="ridge"||t.impassable){const c=FE();c.scale.set(1.35,1.7,1.35),c.position.set(s.x,l,s.z),vi.add(c),xi.set(`rock_${t.q}_${t.r}`,c)}else if(t.biome==="desert"&&!t.resource){const c=kE();c.position.set(s.x+4,l,s.z-3),vi.add(c),xi.set(`dune_${t.q}_${t.r}`,c)}else if(!t.resource&&!t.portal&&t.biome!=="hq"){const c=PE(t.biome);c&&(c.position.set(s.x,l,s.z),vi.add(c),xi.set(`mark_${t.q}_${t.r}`,c))}if(t.landmark&&t.landmark!=="none"){const c=NE(t.landmark);c&&(t.landmark==="thicket"&&c.scale.setScalar(1.22),c.position.set(s.x,l,s.z),vi.add(c),xi.set(`land_${t.q}_${t.r}`,c))}XE(n,t,s,l)}Am=n.seed}function XE(n,e,t,i){const r=$u(0,0,Rt*.92),s=new He;let o=0;for(let a=0;a<6;a++){const l=r[a],c=r[(a+1)%6],u=(l.x+c.x)*.5,d=(l.y+c.y)*.5;let f,h=1/0;for(const g of Ct(e)){const _=n.tiles.get(de(g.q,g.r));if(!_)continue;const b=tt(_.q,_.r),M=Math.hypot(b.x-(t.x+u),b.y-(t.z+d));M<h&&(h=M,f=_)}const p=(e.elevation-(f?.elevation??0))*26;if(p<4.5)continue;const x=OE(p),m=Math.atan2(u,d);x.position.set(u,0,d),x.rotation.y=m,s.add(x),o+=1}o&&(s.position.set(t.x,i,t.z),vi.add(s),xi.set(`skirt_${e.q}_${e.r}`,s))}const Jh=new ot(1713203),$E=new ot(2371652);function YE(n){for(const e of n.tiles.values()){const t=de(e.q,e.r),i=Ws.get(t);if(!i)continue;const r=i.material,s=e.visible?0:e.explored?.46:1,o=typeof i.userData.fog=="number"?i.userData.fog:s,a=o+(s-o)*.16;i.userData.fog=a;const l=i.userData.baseColor,c=i.userData.baseEmissive;l&&(r.color.copy(l),e.claimed||r.color.multiplyScalar(.62),r.color.lerp(a>.7?Jh:$E,a)),c&&r.emissive.copy(c).lerp(Jh,a),e.visible?(r.emissiveIntensity=e.claimed?.08:.02,e.biome==="stream"&&(r.emissive.setHex(1732505),r.emissiveIntensity=.18+Math.sin(n.time*2.4+e.q)*.06)):e.explored?r.emissiveIntensity=.03:r.emissiveIntensity=.01+Math.sin(n.time*1.4+e.q*.7+e.r)*.008;const u=p0(e),d=n.mode==="build"&&!!n.buildKind&&ju(n.buildKind)&&n.phase!=="combat"&&e.visible&&Ur(n,n.buildKind,e)===null;for(const f of["res","portal","rock","dune","mark","land","skirt"]){const h=xi.get(`${f}_${e.q}_${e.r}`);if(!h)continue;const p=d&&(f==="mark"||f==="land"||f==="dune");h.visible=u&&(e.visible||f==="rock"||f==="skirt")&&!p,h.traverse(x=>{const m=x;if(!m.isMesh)return;const g=Array.isArray(m.material)?m.material:[m.material];for(const _ of g){const b=_;!b||!("opacity"in b)||(e.visible?(b.userData.fogBaseOpacity===void 0&&(b.userData.fogBaseOpacity=b.opacity),b.transparent=b.userData.fogBaseOpacity<1,b.opacity=b.userData.fogBaseOpacity):(b.userData.fogBaseOpacity===void 0&&(b.userData.fogBaseOpacity=b.opacity),b.transparent=!0,b.opacity=Math.min(b.userData.fogBaseOpacity,.28)))}})}}}function hs(n,e){const t=n.tiles.get(de(e.q,e.r)),i=gr(e.q,e.r,vr(t)),r=Ir.get(e.id)?.getObjectByName("anchor");if(r){const s=new N;return r.getWorldPosition(s),s}return i.y+=e.kind==="pylon"?28:16,i}function Zh(n,e,t,i=14){const r=[];for(let s=0;s<=i;s++){const o=s/i,a=n.clone().lerp(e,o);a.y-=Math.sin(Math.PI*o)*t,r.push(a)}return r}function KE(n){const e=new Set;for(const t of n.structures.values()){e.add(t.id);let i=Ir.get(t.id);const r=`${t.kind}:${t.tier}:${t.branch??"-"}`;(!i||i.userData.key!==r)&&(i&&ar.remove(i),i=Jd(t.kind,t.tier,t.branch),i.userData.key=r,ar.add(i),Ir.set(t.id,i));const s=n.tiles.get(de(t.q,t.r)),o=gr(t.q,t.r,vr(s)),a=Math.max(0,t.dropT??0),l=a>0?Math.sin((1-a/.46)*Math.PI)*10+a*16:0;i.position.set(o.x,o.y+l,o.z);const c=t.flash>.28?1+(t.flash-.28)*.18:1;i.scale.setScalar((a>0?.82+(1-a/.46)*.18:1)*c),i.userData.biome=s?.biome??"plains";const u=lt(t.kind);Hc(i,n.time,.016,{firing:t.firing,recoil:t.recoil,angle:t.angle,unpowered:u.isLoad&&!t.powered}),t.kind==="hq"&&pE(i,Mp(n),n.time),(t.empT??0)>0&&i.traverse(d=>{const f=d;if(!f.isMesh)return;const h=f.material;h&&"emissiveIntensity"in h&&(h.emissiveIntensity=.2+Math.abs(Math.sin(n.time*28))*1.4)})}for(const[t,i]of Ir)e.has(t)||(ar.remove(i),Ir.delete(t))}function JE(n){const e=new Set;for(const t of n.enemies){e.add(t.id);let i=Da.get(t.id);i||(i=DE(t.kind,t.bossId),ar.add(i),Da.set(t.id,i));const r=t.path[Math.min(t.pathIndex,Math.max(0,t.path.length-1))],s=r?n.tiles.get(de(r.q,r.r)):void 0,o=vr(s)*18+2;i.position.set(t.x,o,t.y);const a=Xu(t.x,t.y),l=n.tiles.get(de(a.q,a.r));if(i.visible=wd(l),t.pathIndex<t.path.length){const d=t.path[t.pathIndex],f=tt(d.q,d.r);i.rotation.y=Math.atan2(f.x-t.x,f.y-t.y)}i.traverse(d=>{if(d.isMesh){const f=d.material;f&&"emissiveIntensity"in f&&(f.emissiveIntensity=t.hitFlash>0?1.6:f.emissiveIntensity)}});const c=t.recoil*2.2;i.position.x-=c,(t.kind==="flanker"||t.kind==="leech")&&(i.position.y+=3.2+Math.sin(n.time*6+t.x)*.6);const u=i.getObjectByName("shield");u&&(u.visible=t.shield>.4),Hc(i,n.time,.016,{recoil:t.recoil})}for(const[t,i]of Da)e.has(t)||(ar.remove(i),Da.delete(t))}function ZE(n){const e=new Set,t=Array.isArray(n.drops)?n.drops:[];for(const i of t){e.add(i.id);let r=Na.get(i.id);r||(r=BE(i.size),ar.add(r),Na.set(i.id,r));const s=n.tiles.get(de(i.q,i.r)),o=(s?.elevation??.25)*26,a=Math.min(1,i.age/.42),l=Math.sin(a*Math.PI)*(i.size==="core"?16:12),c=a<1?a:1,u=8.5+Math.sin(n.time*2.6+i.x)*1.1;r.position.set(i.x,o+3.4+l*(1-c*.15)+u*c,i.y),r.visible=!!(s&&(s.visible||s.explored)),Hc(r,n.time+i.age)}for(const[i,r]of Na)e.has(i)||(ar.remove(r),Na.delete(i))}function Rl(n){return n===3?{core:15984895,glow:12616956}:n===2?{core:8057087,glow:2282478}:{core:16760952,glow:16096779}}function QE(n){n.traverse(e=>{const t=e;t.isMesh&&t.geometry.dispose()})}function jE(n){const e=new Set;for(const i of n.wires){e.add(i.id);const r=n.structures.get(i.a),s=n.structures.get(i.b);if(!r||!s)continue;const o=hs(n,r),a=hs(n,s),l=6+o.distanceTo(a)*.04,c=Zh(o,a,l),u=new Ko(c),d=i.tier===3?1.2:i.tier===2?.92:.7,f=n.selectedWireId===i.id,h=new Mi(u,22,f?d*1.55:d,6,!1),p=new Mi(u,22,f?d*5.2:d*2.35,8,!1),x=new Mi(u,18,8.4,8,!1);let m=vo.get(i.id);if(m){const v=m.getObjectByName("core"),S=m.getObjectByName("halo");let D=m.getObjectByName("hit");v.geometry.dispose(),S.geometry.dispose(),v.geometry=h,S.geometry=p,D?(D.geometry.dispose(),D.geometry=x):(D=new _t(x,new fn({transparent:!0,opacity:0,depthWrite:!1})),D.name="hit",m.add(D)),D.userData.wireId=i.id}else{m=new He;const v=Rl(i.tier),S=new _t(h,new qn({color:v.core,emissive:v.glow,emissiveIntensity:.2,metalness:.55,roughness:.42}));S.name="core";const D=new _t(p,new fn({color:v.glow,transparent:!0,opacity:0,blending:Fr,depthWrite:!1}));D.name="halo";const L=new _t(x,new fn({transparent:!0,opacity:0,depthWrite:!1}));L.name="hit",L.userData.wireId=i.id,m.add(S,D,L),gs.add(m),vo.set(i.id,m)}const g=m.getObjectByName("core"),_=m.getObjectByName("halo"),b=g.material,M=_.material,A=Rl(i.tier),R=i.flowW>.4||i.load>.01||r.powered||s.powered;if(i.overloaded||i.load>1){const v=.55+Math.sin(n.time*16)*.45;b.color.setHex(16739194),b.emissive.setHex(16724821),b.emissiveIntensity=.7+v,b.metalness=.35,b.roughness=.28,M.color.setHex(16724821),M.opacity=.28+v*.22,_.visible=!0}else if(!R)b.color.setHex(i.tier===3?7037568:i.tier===2?3822944:6965810),b.emissive.setHex(0),b.emissiveIntensity=0,b.metalness=.35,b.roughness=.72,M.opacity=0,_.visible=!1;else{const v=Math.min(1.2,i.load),S=i.load>.82?Math.sin(n.time*(10+v*8))*.25:0;b.color.setHex(A.core),b.emissive.setHex(i.load>.82?16765056:A.glow),b.emissiveIntensity=.85+v*.9+S,b.metalness=.45,b.roughness=.22,M.color.setHex(i.load>.82?16761165:A.glow),M.opacity=.16+v*.28+Math.max(0,S)*.2,_.visible=!0}if(n.selectedWireId===i.id){const v=.55+Math.sin(n.time*8.4)*.18;b.emissive.setHex(16639626),b.emissiveIntensity=Math.max(b.emissiveIntensity,1.55),M.color.setHex(16639626),M.opacity=v,_.visible=!0}}for(const[i,r]of vo)e.has(i)||(gs.remove(r),QE(r),vo.delete(i));const t=new Set;for(const i of n.pipes){t.add(i.id);const r=n.structures.get(i.a),s=n.structures.get(i.b);if(!r||!s)continue;const o=hs(n,r),a=hs(n,s);o.y-=4,a.y-=4;const l=new Ko(Zh(o,a,4+o.distanceTo(a)*.03)),c=n.selectedPipeId===i.id,u=new Mi(l,14,c?1.35:.9,5,!1),d=new Mi(l,12,7.6,6,!1);let f=xo.get(i.id);if(f){f.geometry.dispose(),f.geometry=u;let p=f.getObjectByName("hit");p?(p.geometry.dispose(),p.geometry=d):(p=new _t(d,new fn({transparent:!0,opacity:0,depthWrite:!1})),p.name="hit",f.add(p)),p.userData.pipeId=i.id}else{f=new _t(u,new qn({color:12886122,metalness:.45,roughness:.4}));const p=new _t(d,new fn({transparent:!0,opacity:0,depthWrite:!1}));p.name="hit",p.userData.pipeId=i.id,f.add(p),gs.add(f),xo.set(i.id,f)}const h=f.material;c?(h.color.setHex(16639626),h.emissive.setHex(16498468),h.emissiveIntensity=.85+Math.sin(n.time*8)*.2):(h.color.setHex(12886122),h.emissive.setHex(0),h.emissiveIntensity=0)}for(const[i,r]of xo)t.has(i)||(gs.remove(r),r.geometry.dispose(),xo.delete(i));for(;Ua.length<n.pulses.length;){const i=UE();gs.add(i),Ua.push(i)}for(let i=0;i<Ua.length;i++){const r=Ua[i],s=n.pulses[i];if(!s){r.visible=!1;continue}const o=n.wires.find(b=>b.id===s.wireId),a=o?n.structures.get(o.a):void 0,l=o?n.structures.get(o.b):void 0;if(!o||!a||!l){r.visible=!1;continue}const c=hs(n,a),u=hs(n,l),d=(s.t%1+1)%1,f=c.clone().lerp(u,d);f.y-=Math.sin(Math.PI*d)*(6+c.distanceTo(u)*.04),r.visible=!0,r.position.copy(f);const h=Rl(o.tier),p=r.material;o.overloaded||o.load>1?p.color.setHex(16739194):p.color.setHex(h.core);const x=.9+Math.min(1.1,o.load)*.55;r.scale.set(.85*x,.85*x,1.85*x);const m=d+(s.speed>=0?.04:-.04),g=Math.max(0,Math.min(1,m)),_=c.clone().lerp(u,g);_.y-=Math.sin(Math.PI*g)*(6+c.distanceTo(u)*.04),r.lookAt(_)}}function eT(n){Ni.clear();for(const e of n.structures.values()){if(!e.firing)continue;const i=Ir.get(e.id)?.getObjectByName("muzzle");if(!i)continue;const r=new u2(16773570,2.6,30),s=new N;i.getWorldPosition(s),r.position.copy(s),Ni.add(r)}for(const e of n.projectiles){const t=new ot(e.color);if(e.kind==="rail"||e.kind==="arc"||e.kind==="prism"){const i=new mn().setFromPoints([new N(e.x,16,e.y),new N(e.tx,14,e.ty)]),r=new Hd(i,new Uc({color:t,transparent:!0,opacity:.9}));if(Ni.add(r),e.kind==="prism"&&(e.arc??0)>.4){const s=new _t(new Xr(.35+e.arc*.55,.35+e.arc*.55,Math.max(1,Math.hypot(e.tx-e.x,e.ty-e.y)),6),new fn({color:t,transparent:!0,opacity:.28+Math.min(.4,e.arc*.2)}));s.position.set((e.x+e.tx)/2,15,(e.y+e.ty)/2),s.lookAt(e.tx,14,e.ty),s.rotateX(Math.PI/2),Ni.add(s)}}else{const i=new _t(new Jo(e.kind==="mortar"||e.kind==="napalm"?2.4:1.5,8,8),new qn({color:t,emissive:t,emissiveIntensity:1.2})),r=e.kind==="mortar"?16+Math.sin(Math.min(1,e.life)*Math.PI)*(18+e.arc*10):14;i.position.set(e.x,r,e.y),Ni.add(i)}}for(const e of n.particles){const t=new _t(e.kind==="ring"?new hr(e.size*.6,e.size,16):new Jo(Math.max(.6,e.size*.35),6,6),new fn({color:e.color,transparent:!0,opacity:Math.max(0,e.life/e.maxLife),side:jt}));t.position.set(e.x,12+(e.z??0),e.y),e.kind==="ring"&&(t.rotation.x=-Math.PI/2),Ni.add(t)}for(const e of n.packets){const t=new _t(new Fc(e.refined?2.8:2.1),new qn({color:e.kind==="crystal"?14132991:e.kind==="rare"?8257490:14673906,emissive:e.refined?16096779:e.kind==="crystal"?11037695:8965358,emissiveIntensity:e.refined?1.15:.8}));t.position.set(e.x,18,e.y),Ni.add(t)}if(n.selectedHex){const e=n.tiles.get(de(n.selectedHex.q,n.selectedHex.r)),t=gr(n.selectedHex.q,n.selectedHex.r,vr(e)),i=n.selectedStructureId?n.structures.get(n.selectedStructureId):void 0,r=i?Em(i.tier,i.branch):16055295,s=new _t(new hr(Rt*.72,Rt*.86,6),new fn({color:r,side:jt}));s.rotation.x=-Math.PI/2,s.rotation.z=Math.PI/6,s.position.set(t.x,t.y+1.2,t.z),Ni.add(s)}}function Fa(n,e,t,i=1.6,r=Rt*.96){const s=tt(n.q,n.r),o=n.elevation*26+i,a=$u(s.x,s.y,r).map(u=>new N(u.x,o,u.y)),l=new mn().setFromPoints(a);return new zM(l,new Uc({color:e,transparent:!0,opacity:t,depthWrite:!1}))}function tT(n){const e=[];for(const i of n.tiles.values()){if(!i.claimed)continue;const r=tt(i.q,i.r),s=i.elevation*26+1.8,o=$u(r.x,r.y,Rt*.98),a=Ct(i);for(let l=0;l<6;l++){const c=a[l];if(n.tiles.get(de(c.q,c.r))?.claimed)continue;const d=tt(c.q,c.r);let f=0,h=1/0;for(let m=0;m<6;m++){const g=(o[m].x+o[(m+1)%6].x)/2,_=(o[m].y+o[(m+1)%6].y)/2,b=Math.hypot(g-d.x,_-d.y);b<h&&(h=b,f=m)}const p=o[f],x=o[(f+1)%6];e.push(p.x,s,p.y,x.x,s,x.y)}}const t=new mn;return t.setAttribute("position",new mt(e,3)),new BM(t,new Uc({color:6222079,transparent:!0,opacity:.95}))}function nT(n){const e=n.selectedStructureId;if(!e)return;const t=n.structures.get(e);if(!t)return;const i=n.tiles.get(de(t.q,t.r)),r=gr(t.q,t.r,vr(i)),s=lt(t.kind);if(bc(t)||t.kind==="capacitor"){const o=Math.max(.02,Math.min(1,t.powerFill??0)),a=o>=.98,l=a?.92:.55+Math.sin(n.time*9)*.22,c=a?16498468:2282478,u=new _t(new hr(Rt*.58,Rt*.74,40,1,-Math.PI/2,Math.PI*2*o),new fn({color:c,transparent:!0,opacity:l,side:jt,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(r.x,r.y+1.6,r.z),_n.add(u)}if(s.isTurret&&(t.specialCharge??0)>.02){const o=(t.specialCharge??0)>=.995,a=.35+Math.sin(n.time*(o?8.5:4.2))*(o?.28:.12),l=new _t(new hr(Rt*.78,Rt*(o?1.02:.9),36),new fn({color:o?16639626:16096779,transparent:!0,opacity:a,side:jt,depthWrite:!1,blending:Fr}));l.rotation.x=-Math.PI/2,l.position.set(r.x,r.y+1.9,r.z),_n.add(l)}}function iT(n,e){n.traverse(i=>{const r=i;r.isMesh&&(r.material=new fn({color:8057087,transparent:!0,opacity:.78,depthWrite:!1}),r.castShadow=!1,r.renderOrder=4)}),n.scale.setScalar(1.18)}function rT(){for(const n of[..._n.children]){if(n===gi){_n.remove(n);continue}n.traverse(e=>{const t=e;(t.isMesh||e.isLine||e.isLineSegments)&&t.geometry?.dispose()}),_n.remove(n)}}function sT(n){rT(),_n.add(tT(n)),nT(n);const e=.45+Math.sin(n.time*4.2)*.35;if(n.phase!=="combat")for(const r of n.tiles.values())!ql(n,r)||!wd(r)||_n.add(Fa(r,16765802,.35+e*.55,2.1,Rt*.9));if((n.mode==="wire"||n.mode==="pipe")&&n.phase!=="combat"){const r=n.mode==="wire"?n.wireFromId:n.pipeFromId;for(const s of n.structures.values()){if(n.mode==="pipe"&&!ic(s.kind))continue;const o=n.tiles.get(de(s.q,s.r));if(!o?.visible)continue;let a=!0;if(r&&(a=n.mode==="wire"?ad(n,r,s.id)===null:Lc(n,r,s.id)===null,s.id===r&&(a=!0)),!a)continue;const l=s.id===r?16639626:n.mode==="pipe"?16758784:61695;_n.add(Fa(o,l,.95,2.3,Rt*.92))}}if(n.mode==="build"&&n.buildKind&&n.phase!=="combat"){const r=ju(n.buildKind);for(const s of n.tiles.values()){if(!s.visible||Ur(n,n.buildKind,s)!==null)continue;const o=.72+Math.sin(n.time*5.2+s.q)*.18,a=r?jo(n,n.buildKind,s):.5,l=r?_v(a):8057087;_n.add(Fa(s,l,.98,2.4,Rt*.94));const c=gr(s.q,s.r,vr(s)),u=r?4.2:2.6,d=new _t(new hr(Rt*.74,Rt*.96,6),new fn({color:l,transparent:!0,opacity:o,depthWrite:!1,side:jt}));d.rotation.x=-Math.PI/2,d.rotation.z=Math.PI/6,d.position.set(c.x,c.y+u,c.z),_n.add(d);const f=new _t(new Wd(Rt*.72,6),new fn({color:l,transparent:!0,opacity:r?.42+a*.28:.28+o*.12,depthWrite:!1,side:jt}));f.rotation.x=-Math.PI/2,f.rotation.z=Math.PI/6,f.position.set(c.x,c.y+u-.25,c.z),_n.add(f)}}oT(n);const i=n.pendingBuildHex;if(n.mode==="build"&&n.buildKind&&i&&n.phase!=="combat"){const r=n.tiles.get(de(i.q,i.r)),s=r&&r.visible&&Ur(n,n.buildKind,i)===null;if(r&&s){_n.add(Fa(r,16639626,.98,2.4,Rt*.96));const o=`${n.buildKind}`;(!gi||Al!==o)&&(gi&&_n.remove(gi),gi=Jd(n.buildKind,0,null),Al=o,iT(gi));const a=gr(r.q,r.r,vr(r));gi.position.set(a.x,a.y+2.4+Math.sin(n.time*2.4)*.8,a.z),_n.add(gi);const l=new _t(new Xr(1.1,3.4,22,10,1,!0),new fn({color:8057087,transparent:!0,opacity:.28,blending:Fr,depthWrite:!1,side:jt}));l.position.set(a.x,a.y+14,a.z),_n.add(l);const c=lt(n.buildKind),u=c.isTurret?c.attackRange:c.wireRange;if(u>0){const d=new _t(new hr(u*Rt*1.55,u*Rt*1.68,48),new fn({color:6222079,transparent:!0,opacity:.45,side:jt,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.set(a.x,a.y+1.4,a.z),_n.add(d)}}}else gi&&(gi=null,Al="")}function oT(n){const e=ed(n.seed),t=En[e],i=tt(0,0),r=tt(t.q,t.r),s=r.x-i.x,o=r.y-i.y,a=Math.hypot(s,o)||1,l=s/a,c=o/a,u=n.buildKind==="windTurbine"&&n.mode==="build";for(const d of n.tiles.values()){if(!d.visible&&!d.explored)continue;const f=kl(n,d);if(!f&&!(u&&jo(n,"windTurbine",d)>=.82))continue;const h=gr(d.q,d.r,vr(d));for(let p=0;p<(f?4:3);p++){const x=(n.time*(f?22:14)+p*6+d.q*3)%26-13,m=new _t(new qr(f?11:7.2,f?.42:.28,f?.42:.28),new fn({color:15792639,transparent:!0,opacity:f?.82:.48,depthWrite:!1,blending:Fr}));m.position.set(h.x+l*x,h.y+8.4+p*1.35,h.z+c*x),m.rotation.y=Math.atan2(-c,l),_n.add(m)}}}function aT(n,e,t,i){if(!Ft)return;Number.isFinite(e.zoomTarget)||(e.zoomTarget=e.zoom),e.zoom+=(e.zoomTarget-e.zoom)*.18,fs=Math.max(fs*.86,n.shake);const r=fs?(Math.random()-.5)*fs*1.8:0,s=fs?(Math.random()-.5)*fs*1.2:0,o=720/Math.max(Rs,e.zoom),a=e.tilt;Ft.camera.position.set(e.x+r,90+o*Math.sin(a),e.y+o*Math.cos(a)+s),Ft.camera.lookAt(e.x,8,e.y),Ft.camera.aspect=t/Math.max(1,i),Ft.camera.updateProjectionMatrix()}function cT(n,e,t){const i=VE(n),r=[...e.tiles.values()].map(s=>s.landmark).join("");(e.seed!==Am||Ws.size!==e.tiles.size||r!==Kh)&&(qE(e),Kh=r),YE(e);for(const s of xi.values())s.visible&&Hc(s,e.time);KE(e),JE(e),ZE(e),jE(e),eT(e),sT(e),aT(e,t,n.clientWidth,n.clientHeight),i.renderer.render(i.scene,i.camera)}function Zd(n,e,t,i){if(!Ft)return null;const r=new N(e,t,i);r.project(Ft.camera);const s=n.clientWidth,o=n.clientHeight;return{x:(r.x*.5+.5)*s,y:(-r.y*.5+.5)*o,visible:r.z<1&&r.x>=-1.2&&r.x<=1.2&&r.y>=-1.2&&r.y<=1.2}}function lT(n,e,t){const i=[],r=e.pendingBuildHex;if(e.mode==="build"&&e.buildKind&&r&&e.phase!=="combat"){const s=e.tiles.get(de(r.q,r.r));if(s&&wd(s)&&Ur(e,e.buildKind,r)===null){const o=lt(e.buildKind),a=Ur(e,e.buildKind,r),l=tt(s.q,s.r),c=Zd(n,l.x,s.elevation*26+22,l.y);if(c?.visible){const u=`${o.costIron} Fe${o.costCrystal?` · ${o.costCrystal} ◆`:""}`;i.push({id:"build",x:c.x,y:c.y,kind:"build",label:a==="Hex is unclaimed"?"Unclaimed":`${o.short} · ${u}`,sub:"",ok:a===null,icon:e.buildKind})}}}return i}function Rm(n,e,t){if(!Ft)return null;const i=n.getBoundingClientRect();Zn.x=(e-i.left)/i.width*2-1,Zn.y=-((t-i.top)/i.height)*2+1,Vi.setFromCamera(Zn,Ft.camera);const r=[];for(const l of xo.values()){const c=l.getObjectByName("hit");c&&r.push(c)}const s=Vi.intersectObjects(r,!1),o=s[0]?.object.userData.pipeId;if(!o)return null;const a=s[0].point;return{pipeId:o,end:a.x+a.z>=0?"b":"a",dist:s[0].distance}}function Cm(n,e,t){if(!Ft)return null;const i=n.getBoundingClientRect();Zn.x=(e-i.left)/i.width*2-1,Zn.y=-((t-i.top)/i.height)*2+1,Vi.setFromCamera(Zn,Ft.camera);const r=[];for(const l of vo.values()){const c=l.getObjectByName("hit");c&&r.push(c)}const s=Vi.intersectObjects(r,!1),o=s[0]?.object.userData.wireId;if(!o)return null;const a=s[0].point;return{wireId:o,end:a.x+a.z>=0?"b":"a",dist:s[0].distance}}function Do(n,e,t,i){if(!Ft)return null;const r=n.getBoundingClientRect();Zn.x=(e-r.left)/r.width*2-1,Zn.y=-((t-r.top)/r.height)*2+1,Vi.setFromCamera(Zn,Ft.camera);const s=Vi.intersectObjects([...Ws.values()],!1);if(s[0]?.object.userData.hex)return s[0].object.userData.hex;const o=new N;if(Vi.ray.intersectPlane(Tm,o)){let a=null,l=Rt*1.2;for(const c of Ws.values()){const u=Math.hypot(c.position.x-o.x,c.position.z-o.z);u<l&&(l=u,a=c.userData.hex)}return a}return null}function uT(n){const e=Ir.get(n);if(!e)return null;const t=[],i=[];return e.traverse(r=>{r.name&&(i.push(r.name),(r.name==="barrel"||r.name.startsWith("barrel"))&&t.push(r.name))}),{key:String(e.userData.key??""),barrels:t,nodes:i}}function Im(n,e,t){if(!Ft)return null;const i=n.getBoundingClientRect();Zn.x=(e-i.left)/i.width*2-1,Zn.y=-((t-i.top)/i.height)*2+1,Vi.setFromCamera(Zn,Ft.camera);const r=new N;return Vi.ray.intersectPlane(Tm,r)?{x:r.x,y:r.z}:null}function dT(n){return{cam:n,pointers:new Map,panLast:null,pinchDist:0,pinchZoom:n.zoom,downAt:0,downPos:null,moved:!1,hold:!1,holdTimer:0,holdBlocked:!1,infoFired:!1,dragKind:"none",dragId:null,dragEnd:"a",dragWorld:null}}function ku(n,e,t,i){return Im(t,n,e)??{x:0,y:0}}function fT(n,e,t,i){const r={passive:!1},s=a=>({x:a.clientX,y:a.clientY});n.addEventListener("pointerdown",a=>{if(a.preventDefault(),n.setPointerCapture(a.pointerId),i.onFirstTouch(),t.pointers.set(a.pointerId,s(a)),t.pointers.size===1)t.downAt=performance.now(),t.downPos=s(a),t.moved=!1,t.hold=!1,t.holdBlocked=!1,t.infoFired=!1,t.holdTimer=0,t.panLast=s(a),t.dragKind="none",t.dragId=null,t.dragWorld=null;else if(t.pointers.size===2){const l=[...t.pointers.values()];t.pinchDist=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y),t.pinchZoom=t.cam.zoom,t.cam.zoomTarget=t.cam.zoom,t.panLast=null}},r),n.addEventListener("pointermove",a=>{if(!t.pointers.has(a.pointerId))return;if(a.preventDefault(),t.pointers.set(a.pointerId,s(a)),t.pointers.size===2){const c=[...t.pointers.values()],u=Math.hypot(c[0].x-c[1].x,c[0].y-c[1].y);if(t.pinchDist>8&&u>8){const d=Qh(t.cam.zoom*(u/t.pinchDist),Rs,ko);t.cam.zoom=d,t.cam.zoomTarget=d,t.pinchDist=u}t.moved=!0;return}const l=s(a);if(t.downPos&&Math.hypot(l.x-t.downPos.x,l.y-t.downPos.y)>10&&(t.holdBlocked=!0),t.downPos&&Math.hypot(l.x-t.downPos.x,l.y-t.downPos.y)>16&&(t.moved=!0),i.onHoverHex?.(Do(n,l.x,l.y,t.cam)),t.hold&&t.dragKind!=="none"&&t.dragId){t.dragWorld=ku(l.x,l.y,n,t.cam);return}if(t.moved&&t.panLast&&t.dragKind==="none"){const c=l.x-t.panLast.x,u=l.y-t.panLast.y;t.cam.x-=c/t.cam.zoom,t.cam.y-=u/t.cam.zoom,t.panLast=l}else t.panLast=l},r);const o=a=>{if(!t.pointers.has(a.pointerId))return;a.preventDefault();const l=s(a);if(t.pointers.delete(a.pointerId),t.pointers.size<2&&(t.pinchDist=0),t.pointers.size===0){const c=e();if(t.dragKind!=="none"&&t.dragId){const u=Do(n,l.x,l.y,t.cam),f=(u?c.tiles.get(`${u.q},${u.r}`):void 0)?.structureId??null;t.dragKind==="wire"?i.onRerouteWire(t.dragId,t.dragEnd,f):i.onReroutePipe(t.dragId,t.dragEnd,f)}else if(!t.moved&&!t.hold&&t.downPos){const u=Do(n,l.x,l.y,t.cam),d=Cm(n,l.x,l.y),f=Rm(n,l.x,l.y);u?i.onTapHex(u,ku(l.x,l.y,n,t.cam),d,f):i.onTapEmpty?.()}t.panLast=null,t.downPos=null,t.hold=!1,t.holdBlocked=!1,t.infoFired=!1,t.dragKind="none",t.dragId=null,t.dragWorld=null}};n.addEventListener("pointerup",o,r),n.addEventListener("pointercancel",o,r),n.addEventListener("contextmenu",a=>a.preventDefault()),n.addEventListener("touchstart",a=>a.preventDefault(),r),n.addEventListener("touchmove",a=>a.preventDefault(),r),n.addEventListener("wheel",a=>{a.preventDefault();const l=a.deltaY>0?.92:1.08;t.cam.zoomTarget=Qh((t.cam.zoomTarget||t.cam.zoom)*l,Rs,ko)},r)}function hT(n,e,t,i,r){if(!n.downPos||n.moved||n.holdBlocked||n.pointers.size!==1||n.hold)return;n.holdTimer+=i;const s=performance.now()-n.downAt,o=Do(e,n.downPos.x,n.downPos.y,n.cam),a=o?t.tiles.get(`${o.q},${o.r}`):void 0;if(a?.structureId){if(s<400||n.infoFired)return;n.hold=!0,n.infoFired=!0,r?.(a.structureId);return}if(s<280)return;n.hold=!0;const l=ku(n.downPos.x,n.downPos.y,e,n.cam);if(t.phase!=="combat"){if(t.mode==="wire"||t.mode==="inspect"){const c=zl(t,l.x,l.y,22/n.cam.zoom);if(c){n.dragKind="wire",n.dragId=c.wireId,n.dragEnd=c.end,n.dragWorld=l;return}}if(t.mode==="pipe"||t.mode==="inspect"){const c=x0(t,l.x,l.y,16/n.cam.zoom);c&&(n.dragKind="pipe",n.dragId=c.pipeId,n.dragEnd=c.end,n.dragWorld=l)}}}function Qh(n,e,t){return Math.max(e,Math.min(t,n))}const pT={pulse:"Bullet Storm — a rapid overdrive burst that shreds nearby enemies.",tesla:"EMP Chain Nova — arcs every enemy in range, slows them, and dumps a heavy shock.",railgun:"Orbital Hyper-Beam — a piercing lance that cuts a line through the wave.",mortar:"Cluster Barrage — three splash shells drop on the densest packs.",prism:"Solar Flare — the beam forks and burns up to three targets.",cryo:"Flash Freeze Pulse — freezes every enemy in range for 2 seconds."},mT={damage:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="7.2"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/><path d="M12 2.6v3.2M12 18.2v3.2M2.6 12h3.2M18.2 12h3.2"/><path d="M16.8 7.2 19.4 4.6M4.6 19.4l2.6-2.6"/></svg>',range:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="M12 3.8v2.2M20.2 12h-2.2"/></svg>',rate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.2 2.8 6.4 13.1h5.1L10.6 21.2l7.2-11.2h-5.2z"/><path d="M4.2 8.4h3.1M3.4 12h2.6M4.2 15.6h3.1"/></svg>',power:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.4 2.6 6.8 13h4.6L10.2 21.4 17.4 10.6h-4.8z"/><path d="M4.4 18.6c1.6-2.4 3.2.8 4.8-1.4"/></svg>',util:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.4 2.6 6.8 13h4.6L10.2 21.4 17.4 10.6h-4.8z"/><path d="M18.6 16.4a4.2 4.2 0 1 1-1.4-3.1"/><path d="M18.8 12.2v3.2h-3.1"/></svg>',cost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.2 19.2 7.4v9.2L12 20.8 4.8 16.6V7.4z"/><path d="M12 8.1 15.4 12 12 15.9 8.6 12z"/></svg>',special:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.1 14.2 8.6 20.2 9.1 15.7 13l1.5 5.8L12 16.1 6.8 18.8 8.3 13 3.8 9.1 9.8 8.6z"/><path d="M18.8 3.4v2.4M20 4.6h-2.4"/></svg>'};function Pm(n){return mT[n]}function Wc(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function gT(n){return n==="crystal"?{value:"0.55/s",name:"crystal"}:n==="rare"?{value:"0.35/s",name:"rare cores"}:{value:"1.6/s",name:"iron"}}const vT="Damage is the hit value of each shot. DPS is that damage times shots per second. Power saturation scales both: a starved turret fires slower and hits softer, while a 100% juiced gun deals its full listed damage.",xT="Range is the firing or coverage radius in hexes. Each upgrade tier adds about 8% reach, and some Tier 3 paths stretch it further. Terrain does not block shots, but fog hides targets until the hex is revealed.",_T="Fire rate is shots per second, the inverse of the cycle interval. Power ratio scales the cooldown, so an underpowered turret cycles slower than its listed rate.",Qd="Watts flow from generators through wires to every connected load. Underpowered machines receive a reduced power ratio and run weak. At 100% juiced the machine is fully supplied, turrets fire at full rate, and Overcharge can arm.",MT="Utilization is the share of this generator's Watt output currently drawn by connected loads. Near 100% the grid is tight. Crossing 100%, or a brownout, throttles every load on the network.",yT="Build cost is the iron, crystal, and rare spent to place or upgrade. Extractor yield is ore per second once the mine is powered and piped home. Salvage is the refund when you sell.";function Lm(n){const e=n?yc[n]:void 0,t=n?pT[n]:void 0;return`Staying at 100% power charges the turret's Overcharge Special over about 4.4 seconds. At full charge, tap Overdrive or wait a moment for it to fire.${e&&t?` This turret's special is ${e}: ${t}`:""} Dropping below full juice drains the charge.`}function Dm(n,e){return e==="waterMill"?n?.landmark==="rapids"?"This mill sits in fast whitewater, so the wheel turns harder than on a calm reach.":"Water Mills draw power from river current, drop, and how tightly the channel is pinched.":e==="windTurbine"?n?.biome==="highland"?"This turbine stands on an exposed crest where airflow stays strong.":"Wind Turbines follow exposure, ridge height, sheltered lee, and channeled passes.":e==="solarArray"?n?.biome==="desert"||n?.landmark==="saltflat"?"This array sits under open glare with little shade on the panels.":"Solar Arrays follow open sky, salt glare, cliff shade, and canopy cover.":e==="fusion"?n?.landmark==="geothermal"?"This reactor sits on a steam fissure and draws heat straight from the ground.":"Fusion Reactors follow ground heat, cooling water, and nearby crystal veins.":"Generator output follows the geography of the hex it occupies."}function Nm(n,e){const t=e>0?n/e:n;return{kind:"damage",label:"Damage",value:`${n.toFixed(0)} · ${t.toFixed(0)} DPS`,title:"Damage / DPS",body:vT}}function cr(n,e="Range"){return{kind:"range",label:e,value:`${n.toFixed(1)} hx`,title:"Range",body:xT}}function Um(n){return{kind:"rate",label:"Fire Rate",value:`${(n>0?1/n:0).toFixed(1)}/s`,title:"Fire Rate / Speed",body:_T}}function ln(n,e="Power"){return{kind:"power",label:e,value:n,title:"Power",body:Qd}}function ST(n,e,t,i){return{kind:"util",label:"Utilization",value:i?`${Math.round(n)}% HOT`:`${Math.round(n)}%`,title:"Utilization %",body:`${MT} This generator is drawing ${Math.round(e)} W of ${Math.round(t)} W.`}}function xr(n,e="Cost"){return{kind:"cost",label:e,value:n,title:e==="Yield"?"Yield":e==="Salvage"?"Salvage":"Cost / Yield / Salvage",body:yT}}function _r(n,e,t){return{kind:"special",label:e,value:n,title:e,body:t}}function bT(n){const e=lt(n),t=[xr(Wc(e.costIron,e.costCrystal))];return e.isGenerator?(t.push(ln(`+${dn(e.genW)}`,"Output")),t.push(_r("Geo","Terrain",Dm(void 0,n)))):n==="capacitor"?(t.push(ln(`${qu} J`,"Capacity")),t.push(ln("0 W","Draw"))):n==="extractor"?(t.push(ln(dn(e.drawW),"Draw")),t.push(xr("1.6/s Fe","Yield")),t.push(cr(Is,"Pipe"))):n==="pylon"?(t.push(ln(dn(e.drawW),"Draw")),t.push(cr(e.wireRange,"Wire"))):e.isTurret?(t.push(Nm(e.damage,e.fireInterval)),t.push(cr(e.attackRange)),t.push(Um(e.fireInterval)),t.push(ln(`${e.drawW}–${e.drawW+e.fireDrawW} W`,"Draw")),t.push(_r(yc[n]??"Overcharge","Special",Lm(n)))):t.push(ln(dn(e.drawW),"Draw")),t}function wT(n){const e=An[n];return[xr(e.costIron||e.costCrystal?`${Wc(e.costIron,e.costCrystal)} / link`:"Free / link"),ln(`${e.capacityW} W`,"Capacity"),cr(e.range,"Range"),_r(e.lossPerHex>0?`${(e.lossPerHex*100).toFixed(1)}%/hx`:"None","Line Loss",Qd)]}function ET(){return[xr("Free / link"),cr(Is,"Pipe"),_r("Ore flow","Yield","Resource Pipes carry mined iron, crystal, and rare cores from Extractors to HQ. Relay Pylons stretch a pipe hop to 3.4 hexes. Without a pipe path, the mine cannot deliver."),ln("No Watts","Power")]}function Fm(n,e){const t=lt(e.kind),i=n.tiles.get(de(e.q,e.r)),r=[];if(t.isTurret&&(r.push(Nm(Dp(e,n),t.fireInterval)),r.push(cr(Lp(e,n))),r.push(Um(t.fireInterval))),t.isGenerator&&i){r.push(ln(`+${dn(ea(e,i,n))}`,"Output"));const s=ud(n,e,i);r.push(ST(s.pct,s.drawnW,s.maxW,s.overload)),r.push(_r("Live","Terrain",Dm(i,e.kind)))}else if(e.kind==="capacitor")r.push(ln(`${Math.round(e.storedJ)} / ${_c(e)} J`,"Capacity")),Rp(e)>0&&r.push(ln(dn(Ds(e)),"Draw"));else if(bc(e)){const s=Sc(e),o=ld(e),a=Math.round(Math.max(0,Math.min(1,e.powerFill??0))*100);if(r.push(ln(`${Math.round(o)}/${Math.round(s)} W`,a>=100?"Juiced":"Power")),lt(e.kind).isTurret){const l=$t(e);r.push(ln(`${l.drawW}–${l.drawW+l.fireDrawW} W`,"Draw"))}}else r.push(ln(dn(Ds(e)),"Draw"));if(e.kind==="extractor"&&i){const s=gT(i.resource),o=v0(n,e.id);r.push(xr(o?s.value:"No pipe","Yield"))}if(t.isTurret){const s=Math.round(Math.max(0,Math.min(1,e.specialCharge??0))*100);r.push(_r(`${s}%`,"Special",Lm(e.kind)))}if(e.kind!=="hq"){const s=id(e);r.push(xr(Wc(s.iron,s.crystal),"Salvage"))}return r}function TT(n){if((n.selectedPipeId?n.pipes.find(s=>s.id===n.selectedPipeId):void 0)&&!n.selectedHex)return[_r("Linked","Yield","This Resource Pipe is carrying ore toward HQ. Delete it to snip the route; extractors stop delivering if no path remains."),cr(Is,"Pipe"),xr("Free","Cost"),ln("No Watts","Power")];const t=n.selectedWireId?n.wires.find(s=>s.id===n.selectedWireId):void 0;if(t&&!n.selectedHex){const s=An[t.tier];return[ln(`${Math.round(t.flowW)} / ${t.capacityW} W`,"Flow"),cr(s.range,"Range"),xr(s.costIron||s.costCrystal?Wc(s.costIron,s.costCrystal):"Free","Cost"),_r(t.overloaded?"Overload":"Stable","Special",t.overloaded?"This wire is overloaded. Flow above capacity heats the line and can brown out the loads behind it.":Qd)]}const i=n.selectedStructureId,r=i?n.structures.get(i):void 0;if(r?.kind==="hq"){const s=n.tiles.get(de(r.q,r.r)),o=s?ea(r,s,n)+(n.relicBonusW||0):0;return[ln(`+${dn(Math.max(1,Math.round(o)))}`,"Base Output"),ln(`${Math.round(n.grid.demandW)} W`,"Grid Load")]}return r?Fm(n,r):[]}const AT={hq:"core",waterMill:"generators",windTurbine:"generators",solarArray:"generators",fusion:"generators",pylon:"utility",capacitor:"utility",extractor:"extractor",pulse:"turrets",tesla:"turrets",railgun:"turrets",mortar:"turrets",cryo:"turrets",prism:"turrets"},RT={generators:"Generators",utility:"Utility",extractor:"Extractor",turrets:"Turrets",core:"Command",wire:"Wire",enemy:"Enemy Intel"},CT={pulse:"Fast twin-barrel autocannon. High fire rate, short reach.",tesla:"Chain lightning that jumps between nearby enemies.",railgun:"Long-range hyper-lance. Slow, heavy single shots.",mortar:"Arcing splash shells that punish clustered packs.",cryo:"Chill field with modest damage and a strong slow.",prism:"Ramping beam that cooks armor the longer it holds."},jh={hq:"Anchors the grid. Surplus Watts during waves charge the next Base Tier.",waterMill:"Must sit on a river hex. Output follows current, drop, and channel width.",windTurbine:"Output follows exposure, ridge height, and channeled airflow.",solarArray:"Output follows open sky, glare, and cliff shade.",fusion:"Output follows heat, cooling water, and nearby crystal veins.",pylon:"Extends wire and pipe range. Draws 5 W to stay live.",capacitor:"Stores surplus joules to ride out a brownout.",extractor:"Must sit on an iron, crystal, or rare resource node. Draws 40 W."},IT={1:"Short local links between nearby nodes. Free copper, 600 W cap — fine for early guns, tight for railguns.",2:"Heavy trunk lines. Longer reach, 1800 W, and lower line loss for mid-game clusters.",3:"Ultra-high-wattage backbone. 5200 W, longest range, and zero line loss for late-wave grids."};function mc(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function PT(n){const e=lt(n);return e.isGenerator?`Generates ${dn(e.genW)}`:n==="capacitor"?"Stores 1800 J · no idle draw":e.isTurret?`Draws ${dn(e.drawW)} idle · ${dn(e.drawW+e.fireDrawW)} firing`:`Draws ${dn(e.drawW)}`}function LT(n){return n.tier>=2?n.branch==="b"?{label:"T3B",cls:"is-t3b"}:{label:"T3A",cls:"is-t3a"}:n.tier>=1?{label:"T2",cls:"is-t2"}:{label:"T1",cls:"is-t1"}}function DT(n,e){if(n.kind==="hq"){if(!e)return"HQ upgrades only by charging surplus Watts during waves.";const s=Qo(e.hqTier),o=s===null?`Core Charge ${Ss(e.hqChargeKJ)} kJ · MAX`:`Core Charge ${Ss(e.hqChargeKJ)} / ${Ss(s)} kJ`,a=e.phase==="combat"&&e.hqChargeRateW>.5?`+${Math.round(e.hqChargeRateW)} W charging`:e.phase==="combat"?"0 W · grid at capacity":"Charges during waves";return`Base Tier ${e.hqTier} · ${o} · ${a}. Surplus Watts during waves fill the core and raise the next Base Tier.`}const t=nd(n),i=Np(n.kind),r=$t(n);if(!t){const s=i?.find(o=>o.id===n.branch);return s?`Max tier · ${s.name} · ${r.behavior}`:`Max tier · ${r.behavior}`}return n.tier>=1&&i?`Now: ${r.behavior} · Path A ${i[0].name} ${mf(n,"a")} / Path B ${i[1].name} ${mf(n,"b")} · ${mc(t.iron,t.crystal,t.rare??0)}`:`Now: ${r.behavior} · Next: ${Tv(n)} · ${mc(t.iron,t.crystal,t.rare??0)}`}function km(n){const e=lt(n),t=AT[n],i=[];return jh[n]&&i.push(jh[n]),e.isTurret&&i.push(CT[n]??e.blurb),{icon:n,name:e.name,category:RT[t],categoryId:t,cost:mc(e.costIron,e.costCrystal),power:PT(n),body:e.blurb,extras:i,stats:bT(n)}}function NT(n){const e=An[n];return{icon:"wire",name:e.name,category:"Wire",categoryId:"wire",cost:e.costIron||e.costCrystal?`${mc(e.costIron,e.costCrystal)} / link`:"Free / link",power:`${e.capacityW} W max`,body:IT[n],extras:[e.lossPerHex>0?`Line loss ${(e.lossPerHex*100).toFixed(1)}% / hex`:"No line loss"],stats:wT(n),tierLabel:`T${n}`,tierClass:n===3?"is-t3a":n===2?"is-t2":"is-t1"}}function UT(){return{icon:"pipe",name:"Resource Pipe",category:"Wires & Pipes",categoryId:"wire",cost:"Free / link",power:"Carries ore, not Watts",body:"Links Extractors to HQ through Relay Pylons so mined iron, crystal, and rare cores can flow home.",extras:["Start on an Extractor, Relay, or HQ","Tap a second valid endpoint in pipe range","Relay Pylons stretch pipe reach to 3.4 hexes"],stats:ET()}}function Om(n,e){const t=km(e.kind),i=n.tiles.get(de(e.q,e.r)),r=e.kind==="hq"?{label:`Base T${n.hqTier}`,cls:n.hqTier>=3?"is-t3a":n.hqTier>=2?"is-t2":"is-t1"}:LT(e),s=[...t.extras,`${$t(e).name}: ${$t(e).behavior}`,DT(e,n)];let o="";if(i&&lt(e.kind).isGenerator){const a=ud(n,e,i);o=`Utilization ${Math.round(a.pct)}% · ${Math.round(a.drawnW)} W / ${Math.round(a.maxW)} W`,s.unshift(a.affinity)}else if(bc(e)){const a=Sc(e),l=ld(e),c=Math.round(Math.max(0,Math.min(1,e.powerFill??0))*100),u=e.kind==="capacitor"?"J":"W";if(o=`Power ${Math.round(l)} ${u} / ${Math.round(a)} ${u} (${c}%)`,lt(e.kind).isTurret){const d=yc[e.kind]??"Overcharge",f=Math.round(Math.max(0,Math.min(1,e.specialCharge??0))*100);o+=` · ${d} ${f}%`}}else o=`${Math.ceil(e.hp)} HP · ${dn(Ds(e))}`;if(i&&lt(e.kind).isGenerator)t.power=`Output ${dn(ea(e,i,n))}`;else if(lt(e.kind).isTurret){const a=$t(e);t.power=`Draws ${dn(a.drawW)} idle · ${dn(a.drawW+a.fireDrawW)} firing`}else t.power=`Draws ${dn(Ds(e))}`;return{...t,extras:s,stats:Fm(n,e),tierLabel:r.label,tierClass:r.cls,live:o}}function ep(n,e,t){const i=Sd[n];return{icon:"inspect",name:px(n,t??(n==="boss"?e>=10?"leviathan":"titan":null)),category:"Enemy Intel",categoryId:"enemy",cost:i.role,power:i.traits,body:i.traits,extras:[`Counter: ${i.counter}`,"Paths stay hidden — read the threat, not the route."],stats:[{kind:"special",label:"Role",value:i.role.split(" ")[0]??i.role,title:"Role",body:i.role},{kind:"damage",label:"Trait",value:n==="boss"?"Core":n==="brute"?"Armor":n==="shield"?"Shield":n==="leech"?"EMP":n==="splitter"?"Split":n==="flanker"?"Hover":"Swarm",title:"Trait",body:i.traits},{kind:"range",label:"Counter",value:n==="shield"?"Tesla":n==="brute"||n==="boss"?"Rail":n==="leech"?"HV":n==="flanker"?"Cryo":n==="splitter"?"Mortar":"Pulse",title:"Counter",body:i.counter}],live:n==="boss"?`${Ic(t)} · wave ${e}`:`Wave ${e} threat`}}const FT={catGenerators:`<svg viewBox="0 0 24 24" aria-hidden="true">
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
  </svg>`,prism:`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.8 21.2 19.4H2.8L12 2.8z" fill="#a21caf"/>
    <path d="M12 5.2 18.8 18.2H5.2L12 5.2z" fill="#e879f9"/>
    <path d="M12 5.2v13" stroke="#fdf4ff" stroke-width="1.2"/>
    <path d="M12 12.4 21.4 9.2" stroke="#f472b6" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M12 13.6 21.6 13.6" stroke="#facc15" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M12 14.8 21.4 18.2" stroke="#22d3ee" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="12" cy="12.8" r="1.3" fill="#fff"/>
  </svg>`},Bm=new Map,zm=new Set;let ka=!1,Ou=!1;const kT=["hq","waterMill","windTurbine","solarArray","fusion","pylon","capacitor","extractor","pulse","tesla","railgun","mortar","cryo","prism"],OT={1:16096779,2:3718648,3:12616956};function BT(n,e){const t=new Ko([new N(-9,1.1,.2),new N(-3.4,3.4,2.2),new N(2.8,2.1,-1.6),new N(9,1.3,.4)]),i=new He,r=new _t(new Mi(t,28,e,8,!1),new qn({color:n,metalness:.72,roughness:.26,emissive:n,emissiveIntensity:.42})),s=new _t(new Mi(t,24,e*2.1,8,!1),new fn({color:n,transparent:!0,opacity:.22,depthWrite:!1}));return i.add(s,r),i}function zT(){const n=new Ko([new N(-8.5,1.4,0),new N(-2.2,2.6,1.8),new N(3.4,1.8,-1.2),new N(8.5,1.5,.2)]),e=new He,t=new _t(new Mi(n,26,1.15,10,!1),new qn({color:3462041,metalness:.55,roughness:.32,emissive:366185,emissiveIntensity:.28})),i=new _t(new Oc(1.45,.28,8,16),new qn({color:11006928,metalness:.7,roughness:.22,emissive:3462041,emissiveIntensity:.3}));return i.rotation.y=Math.PI/2,i.position.set(-8.5,1.4,0),e.add(t,i),e}function HT(n){if(n==="pipe")return{root:zT(),disposeGeo:!0};if(n==="wire1"||n==="wire2"||n==="wire3"){const e=Number(n.slice(-1));return{root:BT(OT[e],e===3?.72:e===2?.58:.46),disposeGeo:!0}}return{root:Jd(n,0,null),disposeGeo:!1}}function WT(n,e){n.traverse(t=>{const i=t;if(!i.isMesh)return;e&&i.geometry.dispose();const r=Array.isArray(i.material)?i.material:[i.material];for(const s of r)s.dispose()})}function GT(n,e){const t=new Js().setFromObject(e),i=t.getSize(new N),r=t.getCenter(new N);e.position.sub(r),e.position.y+=i.y*.08;const o=Math.max(i.x,i.y,i.z,1)*.72/Math.tan(gM.degToRad(n.fov*.5));n.position.set(o*.78,o*.62,o*.78),n.near=Math.max(.1,o/40),n.far=o*8,n.lookAt(0,i.y*.04,0),n.updateProjectionMatrix()}function VT(n,e,t,i){const{root:r,disposeGeo:s}=HT(i);e.add(r),GT(t,r),n.render(e,t);const o=n.domElement.toDataURL("image/png");return e.remove(r),WT(r,s),o.startsWith("data:image/png")?o:null}function qT(){for(const n of zm)n()}function Hm(n){return Bm.get(n)??null}function XT(n){zm.add(n),Ou&&n()}function $T(){if(ka||Ou)return;ka=!0;const n=[...kT,"wire1","wire2","wire3","pipe"];let e=null;try{e=new bm({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"})}catch{ka=!1;return}e.setClearColor(0,0),e.setPixelRatio(1),e.setSize(160,160,!1),e.outputColorSpace=Pn,e.toneMapping=Dc,e.toneMappingExposure=1.48;const t=new j0;t.add(new cm(15924223,2371652,1.55));const i=new Ts(16777215,2.15);i.position.set(8,14,10),t.add(i);const r=new Ts(16773570,.85);r.position.set(4,3,12),t.add(r);const s=new Ts(6809849,1.05);s.position.set(-10,6,-8),t.add(s);const o=new Wn(32,1,.1,240);let a=0;const l=()=>{if(!e)return;const c=n[a];if(!c){e.dispose(),e.forceContextLoss(),Ou=!0,ka=!1,qT();return}try{const u=VT(e,t,o,c);u&&Bm.set(c,u)}catch{}a+=1,requestAnimationFrame(l)};requestAnimationFrame(l)}const Wm="hexvolt-onboard",Pr=[{id:"generators",label:"Generators",short:"Gen",icon:"catGenerators",kinds:["waterMill","windTurbine","solarArray","fusion"]},{id:"utility",label:"Utility",short:"Util",icon:"catUtility",kinds:["pylon","capacitor"]},{id:"extractor",label:"Extractor",short:"Mine",icon:"catExtractor",kinds:["extractor"]},{id:"turrets",label:"Turrets",short:"Guns",icon:"catTurrets",kinds:["pulse","tesla","railgun","mortar","cryo","prism"]},{id:"links",label:"Wires",short:"Wire",icon:"catLinks",kinds:[]}],jd=Pr.flatMap(n=>n.kinds);function Za(n){for(const e of Pr)if(e.kinds.includes(n))return e.id;return"generators"}const YT={hq:"HQ",waterMill:"Mill",windTurbine:"Wind",solarArray:"Solar",fusion:"Fusion",pylon:"Pylon",capacitor:"Cap",extractor:"Mine",pulse:"Pulse",tesla:"Tesla",railgun:"Rail",mortar:"Mortar",cryo:"Cryo",prism:"Prism"},Ms={inspect:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.2"/><path d="M16 16.5 20.2 20.7"/></svg>',build:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h16"/><path d="M7 20V10l5-4 5 4v10"/><path d="M10 20v-5h4v5"/></svg>',wire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12c3-6 5 6 8 0s5 6 8 0"/><circle cx="4" cy="12" r="1.4" fill="currentColor"/><circle cx="20" cy="12" r="1.4" fill="currentColor"/></svg>',pipe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h7v8H4z"/><path d="M13 10h7v4h-7"/><path d="M11 12h2"/></svg>',expand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3.4 19.2 7.5v9L12 20.6 4.8 16.5v-9z"/><path d="M12 8.2v7.6M8.2 12h7.6"/></svg>',upgrade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V6"/><path d="M6.5 11.5 12 6l5.5 5.5"/></svg>',...FT,sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3.2L12 18V6L7.2 10H4z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.6 7a7 7 0 0 1 0 10"/></svg>',mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3.2L12 18V6L7.2 10H4z"/><path d="m16 10 5 5M21 10l-5 5"/></svg>',speed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12a7 7 0 1 0 2-4.9"/><path d="M5 5v4h4"/><path d="M12 12l3.2-2"/></svg>',reroll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 5v5h-5"/></svg>',iron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 18 5 9l4-4h6l4 4-2 9H7z"/></svg>',crystal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 18 9l-6 12L6 9l6-6z"/></svg>',rare:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',hq:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 20 8v8l-8 5-8-5V8z"/><circle cx="12" cy="12" r="2.4"/></svg>',elev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18 12 6l8 12"/><path d="M8 18h8"/></svg>'},KT=[{mode:"build",label:"Build"}],Bu=[{title:"Claim the frontier",body:"Tap a glowing frontier hex, then press Expand to claim it."},{title:"Power the guns",body:"Build → Wires: pick a wire, tap two nodes, then pipe extractors home."},{title:"Hold the HQ",body:"Tap Start Wave when you are ready. Building locks until the wave clears."}];let dt=null,P=null,vs=null,xs=!1,Oi=0,tp=0,zu="",Bi=!1,Hu=!1,Fi="generators";const _o=new Map;let No=null,Cl={hp:"",iron:"",crystal:"",rare:"",grid:"",wave:""};const Wu=new WeakMap;function np(n){return n==="plains"?"Plains":n==="desert"?"Salt Flats":n==="stream"?"River":n==="highland"?"Mesa":n==="ridge"?"Canyon":"HQ"}function Rr(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function ip(n){const e=lt(n);if(e.isGenerator)return`+${dn(e.genW)}`;const t=e.drawW+e.fireDrawW;return dn(t>0?t:e.drawW)}function it(n,e){n.textContent!==e&&(n.textContent=e)}function Ar(n,e,t){if(Cl[t]===e){it(n,e);return}const i=Cl[t]!=="";Cl[t]=e,it(n,e),i&&(n.classList.remove("is-pop"),n.offsetWidth,n.classList.add("is-pop"))}function Gm(){try{navigator.vibrate?.(12)}catch{}}function Vm(n){P&&(P.infoIcon.innerHTML=Ms[n.icon]??"",P.infoIcon.className=`hv-info-ico hv-info-${n.categoryId}`,it(P.infoTitle,n.name),it(P.infoBadge,n.category),P.infoBadge.className=`hv-badge hv-info-badge hv-info-${n.categoryId}`,n.tierLabel?(P.infoTier.hidden=!1,it(P.infoTier,n.tierLabel),P.infoTier.className=`hv-info-tier ${n.tierClass??""}`):P.infoTier.hidden=!0,qm(P.infoStats,n.stats),n.live?(P.infoLive.hidden=!1,it(P.infoLive,n.live)):P.infoLive.hidden=!0,it(P.infoBody,n.body),P.infoExtras.replaceChildren(...n.extras.map(e=>Q("p","hv-info-extra",e))),P.infoCard.className=`hv-info-card hv-glass hv-info-${n.categoryId}`)}function As(n,e){P&&(No=e,Vm(n),st(P.info,"is-on",!0),P.infoCard.classList.remove("is-glitch"),P.infoCard.offsetWidth,P.infoCard.classList.add("is-glitch"),Gm(),dt?.onInfoOpen?.())}function Gu(){No=null,P&&(st(P.info,"is-on",!1),Vu())}function ef(n,e){const t=n.structures.get(e.id);t&&As(Om(n,t),{kind:"placed",id:t.id})}function JT(n){if(!(!No||!P)&&No.kind==="placed"){const e=n.structures.get(No.id);if(!e){Gu();return}Vm(Om(n,e))}}function Vu(){P&&st(P.statTip,"is-on",!1)}function ZT(n){P&&(P.statTipIcon.innerHTML=Pm(n.kind),P.statTipIcon.className=`hv-stat-tip-ico hv-stat-${n.kind}`,it(P.statTipTitle,n.title),it(P.statTipBody,n.body),P.statTipCard.className=`hv-stat-tip-card hv-glass hv-stat-${n.kind}`,st(P.statTip,"is-on",!0),Gm(),dt?.onInfoOpen?.())}function QT(n,e){let t=0,i=0,r=0,s=!1;const o=()=>{s=!1,window.clearTimeout(t)};n.addEventListener("pointerdown",a=>{a.stopPropagation(),s=!0,i=a.clientX,r=a.clientY,window.clearTimeout(t),t=window.setTimeout(()=>{s&&ZT(Wu.get(n)??e)},380)}),n.addEventListener("pointermove",a=>{s&&Math.hypot(a.clientX-i,a.clientY-r)>10&&o()}),n.addEventListener("pointerup",a=>{a.stopPropagation(),o()}),n.addEventListener("pointercancel",o),n.addEventListener("pointerleave",o),n.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation()}),n.addEventListener("contextmenu",a=>{a.preventDefault(),a.stopPropagation()})}function qm(n,e){const t=e.map(s=>`${s.kind}:${s.label}`).join("|"),i=[...n.querySelectorAll(".hv-stat-sq")];if(!(n.dataset.key===t&&i.length===e.length)){n.dataset.key=t,n.dataset.count=String(e.length),n.hidden=e.length===0,n.replaceChildren(...e.map(s=>{const o=Q("button",`hv-stat-sq hv-stat-${s.kind}`);o.type="button",o.dataset.kind=s.kind,o.dataset.label=s.label,o.setAttribute("aria-label",`${s.title}: ${s.value}`);const a=Q("span","hv-stat-ico");a.innerHTML=Pm(s.kind);const l=Q("b","hv-stat-val",s.value),c=Q("span","hv-stat-lab",s.label);return o.append(a,l,c),Wu.set(o,s),QT(o,s),o}));return}e.forEach((s,o)=>{const a=i[o];if(!a)return;Wu.set(a,s);const l=a.querySelector(".hv-stat-val");l&&it(l,s.value),a.setAttribute("aria-label",`${s.title}: ${s.value}`)})}function Mo(n,e,t){let i=0,r=0,s=0,o=!1,a=!1;const l=()=>{a=!1,window.clearTimeout(i)};n.addEventListener("pointerdown",c=>{a=!0,o=!1,r=c.clientX,s=c.clientY,window.clearTimeout(i),i=window.setTimeout(()=>{a&&(o=!0,e())},400)}),n.addEventListener("pointermove",c=>{a&&Math.hypot(c.clientX-r,c.clientY-s)>10&&l()}),n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),n.addEventListener("pointerleave",l),n.addEventListener("click",c=>{if(o){c.preventDefault(),c.stopPropagation(),o=!1;return}t()}),n.addEventListener("contextmenu",c=>c.preventDefault())}function st(n,e,t){n.classList.toggle(e,t)}function Xm(){try{return localStorage.getItem(Wm)==="1"}catch{return!1}}function jT(){try{localStorage.setItem(Wm,"1")}catch{}}function Q(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function wn(n){const e=Q("span","hv-svg");return e.innerHTML=Ms[n]??"",e.setAttribute("aria-hidden","true"),e}function Uo(n,e){const t=Q("span","hv-chip-thumb");t.dataset.thumb=n;const i=Hm(n);if(i){const r=document.createElement("img");r.src=i,r.alt="",r.draggable=!1,t.append(r)}else t.append(wn(e));return t}function e3(){for(const n of document.querySelectorAll("[data-thumb]")){const e=n.dataset.thumb,t=e?Hm(e):null;if(!t)continue;const i=document.createElement("img");i.src=t,i.alt="",i.draggable=!1,n.replaceChildren(i)}}function t3(n,e){return n==="wire2"||n==="wire3"?n:n==="upgrade2"||n==="upgrade3"||n==="hq4"?"hq":e}function xt(n,e){const t=Q("button",n);return t.type="button",t.setAttribute("aria-label",e),t}function $m(){if(!P)return;const n=Oi>=1&&Oi<=3&&!Xm();if(st(P.onboard,"is-on",n),!n)return;const e=Bu[Oi-1];e&&(it(P.onboardStep,`Step ${Oi} / 3`),it(P.onboardTitle,e.title),it(P.onboardBody,e.body),P.onboardNext.replaceChildren(document.createTextNode(Oi>=3?"Done":"Next")))}function rp(){jT(),Oi=0,$m(),dt?.onDismissOnboard()}function Fo(n){Hu=n,P&&(st(P.menu,"is-on",n),P.menuBtn.setAttribute("aria-expanded",n?"true":"false"))}function nr(){Bi=!1,Fo(!1)}function Oa(n,e){const t=Q("span","hv-fact");return t.append(wn(n),Q("span",void 0,e)),t}function n3(n,e){if(!P)return;const t=Math.round(Math.max(0,Math.min(1,n/Math.max(1,e)))*100);P.hpBox.hidden=!1,it(P.hpLabel,`HP ${Math.ceil(n)} / ${Math.ceil(e)}`),P.hpFill.style.width=`${t}%`,P.hpFill.className=`hv-meter-fill is-hp${t<=25?" is-hot":""}`}function i3(n){if(!P)return;const e=n.selectedHex,t=n.selectedStructureId,i=t?n.structures.get(t):void 0,r=e?n.tiles.get(de(e.q,e.r)):i?n.tiles.get(de(i.q,i.r)):void 0,s=n.selectedWireId?n.wires.find(_=>_.id===n.selectedWireId):void 0,o=n.selectedPipeId?n.pipes.find(_=>_.id===n.selectedPipeId):void 0,l=n.mode==="inspect"&&!!(r||s||o);if(st(P.inspect,"is-on",l),!l){P.powerBox.hidden=!0,P.specialBox.hidden=!0,P.utilBox.hidden=!0,P.coreBox.hidden=!0,P.hpBox.hidden=!0,P.inspectTiers.hidden=!0,P.inspectStats.hidden=!0,P.inspectChips.hidden=!0,P.specialBtn.hidden=!0;return}P.inspectTiers.hidden=!0,P.inspectChips.hidden=!0,P.inspectChips.replaceChildren(),P.hpBox.hidden=!0,P.powerBox.hidden=!0,P.specialBox.hidden=!0,P.utilBox.hidden=!0,P.coreBox.hidden=!0,P.specialBtn.hidden=!0,it(P.inspectLine,""),it(P.inspectMeta,""),P.coreUnlocks.hidden=!0,P.utilAffinity.hidden=!0;const c=TT(n);if(P.inspectStats.hidden=c.length===0,c.length&&qm(P.inspectStats,c),!r&&o)it(P.inspectTitle,"Pipe"),P.inspectIcon.innerHTML=Ms.pipe??"",it(P.inspectBadge,"LINK"),P.inspectBadge.className="hv-badge is-on",P.inspectBadge.style.borderColor="",P.inspectBadge.style.color="";else if(!r&&s)it(P.inspectTitle,An[s.tier].short),P.inspectIcon.innerHTML=Ms.wire??"",it(P.inspectBadge,s.overloaded?"HOT":`T${s.tier}`),P.inspectBadge.className=`hv-badge ${s.overloaded?"is-off":"is-on"}`,P.inspectBadge.style.borderColor="",P.inspectBadge.style.color="";else if(r){const _=i?lt(i.kind):null,b=!p0(r);if(it(P.inspectTitle,b?"Fog":_?_.name:pf(r.landmark)||np(r.biome)),P.inspectIcon.innerHTML=b?Ms.inspect??"":Ms[i?.kind??(r.resource==="iron"?"iron":r.resource==="crystal"?"crystal":r.resource==="rare"?"rare":"inspect")]??"",i){const M=i.powered||_?.isGenerator===!0;it(P.inspectBadge,i.kind==="hq"?`T${n.hqTier}`:M?"ON":"OFF"),P.inspectBadge.className=`hv-badge ${M||i.kind==="hq"?"is-on":"is-off"}`,P.inspectBadge.style.borderColor=sf(i.tier,i.branch),P.inspectBadge.style.color=sf(i.tier,i.branch)}else if(b)it(P.inspectBadge,"FOG"),P.inspectBadge.className="hv-badge",P.inspectBadge.style.borderColor="",P.inspectBadge.style.color="";else if(ql(n,r)&&!r.claimed){const M=Vl(n,r);it(P.inspectBadge,Rr(M.iron,M.crystal)),P.inspectBadge.className="hv-badge is-claim",P.inspectBadge.style.borderColor="",P.inspectBadge.style.color=""}else it(P.inspectBadge,r.claimed?"OWNED":"WILD"),P.inspectBadge.className="hv-badge",P.inspectBadge.style.borderColor="",P.inspectBadge.style.color="";if(i&&_)if(n3(i.kind==="hq"?n.hqHp:i.hp,i.kind==="hq"?n.hqMaxHp:i.maxHp),P.inspectTiers.hidden=!1,i.kind==="hq")P.inspectTiers.replaceChildren(...[1,2,3,4].map(M=>Q("span",`hv-tier hv-tier-${Math.min(3,M)}${M===n.hqTier?" is-on":M<n.hqTier?" is-done":""}`,`T${M}`)));else{const M=i.tier>=2?3:i.tier>=1?2:1;P.inspectTiers.replaceChildren(...[1,2,3].map(A=>Q("span",`hv-tier hv-tier-${A}${A===M?" is-on":A<M?" is-done":""}`,`T${A}`)))}else if(!b){P.inspectChips.hidden=!1;const M=[Oa("elev",r.elevation.toFixed(2)),Oa("inspect",np(r.biome))];r.landmark&&r.landmark!=="none"&&M.push(Oa("inspect",pf(r.landmark))),r.resource&&M.push(Oa(r.resource,r.resource==="iron"?"Fe":r.resource==="crystal"?"◆":"✦")),P.inspectChips.replaceChildren(...M)}if(i&&_&&!b){if(i.kind==="hq"){const M=Qo(n.hqTier),A=Math.round(Mp(n)*100);P.coreBox.hidden=!1,it(P.coreLabel,M===null?`${Ss(n.hqChargeKJ)} kJ`:`${Ss(n.hqChargeKJ)} / ${Ss(M)} kJ`),P.coreFill.style.width=`${A}%`,P.coreFill.className=`hv-meter-fill is-core${A>=100?" is-full":A>=70?" is-hot":" is-filling"}`,it(P.coreRate,n.phase==="combat"?`+${Math.round(n.hqChargeRateW)} W`:"0 W")}else if(_.isGenerator){const M=ud(n,i,r);P.utilBox.hidden=!1;const A=Math.round(M.pct);it(P.utilLabel,`${A}% · ${Math.round(M.drawnW)} / ${Math.round(M.maxW)} W`),P.utilFill.style.width=`${Math.max(0,Math.min(100,M.pct))}%`,P.utilFill.className=`hv-meter-fill is-util ${M.overload||M.pct>95?"is-hot":M.pct>=70?"is-warm":"is-ok"}`}else if(bc(i)){const M=Sc(i),A=ld(i),R=Math.round(Math.max(0,Math.min(1,i.powerFill??0))*100),v=i.kind==="capacitor"?"J":"W";if(P.powerBox.hidden=!1,it(P.powerLabel,`${Math.round(A)} / ${Math.round(M)} ${v}`),P.powerFill.style.width=`${R}%`,P.powerFill.className=`hv-meter-fill is-charge${R>=100?" is-full":" is-filling"}`,_.isTurret){const S=Math.round(Math.max(0,Math.min(1,i.specialCharge??0))*100);P.specialBox.hidden=!1,it(P.specialLabel,`${S}%`),P.specialFill.style.width=`${S}%`,P.specialFill.className=`hv-meter-fill is-special${S>=100?" is-ready":""}`,P.specialBtn.hidden=S<100}}}}const u=Dn(n),d=!!i&&i?.kind!=="hq";P.upgradeBtn.hidden=!d,P.sellBtn.hidden=!d,P.wireUpgradeBtn.hidden=!s,P.deleteWireBtn.hidden=!s,P.deletePipeBtn.hidden=!o;const f=!!(r&&!i&&!s&&!o&&ql(n,r)&&!r.claimed);P.expandBtn.hidden=!f;const h=i?.kind==="extractor"?i:void 0,p=!!(h&&!v0(n,h.id));if(P.pipeHqBtn.hidden=!p,P.upgradeBtn.disabled=u,P.sellBtn.disabled=u,P.deleteWireBtn.disabled=u,P.deletePipeBtn.disabled=u,P.expandBtn.disabled=u,P.pipeHqBtn.disabled=u,P.specialBtn.disabled=n.phase!=="combat",f&&r){const _=Vl(n,r);P.expandBtn.disabled=u||n.iron<_.iron||n.crystal<_.crystal,P.expandBtn.replaceChildren(wn("expand"),document.createTextNode(Rr(_.iron,_.crystal)))}if(s)if(s.tier>=3)P.wireUpgradeBtn.hidden=!0;else{const _=s.tier+1,b=An[_];xc(n,_)?(P.wireUpgradeBtn.disabled=u||n.iron<b.costIron||n.crystal<b.costCrystal,P.wireUpgradeBtn.replaceChildren(document.createTextNode(`Upgrade · ${Rr(b.costIron,b.costCrystal)}`))):P.wireUpgradeBtn.hidden=!0}const x=n.pendingBranchId?n.structures.get(n.pendingBranchId):i,m=x?Np(x.kind):null,g=!!(m&&x&&(n.pendingBranchId===x.id||Bl(x)));if(P.branchBox.hidden=!g,g&&m&&x&&(P.branchA.replaceChildren(document.createTextNode(`A · ${bo(Ha(x,"a"))}`)),P.branchB.replaceChildren(document.createTextNode(`B · ${bo(Ha(x,"b"))}`)),P.branchA.disabled=u,P.branchB.disabled=u),d&&i){const _=nd(i);if(!_)P.upgradeBtn.hidden=!0;else{const M=_.rare??0,A=yp(i.tier+1);if(n.hqTier<A)P.upgradeBtn.hidden=!0;else{P.upgradeBtn.disabled=u||n.iron<_.iron||n.crystal<_.crystal||n.rare<M;const R=bo(Ha(i));P.upgradeBtn.replaceChildren(document.createTextNode(`Upgrade · ${Rr(_.iron,_.crystal,M)}`),Q("span","hv-watt-delta",R))}}const b=id(i);P.sellBtn.replaceChildren(document.createTextNode(`Sell · ${Rr(b.iron,b.crystal)}`))}}function Il(n,e){return e.id==="links"?!0:e.kinds.some(t=>vc(n,t))}function Ym(n){if(!P)return;const e=n;e&&!Il(e,Pr.find(i=>i.id===Fi)??Pr[0])&&(Fi=Pr.find(i=>Il(e,i))?.id??"generators");for(const i of Pr){const r=P.cats.get(i.id);if(!r)continue;const s=!e||Il(e,i);r.hidden=!s,st(r,"is-on",s&&Fi===i.id),r.setAttribute("aria-pressed",s&&Fi===i.id?"true":"false")}for(const i of jd){const r=P.chips.get(i);if(!r)continue;const s=!e||vc(e,i);r.hidden=!s||Za(i)!==Fi}const t=Fi==="links";for(const[i,r]of P.wireChips){const s=!e||xc(e,i);r.hidden=!t||!s}P.pipeChip.hidden=!t}function r3(n){if(P){Ym(n);for(const e of jd){const t=P.chips.get(e);if(!t)continue;const i=lt(e);st(t,"is-sel",n.buildKind===e),st(t,"is-poor",n.iron<i.costIron||n.crystal<i.costCrystal),st(t,"is-new",n.newTech.includes(e));const r=t.querySelector(".hv-new-dot");r&&(r.hidden=!n.newTech.includes(e))}for(const[e,t]of P.wireChips){st(t,"is-new",n.newTech.includes(`wire${e}`));const i=t.querySelector(".hv-new-dot");i&&(i.hidden=!n.newTech.includes(`wire${e}`))}}}function s3(n,e){if(!P)return;const t=document.querySelector("#game");if(!t)return;const i=lT(t,n),r=new Set;for(const s of i){r.add(s.id);let o=_o.get(s.id);o||(o=Q("div","hv-tip"),P.floats.append(o),_o.set(s.id,o)),o.className=`hv-tip${s.ok?"":" is-bad"}`,o.style.transform=`translate(${s.x}px, ${s.y}px) translate(-50%, -120%)`,o.replaceChildren(),s.icon&&o.append(wn(s.icon)),o.append(document.createTextNode(s.label))}for(const[s,o]of _o)r.has(s)||(o.remove(),_o.delete(s));o3(n,t)}const Ba=new Map;function o3(n,e){const t=P;if(!t)return;const i=new Set;n.floats.forEach((r,s)=>{const o=`fx-${s}-${r.text}-${Math.round(r.x)}`;i.add(o);let a=Ba.get(o);a||(a=Q("div","hv-combat-float"),t.floats.append(a),Ba.set(o,a));const l=Xu(r.x,r.y),u=(n.tiles.get(de(l.q,l.r))?.elevation??.25)*26+16,d=Zd(e,r.x,u,r.y);if(!d){a.hidden=!0;return}a.hidden=!d.visible,a.style.color=r.color,a.style.opacity=String(Math.max(0,Math.min(1,r.life/.35))),a.style.transform=`translate(${d.x}px, ${d.y}px) translate(-50%, -120%)`,a.replaceChildren(),r.icon==="iron"&&a.append(wn("iron")),a.append(document.createTextNode(r.text))});for(const[r,s]of Ba)i.has(r)||(s.remove(),Ba.delete(r))}function a3(n){const e=Q("div","hv-strip hv-glass"),t=xt("hv-collapse","Collapse");return t.append(document.createTextNode("⌄")),e.append(t),{wrap:e,collapse:t}}function c3(n,e){dt=e,n.replaceChildren(),_o.clear(),Bi=!1,Hu=!1,Fi="generators";const t=Q("div","hv-root"),i=Q("header","hv-hud hv-glass"),r=Q("div","hv-stats-inline"),s=Q("span","hv-stat-i","♥ 140"),o=Q("span","hv-stat-i hv-iron","140 Fe"),a=Q("span","hv-stat-i hv-crystal","22 ◆"),l=Q("span","hv-stat-i hv-rare","0 ✦"),c=Q("span","hv-stat-i hv-grid-readout","⚡ 300/0W");r.append(s,o,a,l,c);const u=xt("hv-wave","Start Wave 1");u.append(Q("span","hv-wave-label","▶ Wave 1")),u.addEventListener("click",()=>dt?.onSendWave());const d=xt("hv-icon-btn","Menu");d.append(wn("more")),d.setAttribute("aria-expanded","false");const f=Q("div","hv-menu hv-glass"),h=xt("hv-menu-item","Reroll");h.append(wn("reroll"),Q("span",void 0,"Reroll"));const p=xt("hv-menu-item","Sound ON");p.append(wn("sound"),Q("span",void 0,"Sound ON"));const x=xt("hv-menu-item","Speed 1x");x.append(wn("speed"),Q("span",void 0,"1x")),h.addEventListener("click",()=>{dt?.onNewMap(),Fo(!1)}),p.addEventListener("click",()=>dt?.onMute()),x.addEventListener("click",()=>dt?.onSpeed?.()),d.addEventListener("click",be=>{be.stopPropagation(),Fo(!Hu)}),f.append(h,p,x),i.append(r,d);const m=Q("div","hv-zoom"),g=xt("hv-zoom-btn","Zoom in");g.append(Q("span",void 0,"+"));const _=xt("hv-zoom-btn","Zoom out");_.append(Q("span",void 0,"−")),g.addEventListener("click",()=>dt?.onZoom(1)),_.addEventListener("click",()=>dt?.onZoom(-1)),m.append(g,_);const b=Q("div","hv-toast hv-glass"),M=Q("div","hv-floats"),A=Q("aside","hv-inspect hv-glass"),R=Q("div","hv-inspect-top"),v=Q("span","hv-inspect-ico"),S=Q("h2",void 0,"Hex"),D=Q("span","hv-badge","Claimed"),L=xt("hv-close","Close inspector");L.append(wn("close")),L.addEventListener("click",()=>dt?.onDismissInspect?.()),R.append(v,S,D,L);const O=Q("p","hv-inspect-line",""),V=Q("p","hv-inspect-meta","");O.hidden=!0,V.hidden=!0;const Z=Q("div","hv-inspect-chips");Z.hidden=!0;const k=Q("div","hv-tiers");k.hidden=!0;const Y=Q("div","hv-stat-grid hv-inspect-stats");Y.hidden=!0;const U=Q("div","hv-meter-box"),G=Q("div","hv-meter-label","0 / 0"),te=Q("div","hv-meter"),K=Q("div","hv-meter-fill is-hp");te.append(K),U.append(G,te),U.hidden=!0;const se=Q("div","hv-meter-box"),fe=Q("div","hv-meter-label","⚡ Power: 0 W / 0 W (0%)"),De=Q("div","hv-meter"),Ve=Q("div","hv-meter-fill is-charge");De.append(Ve),se.append(fe,De);const ne=Q("div","hv-meter-box"),ye=Q("div","hv-meter-label","Special: 0%"),Re=Q("div","hv-meter"),Be=Q("div","hv-meter-fill is-special");Re.append(Be),ne.append(ye,Re);const Me=Q("div","hv-meter-box"),qe=Q("div","hv-meter-label","Utilization: 0%"),Dt=Q("div","hv-meter"),ze=Q("div","hv-meter-fill is-util");Dt.append(ze);const gt=Q("div","hv-meter-sub","");Me.append(qe,Dt,gt);const vt=Q("div","hv-meter-box hv-core-box"),et=Q("div","hv-meter-label","Core Charge · 0 / 2,500 kJ"),Gt=Q("div","hv-meter hv-core-meter"),Ot=Q("div","hv-meter-fill is-core");Gt.append(Ot);const tn=Q("div","hv-meter-sub","0 W"),At=Q("div","hv-core-unlocks","");At.hidden=!0,vt.append(et,Gt,tn),se.hidden=!0,ne.hidden=!0,Me.hidden=!0,vt.hidden=!0;const Cn=Q("div","hv-inspect-actions"),Nt=xt("hv-btn hv-btn-cyan","Upgrade");Nt.append(document.createTextNode("Upgrade"));const nn=xt("hv-btn","Sell");nn.append(document.createTextNode("Sell"));const rn=xt("hv-btn hv-btn-cyan","Upgrade cable");rn.append(document.createTextNode("Upgrade cable"));const sn=xt("hv-btn hv-btn-danger","Delete Wire");sn.append(document.createTextNode("Delete Wire"));const B=xt("hv-btn hv-btn-danger","Delete Pipe");B.append(document.createTextNode("Delete Pipe")),B.hidden=!0;const Kt=xt("hv-btn hv-btn-cyan","Expand");Kt.append(document.createTextNode("Expand")),Kt.hidden=!0;const Mt=xt("hv-btn hv-btn-cyan","Pipe to HQ");Mt.append(document.createTextNode("Pipe")),Mt.hidden=!0;const yt=xt("hv-btn hv-btn-cyan hv-special-btn","Overdrive");yt.append(document.createTextNode("Overdrive")),yt.hidden=!0,Nt.addEventListener("click",()=>dt?.onUpgrade()),nn.addEventListener("click",()=>dt?.onSell()),rn.addEventListener("click",()=>dt?.onUpgradeWire?.()),sn.addEventListener("click",()=>dt?.onDeleteWire?.()),B.addEventListener("click",()=>dt?.onDeletePipe?.()),Kt.addEventListener("click",()=>dt?.onExpand?.()),Mt.addEventListener("click",()=>dt?.onPipeHq?.()),yt.addEventListener("click",()=>dt?.onSpecial?.()),Cn.append(yt,Nt,nn,rn,sn,B,Kt,Mt);const ve=Q("div","hv-branch"),It=xt("hv-btn hv-branch-a","Branch A");It.append(document.createTextNode("Branch A"));const ke=xt("hv-btn hv-branch-b","Branch B");ke.append(document.createTextNode("Branch B")),It.addEventListener("click",()=>dt?.onBranch?.("a")),ke.addEventListener("click",()=>dt?.onBranch?.("b")),ve.append(It,ke),A.append(R,k,Z,U,vt,se,ne,Me,Y,Cn,ve),Mo(R,()=>{if(!vs?.selectedStructureId)return;const be=vs.structures.get(vs.selectedStructureId);be&&ef(vs,be)},()=>{});const We=Q("div","hv-confirm hv-glass"),C=Q("div","hv-confirm-head"),y=Q("span","hv-confirm-ico"),q=Q("strong","hv-confirm-name","Build");C.append(y,q);const he=xt("hv-confirm-build","Confirm build");he.append(document.createTextNode("BUILD"));const re=xt("hv-confirm-cancel","Cancel build");re.append(document.createTextNode("CANCEL")),he.addEventListener("click",()=>dt?.onConfirmBuild?.()),re.addEventListener("click",()=>dt?.onCancelBuild?.());const pe=Q("div","hv-confirm-badges"),ge=Q("div","hv-confirm-actions");ge.append(re,he),We.append(C,pe,ge);const ee=Q("div","hv-intel hv-glass"),ie=Q("div","hv-intel-wave","WAVE INTEL"),T=Q("div","hv-intel-chips");ee.append(ie,T);const I=Q("div","hv-boss hv-glass"),H=Q("div","hv-boss-name","BOSS"),z=Q("div","hv-boss-track"),oe=Q("div","hv-boss-fill"),ae=Q("div","hv-boss-hp","");z.append(oe),I.append(H,z,ae);const ce=a3(),xe=ce.wrap;xe.classList.add("hv-build");const Le=Q("div","hv-build-top");Le.append(ce.collapse);const le=Q("div","hv-build-cats"),Ue=new Map;for(const be of Pr){const ht=xt(`hv-cat hv-cat-${be.id}`,be.label);ht.append(wn(be.icon),Q("span","hv-cat-name",be.short)),ht.setAttribute("aria-pressed",be.id==="generators"?"true":"false"),ht.setAttribute("aria-label",be.id==="links"?"Wires & Pipes":be.label),ht.addEventListener("click",()=>{dt?.onUiClick?.(),Fi=be.id,Ym(vs??void 0)}),Ue.set(be.id,ht),le.append(ht)}Le.append(le);const Ye=Q("div","hv-build-chips"),Se=new Map;for(const be of jd){const ht=lt(be),Ze=xt(`hv-chip hv-chip-${Za(be)}`,YT[be]);Ze.append(Uo(be,be),Q("span","hv-chip-name",lt(be).name),Q("span","hv-chip-cost",Rr(ht.costIron,ht.costCrystal)),Q("span","hv-chip-watts",ip(be)),Q("span","hv-new-dot","NEW"));const Ht=Ze.querySelector(".hv-new-dot");Ht&&(Ht.hidden=!0),Ze.title=`${lt(be).name} · ${ip(be)}`,Ze.hidden=Za(be)!=="generators",Mo(Ze,()=>As(km(be),{kind:"build",id:be}),()=>{Fi=Za(be),Bi=!1,dt?.onBuild(be)}),Se.set(be,Ze),Ye.append(Ze)}const St=new Map;for(const be of[1,2,3]){const ht=An[be];be===3||ht.short;const Ze=xt(`hv-chip hv-wire-chip hv-wire-t${be} hv-chip-links`,ht.name);Ze.append(Uo(`wire${be}`,"wire"),Q("span","hv-chip-name",ht.name),Q("span","hv-chip-cost",`${ht.capacityW} W`),Q("span","hv-new-dot","NEW"));const Ht=Ze.querySelector(".hv-new-dot");Ht&&(Ht.hidden=!0),Ze.hidden=!0,Mo(Ze,()=>As(NT(be),{kind:"wire",id:be}),()=>{Bi=!1,dt?.onWireTier?.(be)}),St.set(be,Ze),Ye.append(Ze)}const Bt=xt("hv-chip hv-chip-links hv-pipe-chip","Resource Pipe");Bt.append(Uo("pipe","pipe"),Q("span","hv-chip-name","Resource Pipe"),Q("span","hv-chip-cost","Free")),Bt.hidden=!0,Mo(Bt,()=>As(UT(),{kind:"pipe"}),()=>{Bi=!1,dt?.onPipeTool?.()}),Ye.append(Bt),xe.append(Le,Ye),ce.collapse.addEventListener("click",()=>{nr(),dt?.onMode("inspect")});const di=Q("div","hv-wires"),to=Q("div","hv-link-prompt hv-glass","NODE"),Mr=Q("nav","hv-dock"),ia=new Map;for(const be of KT){const ht=xt("hv-mode",be.label);ht.append(wn(be.mode),Q("span",void 0,be.label)),ht.addEventListener("click",()=>{if(Fo(!1),ht.classList.contains("is-on")){nr(),dt?.onMode("inspect"),dt?.onDismissInspect?.();return}Bi=!0,dt?.onDismissInspect?.(),dt?.onMode("build")}),ia.set(be.mode,ht),Mr.append(ht)}u.classList.add("hv-mode","hv-dock-wave"),Mr.append(u);const Yr=Q("div","hv-onboard"),no=Q("div","hv-card hv-glass"),fi=Q("div","hv-step","Step 1 / 3"),Kr=Q("h2",void 0,Bu[0].title),io=Q("p",void 0,Bu[0].body),ro=Q("div","hv-card-actions"),Yi=xt("hv-btn","Skip");Yi.append(document.createTextNode("Skip"));const yr=xt("hv-btn hv-btn-cyan","Next");yr.append(document.createTextNode("Next")),Yi.addEventListener("click",()=>rp()),yr.addEventListener("click",()=>{Oi>=3?rp():Pl(Oi+1)}),ro.append(Yi,yr),no.append(fi,Kr,io,ro),Yr.append(no);const Jr=Q("div","hv-end"),Ki=Q("div","hv-card hv-glass"),ra=Q("h2",void 0,"Victory"),so=Q("div","hv-end-stats"),Zr=be=>{const ht=Q("div","hv-end-stat"),Ze=Q("b",void 0,"0");return ht.append(Ze,Q("span",void 0,be)),{box:ht,val:Ze}},sa=Zr("Waves"),oa=Zr("Kills"),aa=Zr("Built");so.append(sa.box,oa.box,aa.box);const Qr=xt("hv-btn hv-btn-cyan","Retry");Qr.append(document.createTextNode("Retry")),Qr.addEventListener("click",()=>dt?.onRetry()),Ki.append(ra,so,Qr),Jr.append(Ki);const w=Q("div","hv-info"),F=Q("div","hv-info-card hv-glass"),J=Q("div","hv-info-top"),X=Q("span","hv-info-ico"),$=Q("h2",void 0,"Info"),_e=Q("span","hv-badge","Build"),Ce=Q("span","hv-info-tier","T1");Ce.hidden=!0;const me=xt("hv-close","Close info");me.append(wn("close")),me.addEventListener("click",be=>{be.stopPropagation(),Gu(),dt?.onUiClick?.()}),J.append(X,$,_e,Ce,me);const Ee=Q("div","hv-stat-grid hv-info-stats"),Ne=Q("p","hv-info-live","");Ne.hidden=!0;const Xe=Q("p","hv-info-body",""),rt=Q("div","hv-info-extras");F.append(J,Ee,Ne,Xe,rt),w.append(F);let Pe=!1;w.addEventListener("pointerdown",be=>{Pe=be.target===w}),w.addEventListener("click",be=>{Pe&&be.target===w&&Gu(),Pe=!1});const Ke=Q("div","hv-stat-tip"),zt=Q("div","hv-stat-tip-card hv-glass"),Et=Q("div","hv-stat-tip-top"),wt=Q("span","hv-stat-tip-ico"),on=Q("h2",void 0,"Stat"),Ie=xt("hv-close","Close stat");Ie.append(wn("close")),Ie.addEventListener("click",be=>{be.stopPropagation(),Vu(),dt?.onUiClick?.()}),Et.append(wt,on,Ie);const gn=Q("p","hv-stat-tip-body","");zt.append(Et,gn),Ke.append(zt);let ft=!1;Ke.addEventListener("pointerdown",be=>{be.stopPropagation(),ft=be.target===Ke}),Ke.addEventListener("click",be=>{be.stopPropagation(),ft&&be.target===Ke&&Vu(),ft=!1});const Qn=Q("div","hv-unlock"),an=Q("div","hv-unlock-card hv-glass"),jr=Q("div","hv-unlock-kicker","TECH UNLOCKED"),jn=Q("h2","hv-unlock-title","HQ TIER II"),hi=Q("div","hv-unlock-list"),at=xt("hv-btn hv-btn-cyan hv-unlock-btn","Continue");at.append(document.createTextNode("CONTINUE")),at.addEventListener("click",()=>dt?.onDismissUnlock?.()),an.append(jr,jn,hi,at),Qn.append(an),t.append(i,f,m,b,M,A,We,ee,I,xe,to,Mr,w,Ke,Qn,Yr,Jr),n.append(t),P={root:t,hpText:s,iron:o,crystal:a,rare:l,gridText:c,sendBtn:u,menuBtn:d,menu:f,muteBtn:p,speedBtn:x,toast:b,inspect:A,inspectTitle:S,inspectBadge:D,inspectIcon:v,inspectLine:O,inspectMeta:V,inspectChips:Z,inspectTiers:k,inspectStats:Y,hpBox:U,hpLabel:G,hpFill:K,powerBox:se,powerLabel:fe,powerFill:Ve,specialBox:ne,specialLabel:ye,specialFill:Be,utilBox:Me,utilLabel:qe,utilFill:ze,utilAffinity:gt,coreBox:vt,coreLabel:et,coreFill:Ot,coreRate:tn,coreUnlocks:At,confirm:We,confirmBtn:he,confirmCancel:re,confirmBadges:pe,confirmIcon:y,confirmName:q,intel:ee,intelWave:ie,intelChips:T,bossBar:I,bossName:H,bossFill:oe,bossHp:ae,closeBtn:L,upgradeBtn:Nt,sellBtn:nn,wireUpgradeBtn:rn,deleteWireBtn:sn,deletePipeBtn:B,expandBtn:Kt,pipeHqBtn:Mt,specialBtn:yt,unlock:Qn,unlockTitle:jn,unlockList:hi,unlockBtn:at,branchA:It,branchB:ke,branchBox:ve,build:xe,wires:di,linkPrompt:to,wireChips:St,pipeChip:Bt,chips:Se,cats:Ue,modes:ia,onboard:Yr,onboardStep:fi,onboardTitle:Kr,onboardBody:io,onboardNext:yr,end:Jr,endTitle:ra,endWaves:sa.val,endKills:oa.val,endBuilt:aa.val,floats:M,info:w,infoCard:F,infoIcon:X,infoTitle:$,infoBadge:_e,infoTier:Ce,infoStats:Ee,infoLive:Ne,infoBody:Xe,infoExtras:rt,infoClose:me,statTip:Ke,statTipCard:zt,statTipIcon:wt,statTipTitle:on,statTipBody:gn,statTipClose:Ie},Km(xs),Xm()?Pl(0):Pl(1),XT(e3),$T()}function l3(n){if(!P)return;const e=n.pendingUnlocks[0],t=!!e;if(st(P.unlock,"is-on",t),!e){P.unlockList.dataset.key="";return}const i=e===2?"II":e===3?"III":"IV";it(P.unlockTitle,`HQ TIER ${i} UNLOCKED`);const r=String(e);P.unlockList.dataset.key!==r&&(P.unlockList.dataset.key=r,P.unlockList.replaceChildren(...jg[e].map(s=>{const o=Q("div","hv-unlock-row"),a=Uo(t3(s.key,s.icon),s.icon);return a.classList.add("hv-unlock-ico"),o.append(a,Q("strong",void 0,s.name),Q("span",void 0,s.blurb)),o})))}function u3(n,e){if(!P)return;vs=n,Ar(P.hpText,`♥ ${Math.ceil(n.hqHp)}`,"hp"),Ar(P.iron,`${Math.floor(n.iron)} Fe`,"iron"),Ar(P.crystal,`${Math.floor(n.crystal)} ◆`,"crystal"),Ar(P.rare,`${Math.floor(n.rare)} ✦`,"rare"),Ar(P.gridText,`⚡ ${Math.round(n.grid.supplyW)}/${Math.round(n.grid.demandW)}W`,"grid"),st(P.gridText,"is-brownout",n.grid.brownout&&!n.grid.overload),st(P.gridText,"is-overload",n.grid.overload),st(P.hpText,"is-low",n.hqHp/Math.max(1,n.hqMaxHp)<=.25);const t=n.phase==="prep"?Math.min(n.maxWaves,n.wave+1):Math.max(1,n.wave),i=Dn(n);i&&(Bi=!1,Fo(!1)),st(P.root,"is-locked",i);const r=P.sendBtn.querySelector(".hv-wave-label");n.phase==="prep"?(P.sendBtn.disabled=!1,P.sendBtn.hidden=!1,st(P.sendBtn,"is-combat",!1),r&&Ar(r,`▶ WAVE ${t}`,"wave"),P.sendBtn.setAttribute("aria-label",`Start Wave ${t}`)):n.phase==="combat"?(P.sendBtn.disabled=!0,P.sendBtn.hidden=!1,st(P.sendBtn,"is-combat",!0),r&&Ar(r,`LOCK WAVE ${t}`,"wave"),P.sendBtn.setAttribute("aria-label",`Wave ${t} active`)):P.sendBtn.hidden=!0,P.speedBtn.replaceChildren(wn("speed"),Q("span",void 0,`${n.speed}x`)),P.speedBtn.setAttribute("aria-label",`Speed ${n.speed}x`);for(const[u,d]of P.modes)st(d,"is-on",Bi&&(n.mode==="build"||n.mode==="wire"||n.mode==="pipe")),d.disabled=i;const s=Bi&&!i&&(n.mode==="build"||n.mode==="wire"||n.mode==="pipe"),o=!s&&!i&&n.phase!=="combat"&&(n.mode==="build"&&!!n.buildKind||n.mode==="wire"||n.mode==="pipe");st(P.build,"is-on",s),st(P.root,"is-building",s),st(P.root,"is-placing",o),r3(n);for(const[u,d]of P.wireChips)st(d,"is-sel",n.mode==="wire"&&n.wireTier===u);st(P.pipeChip,"is-sel",n.mode==="pipe"),st(P.linkPrompt,"is-on",!1);const l=!!(n.mode==="build"&&n.buildKind&&n.pendingBuildHex&&n.phase!=="combat");if(st(P.confirm,"is-on",o),o){const u=n.mode==="pipe"?"pipe":n.mode==="wire"?`wire${n.wireTier}`:n.buildKind??"pulse",d=n.mode==="pipe"?"pipe":n.mode==="wire"?"wire":n.buildKind??"build";P.confirmIcon.dataset.thumb!==u&&(P.confirmIcon.dataset.thumb=u,P.confirmIcon.replaceChildren(Uo(u,d)));const f=n.mode==="pipe"?"Resource Pipe":n.mode==="wire"?An[n.wireTier].name:lt(n.buildKind).name;if(it(P.confirmName,f),P.confirmBtn.hidden=n.mode!=="build"||!l,l&&n.buildKind){const h=lt(n.buildKind);P.confirmBtn.replaceChildren(document.createTextNode("BUILD"));const p=n.pendingBuildHex?n.tiles.get(de(n.pendingBuildHex.q,n.pendingBuildHex.r)):void 0,m=Sv(n.buildKind,p).map(g=>Q("span","hv-synergy",g));if(p&&ju(n.buildKind)){const g=jo(n,n.buildKind,p),_=yv(n,n.buildKind,p,h.genW),b=Q("span","hv-eff",`${_} W`);b.style.setProperty("--eff",Mv(g)),m.unshift(b)}else m.unshift(Q("span","hv-eff",Rr(h.costIron,h.costCrystal)));P.confirmBadges.replaceChildren(...m),P.confirmBadges.hidden=m.length===0}else{const h=n.mode==="pipe"?n.pipeFromId?"PIPE · ●":"PIPE":n.mode==="wire"?n.wireFromId?`${An[n.wireTier].short} · ●`:An[n.wireTier].short:"";P.confirmBadges.replaceChildren(...h?[Q("span","hv-synergy",h)]:[]),P.confirmBadges.hidden=!h}}else P.confirmBadges.hidden=!0,P.confirmBtn.hidden=!0;d3(n),f3(n),l3(n),i3(n),JT(n),s3(n),st(P.powerFill,"is-overcharge",(P.powerFill.style.width||"")==="100%"),st(P.specialFill,"is-overcharge",(P.specialFill.style.width||"")==="100%"),n.toastT>0&&n.toast&&n.toast!==zu&&xn(n.toast),n.toastT<=0&&(zu="");const c=n.phase==="victory"||n.phase==="defeat";st(P.end,"is-on",c),st(P.end,"is-win",n.phase==="victory"),st(P.end,"is-lose",n.phase==="defeat"),c&&(it(P.endTitle,n.phase==="victory"?"Victory":"Defeat"),it(P.endWaves,String(n.phase==="victory"?n.maxWaves:Math.max(1,n.wave))),it(P.endKills,String(n.kills)),it(P.endBuilt,String(n.built)))}function xn(n){P&&(zu=n,it(P.toast,n),st(P.toast,"is-on",!0),st(P.toast,"is-tier",n.startsWith("BASE TIER")),window.clearTimeout(tp),tp=window.setTimeout(()=>{P&&(st(P.toast,"is-on",!1),st(P.toast,"is-tier",!1))},n.startsWith("BASE TIER")?4600:2200))}function Pl(n){Oi=n,$m()}function d3(n){if(!P)return;const e=P.inspect.classList.contains("is-on"),t=P.confirm.classList.contains("is-on"),i=P.unlock.classList.contains("is-on"),r=P.build.classList.contains("is-on"),s=n.phase==="prep"&&!e&&!t&&!i&&!r;if(st(P.intel,"is-on",s),!s)return;const o=mx(n);it(P.intelWave,`WAVE ${o} INTEL`);const a=Ix(n),l=a.map(c=>`${c.kind}:${c.count}`).join("|");P.intelChips.dataset.key!==l&&(P.intelChips.dataset.key=l,P.intelChips.replaceChildren(...a.map(c=>{const u=Sd[c.kind],d=xt("hv-intel-chip",u.name);return d.style.setProperty("--intel",u.color),d.append(Q("span","hv-intel-name",u.name.split(" ")[0]??u.name),Q("span","hv-intel-count",`×${c.count}`)),Mo(d,()=>As(ep(c.kind,o,c.kind==="boss"?o>=10?"leviathan":"titan":null),{kind:"enemy",id:c.kind}),()=>As(ep(c.kind,o,c.kind==="boss"?o>=10?"leviathan":"titan":null),{kind:"enemy",id:c.kind})),d})))}function f3(n){if(!P)return;const e=n.enemies.find(r=>r.kind==="boss"&&r.hp>0);if(st(P.bossBar,"is-on",!!e&&n.phase==="combat"),!e)return;it(P.bossName,Ic(e.bossId).toUpperCase());const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100));P.bossFill.style.width=`${t}%`;const i=e.maxShield>0?` · SH ${Math.ceil(e.shield)}`:"";it(P.bossHp,`${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}${i}`)}function Km(n){xs=n,P&&(P.muteBtn.replaceChildren(wn(xs?"mute":"sound"),Q("span",void 0,xs?"Sound OFF":"Sound ON")),P.muteBtn.setAttribute("aria-label",xs?"Sound OFF":"Sound ON"),st(P.muteBtn,"is-off",xs))}const ri=document.querySelector("#game"),h3=document.querySelector("#ui");let j=sc();const Zt=GE(),Jm=dT(Zt),Fe=ng();let sp=performance.now(),Ll=!1,Dl=!1;function p3(){Ja(ri),c3(h3,{onMode:t=>{Fe.play("tap"),To(j,t)},onBuild:t=>{if(Fe.play("tap"),Dn(j)){xn("Wave Active — Build Locked"),Fe.play("deny");return}if(!vc(j,t)){Fe.play("deny");return}j.newTech=j.newTech.filter(i=>i!==t),j.mode="build",j.buildKind=t,j.pendingBuildHex=null,nr()},onNewMap:()=>{Fe.play("tap"),j=sc(),Zt.x=0,Zt.y=0},onSendWave:()=>{j.phase==="prep"&&(Fe.play("horn"),y0(j))},onRetry:()=>{Fe.play("tap"),j=sc(j.seed)},onMute:()=>{Fe.unlock(),Fe.setMuted(!Fe.muted()),Km(Fe.muted())},onZoom:t=>{const i=t>0?1.28:.78125;Zt.zoomTarget=Math.max(Rs,Math.min(ko,(Zt.zoomTarget||Zt.zoom)*i))},onSpeed:()=>{c_(j),Fe.play("tap")},onUpgrade:()=>{const t=p_(j);t&&(xn(t),Fe.play(t.includes("increased")||t.includes("specialization")?"upgrade":"deny"))},onSell:()=>{const t=v_(j);t&&(xn(t),Fe.play("unwire"))},onDismissOnboard:()=>Fe.play("tap"),onWireTier:t=>{if(!xc(j,t)){Fe.play("deny");return}j.newTech=j.newTech.filter(i=>i!==`wire${t}`),To(j,"wire"),g_(j,t),nr(),Fe.play("chirp")},onPipeTool:()=>{To(j,"pipe"),nr(),Fe.play("chirp")},onBranch:t=>{const i=m_(j,t);i&&(xn(i),Fe.play(i.includes("locked")?"upgrade":"deny"))},onDismissInspect:()=>{Yc(j)},onUpgradeWire:()=>{if(!j.selectedWireId){xn("Select a cable"),Fe.play("deny");return}const t=T0(j,j.selectedWireId);t&&(xn(t),Fe.play(t.includes("online")?"upgrade":"deny"))},onConfirmBuild:()=>{const t=S0(j);t&&(xn(t),Fe.play(t.includes("online")?"place":"deny")),t?.includes("online")&&nr()},onCancelBuild:()=>{u_(j),nr(),Fe.play("tap")},onDeleteWire:()=>{const t=E0(j);t&&(xn(t),Fe.play(t.includes("deleted")?"wiresnap":"deny"))},onDeletePipe:()=>{const t=w0(j);t&&(xn(t),Fe.play(t.includes("deleted")?"unwire":"deny"))},onExpand:()=>{const t=b0(j);t&&(xn(t),Fe.play(t.includes("claimed")?"claim":"deny"))},onPipeHq:()=>{const t=d_(j);t&&(xn(t),Fe.play(t.includes("locked")?"wire":"deny"))},onSpecial:()=>{const t=j.selectedStructureId;if(!t)return;const i=H1(j,t);i?(xn(i),Fe.play("deny")):Fe.play("upgrade")},onDismissUnlock:()=>{j.pendingUnlocks.length&&j.pendingUnlocks.shift(),Fe.play("tap")},onUiClick:()=>{Fe.play("chirp")},onInfoOpen:()=>{Fe.unlock(),Fe.play("info");try{navigator.vibrate?.(12)}catch{}}});const n=()=>Fe.unlock(),e=["touchstart","touchend","pointerdown","click"];for(const t of e)window.addEventListener(t,n,{capture:!0,passive:!0});fT(ri,()=>j,Jm,{onFirstTouch:()=>Fe.unlock(),onHoverHex:t=>{j.hoverHex=t},onTapEmpty:()=>{Yc(j),nr()},onLongPressStructure:t=>{const i=j.structures.get(t);i&&ef(j,i)},onTapHex:(t,i,r,s)=>{if(!((i?Hl(j,i.x,i.y):null)??Vp(j,t.q,t.r))&&j.mode==="inspect"&&!j.selectedWireId&&!j.selectedPipeId&&j.selectedHex&&j.selectedHex.q===t.q&&j.selectedHex.r===t.r){Yc(j);return}const a=j.wires.length,l=j.pipes.length,c=j.iron,u=Xl(j,t,i,r,s);u&&(xn(u),j.toast=u,j.toastT=2),j.iron>c||(j.wires.length>a||j.pipes.length>l?Fe.play("wire"):u&&/need|cannot|Tap|Select|range|iron|crystal|occupied|fog|impassable|unclaimed|Extractor/i.test(u)?Fe.play("deny"):u&&/online|claimed/i.test(u)?Fe.play(u.includes("claimed")?"claim":"place"):Fe.play("tap"))},onRerouteWire:(t,i,r)=>{if(!r){cd(j,t),Fe.play("wiresnap"),xn("Wire disconnected");return}const s=p1(j,t,i,r);Fe.play(s?"wire":"deny"),xn(s?"Wire rerouted":"Cannot reroute there")},onReroutePipe:(t,i,r)=>{if(!r){Ed(j,t),Fe.play("unwire"),xn("Pipe disconnected");return}const s=s_(j,t,i,r);Fe.play(s?"wire":"deny"),xn(s?"Pipe rerouted":"Cannot reroute there")}}),window.addEventListener("resize",()=>Ja(ri)),window.addEventListener("orientationchange",()=>setTimeout(()=>Ja(ri),80)),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{}),requestAnimationFrame(Zm)}function Zm(n){const e=Math.min(.05,(n-sp)/1e3);sp=n,hT(Jm,ri,j,e,a=>{const l=j.structures.get(a);l&&ef(j,l)});const t=j.phase,i=j.hqHp,r=j.kills,s=j.projectiles.length;if(a_(j,e),Array.isArray(j.sfx)&&j.sfx.length){for(const a of j.sfx)Fe.play(a);j.sfx.length=0}if(j.hqHp<i&&Fe.play("hqhit"),j.kills>r)Fe.play(j.enemies.some(a=>a.kind==="shield")?"shatter":"kill");else if(j.projectiles.length>s){const a=j.projectiles[j.projectiles.length-1];a?.kind==="arc"?Fe.play("tesla"):a?.kind==="rail"||a?.kind==="gauss"?Fe.play("rail"):a?.kind==="mortar"||a?.kind==="napalm"?Fe.play("mortar"):a?.kind==="cryo"?Fe.play("cryo"):a?.kind==="prism"?Fe.play("prism"):Fe.play("pulse")}else j.enemies.some(a=>a.hitFlash>.12)&&Fe.play("hit");j.grid.brownout&&!Ll&&(Fe.play("brownout"),Ll=!0),j.grid.brownout||(Ll=!1),j.grid.overload&&!Dl&&(Fe.play("overload"),Dl=!0),j.grid.overload||(Dl=!1),t!=="victory"&&j.phase==="victory"&&Fe.play("victory"),t!=="defeat"&&j.phase==="defeat"&&Fe.play("defeat");const o=j.grid.supplyW>0?j.grid.demandW/j.grid.supplyW:0;Fe.setHum(Math.min(1.4,o),j.grid.brownout),Fe.tick(e),cT(ri,j,Zt),u3(j),requestAnimationFrame(Zm)}p3();window.__hexvolt={getState:()=>j,getCam:()=>Zt,newMap:n=>{j=sc(n),Zt.x=0,Zt.y=0,Zt.zoom=.78,Zt.zoomTarget=.78},setZoom:n=>{Zt.zoom=Math.max(Rs,Math.min(ko,n)),Zt.zoomTarget=Zt.zoom},setCam:(n,e,t)=>{Zt.x=n,Zt.y=e,t!==void 0&&(Zt.zoom=Math.max(Rs,Math.min(ko,t)),Zt.zoomTarget=Zt.zoom)},claim:(n,e)=>_0(j,{q:n,r:e}),place:(n,e,t)=>{const i=M0(j,n,{q:e,r:t});return i||Ln(j,0),i},wire:(n,e)=>{const t=Wp(j,n,e);return t&&Ln(j,0),t},startWave:()=>y0(j),setHover:(n,e)=>{j.hoverHex={q:n,r:e}},getAudio:()=>({muted:Fe.muted(),state:Fe.contextState()}),tap:(n,e,t,i)=>Xl(j,{q:n,r:e},t!==void 0&&i!==void 0?{x:t,y:i}:void 0),screenTap:(n,e)=>{const t=Do(ri,n,e);if(!t)return null;const i=Im(ri,n,e)??void 0;return Xl(j,t,i,Cm(ri,n,e),Rm(ri,n,e))},project:(n,e,t)=>Zd(ri,n,e,t),pipe:(n,e)=>rc(j,n,e),setPipeMode:()=>To(j,"pipe"),confirmBuild:()=>S0(j),expandSelected:()=>b0(j),selectWire:n=>{j.selectedWireId=n,j.selectedPipeId=null,j.selectedHex=null,j.selectedStructureId=null},selectPipe:n=>{j.selectedPipeId=n,j.selectedWireId=null,j.selectedHex=null,j.selectedStructureId=null},deleteWire:()=>E0(j),deletePipe:()=>w0(j),setMode:n=>To(j,n),setBuild:n=>{j.mode="build",j.buildKind=n,j.pendingBuildHex=null},upgrade:(n,e)=>{const t=Td(j,n,e);return t||Ln(j,0),t},grant:(n=0,e=0,t=0)=>{j.iron+=n,j.crystal+=e,j.rare+=t},modelInfo:n=>uT(n),chargeHq:n=>{Zu(j,n),Ln(j,0)},setHqTier:n=>{cv(j,n),Ln(j,0)},slay:()=>{fx(j)},spawn:(n,e,t)=>{h0(j,n,{q:e,r:t});const i=j.enemies[j.enemies.length-1];if(!i)return;const r=tt(e,t);i.x=r.x,i.y=r.y,i.path=[{q:e,r:t},{q:0,r:0}],i.pathIndex=0},setWave:n=>{j.wave=Math.max(0,Math.floor(n))},revealAll:()=>{for(const n of j.tiles.values())n.visible=!0,n.explored=!0}};
