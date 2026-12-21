(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const hf=.86,fo=58,ng={hit:.04,pulse:.052,tesla:.07,rail:.09,mortar:.1,cryo:.06,prism:.055,boom:.07,shatter:.08,kill:.05,hqhit:.08,overload:.18,wiresnap:.08};function ig(){const n=window;return window.AudioContext??n.webkitAudioContext??null}function pf(){const n=navigator;try{n.audioSession&&(n.audioSession.type="playback")}catch{}}function rg(n){return n<=0?0:n>=1?1:n}function sg(n){const e=Math.floor(n.sampleRate*1.5),t=n.createBuffer(1,e,n.sampleRate),i=t.getChannelData(0);let r=0;for(let s=0;s<e;s++){const o=Math.random()*2-1;r=r*.86+o*.14,i[s]=o*.72+r*.28}return t}function Zc(n){for(const e of n)try{e.disconnect()}catch{}}function og(){let n=null,e=null,t=null,i=!1,r=null,s=null,o=null,a=null,l=null,c=null,u=null,d=null,f=!1,h=0,p=!1,v=0,m=0,g=!1,_=!1;const b={};function M(){return n?n.currentTime:0}function T(){!e||!n||e.gain.setValueAtTime(i?0:hf,n.currentTime)}function A(){return n!==null&&e!==null&&t!==null}function x(R){const P=R.createBuffer(1,1,22050),W=R.createBufferSource();W.buffer=P;const z=R.createGain();z.gain.value=1e-4,W.connect(z),z.connect(e??R.destination),W.start(0)}function S(){if(!A()||i)return;const R=M();N("square",1480,920,.05,.16,.002,R),N("triangle",1860,1240,.08,.2,.003,R+.03),N("sine",2480,1760,.11,.12,.004,R+.07),N("square",740,520,.06,.08,.002,R+.02)}function D(){if(!A()||i)return;const R=M();N("sine",660,660,.09,.28,.004,R),N("triangle",990,990,.12,.22,.005,R+.07),N("sine",1320,1180,.14,.16,.006,R+.14)}function L(){G(),Q(),_&&(_=!1,D())}function k(R){if(pf(),n)x(n);else{const W=ig();if(!W)return;n=new W,e=n.createGain(),e.gain.value=i?0:hf;const z=n.createDynamicsCompressor();z.threshold.value=-16,z.knee.value=10,z.ratio.value=3.4,z.attack.value=.003,z.release.value=.14,e.connect(z),z.connect(n.destination),t=sg(n),x(n)}const P=!g||!!(R?.chime&&!g);g=!0,P&&!i&&(_=!0),n.state!=="running"?n.resume().then(()=>L()).catch(()=>{}):L()}function G(){!n||!e||!t||f||(r=n.createGain(),r.gain.value=0,r.connect(e),s=n.createOscillator(),s.type="sine",s.frequency.value=fo,o=n.createGain(),o.gain.value=.42,s.connect(o),o.connect(r),s.start(),a=n.createOscillator(),a.type="square",a.frequency.value=fo*2,l=n.createGain(),l.gain.value=0,a.connect(l),l.connect(r),a.start(),c=n.createBufferSource(),c.buffer=t,c.loop=!0,u=n.createBiquadFilter(),u.type="lowpass",u.frequency.value=200,u.Q.value=.7,d=n.createGain(),d.gain.value=0,c.connect(u),u.connect(d),d.connect(r),c.start(),f=!0)}function Q(){if(!n||!f||!r||!s||!a||!l||!u||!d)return;const R=n.currentTime,P=h,W=p,z=P*(W?.5:.28);r.gain.setTargetAtTime(z,R,.08),l.gain.setTargetAtTime(W?.08+P*.12:0,R,.06),d.gain.setTargetAtTime(P*(W?.28:.07),R,.08),u.frequency.setTargetAtTime(W?980:210,R,.1),s.frequency.setTargetAtTime(W?46:fo+P*10,R,.12),a.frequency.setTargetAtTime(W?92+P*18:fo*2,R,.12)}function F(R,P,W,z){const oe=n.createGain(),ce=Math.max(.003,P),le=Math.max(.01,W);return oe.gain.setValueAtTime(1e-4,z),oe.gain.exponentialRampToValueAtTime(Math.max(2e-4,R),z+ce),oe.gain.exponentialRampToValueAtTime(1e-4,z+ce+le),oe.connect(e),oe}function Y(R,P,W,z,oe){const ce=n.createGain(),le=Math.max(.003,P),xe=Math.max(.01,W),Ie=Math.max(.02,z),ue=Math.max(2e-4,R);return ce.gain.setValueAtTime(1e-4,oe),ce.gain.exponentialRampToValueAtTime(ue,oe+le),ce.gain.setValueAtTime(ue,oe+le+xe),ce.gain.exponentialRampToValueAtTime(1e-4,oe+le+xe+Ie),ce.connect(e),ce}function N(R,P,W,z,oe,ce=.004,le=M()){if(!n)return;const xe=n.createOscillator();xe.type=R,xe.frequency.setValueAtTime(Math.max(20,P),le),W!==null&&xe.frequency.exponentialRampToValueAtTime(Math.max(20,W),le+z);const Ie=F(oe,ce,z,le);xe.connect(Ie),xe.start(le),xe.stop(le+ce+z+.02),xe.onended=()=>Zc([xe,Ie])}function V(R,P,W,z,oe,ce,le=.012,xe=M()){if(!n)return;const Ie=n.createOscillator();Ie.type=R;const ue=le+z+oe;Ie.frequency.setValueAtTime(Math.max(20,P),xe),W!==null&&Ie.frequency.exponentialRampToValueAtTime(Math.max(20,W),xe+ue);const Fe=Y(ce,le,z,oe,xe);Ie.connect(Fe),Ie.start(xe),Ie.stop(xe+ue+.03),Ie.onended=()=>Zc([Ie,Fe])}function te(R,P,W,z,oe=1,ce=M()){J(R,P,W,z,z,oe,ce)}function J(R,P,W,z,oe,ce=1,le=M(),xe=.003){if(!n||!t)return;const Ie=n.createBufferSource();Ie.buffer=t,Ie.loop=!0;const ue=n.createBiquadFilter();ue.type=W,ue.frequency.setValueAtTime(Math.max(40,z),le),oe!==z&&ue.frequency.exponentialRampToValueAtTime(Math.max(40,oe),le+R),ue.Q.value=ce;const Fe=F(P,xe,R,le);Ie.connect(ue),ue.connect(Fe),Ie.start(le),Ie.stop(le+R+.03),Ie.onended=()=>Zc([Ie,ue,Fe])}function se(){N("sine",920,640,.05,.28),N("triangle",1380,980,.035,.12)}function fe(){const R=M();N("square",1480,2100,.028,.11,.002,R),N("sine",740,980,.04,.08,.003,R+.012)}function De(){const R=M();N("triangle",620,1240,.05,.16,.004,R),N("sine",1240,1860,.07,.12,.003,R+.03),te(.018,.12,"highpass",2800,.7,R)}function Ve(){const R=M();te(.055,.22,"highpass",1800,.8,R),N("sawtooth",380,2100,.07,.12,.003,R),N("square",1400,2400,.035,.06,.002,R+.02)}function ne(){const R=M();te(.028,.28,"highpass",2800,.7,R),N("square",1680,420,.045,.14,.002,R),N("sawtooth",740,180,.12,.12,.003,R+.012),N("triangle",220,90,.09,.08,.004,R+.02)}function Se(){const R=M();N("sine",180,90,.12,.34,.004,R),N("triangle",520,380,.07,.18,.003,R),te(.05,.18,"bandpass",900,1.2,R),N("sine",240,70,.16,.22,.006,R+.04)}function Re(){const R=M();te(.12,.28,"bandpass",1800,2.4,R),N("sawtooth",220,48,.22,.18,.004,R),N("square",880,140,.16,.1,.003,R+.02),J(.28,.16,"highpass",3200,400,1.6,R+.04)}function ze(){const R=M();N("sawtooth",90,42,.34,.28,.006,R),N("square",1400,220,.28,.12,.003,R),J(.32,.22,"bandpass",2400,280,2.2,R),te(.08,.18,"highpass",4200,.7,R+.02)}function Me(){const R=M();for(let P=0;P<3;P++){const W=R+P*.09;N("sine",160,48,.16,.28,.004,W),te(.1,.2,"lowpass",700,.8,W)}}function Xe(){const R=M();N("triangle",520,980,.18,.16,.008,R),N("sine",1040,420,.22,.12,.006,R+.04),te(.14,.14,"bandpass",2600,1.8,R)}function Dt(){const R=M();for(let P=0;P<6;P++)te(.02,.16,"highpass",2800,.7,R+P*.035),N("square",180,70,.03,.1,.002,R+P*.035)}function He(){const R=M();N("sine",1400,420,.22,.14,.01,R),N("triangle",880,220,.26,.12,.008,R+.03),te(.16,.12,"highpass",3600,.8,R)}function mt(){const R=M();N("square",196,160,.07,.12,.004,R),N("square",147,120,.09,.12,.004,R+.08)}function gt(){const R=M();te(.018,.3,"highpass",3200,.6,R),te(.038,.22,"bandpass",1400,1.6,R),N("sine",168,62,.055,.38,.002,R),N("square",92,48,.04,.1,.002,R),N("triangle",980,420,.028,.08,.002,R)}function je(){const R=M();te(.07,.32,"bandpass",2800,3.2,R),te(.05,.18,"highpass",3600,.8,R+.016),te(.045,.16,"bandpass",1900,2.6,R+.038),te(.04,.14,"highpass",4200,.7,R+.062),N("square",2650,1480,.038,.09,.002,R),N("sawtooth",3180,1720,.032,.07,.002,R+.022),N("square",2100,980,.028,.06,.002,R+.048),N("square",1420,640,.03,.05,.002,R+.07)}function Ht(){const R=M();N("sine",78,24,.28,.48,.004,R),N("sawtooth",2100,140,.14,.2,.002,R),N("square",420,70,.12,.1,.003,R),J(.12,.22,"bandpass",2400,700,1.8,R),te(.06,.16,"highpass",3800,.7,R),N("sine",46,22,.22,.16,.01,R+.04)}function Ot(){const R=M();N("sine",92,38,.16,.4,.004,R),N("triangle",150,70,.1,.12,.003,R),J(.18,.2,"bandpass",380,1600,1.1,R,.008),te(.08,.14,"lowpass",520,.8,R),N("sine",540,1280,.14,.07,.02,R+.03)}function on(){const R=M();N("sine",2093,2480,.16,.16,.006,R),N("triangle",2637,2210,.18,.07,.008,R+.012),N("sine",3136,2790,.14,.05,.01,R+.028),N("sine",1760,1980,.12,.05,.008,R+.02),te(.09,.12,"highpass",5200,.6,R),J(.14,.1,"bandpass",6400,2800,2.4,R+.02)}function Rt(){const R=M();V("sawtooth",740,860,.1,.12,.18,.018,R),V("square",1480,1620,.08,.1,.04,.02,R),V("sine",370,390,.12,.1,.08,.02,R),J(.2,.08,"bandpass",1800,2600,3.4,R,.02),N("sine",2200,1800,.08,.04,.01,R+.04)}function Pn(){const R=M();te(.022,.16,"highpass",2400,.7,R),N("square",1860,920,.026,.1,.002,R),N("sine",240,110,.04,.1,.002,R)}function Nt(){const R=M();te(.09,.24,"bandpass",900,1.2,R),te(.05,.14,"highpass",2200,.7,R),N("sawtooth",380,62,.12,.16,.003,R),N("sine",140,42,.14,.18,.003,R),N("square",210,70,.07,.07,.003,R+.018)}function an(){const R=M();te(.08,.22,"highpass",3400,.6,R),J(.16,.14,"bandpass",5200,1800,1.6,R);const P=[2480,3120,3760,1980,4210];for(let W=0;W<P.length;W++){const z=P[W];N("sine",z,z*.62,.07+W*.012,.07,.002,R+W*.016)}N("triangle",880,240,.12,.08,.003,R+.02)}function cn(){const R=M();N("sine",68,22,.42,.42,.005,R),N("triangle",110,36,.28,.16,.006,R),J(.38,.28,"lowpass",900,180,.7,R,.004),te(.08,.2,"bandpass",700,1.1,R),N("square",180,48,.1,.08,.003,R)}function ln(){const R=M();V("square",118,96,.08,.1,.16,.006,R),V("sawtooth",236,188,.07,.1,.08,.006,R),N("square",92,78,.1,.14,.004,R+.14),N("square",84,70,.12,.12,.004,R+.28),J(.46,.14,"bandpass",280,760,2.6,R),te(.18,.1,"highpass",1800,.8,R+.06)}function B(){const R=M();V("sawtooth",420,280,.16,.08,.22,.02,R),V("square",210,140,.16,.08,.12,.02,R),V("sawtooth",420,280,.16,.08,.22,.02,R+.22),V("square",210,140,.16,.08,.12,.02,R+.22),te(.2,.12,"bandpass",600,1.4,R)}function Yt(){const R=M();V("sawtooth",185,185,.18,.1,.28,.02,R),V("square",185,185,.18,.1,.1,.02,R),V("sawtooth",233,233,.22,.12,.3,.02,R+.22),V("square",233,233,.22,.12,.12,.02,R+.22),N("sine",92,92,.2,.16,.02,R),N("sine",116,116,.24,.16,.02,R+.22)}function Mt(){const R=M();N("sine",523,523,.09,.24,.004,R),N("sine",784,784,.11,.22,.004,R+.07),N("triangle",1046,988,.1,.12,.005,R+.12)}function yt(){const R=M();N("triangle",140,110,.12,.14,.01,R),te(.1,.1,"bandpass",600,1.5,R),N("sine",660,880,.08,.08,.004,R+.06)}function ve(){const R=M();N("sine",392,392,.08,.2,.004,R),N("sine",523,523,.08,.2,.004,R+.07),N("sine",659,659,.09,.2,.004,R+.14),N("sine",784,784,.14,.22,.005,R+.21),N("triangle",1568,1568,.1,.05,.006,R+.21),N("sine",1046,1318,.12,.04,.008,R+.24)}function It(){const R=M();N("sine",110,220,.28,.16,.02,R),te(.22,.16,"lowpass",420,.8,R);const P=[392,523,659,784,1046,1318];for(let W=0;W<P.length;W++){const z=P[W],oe=R+.08+W*.09;N("triangle",z,z,.2,.15,.008,oe),N("sine",z*2,z*2,.16,.05,.006,oe)}V("sine",523,523,.24,.34,.1,.02,R+.64),V("triangle",784,784,.22,.36,.1,.02,R+.64),N("sine",1568,2093,.22,.06,.01,R+.7)}function ke(){const R=M(),P=[392,494,587,784,988];for(let W=0;W<P.length;W++){const z=P[W],oe=R+W*.1;N("triangle",z,z,.18,.14,.01,oe),N("sine",z*2,z*2,.14,.05,.008,oe)}V("sine",392,392,.22,.28,.1,.02,R+.52),V("sine",494,494,.22,.28,.08,.02,R+.52),V("sine",587,587,.22,.28,.08,.02,R+.52),V("triangle",784,784,.2,.3,.1,.02,R+.52)}function We(){const R=M(),P=[392,330,262,196,147];for(let W=0;W<P.length;W++){const z=P[W];N("sawtooth",z,z*.9,.22,.1,.014,R+W*.15),N("sine",z*.5,z*.46,.24,.08,.016,R+W*.15)}N("sine",55,32,.4,.18,.02,R+.7)}function C(){const R=M();N("sine",64,26,.34,.5,.004,R),J(.22,.24,"lowpass",700,220,.7,R),N("square",196,72,.14,.12,.003,R),N("sawtooth",110,48,.18,.1,.004,R+.02),te(.08,.14,"bandpass",480,1.4,R)}function y(){const R=M();V("square",146,118,.1,.12,.18,.004,R),V("sawtooth",292,210,.09,.12,.1,.004,R),N("square",98,72,.12,.14,.003,R+.12),N("square",156,88,.1,.12,.003,R+.22),J(.38,.16,"bandpass",420,1400,2.8,R),te(.14,.12,"highpass",2600,.7,R+.04),te(.1,.1,"bandpass",780,2.2,R+.18)}function X(){const R=M();te(.022,.38,"highpass",3600,.6,R),N("square",2100,380,.038,.24,.002,R),N("sawtooth",960,140,.11,.14,.002,R+.008),N("triangle",280,70,.1,.1,.003,R+.018),J(.09,.12,"bandpass",2400,600,1.4,R+.01)}function he(R){if(!A()||i)return;n.state!=="running"&&n.resume().then(()=>L()).catch(()=>{});const P=M(),W=ng[R];if(W!==void 0){const z=b[R]??-1;if(P-z<W)return;b[R]=P}switch(R){case"tap":se();break;case"chirp":fe();break;case"info":De();break;case"wire":Ve();break;case"unwire":ne();break;case"place":Se();break;case"deny":mt();break;case"pulse":gt();break;case"tesla":je();break;case"rail":Ht();break;case"mortar":Ot();break;case"cryo":on();break;case"prism":Rt();break;case"hit":Pn();break;case"kill":Nt();break;case"shatter":an();break;case"boom":cn();break;case"brownout":ln();break;case"overload":y();break;case"wiresnap":X();break;case"horn":Yt();break;case"claim":Mt();break;case"extract":yt();break;case"upgrade":ve();break;case"victory":ke();break;case"defeat":We();break;case"hqhit":C();break;case"chime":D();break;case"emp":Re();break;case"hyperbeam":ze();break;case"cluster":Me();break;case"flare":Xe();break;case"storm":Dt();break;case"freeze":He();break;case"basetier":It();break;case"klaxon":B();break;case"pickup":S();break}}function re(R){i=R,T(),!R&&A()&&D()}function pe(){return i}function me(){return n?.state??"uninitialized"}function ee(R,P){h=rg(R),p=P,A()&&(G(),Q())}function ie(R){if(!A()||!f||!s||!a||!u)return;const P=R>0?R:0;if(v+=P,m+=P,m<.04)return;m=0;const W=n.currentTime,z=p,oe=z?8.5:2.1,ce=z?7:1.4,le=z?46:fo+h*10,xe=Math.sin(v*oe)*ce;s.frequency.setTargetAtTime(Math.max(28,le+xe),W,.04),z&&(a.frequency.setTargetAtTime(88+Math.sin(v*13)*14,W,.03),u.frequency.setTargetAtTime(820+Math.sin(v*11)*220,W,.05))}return pf(),{unlock:k,setMuted:re,muted:pe,contextState:me,play:he,setHum:ee,tick:ie}}const Ps=.26,Wo=4.8;function mf(n,e){return n>=2?e==="b"?"#10b981":"#f43f5e":n>=1?"#f59e0b":"#38bdf8"}const gf=9,At=28,vp=300,ag=140,cg=22,lg=0,Mo=140,ug=35,dg=24,Is=15,Un=3.05,Go=2.55,xp=4.6,id=1800,Wl=[1,1.28,1.55],Gl=[0,22,40],_p=[0,6,12],On={1:{tier:1,name:"Copper Wire",short:"Copper",capacityW:600,range:2.45,lossPerHex:.045,costIron:0,costCrystal:0},2:{tier:2,name:"HV Armored Cable",short:"HV",capacityW:1800,range:3.45,lossPerHex:.012,costIron:10,costCrystal:1},3:{tier:3,name:"Superconductor Conduit",short:"SC",capacityW:5200,range:4.85,lossPerHex:0,costIron:18,costCrystal:4}},An=[{q:1,r:0},{q:1,r:-1},{q:0,r:-1},{q:-1,r:0},{q:-1,r:1},{q:0,r:1}];function de(n,e){return`${n},${e}`}function Mp(n){const[e,t]=n.split(",").map(Number);return{q:e??0,r:t??0}}function Vl(n,e){return{q:n.q+e.q,r:n.r+e.r}}function we(n,e){const t=n.q-e.q,i=n.r-e.r,r=-t-i;return(Math.abs(t)+Math.abs(i)+Math.abs(r))/2}function Pt(n){return An.map(e=>Vl(n,e))}function Vr(n,e){if(e<=0)return[{...n}];const t=[];let i=Vl(n,{q:An[4].q*e,r:An[4].r*e});for(let r=0;r<6;r++)for(let s=0;s<e;s++)t.push(i),i=Vl(i,An[r]);return t}function fg(n,e){const t=[{...n}];for(let i=1;i<=e;i++)t.push(...Vr(n,i));return t}function Je(n,e,t=At){const i=t*(Math.sqrt(3)*n+Math.sqrt(3)/2*e),r=t*(3/2*e);return{x:i,y:r}}function rd(n,e,t=At){const i=(Math.sqrt(3)/3*n-.3333333333333333*e)/t,r=2/3*e/t;return hg(i,r)}function hg(n,e){const t=-n-e;let i=Math.round(n),r=Math.round(e);const s=Math.round(t),o=Math.abs(i-n),a=Math.abs(r-e),l=Math.abs(s-t);return o>a&&o>l?i=-r-s:a>l&&(r=-i-s),{q:i,r}}function sd(n,e,t=At){const i=[];for(let r=0;r<6;r++){const s=Math.PI/180*(60*r-30);i.push({x:n+t*Math.cos(s),y:e+t*Math.sin(s)})}return i}function zn(n,e){return we(n,{q:0,r:0})<=e}function Xs(n,e){return n.get(de(e.q,e.r))}function Dr(n,e,t){return Math.max(e,Math.min(t,n))}function ct(n,e,t,i){const r=n-t,s=e-i;return Math.hypot(r,s)}function pn(n){const e=n<0?"-":"",t=Math.abs(n);return t>=1e3?`${e}${(t/1e3).toFixed(2)} kW`:`${e}${Math.round(t)} W`}function Kn(n){return Kn.n+=1,`${n}_${Kn.n}_${Math.random().toString(36).slice(2,7)}`}Kn.n=1;function Ec(n){let e=n>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}function sn(n,e,t){let i=t|0;return i=Math.imul(i^n*374761393,668265263),i=Math.imul(i^e*1274126177,2246822519),i^=i>>>13,(i>>>0)/4294967296}function Qc(n,e,t){const i=n*.55+e*.28,r=e*.62,s=Math.floor(i),o=Math.floor(r),a=i-s,l=r-o,c=a*a*(3-2*a),u=l*l*(3-2*l),d=sn(s,o,t),f=sn(s+1,o,t),h=sn(s,o+1,t),p=sn(s+1,o+1,t),v=d+(f-d)*c,m=h+(p-h)*c;return v+(m-v)*u}function Ls(n,e,t){return Qc(n,e,t)*.55+Qc(n*2.1,e*2.1,t+19)*.3+Qc(n*4.3,e*4.3,t+47)*.15}function dr(n,e){const t=e.slice();for(let i=t.length-1;i>0;i--){const r=Math.floor(n()*(i+1)),s=t[i];t[i]=t[r],t[r]=s}return t}const $e={q:0,r:0};function pg(n,e){const t=Ec(n>>>0),i=new Map;for(const s of fg($e,e)){const o=we(s,$e),a=o===0;i.set(de(s.q,s.r),{q:s.q,r:s.r,biome:a?"hq":"plains",resource:null,claimed:o<=1,portal:!1,structureId:a?"hq":null,elevation:a?.35:.3,impassable:!1,visible:!1,explored:!1,landmark:"none"})}mg(i,n,t,e),Mg(i,n,t,e),Tg(i,n,t,e),Mf(i,n,e),Pg(i,n,t,e),jc(i),vf(i),el(i,e),Dg(i),el(i,e),Zg(i,n,e),el(i,e),Fg(i,n),Mf(i,n,e),jc(i),vf(i),kg(i,n),Og(i,n),bf(i,n);const r=Bg(i,t,e);return Hg(i,r,e),Wg(i,t,e),$g(i,n),Kg(i,n,t,e),bf(i,n),Qg(i),jc(i),Vg(i,t,e),{tiles:i,portals:r,radius:e}}function Ze(n,e){return n.get(de(e.q,e.r))}function ws(n){return!!n&&!n.impassable&&n.biome!=="ridge"}function jc(n){const e=n.get(de(0,0));e&&(e.biome="hq",e.resource=null,e.claimed=!0,e.portal=!1,e.structureId="hq",e.elevation=.35,e.impassable=!1)}function vf(n){for(const e of n.values()){const t=we(e,$e);t!==0&&(e.claimed=t<=1,t<=1&&((e.biome==="ridge"||e.biome==="hq")&&(e.biome="plains"),e.impassable=!1,e.portal=!1,e.structureId=null))}}function Nr(n,e,t){return Ls(n,e,t+11)*.7+Ls(n,e,t+73)*.3}function lr(n,e,t){return Ls(n,e,t+211)*.65+Ls(n,e,t+307)*.35}function mg(n,e,t,i){const r=[];for(const c of n.values())we(c,$e)>=2&&r.push({q:c.q,r:c.r});if(r.length===0)return;const s=r.map(c=>({h:c,n:Nr(c.q,c.r,e)})).sort((c,u)=>c.n-u.n),o=.18+t()*.08,a=Math.max(0,Math.min(s.length-1,Math.floor(s.length*(1-o)))),l=s[a]?.n??.58;for(const{h:c,n:u}of s)if(u>=l){const d=Ze(n,c);d&&(d.biome="desert")}gg(n,e,t,i),vg(n,i),xg(n,e,i),_g(n,e)}function gg(n,e,t,i){const r=[];for(const l of n.values()){const c=we(l,$e);c>=3&&c<=Math.max(3,i-1)&&r.push({q:l.q,r:l.r})}if(r.length===0)return;const s=dr(t,r).sort((l,c)=>Nr(c.q,c.r,e+91)-Nr(l.q,l.r,e+91)),o=2+(t()<.5?1:0),a=[];for(const l of s)if(!a.some(c=>we(c,l)<4)&&(a.push(l),a.length>=o))break;for(const l of a){const c=1.5+t()*1.1;for(const u of n.values()){if(we(u,$e)<2||u.biome==="hq")continue;const d=we(u,l);if(d>c+.5)continue;const f=Nr(u.q,u.r,e+91);(d<=c-.35||f>.48)&&(u.biome="desert")}}}function yp(n){const e=new Set;for(const t of n.values())t.biome==="desert"&&e.add(de(t.q,t.r));return e}function od(n,e){const t=new Set;for(const i of n.values())i.biome===e&&t.add(de(i.q,i.r));return t}function qr(n){const e=new Set,t=[];for(const i of n){if(e.has(i))continue;const r=[],s=[i];for(e.add(i);s.length>0;){const o=s.pop();r.push(o);const[a,l]=o.split(","),c={q:Number(a),r:Number(l)};for(const u of Pt(c)){const d=de(u.q,u.r);n.has(d)&&!e.has(d)&&(e.add(d),s.push(d))}}t.push(r)}return t}function vg(n,e){for(const t of qr(yp(n)))if(!(t.length>=3))for(const i of t){const r=n.get(i);r&&r.biome==="desert"&&(r.biome="plains")}for(const t of n.values()){if(t.biome!=="plains"||we(t,$e)<2)continue;let i=0;for(const r of Pt(t))zn(r,e)&&Ze(n,r)?.biome==="desert"&&(i+=1);i>=5&&(t.biome="desert")}}function xg(n,e,t){const i=yp(n);if((qr(i).sort((a,l)=>l.length-a.length)[0]?.length??0)>=8&&i.size>=12)return;let s=null,o=-1;for(const a of n.values()){const l=we(a,$e);if(l<3||l>Math.max(3,t-1))continue;const c=Nr(a.q,a.r,e+91);c>o&&(o=c,s={q:a.q,r:a.r})}if(s)for(const a of n.values())we(a,$e)<2||a.biome==="hq"||we(a,s)<=2&&(a.biome="desert")}function _g(n,e){const t=[...n.values()].filter(o=>o.biome==="desert"),i=[...n.values()].filter(o=>we(o,$e)>=2).length,r=Math.max(12,Math.floor(i*.32));if(t.length<=r)return;t.sort((o,a)=>Nr(o.q,o.r,e)-Nr(a.q,a.r,e));let s=t.length-r;for(const o of t){if(s<=0)break;let a=0;for(const l of Pt(o))Ze(n,l)?.biome==="desert"&&(a+=1);a<=3&&(o.biome="plains",s-=1)}}function Mg(n,e,t,i){const r=Vr($e,i);if(r.length<6)return;const s=t()<.48?2:3,o=r.length,a=Math.floor(t()*o),l=new Set,c=new Set;let u=0;for(let d=0;d<s*6&&u<s;d++){let h=(a+Math.round(u*o/s)+Math.floor((t()-.5)*3)+o)%o,p=0;for(;xf(c,h,o,4)&&p<o;)h=(h+1)%o,p+=1;const v=r[h];if(!v)continue;const m=Math.floor((t()-.5)*Math.max(2,Math.floor(i*.7)));let g=(h+Math.floor(o/2)+m+o)%o;for(p=0;xf(c,g,o,3)&&p<o;)g=(g+1)%o,p+=1;const _=r[g];if(!_||we(v,_)<i)continue;const b=Sg(n,v,_,t,i,l),M=e+140+u*19+d,T=b?wg($a(v,b,i,M,l),$a(b,_,i,M+3,l)):$a(v,_,i,M,l);if(T.length<i+1||!bg(T))continue;const A=new Set(T.map(D=>de(D.q,D.r)));if(A.size<T.length*.9)continue;let x=0,S=0;for(const D of A){l.has(D)&&(x+=1);const[L,k]=D.split(","),G={q:Number(L),r:Number(k)};for(const Q of Pt(G))l.has(de(Q.q,Q.r))&&!A.has(de(Q.q,Q.r))&&(S+=1)}if(!(x>1||S>3)){for(const D of T){const L=Ze(n,D);!L||L.biome==="hq"||(L.biome="stream",l.add(de(D.q,D.r)))}c.add(h),c.add(g),u+=1}}u<2&&yg(n,e,i,l,u)}function yg(n,e,t,i,r){const s=Vr($e,t),o=s.length;if(!(o<6))for(let a=r;a<2;a++){const l=s[Math.floor(a*o/3)%o],c=s[Math.floor(a*o/3+o/2)%o];if(!l||!c)continue;const u=$a(l,c,t,e+900+a,i);for(const d of u){const f=Ze(n,d);!f||f.biome==="hq"||(f.biome="stream",i.add(de(d.q,d.r)))}}}function xf(n,e,t,i){for(const r of n)if(Math.min((e-r+t)%t,(r-e+t)%t)<i)return!0;return!1}function Sg(n,e,t,i,r,s=new Set){const o={q:Math.round((e.q+t.q)/2),r:Math.round((e.r+t.r)/2)},a=we(e,t),l=[],c=[];for(const d of n.values()){const f=we(d,$e);if(f<2||f>Math.max(2,r-3)||d.biome==="hq")continue;const h={q:d.q,r:d.r};s.has(de(h.q,h.r))||we(h,e)<3||we(h,t)<3||we(h,o)>4||(c.push(h),we(e,h)+we(h,t)>=a+2&&l.push(h))}const u=l.length>0?l:c;return u.length===0?null:u[Math.floor(i()*u.length)]??null}function bg(n){for(let e=1;e<n.length;e++){const t=n[e-1],i=n[e];if(!t||!i||we(t,i)!==1)return!1}return n.length>0}function wg(n,e){if(n.length===0)return e;if(e.length===0)return n;const t=n.slice(),i=n[n.length-1],r=i&&e[0]&&i.q===e[0].q&&i.r===e[0].r?1:0;for(let s=r;s<e.length;s++){const o=e[s];o&&t.push(o)}return t}function ad(n,e){if(n<0||e<0)return 0;const t=Math.min((e-n+6)%6,(n-e+6)%6);return t===0?0:t===1?.28:t===2?.85:1.6}function $a(n,e,t,i,r){const s=de(e.q,e.r),o=`${n.q},${n.r},-1`,a=[{key:o,g:0,f:we(n,e)}],l=new Map,c=new Map;l.set(o,null),c.set(o,0);let u=null;for(;a.length>0;){let h=0;for(let _=1;_<a.length;_++)(a[_]?.f??1/0)<(a[h]?.f??1/0)&&(h=_);const p=a.splice(h,1)[0];if(!p)break;if(p.g>(c.get(p.key)??1/0))continue;const v=p.key.split(","),m={q:Number(v[0]),r:Number(v[1])},g=Number(v[2]);if(m.q===e.q&&m.r===e.r){u=p.key;break}for(let _=0;_<6;_++){const b=An[_];if(!b)continue;const M={q:m.q+b.q,r:m.r+b.r};if(!zn(M,t)||M.q===0&&M.r===0)continue;const T=`${M.q},${M.r},${_}`,A=Eg(M,m,n,e,t,i,r,g,_),x=p.g+A;x>=(c.get(T)??1/0)||(l.set(T,p.key),c.set(T,x),a.push({key:T,g:x,f:x+we(M,e)}))}}if(!u)return _f(n,e,t,i,r);const d=[];let f=u;for(;f;){const h=f.split(",");d.push({q:Number(h[0]),r:Number(h[1])}),f=l.get(f)??null}return d.reverse(),d[d.length-1]&&de(d[d.length-1].q,d[d.length-1].r)!==s?_f(n,e,t,i,r):d}function Eg(n,e,t,i,r,s,o,a,l){const c=we(n,$e);let u=1+Ls(n.q,n.r,s)*1.35;u+=sn(n.q,n.r,s+5)*.22,u+=ad(a,l);const d=de(n.q,n.r),f=n.q===t.q&&n.r===t.r||n.q===i.q&&n.r===i.r;if(!f&&c>=r&&(u+=1.45),!f&&c===r-1&&(u+=.2),o.has(d))u+=1.8;else{let v=0;for(const m of Pt(n))m.q===e.q&&m.r===e.r||o.has(de(m.q,m.r))&&(v+=1);v>0&&(u+=1.35*v)}const h=we(e,i);return we(n,i)>h&&(u+=.4),u}function _f(n,e,t,i,r=new Set){const s=[{...n}],o=new Set([de(n.q,n.r)]);let a=n,l=-1;for(let c=0;c<t*4&&!(a.q===e.q&&a.r===e.r);c++){let u=null,d=-1,f=1/0;for(let h=0;h<6;h++){const p=An[h];if(!p)continue;const v={q:a.q+p.q,r:a.r+p.r};if(!zn(v,t)||v.q===0&&v.r===0||o.has(de(v.q,v.r)))continue;const m=de(v.q,v.r),g=we(v,e)+Ls(v.q,v.r,i)*.35+ad(l,h)+(r.has(m)?1.6:0);g<f&&(f=g,u=v,d=h)}if(!u)break;a=u,l=d,o.add(de(a.q,a.r)),s.push({...a})}return s}function Tg(n,e,t,i){const r=[];for(const l of n.values()){const c=we(l,$e);c<3||c>Math.max(3,i-1)||l.biome==="plains"&&r.push({q:l.q,r:l.r})}if(r.length===0)return;const s=dr(t,r).sort((l,c)=>lr(c.q,c.r,e)-lr(l.q,l.r,e)),o=2+(t()<.55?1:0),a=[];for(const l of s)if(!a.some(c=>we(c,l)<4)&&(a.push(l),a.length>=o))break;for(const l of a){const c=1.6+t()*1.15;for(const u of n.values()){if(u.biome!=="plains"||we(u,$e)<3)continue;const d=we(u,l);if(d>c+.45)continue;const f=lr(u.q,u.r,e);(d<=c-.4||f>.5)&&(u.biome="highland")}}Ag(n,i),Rg(n,e)}function Mf(n,e,t){const i=od(n,"highland"),r=qr(i).sort((a,l)=>l.length-a.length);if(i.size>=12&&(r[0]?.length??0)>=6)return;let s=null,o=-1;for(const a of n.values()){if(a.biome!=="plains")continue;const l=we(a,$e);if(l<3||l>Math.max(3,t-1))continue;const c=lr(a.q,a.r,e);c>o&&(o=c,s={q:a.q,r:a.r})}if(s)for(const a of n.values())a.biome==="plains"&&(we(a,$e)<3||we(a,s)<=2&&(a.biome="highland"))}function Ag(n,e){for(const t of qr(od(n,"highland")))if(!(t.length>=4))for(const i of t){const r=n.get(i);r&&r.biome==="highland"&&(r.biome="plains")}for(const t of n.values()){if(t.biome!=="plains"||we(t,$e)<3)continue;let i=0;for(const r of Pt(t))zn(r,e)&&Ze(n,r)?.biome==="highland"&&(i+=1);i>=5&&(t.biome="highland")}}function Rg(n,e){const t=[...n.values()].filter(s=>s.biome==="highland"),i=Math.max(10,Math.floor(n.size*.16));if(t.length<=i)return;t.sort((s,o)=>lr(s.q,s.r,e)-lr(o.q,o.r,e));let r=t.length-i;for(const s of t){if(r<=0)break;s.biome="plains",r-=1}}function Vo(n){return!(!n||n.biome==="hq"||n.biome==="stream"||n.biome==="ridge"||we(n,$e)<2)}function Cg(n){const e=Math.sqrt(3)*n.q+Math.sqrt(3)/2*n.r,t=1.5*n.r;return Math.atan2(t,e)}function Pg(n,e,t,i){const r=2+Math.floor(t()*3),s=new Set;let o=0;for(let a=0;a<36&&o<r;a++){const l=wp(n,e,t,i,s,o,r,a);l.length<4||bp(l)&&Sp(n,l,s,i)&&(o+=1)}o<2&&Lg(n,e,t,i,s,o)}function Sp(n,e,t,i){const r=e.map(s=>{const o=Ze(n,s);return{h:s,biome:o.biome,impassable:o.impassable}});for(const s of e){const o=Ze(n,s);o&&(o.biome="ridge",o.impassable=!0,o.resource=null,t.add(de(s.q,s.r)))}if(!cd(n,i)){for(const s of r){const o=Ze(n,s.h);o&&(o.biome=s.biome,o.impassable=s.impassable,t.delete(de(s.h.q,s.h.r)))}return!1}return!0}function bp(n){if(n.length===0)return!1;const e=new Set(n.map(t=>de(t.q,t.r)));return(qr(e)[0]?.length??0)===e.size}function wp(n,e,t,i,r,s,o,a){const l=Ig(n,t,i,r,s,o,a);if(!l)return yf(n,e,i,r,s,a);const c=[{...l}],u=new Set([de(l.q,l.r)]),d=4+Math.floor(t()*Math.min(4,Math.max(2,i-4))),f=t()<.5?1:-1;let h=l,p=-1;for(;c.length<d;){let v=null,m=-1,g=-1/0;for(let _=0;_<6;_++){const b=An[_];if(!b)continue;const M={q:h.q+b.q,r:h.r+b.r},T=de(M.q,M.r);if(!zn(M,i)||u.has(T)||r.has(T)||!Vo(Ze(n,M))||oc(M,r,2))continue;const x=2.4-Math.abs(we(M,$e)-we(l,$e))*.85-ad(p,_)+(p<0?0:f*.05)+sn(M.q,M.r,e+60+a)*.35;x>g&&(g=x,v=M,m=_)}if(!v)break;c.push(v),u.add(de(v.q,v.r)),h=v,p=m}if(c.length>=4&&t()<.55)for(const v of c.slice()){if(t()>.4)continue;const m=Pt(v).find(g=>{const _=de(g.q,g.r);return u.has(_)||r.has(_)||!zn(g,i)||!Vo(Ze(n,g))?!1:!oc(g,r,2)});m&&(c.push(m),u.add(de(m.q,m.r)))}return c.length>=4&&bp(c)?c:yf(n,e,i,r,s,a)}function Ig(n,e,t,i,r,s,o){const a=r/Math.max(1,s)*Math.PI*2+(e()-.5)*.7,l=[];for(const u of n.values()){const d=we(u,$e);if(d<3||d>Math.max(3,t-1)||!Vo(u))continue;const f={q:u.q,r:u.r};if(oc(f,i,2))continue;let h=Cg(f)-a;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;l.push({h:f,score:Math.abs(h)+o*.001})}if(l.length===0)return null;l.sort((u,d)=>u.score-d.score);const c=l.slice(0,Math.min(8,l.length));return c[Math.floor(e()*c.length)]?.h??l[0]?.h??null}function yf(n,e,t,i,r,s){const o=Math.min(t-1,4+(r+s)%Math.max(1,t-4)),a=Vr($e,Math.max(3,o)),l=Math.floor(sn(r,s,e+77)*a.length);let c=null;for(let h=0;h<a.length;h++){const p=a[(l+h)%a.length];if(p&&!i.has(de(p.q,p.r))&&Vo(Ze(n,p))&&!oc(p,i,2)){c=p;break}}if(!c)return[];const u=[{...c}],d=new Set([de(c.q,c.r)]);let f=c;for(;u.length<5;){const h=Pt(f).find(p=>{const v=de(p.q,p.r);return d.has(v)||i.has(v)||!zn(p,t)||!Vo(Ze(n,p))?!1:Math.abs(we(p,$e)-we(c,$e))<=1});if(!h)break;u.push(h),d.add(de(h.q,h.r)),f=h}return u}function oc(n,e,t){for(const i of e){const[r,s]=i.split(",");if(we(n,{q:Number(r),r:Number(s)})<=t)return!0}return!1}function Lg(n,e,t,i,r,s){for(let o=s;o<2;o++){const a=wp(n,e,t,i,r,o,2,90+o);a.length<4||Sp(n,a,r,i)}}function Dg(n){for(const e of qr(od(n,"ridge")))if(!(e.length>=3))for(const t of e){const i=n.get(t);!i||i.biome!=="ridge"||(i.biome="plains",i.impassable=!1)}}function Ep(n){const e=Vr($e,n),t=[];for(let i=0;i<6;i++)t.push(e.slice(i*n,(i+1)*n));return t}function qo(n,e){const t=new Set,i=n.get(de(0,0));if(!ws(i))return t;const r=[{q:0,r:0}];for(t.add(de(0,0));r.length>0;){const s=r.pop();for(const o of Pt(s)){if(!zn(o,e))continue;const a=de(o.q,o.r);t.has(a)||ws(Ze(n,o))&&(t.add(a),r.push(o))}}return t}function Tp(n,e,t){let i=0;for(const r of n)ws(Ze(e,r))&&t.has(de(r.q,r.r))&&(i+=1);return i}function cd(n,e){const t=qo(n,e);if(!t.has(de(0,0)))return!1;for(const i of Ep(e)){const r=Math.min(2,Math.max(1,i.length));if(Tp(i,n,t)<r)return!1}return!0}function el(n,e){for(let t=0;t<96;t++){if(cd(n,e))return;const i=qo(n,e);let r=!1;for(const s of Ep(e)){const o=Math.min(2,Math.max(1,s.length));if(!(Tp(s,n,i)>=o)&&Ap(n,e,s,i)){r=!0;break}}if(!r&&!Ug(n))return}}function Ap(n,e,t,i){const r=t.filter(s=>{const o=Ze(n,s);return o&&o.biome!=="hq"});r.sort((s,o)=>{const a=ws(Ze(n,s))&&i.has(de(s.q,s.r))?1:0,l=ws(Ze(n,o))&&i.has(de(o.q,o.r))?1:0;return a-l});for(const s of r){if(ws(Ze(n,s))&&i.has(de(s.q,s.r)))continue;const o=Ng(n,$e,s,e);if(o.length===0)continue;let a=!1;for(const l of o){const c=Ze(n,l);c&&(c.biome==="ridge"||c.impassable)&&(c.biome=we(c,$e)>=3&&sn(c.q,c.r,19)>.55?"highland":"plains",c.impassable=!1,a=!0)}if(a)return!0}return!1}function Ng(n,e,t,i){const r=de(e.q,e.r),s=de(t.q,t.r),o=[{key:r,g:0,f:we(e,t)}],a=new Map,l=new Map;a.set(r,null),l.set(r,0);let c=!1;for(;o.length>0;){let f=0;for(let g=1;g<o.length;g++)(o[g]?.f??1/0)<(o[f]?.f??1/0)&&(f=g);const h=o.splice(f,1)[0];if(!h)break;if(h.g>(l.get(h.key)??1/0))continue;if(h.key===s){c=!0;break}const[p,v]=h.key.split(","),m={q:Number(p),r:Number(v)};for(const g of Pt(m)){if(!zn(g,i))continue;const _=Ze(n,g);if(!_)continue;const b=de(g.q,g.r),M=_.biome==="ridge"||_.impassable?6:1,T=h.g+M;T>=(l.get(b)??1/0)||(a.set(b,h.key),l.set(b,T),o.push({key:b,g:T,f:T+we(g,t)}))}}if(!c)return[];const u=[];let d=s;for(;d;){const[f,h]=d.split(",");u.push({q:Number(f),r:Number(h)}),d=a.get(d)??null}return u.reverse(),u}function Ug(n){for(const e of n.values())if(e.biome==="ridge"&&!(we(e,$e)<2))return e.biome="plains",e.impassable=!1,!0;return!1}function Fg(n,e){const t=[...n.values()].filter(a=>a.biome==="plains").length,i=Math.max(24,Math.floor(n.size*.28));if(t>=i)return;const r=[...n.values()].filter(a=>a.biome==="highland").sort((a,l)=>lr(a.q,a.r,e)-lr(l.q,l.r,e));let s=i-t,o=r.length;for(const a of r){if(s<=0||o<=12)break;a.biome="plains",o-=1,s-=1}}function kg(n,e){for(const t of n.values()){const i=sn(t.q,t.r,e+501),r=sn(t.q,t.r,e+777);switch(t.biome){case"hq":t.elevation=.35,t.impassable=!1;break;case"stream":t.elevation=.05+i*.13,t.impassable=!1;break;case"desert":t.elevation=.12+i*.16,t.impassable=!1;break;case"plains":t.elevation=.22+i*.18,t.impassable=!1;break;case"highland":t.elevation=.55+i*.3,t.impassable=!1;break;case"ridge":t.elevation=.9+i*.35+r*.15,t.impassable=!0;break}}}function Og(n,e){for(const t of n.values()){if(t.biome==="stream"||t.biome==="hq"||t.biome==="ridge")continue;let i=0;for(const s of Pt(t))Ze(n,s)?.biome==="stream"&&(i+=1);if(i===0)continue;const r=.06+sn(t.q,t.r,e+909)*.05+Math.min(2,i)*.015;t.biome==="desert"?t.elevation=Dr(t.elevation+r,.16,.34):t.biome==="plains"?t.elevation=Dr(t.elevation+r,.28,.48):t.biome==="highland"&&(t.elevation=Dr(t.elevation+r*.5,.58,.88))}}function Bg(n,e,t){const i=[],r=Vr($e,t).filter(u=>!(u.q===0&&u.r===0));if(r.length===0)return i;const s=Math.min(r.length,e()<.5?3:4),o=r.length,a=Math.floor(e()*o),l=new Set,c=qo(n,t);for(let u=0;u<s;u++){let d=(a+Math.round(u*o/s))%o,f=0;for(;l.has(de(r[d].q,r[d].r))&&f<o;)d=(d+1)%o,f+=1;const h=zg(n,r,d,l,c);if(!h)continue;const p=Ze(n,h);!p||p.biome==="hq"||(p.portal=!0,p.claimed=!1,p.resource=null,p.impassable=!1,l.add(de(h.q,h.r)),i.push({q:h.q,r:h.r}))}return i}function zg(n,e,t,i,r){const s=e.length;for(let o=0;o<s;o++){const a=o===0?[0]:[o,-o];for(const l of a){const c=(t+l+s*4)%s,u=e[c];if(!u)continue;const d=de(u.q,u.r);if(i.has(d)||!r.has(d))continue;const f=Ze(n,u);if(!(!f||f.biome==="hq")&&!(f.biome==="ridge"||f.impassable))return u}}for(let o=0;o<s;o++){const a=e[(t+o)%s];if(!a)continue;const l=de(a.q,a.r);if(i.has(l)||!r.has(l))continue;const c=Ze(n,a);if(!(!c||c.biome==="hq"))return c.biome="plains",c.impassable=!1,a}return null}function Hg(n,e,t){const i=Vr($e,t);for(let r=0;r<e.length;r++){const s=e[r];if(!s)continue;let o=qo(n,t);if(o.has(de(s.q,s.r)))continue;const a=new Set(e.map(d=>de(d.q,d.r)));a.delete(de(s.q,s.r));let l=null,c=1/0;for(const d of i){const f=de(d.q,d.r);if(a.has(f)||!o.has(f))continue;const h=Ze(n,d);if(!h||h.biome==="ridge"||h.impassable)continue;const p=we(d,s);p<c&&(c=p,l=d)}const u=Ze(n,s);if(u&&(u.portal=!1),l){const d=Ze(n,l);d&&(d.portal=!0,d.claimed=!1,d.resource=null,d.impassable=!1),e[r]={q:l.q,r:l.r};continue}u&&(u.portal=!0),Ap(n,t,[s],o),o=qo(n,t),!o.has(de(s.q,s.r))&&u&&(u.biome=u.biome==="ridge"?"plains":u.biome,u.impassable=!1)}}function Wg(n,e,t){const i=3+Math.floor(e()*2),r=[];for(let c=0;c<i;c++){const u=To(n,e,t,"iron",r,3);if(!u)break;r.push(u);const d=2+Math.floor(e()*3),f=Xg(n,u,d,e,t,"iron");for(const h of f)ci(n,h,"iron")}const s=4+Math.floor(e()*3),o=[];for(let c=0;c<s;c++){const u=To(n,e,t,"crystal",o,2);if(!u)break;if(o.push(u),ci(n,u,"crystal"),e()<.4){const d=dr(e,Pt(u)).find(f=>Ds(n,f,t,"crystal"));d&&ci(n,d,"crystal")}}const a=2+Math.floor(e()*3),l=[];for(let c=0;c<a;c++){const u=To(n,e,t,"rare",l,2);if(!u)break;l.push(u),ci(n,u,"rare")}tl(n,e,t,"iron",6),tl(n,e,t,"crystal",4),tl(n,e,t,"rare",2),Cp(n,e,t)}function Rp(n){const e=new Set;for(const t of n.values())t.resource==="iron"&&e.add(de(t.q,t.r));return qr(e).map(t=>t.map(i=>{const[r,s]=i.split(",");return{q:Number(r),r:Number(s)}}))}function Gg(n){return Rp(n).some(e=>e.length>=2&&e.some(t=>we(t,$e)<=3&&we(t,$e)>=2))}function Sf(n,e,t){if(!zn(e,t))return!1;const i=we(e,$e);if(i<2||i>3)return!1;const r=Ze(n,e);return!(!r||r.biome==="hq"||r.biome==="ridge"||r.biome==="stream"||r.portal||r.impassable||r.resource)}function Vg(n,e,t){if(Gg(n))return;const i=[];for(const a of n.values()){const l={q:a.q,r:a.r};Sf(n,l,t)&&we(l,$e)===2&&i.push(l)}if(i.length===0)for(const a of n.values()){const l={q:a.q,r:a.r};Sf(n,l,t)&&i.push(l)}if(i.length===0)for(const a of n.values())we(a,$e)!==2||a.biome==="hq"||a.portal||(a.biome="plains",a.impassable=!1,a.resource=null,a.landmark="none",i.push({q:a.q,r:a.r}));dr(e,i);const r=i[0];if(!r)return;const s=Ze(n,r);s&&(s.resource=null,s.landmark="none",(s.biome==="ridge"||s.biome==="stream")&&(s.biome="plains"),s.impassable=!1),ci(n,r,"iron");const o=dr(e,Pt(r)).find(a=>{const l=Ze(n,a);if(!l||l.biome==="hq"||l.portal)return!1;const c=we(a,$e);return c>=2&&c<=4&&l.biome!=="ridge"&&!l.impassable&&l.biome!=="stream"});if(o){const a=Ze(n,o);a&&(a.resource=null,a.landmark="none",a.biome==="ridge"&&(a.biome="plains"),a.impassable=!1),ci(n,o,"iron")}Cp(n,e,t)}function Cp(n,e,t){for(const i of Rp(n)){if(i.length>=2)continue;const r=i[0];if(!r)continue;const s=new Set([de(r.q,r.r)]),o=dr(e,Pt(r)).find(d=>Ds(n,d,t,"iron")&&!Xo(n,d,s));if(o){ci(n,o,"iron");continue}const a=Ze(n,r);a&&(a.resource=null);const l=To(n,e,t,"iron",[],2);if(!l)continue;ci(n,l,"iron");const c=new Set([de(l.q,l.r)]),u=Pt(l).find(d=>Ds(n,d,t,"iron")&&!Xo(n,d,c));u&&ci(n,u,"iron")}}function qg(n,e){return n==="iron"?{min:3,max:Math.min(e,5)}:n==="crystal"?{min:Math.min(4,e),max:Math.min(e,7)}:{min:Math.min(e,6),max:e}}function To(n,e,t,i,r,s){const o=qg(i,t),a=[],l=[];for(const u of n.values()){const d={q:u.q,r:u.r};if(!Ds(n,d,t,i)||r.some(h=>we(h,d)<s)||i==="iron"&&Xo(n,d,new Set))continue;const f=we(d,$e);l.push(d),f>=o.min&&f<=o.max&&a.push(d)}const c=a.length>0?a:l;return c.length===0?null:c[Math.floor(e()*c.length)]??null}function Ds(n,e,t,i){if(!zn(e,t))return!1;const r=we(e,$e);if(i==="iron"?r<2:r<3)return!1;const s=Ze(n,e);if(!s||s.biome==="hq"||s.biome==="ridge"||s.portal||s.impassable||s.resource||s.biome==="stream"||i==="iron"&&r>Math.min(5,t))return!1;if(i==="crystal"){const o=Math.min(4,Math.max(3,t-2)),a=Math.min(t,7);if(r<o||r>a)return!1}return!(i==="rare"&&r<Math.min(6,t))}function Xg(n,e,t,i,r,s){const o=[{...e}],a=new Set([de(e.q,e.r)]);for(;o.length<t;){const l=[];for(const u of o)for(const d of Pt(u)){const f=de(d.q,d.r);a.has(f)||Ds(n,d,r,s)&&(Xo(n,d,a)||l.push(d))}if(l.length===0)break;const c=l[Math.floor(i()*l.length)];if(!c)break;o.push(c),a.add(de(c.q,c.r))}return o}function Xo(n,e,t){for(const i of Pt(e)){const r=de(i.q,i.r);if(!t.has(r)&&Ze(n,i)?.resource==="iron")return!0}return!1}function ci(n,e,t){const i=Ze(n,e);!i||i.biome==="hq"||i.biome==="ridge"||i.portal||(i.resource=t)}function tl(n,e,t,i,r){let s=0;for(const o of n.values())o.resource===i&&(s+=1);for(;s<r;){const o=To(n,e,t,i,[],0);if(!o)break;if(ci(n,o,i),s+=1,i==="iron"&&s<r){const a=Pt(o).find(l=>Ds(n,l,t,"iron")&&!Xo(n,l,new Set([de(o.q,o.r)])));a&&(ci(n,a,"iron"),s+=1)}}}function $g(n,e){for(const t of n.values()){const i=we(t,$e);t.claimed=i<=1&&!t.portal,t.biome==="ridge"?(t.impassable=!0,t.resource=null,(t.elevation<1.6||t.elevation>2.4)&&(t.elevation=1.7+sn(t.q,t.r,e+501)*.55)):t.impassable=!1,(t.biome==="hq"||t.portal||t.biome==="ridge")&&(t.resource=null),i!==0&&(t.structureId=null),t.landmark||(t.landmark="none")}}function bf(n,e){for(const t of n.values()){const i=sn(t.q,t.r,e+1201);t.biome==="hq"?t.elevation=.42:t.biome==="stream"?t.elevation=.03+i*.05:t.biome==="highland"?t.elevation=1.28+i*.42:t.biome==="ridge"?t.elevation=1.78+i*.52:t.biome==="desert"?t.elevation=.18+i*.12:t.biome==="plains"&&(t.elevation=.26+i*.14)}}function Yg(n,e){return e.biome!=="stream"||e.portal?!1:Pt(e).filter(i=>{const r=Ze(n,i);return r&&r.biome!=="stream"&&r.biome!=="ridge"&&!r.impassable}).length>=2}function Kg(n,e,t,i){for(const c of n.values())c.landmark="none",c.biome==="desert"&&sn(c.q,c.r,e+1303)>.28&&(c.landmark="saltflat"),c.biome==="stream"&&sn(c.q,c.r,e+1409)>.52&&(c.landmark="rapids"),Yg(n,c)&&sn(c.q,c.r,e+1511)>.42&&(c.landmark="bridge",c.elevation=.2);const r=[...n.values()].filter(c=>c.biome==="highland"&&we(c,$e)>=3&&!c.portal&&!c.resource);dr(t,r);let s=0;for(const c of r){if(s>=4)break;c.landmark="geothermal",s+=1}const o=[...n.values()].filter(c=>{const u=we(c,$e);return u>=4&&u<=i-1&&!c.portal&&!c.resource&&c.biome!=="ridge"&&c.biome!=="hq"&&c.biome!=="stream"&&c.landmark==="none"});dr(t,o),o.slice(0,5).forEach((c,u)=>{c.landmark=u<3?"relic":"capacitor"});const l=[...n.values()].filter(c=>we(c,$e)>=3&&c.biome==="plains"&&c.landmark==="none"&&!c.resource&&!c.portal&&!Jg(n,c)&&sn(c.q,c.r,e+1703)>.74);for(const c of l)c.landmark="thicket"}function Jg(n,e){for(let t=0;t<3;t++){const i=Ze(n,{q:e.q+An[t].q,r:e.r+An[t].r}),r=Ze(n,{q:e.q+An[t+3].q,r:e.r+An[t+3].r}),s=o=>!!(o&&(o.biome==="ridge"||o.biome==="highland"));if(s(i)&&s(r))return!0}return!1}function Zg(n,e,t){const i=[...n.values()].filter(s=>{const o=we(s,$e);return o>=3&&o<=t-2&&!s.portal&&s.biome!=="hq"&&s.biome!=="ridge"&&s.biome!=="stream"&&!s.resource}).sort((s,o)=>sn(s.q,s.r,e+1811)-sn(o.q,o.r,e+1811));let r=0;for(const s of i){if(r>=4)break;for(let o=0;o<3;o++){const a=An[o],l=An[o+3],c=Ze(n,{q:s.q+a.q,r:s.r+a.r}),u=Ze(n,{q:s.q+l.q,r:s.r+l.r});if(!c||!u||c.biome==="hq"||u.biome==="hq"||c.portal||u.portal||c.resource||u.resource||we(c,$e)<=2||we(u,$e)<=2||c.biome==="stream"||u.biome==="stream")continue;const d=[{tile:c,biome:c.biome,impassable:c.impassable},{tile:u,biome:u.biome,impassable:u.impassable}];if(c.biome="ridge",c.impassable=!0,u.biome="ridge",u.impassable=!0,s.biome!=="ridge"){if(!cd(n,t)){for(const f of d)f.tile.biome=f.biome,f.tile.impassable=f.impassable;continue}r+=1;break}}}}function Qg(n){for(const e of n.values()){if(e.biome!=="stream"||e.landmark==="bridge")continue;Pt(e).some(i=>{const r=Ze(n,i);return!!(r&&(r.elevation>e.elevation+.32||r.biome==="ridge"||r.biome==="highland"))})&&(e.landmark="rapids")}}const jg=.2,e1={1:2500,2:5e3,3:8e3},t1={1:300,2:360,3:440,4:540},n1={1:140,2:165,3:195,4:230},i1={hq:1,waterMill:1,windTurbine:1,solarArray:1,pylon:1,extractor:1,pulse:1,tesla:1,capacitor:2,mortar:2,cryo:2,fusion:3,railgun:3,prism:3},r1={1:1,2:2,3:3},s1={2:[{key:"wire2",icon:"wire",name:"HV Wire",blurb:"Heavy trunk cable rated for 1800 W."},{key:"capacitor",icon:"capacitor",name:"Capacitor",blurb:"Stores surplus joules to ride out a brownout."},{key:"mortar",icon:"mortar",name:"Plasma Mortar",blurb:"Lobs splash shells into packed enemy groups."},{key:"cryo",icon:"cryo",name:"Cryo Emitter",blurb:"Freezes enemies caught inside its chill radius."},{key:"upgrade2",icon:"upgrade",name:"Tier 2 Upgrades",blurb:"Structures can take their second combat tier."}],3:[{key:"wire3",icon:"wire",name:"Superconductor",blurb:"Zero-loss backbone cable rated for 5200 W."},{key:"fusion",icon:"fusion",name:"Fusion Reactor",blurb:"High-output plant fed by heat, water, and veins."},{key:"railgun",icon:"railgun",name:"Hyper Railgun",blurb:"Long-range lance that punches a firing line."},{key:"prism",icon:"prism",name:"Prism Laser",blurb:"Beam turret that forks into nearby targets."},{key:"upgrade3",icon:"upgrade",name:"Tier 3 Paths",blurb:"Turrets fork into Path A or Path B evolutions."}],4:[{key:"hq4",icon:"hq",name:"Core Overcharge",blurb:"HQ output climbs to 540 W with a tougher hull."}]};function o1(n){return n===2?["wire2","capacitor","mortar","cryo"]:n===3?["wire3","fusion","railgun","prism"]:[]}function oa(n){return n>=4?4:n>=3?3:n>=2?2:1}function Pp(n){return t1[oa(n)]}function a1(n){return n1[oa(n)]}function c1(n){return i1[n]??1}function l1(n){return r1[n]}function Tc(n,e){return n.hqTier>=c1(e)}function ld(n,e){return n.hqTier>=l1(e)}function aa(n){const e=oa(n);return e===1||e===2||e===3?e1[e]:null}function ud(n){const e=aa(n.hqTier);return e===null?1:Math.max(0,Math.min(1,n.hqChargeKJ/e))}function Es(n){return Math.max(0,Math.round(n)).toLocaleString("en-US")}function Ip(n){return n>=2?3:2}function u1(n){const e=n.structures.get("hq");if(!e||!e.powered||e.powerRatio<.999)return 0;const t=Math.max(0,e.netSupplyW||0),i=Math.max(0,e.netDemandW||0);return i>t+1e-6?0:Math.max(0,t-i)}function d1(n){const e=Je(0,0);for(let t=0;t<28;t++){const i=Math.PI*2*t/28;n.particles.push({x:e.x,y:e.y,vx:Math.cos(i)*(70+t%5*18),vy:Math.sin(i)*(70+t%5*18),life:.42+t%4*.05,maxLife:.62,size:2.6,color:t%2===0?"#7af0ff":"#fde68a",kind:"spark",z:8,vz:42})}for(const t of[18,28,40])n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.55,maxLife:.55,size:t,color:t>30?"#fde68a":"#7af0ff",kind:"ring",z:1.2});n.shake=Math.max(n.shake,1.15)}function f1(n){const e=n.structures.get("hq"),t=a1(n.hqTier),i=n.hqMaxHp;n.hqMaxHp=t,n.hqHp=Math.min(t,n.hqHp+Math.max(0,t-i)),e&&(e.tier=n.hqTier-1,e.maxHp=t,e.hp=Math.min(t,e.hp+Math.max(0,t-i)),e.flash=.9,e.dropT=.46)}function Lp(n){if(n.hqTier>=4)return!1;const e=aa(n.hqTier);if(e===null||n.hqChargeKJ+1e-6<e)return!1;n.hqChargeKJ=Math.max(0,n.hqChargeKJ-e),n.hqTier=oa(n.hqTier+1),f1(n);const t=n.hqTier;Array.isArray(n.pendingUnlocks)||(n.pendingUnlocks=[]),n.pendingUnlocks.push(t),Array.isArray(n.newTech)||(n.newTech=[]);for(const i of o1(t))n.newTech.includes(i)||n.newTech.push(i);return n.toast="",n.toastT=0,Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("basetier"),n.sfx.push("chime"),d1(n),!0}function dd(n,e){if(n.hqTier>=4){n.hqChargeKJ=0;return}for(n.hqChargeKJ=Math.max(0,n.hqChargeKJ+e);Lp(n););}function h1(n,e){if(n.phase!=="combat"||e<=0){n.hqChargeRateW=0;return}const t=u1(n);n.hqChargeRateW=t,!(t<=0)&&dd(n,t*e*jg)}function p1(n,e){const t=oa(e);for(;n.hqTier<t;){const i=aa(n.hqTier);if(i===null||(n.hqChargeKJ=i,!Lp(n)))break}n.hqChargeKJ=0,n.hqChargeRateW=0}const m1=new Set(["pulse","tesla","railgun","mortar","cryo","prism"]),g1=new Set(["waterMill","windTurbine","solarArray","fusion"]);function fd(n){return n?n.biome==="highland"||n.elevation>=.95:!1}function hd(n){return!!(n&&g1.has(n))}function v1(n){return fd(n)?1.2:1}function x1(n){return fd(n)?1.15:1}function wf(n){switch(n){case"geothermal":return"Geothermal Vent";case"saltflat":return"Solar Salt Flat";case"rapids":return"Hydro Rapids";case"bridge":return"River Bridge";case"relic":return"Ruined Relay Relic";case"capacitor":return"Ancient Capacitor";case"thicket":return"Dense Thicket";default:return""}}function ac(n,e,t){const i=An[(t+6)%6];return n.tiles.get(de(e.q+i.q,e.r+i.r))}function Pr(n,e){return An.map(t=>n.tiles.get(de(e.q+t.q,e.r+t.r))).filter(t=>!!t)}function pd(n){return Math.abs(n|0)%6}function _1(n){return(pd(n)+2)%6}function Ts(n){return!!(n&&(n.biome==="ridge"||n.impassable))}function md(n){return!!(n&&(Ts(n)||n.biome==="highland"||n.elevation>=1.15))}function ql(n,e){if(Ts(e)||e.biome==="hq"||e.biome==="stream")return!1;for(let t=0;t<3;t++)if(Ts(ac(n,e,t))&&Ts(ac(n,e,t+3)))return!0;return!1}function M1(n,e){const t=pd(n.seed);return md(ac(n,e,t))}function y1(n,e){const t=_1(n.seed),i=ac(n,e,t);return i?(Ts(i)||i.biome==="highland")&&i.elevation>e.elevation+.28:!1}function Dp(n,e){return e.biome!=="stream"?!1:e.landmark==="rapids"?!0:Pr(n,e).some(t=>t.elevation>e.elevation+.32||t.biome==="ridge"||t.biome==="highland")}function S1(n,e){return e.biome!=="stream"?!1:Pr(n,e).filter(i=>md(i)||i.biome==="ridge").length>=2}function b1(n,e){return e.biome!=="stream"?!1:Pr(n,e).filter(i=>i.biome==="stream").length>=4&&!Dp(n,e)}function w1(n,e){let t=99;for(const i of n.tiles.values())i.landmark==="geothermal"&&(t=Math.min(t,we(e,i)));return t}function Ao(n){return Math.max(0,Math.min(1,n))}function ca(n,e,t){if(e==="windTurbine"){if(t.biome==="stream"||t.biome==="ridge")return .08;let i=.5;return t.biome==="plains"&&(i=.52),t.biome==="desert"&&(i=.46),(t.biome==="highland"||t.elevation>=1.15)&&(i=.86),ql(n,t)&&(i=Math.max(i,.96)),M1(n,t)&&!ql(n,t)&&(i=Math.min(i,.18)),t.landmark==="thicket"&&(i=Math.min(i,.2)),Pr(n,t).filter(s=>!md(s)&&s.biome!=="stream").length<=2&&t.biome!=="highland"&&(i=Math.min(i,.28)),Ao(i)}if(e==="solarArray"){if(t.biome==="stream"||t.biome==="ridge")return .1;let i=.5;return t.biome==="plains"&&(i=.5),(t.biome==="desert"||t.landmark==="saltflat")&&(i=.9),(t.biome==="highland"||t.elevation>=1.15)&&(i=Math.max(i,.84)),y1(n,t)&&(i=Math.min(i,.16)),t.landmark==="thicket"&&(i=Math.min(i,.18)),Pr(n,t).filter(s=>Ts(s)).length>=2&&(i=Math.min(i,.22)),Ao(i)}if(e==="waterMill")return t.biome!=="stream"?0:b1(n,t)?.22:Dp(n,t)||S1(n,t)?.95:.52;if(e==="fusion"){const i=w1(n,t);let r=.34;t.landmark==="geothermal"?r=1:i<=1?r=.74:i<=2?r=.56:t.biome==="highland"&&(r=.48),t.biome==="stream"&&(r=Math.min(r,.18)),t.biome==="plains"&&i>2&&(r=Math.min(r,.3));const s=Pr(n,t).some(a=>a.biome==="stream"),o=Pr(n,t).some(a=>a.resource==="crystal"||a.resource==="rare")||!!t.resource;return s&&(r=Math.min(1,r+.16)),o&&(r=Math.min(1,r+.12)),!s&&t.biome!=="highland"&&t.landmark!=="geothermal"&&i>2&&(r=Math.min(r,.24)),Ao(r)}return .5}function Np(n){const e=Ao(n);return e<=.5?.4+e/.5*.6:1+(e-.5)/.5*.9}function Up(n){const e=Ao(n),t=[{t:0,r:220,g:38,b:38},{t:.25,r:249,g:115,b:22},{t:.5,r:234,g:179,b:8},{t:.75,r:132,g:204,b:22},{t:1,r:34,g:197,b:94}];let i=0;for(;i<t.length-2&&e>t[i+1].t;)i+=1;const r=t[i],s=t[i+1],o=(e-r.t)/Math.max(1e-6,s.t-r.t);return{r:Math.round(r.r+(s.r-r.r)*o),g:Math.round(r.g+(s.g-r.g)*o),b:Math.round(r.b+(s.b-r.b)*o)}}function E1(n){const e=Up(n);return e.r<<16|e.g<<8|e.b}function T1(n){const e=Up(n);return`rgb(${e.r} ${e.g} ${e.b})`}function A1(n,e,t,i){return Math.max(1,Math.round(i*Np(ca(n,e,t))))}function R1(n,e){if(!e)return[];const t=[];return m1.has(n)&&fd(e)&&(t.push("HIGH GROUND +20% RNG"),t.push("HIGH GROUND +15% DMG")),n==="extractor"&&e.resource&&t.push("RESOURCE VEIN"),t}function C1(n,e){return e.landmark==="relic"?(n.iron+=28,n.crystal+=6,e.landmark="none","Relay relic salvaged · +28 Fe · +6 ◆"):e.landmark==="capacitor"?(n.relicBonusW+=40,e.landmark="none","Ancient capacitor online · +40 W HQ bus"):null}const P1={hq:I1("Command Core","HQ bus",0,0,1,1,0,99,0),pulse:{t1:Bt("Pulse Autocannon","Single-barrel rapid kinetic",40,80),t2:Bt("Twin-Link Shredder","Twin barrels + Armor Shred",70,150),t3a:Bt("Gatling Ricochet","Rotary burst that bounces to a second enemy",110,220),t3b:Bt("Heavy Gauss Repeater","Burst slugs punch through a line",130,250)},tesla:{t1:Bt("Arc Tesla Coil","Single arc",90,210),t2:Bt("Forked Arc","Chains +2 targets and micro-stuns",150,280),t3a:Bt("Storm Spire","Leaves an electrified ground zone",200,360),t3b:Bt("Siphon Coil","Slowing arcs boost nearby special charge",190,340)},railgun:{t1:Bt("Hyper Railgun","Long-range sniper shot",160,390),t2:Bt("Penetrator Rail","Pierces every enemy on the beam line",240,500),t3a:Bt("Singularity Rail","Pulls nearby enemies toward the impact line",320,600),t3b:Bt("Thermal Lance","Ignites pierced targets with plasma trails",340,640)},mortar:{t1:Bt("Plasma Mortar","Splash shell",80,180),t2:Bt("Cluster Shell","Splits into 3 bomblets on impact",130,250),t3a:Bt("Napalm Crater","Burning plasma puddle deals DoT",180,320),t3b:Bt("Concussion Siege","Shockwave knockback and slow",190,330)},cryo:{t1:Bt("Cryo Stasis Emitter","Chilling pulse",70,140),t2:Bt("Frost Nova","Periodic freeze ring chills the field",115,200),t3a:Bt("Shatter Field","Frozen kills explode into ice shards",155,250),t3b:Bt("Permafrost Beam","Locks the fastest target near a halt",160,260)},prism:{t1:Bt("Prism Beam Laser","Steady beam",110,310),t2:Bt("Ramp-Up Focus","Beam thickens and heats while locked",170,400),t3a:Bt("Split Prism","Three simultaneous beams",230,480),t3b:Bt("Solar Disintegrator","Melts armor and detonates on kill",240,500)},solarArray:ma("Solar Array","Fixed panels","Auto-tracking panels + brownout buffer","Biome boost + neighbor efficiency aura"),fusion:ma("Fusion Reactor","Geothermal core","Containment boost + brownout buffer","Biome boost + neighbor efficiency aura"),windTurbine:ma("Wind Turbine","Single rotor","Dual rotors + brownout buffer","Biome boost + neighbor efficiency aura"),waterMill:ma("Water Mill","Single wheel","Hydro-turbine overdrive + buffer","Biome boost + neighbor efficiency aura"),extractor:{t1:Ii("Ore Extractor","Single bore",40,1,3),t2:Ii("Dual-Bore Drill","Bonus rare/charged ore pulses",75,1.25,3),t3a:Ii("Refinery Head","Refined packets worth more down the pipe",120,1.45,3)},pylon:{t1:Ii("Relay Pylon","Links the local grid",5,1,4,0,0),t2:Ii("Long-Span Relay","Longer range and more simultaneous links",14,1,6,0,.35),t3a:Ii("Active Router","Active power routing and surge shield",26,1,8,0,.7)},capacitor:{t1:Ii("Capacitor Bank","Stores surplus joules",0,1,3,1800),t2:Ii("Discharge Bank","Faster discharge and a larger buffer",10,1,4,2600),t3a:Ii("Surge Shield Bank","Surge-shields the local grid",18,1,5,3400)}};function Bt(n,e,t,i){return{name:n,behavior:e,drawW:t,fireDrawW:i,genMult:1,extractMult:1,rangeBonus:0,linkCap:3,storeJ:0}}function Ii(n,e,t,i,r,s=0,o=0){return{name:n,behavior:e,drawW:t,fireDrawW:0,genMult:1,extractMult:i,rangeBonus:o,linkCap:r,storeJ:s}}function ma(n,e,t,i){return{t1:{name:n,behavior:e,drawW:0,fireDrawW:0,genMult:1,extractMult:1,rangeBonus:0,linkCap:4,storeJ:0},t2:{name:`${n} Mk II`,behavior:t,drawW:0,fireDrawW:0,genMult:1.35,extractMult:1,rangeBonus:0,linkCap:4,storeJ:500},t3a:{name:`${n} Mk III`,behavior:i,drawW:0,fireDrawW:0,genMult:1.75,extractMult:1,rangeBonus:0,linkCap:5,storeJ:900}}}function I1(n,e,t,i,r,s,o,a,l){const c={name:n,behavior:e,drawW:t,fireDrawW:i,genMult:r,extractMult:s,rangeBonus:o,linkCap:a,storeJ:l};return{t1:c,t2:c,t3a:c}}function Fp(n){return n==="pulse"||n==="tesla"||n==="railgun"||n==="mortar"||n==="cryo"||n==="prism"}function Xt(n){const e=P1[n.kind];return n.tier<=0?e.t1:n.tier===1?e.t2:n.branch==="b"&&e.t3b?e.t3b:e.t3a}function kp(n,e){if(n.kind==="hq"||n.tier>=2)return null;if(n.tier<=0)return Xt({kind:n.kind,tier:1,branch:null});if(Fp(n.kind)){const t=e??n.branch;return t?Xt({kind:n.kind,tier:2,branch:t}):null}return Xt({kind:n.kind,tier:2,branch:"a"})}function Op(n){const e=Xt(n);return e.drawW+e.fireDrawW}function Ya(n,e){const t=kp(n,e);if(!t)return 0;const i=Xt(n);return t.drawW+t.fireDrawW-(i.drawW+i.fireDrawW)}function Ro(n){return n===0?"0W":`${n>0?"+":""}${n}W`}function L1(n,e){if(n.tier>=2)return"Max tier";if(n.tier===1&&Fp(n.kind)&&!e&&!n.branch){const r=Xt({kind:n.kind,tier:2,branch:"a"}),s=Xt({kind:n.kind,tier:2,branch:"b"});return`Specialize · ${r.name} / ${s.name}`}const t=kp(n,e);if(!t)return"Max tier";const i=Ya(n,e);return i===0&&t.drawW+t.fireDrawW===0?`${t.name} · ${t.behavior}`:`${Ro(i)} · ${t.behavior}`}function Ef(n,e){const t=Xt({kind:n.kind,tier:2,branch:e}),i=Xt(n),r=t.drawW+t.fireDrawW-(i.drawW+i.fireDrawW);return`${Ro(r)} · ${t.behavior}`}function $s(n){return Math.max(0,Math.min(1,n))}function la(n){return Xt(n).storeJ}const Tf=.6,Xl=2,D1=.08,Bp=10,N1=1,Af=220,U1=500;function Qn(n,e,t){return{id:n,name:e,blurb:t}}const F1={hq:{kind:"hq",name:"Headquarters",short:"HQ",blurb:"Command core. Surplus Watts during waves charge the next Base Tier.",costIron:0,costCrystal:0,maxHp:Mo,genW:vp,drawW:0,fireDrawW:0,wireRange:Un,pipeRange:Go,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:null,affinityMult:1,branches:null},waterMill:{kind:"waterMill",name:"Water Mill",short:"Mill",blurb:"River wheel. Output follows current, drop, and channel width.",costIron:28,costCrystal:0,maxHp:70,genW:180,drawW:0,fireDrawW:0,wireRange:Un,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"stream",affinityMult:2.5,branches:null},windTurbine:{kind:"windTurbine",name:"Wind Turbine",short:"Wind",blurb:"Air turbine. Output follows exposure and channeled wind.",costIron:32,costCrystal:0,maxHp:65,genW:Af,drawW:0,fireDrawW:0,wireRange:Un,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"highland",affinityMult:U1/Af,branches:null},solarArray:{kind:"solarArray",name:"Solar Array",short:"Solar",blurb:"Panel field. Output follows open sky and shade.",costIron:36,costCrystal:4,maxHp:60,genW:250,drawW:0,fireDrawW:0,wireRange:Un,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"desert",affinityMult:2.6,branches:null},fusion:{kind:"fusion",name:"Fusion Reactor",short:"Fusion",blurb:"Heat plant. Output follows vents, cooling water, and crystal veins.",costIron:52,costCrystal:10,maxHp:88,genW:420,drawW:0,fireDrawW:0,wireRange:Un,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!0,isTurret:!1,isLoad:!1,affinity:"highland",affinityMult:780/420,branches:null},pylon:{kind:"pylon",name:"Relay Pylon",short:"Pylon",blurb:"Extends wire range. Draws 5 W to stay live.",costIron:14,costCrystal:0,maxHp:40,genW:0,drawW:5,fireDrawW:0,wireRange:xp,pipeRange:3.4,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},capacitor:{kind:"capacitor",name:"Capacitor",short:"Cap",blurb:"Stores surplus joules to ride out a brownout.",costIron:24,costCrystal:3,maxHp:55,genW:0,drawW:0,fireDrawW:0,wireRange:Un,pipeRange:0,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!1,affinity:null,affinityMult:1,branches:null},extractor:{kind:"extractor",name:"Extractor",short:"Mine",blurb:"Mines iron, crystal, or rare. Draws 40 W. Needs a resource hex.",costIron:26,costCrystal:0,maxHp:50,genW:0,drawW:40,fireDrawW:0,wireRange:Un,pipeRange:Go,attackRange:0,fireInterval:0,damage:0,splash:0,chain:0,isGenerator:!1,isTurret:!1,isLoad:!0,affinity:null,affinityMult:1,branches:null},pulse:{kind:"pulse",name:"Pulse Autocannon",short:"Pulse",blurb:"Single-barrel rapid kinetic. 40 W idle, 120 W while firing.",costIron:20,costCrystal:0,maxHp:70,genW:0,drawW:40,fireDrawW:80,wireRange:Un,pipeRange:0,attackRange:2.6,fireInterval:.45,damage:9,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Qn("a","Gatling Ricochet","Spinning rotary that bounces rounds to a second nearby enemy."),Qn("b","Heavy Gauss Repeater","Burst-fire piercing slugs punch through enemies in a line.")]},tesla:{kind:"tesla",name:"Arc Tesla Coil",short:"Tesla",blurb:"Single arc. 90 W idle, 300 W while firing.",costIron:34,costCrystal:3,maxHp:80,genW:0,drawW:90,fireDrawW:210,wireRange:Un,pipeRange:0,attackRange:2.3,fireInterval:.7,damage:7,splash:0,chain:1,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Qn("a","Storm Spire","Leaves an electrified ground zone where the arc hits."),Qn("b","Siphon Coil","Chaining arcs slow enemies and boost nearby special charge.")]},railgun:{kind:"railgun",name:"Hyper Railgun",short:"Rail",blurb:"Long-range lance. 160 W idle, 550 W while firing.",costIron:48,costCrystal:8,maxHp:90,genW:0,drawW:160,fireDrawW:390,wireRange:Un,pipeRange:0,attackRange:4.2,fireInterval:1.15,damage:28,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Qn("a","Singularity Rail","Pulls nearby enemies slightly inward toward the impact line."),Qn("b","Thermal Lance","Ignites pierced targets with burning plasma trails.")]},mortar:{kind:"mortar",name:"Plasma Mortar",short:"Mortar",blurb:"Splash shells. 80 W idle, 260 W while firing.",costIron:40,costCrystal:5,maxHp:75,genW:0,drawW:80,fireDrawW:180,wireRange:Un,pipeRange:0,attackRange:3.4,fireInterval:1.35,damage:16,splash:1.15,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Qn("a","Napalm Crater","Leaves a burning plasma puddle that deals damage over time."),Qn("b","Concussion Siege","Massive shockwave knockback plus a lingering slow.")]},cryo:{kind:"cryo",name:"Cryo Stasis Emitter",short:"Cryo",blurb:"Chilling pulse, modest damage. 70 W idle, 210 W while firing.",costIron:36,costCrystal:4,maxHp:72,genW:0,drawW:70,fireDrawW:140,wireRange:Un,pipeRange:0,attackRange:2.8,fireInterval:.9,damage:5,splash:1.45,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Qn("a","Shatter Field","Frozen enemies take bonus shatter damage and explode on death."),Qn("b","Permafrost Beam","Locks the fastest or strongest target into a near-halt.")]},prism:{kind:"prism",name:"Prism Beam Laser",short:"Prism",blurb:"Steady beam, strong vs armor. 110 W idle, 420 W while firing.",costIron:46,costCrystal:7,maxHp:78,genW:0,drawW:110,fireDrawW:310,wireRange:Un,pipeRange:0,attackRange:3.2,fireInterval:.22,damage:6,splash:0,chain:0,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:[Qn("a","Split Prism","Refracts into 3 simultaneous beams hitting multiple targets."),Qn("b","Solar Disintegrator","Melts armor to zero and causes targets to detonate on kill.")]}},k1={hq:{},waterMill:{},windTurbine:{},solarArray:{},fusion:{},pylon:{},capacitor:{},extractor:{},pulse:{a:{damage:1.18,range:1},b:{damage:1.22,range:1.08}},tesla:{a:{damage:.92,range:1.12},b:{damage:1.25,range:1}},railgun:{a:{damage:1.12,range:1.18},b:{damage:1.35,range:1}},mortar:{a:{damage:1.15,range:1.05},b:{damage:1.08,range:1.1}},cryo:{a:{damage:1.28,range:1},b:{damage:.9,range:1.22}},prism:{a:{damage:.88,range:1.1},b:{damage:1.3,range:1}}};function ot(n){return F1[n]}function Ac(n){return n<0?0:n>Xl?Xl:Math.floor(n)}function zp(n){return n.branch?k1[n.kind][n.branch]??{damage:1,range:1}:{damage:1,range:1}}function ua(n,e,t){const i=ot(n.kind);if(!i.isGenerator)return 0;if(n.kind==="hq")return Pp(n.tier+1);const r=Xt(n),s=t?ca(t,n.kind,e):.5,o=Np(s);let a=i.genW*o*r.genMult;return n.tier>=2&&o>1&&(a*=1.18),Math.round(a)}function Ns(n){const e=Xt(n);return ot(n.kind).isTurret&&n.firing?e.drawW+e.fireDrawW:e.drawW}function O1(n,e,t){if(t.structureId)return!0;for(const i of n.structures.values())if(i.q===e.q&&i.r===e.r)return!0;return!1}function B1(n){return n.impassable||n.biome==="ridge"}function kr(n,e,t){if(e==="hq")return"HQ cannot be placed";if(!Tc(n,e))return"Tech locked";if(!zn(t,n.radius))return"Off the map";const i=Xs(n.tiles,t);if(!i)return"Off the map";if(!i.claimed)return"Hex is unclaimed";if(B1(i))return"Hex is impassable";if(O1(n,t,i))return"Hex is occupied";if(e==="extractor"&&!i.resource)return"Extractor needs a resource hex";if(e==="waterMill"&&i.biome!=="stream")return"Water Mill needs a river hex";const r=ot(e);return n.iron<r.costIron?"Not enough iron":n.crystal<r.costCrystal?"Not enough crystal":null}function gd(n){if(n.kind==="hq")return null;const e=n.tier+1;if(e>Xl)return null;const t=Gl[e];if(t===void 0)return null;if(e===1){const i=_p[1];return{iron:t,crystal:i}}return{iron:t,crystal:Bp,rare:N1}}function z1(n){const e=ot(n.kind);let t=e.costIron,i=e.costCrystal;const r=Ac(n.tier);return r>=1&&(t+=Gl[1],i+=_p[1]),r>=2&&(t+=Gl[2],i+=Bp),{iron:t,crystal:i}}function vd(n){if(n.kind==="hq")return{iron:0,crystal:0};const e=z1(n);return{iron:Math.round(e.iron*Tf),crystal:Math.round(e.crystal*Tf)}}function Hp(n,e){return e?.tiles.get(`${n.q},${n.r}`)}function Wp(n,e){const t=ot(n.kind);if(!t.isTurret)return 0;const i=1+D1*Ac(n.tier);return t.attackRange*i*zp(n).range*v1(Hp(n,e))}function Gp(n,e){const t=ot(n.kind);if(!t.isTurret)return 0;const i=Wl[Ac(n.tier)]??1;return t.damage*i*zp(n).damage*x1(Hp(n,e))}function Vp(n){return ot(n).branches}function $l(n){return ot(n.kind).isTurret&&Ac(n.tier)===1}const H1=.15,W1=.08,qp=1.5,G1=.42,V1=.55,q1=.9,X1=Math.max(0,xp-Un),Xp="hq";function $p(n){return Ys(n.wireTier)}function Ys(n){return n===2||n===3?n:1}function Xr(n){return On[Ys(n)]}function $1(n){return ot(n)??null}function Y1(n,e){const t=n.tiles.get(de(e.q,e.r));return t||{q:e.q,r:e.r,biome:e.kind==="hq"?"hq":"plains",resource:null,claimed:!0,portal:!1,structureId:e.id,elevation:0,impassable:!1,visible:!0,explored:!0,landmark:"none"}}function Or(n){return n.kind==="hq"||n.id===Xp?!0:!!$1(n.kind)?.isGenerator}function K1(n,e){if(!Or(e))return 0;let t=0;try{t=ua(e,Y1(n,e),n)}catch{t=0}return Number.isFinite(t)||(t=0),e.kind==="hq"||e.id===Xp?Math.max(t+(n.relicBonusW||0),1):(e.tier>=2&&(t*=1+J1(n,e)),Math.max(0,t))}function J1(n,e){let t=0;for(const i of Pt({q:e.q,r:e.r})){const r=n.tiles.get(de(i.q,i.r));if(!r?.structureId)continue;const s=n.structures.get(r.structureId);s&&(s.tier<2||(ot(s.kind).isGenerator||s.kind==="pylon")&&(t+=.06))}return Math.min(.24,t)}function Yp(n){try{const e=Ns(n),t=(n.empT??0)>0?28:0;return(Number.isFinite(e)?Math.max(0,e):0)+t}catch{return 0}}function Co(n){const e=la(n);return e>0?e:n.kind==="capacitor"?id:0}function Rf(n,e){let t=0;for(const i of n.wires)(i.a===e||i.b===e)&&(t+=1);return t}function Z1(n,e,t){for(const i of n.wires)if(i.a===e&&i.b===t||i.a===t&&i.b===e)return!0;return!1}function Cf(n,e){const t=n.structures.get(e);return!t||t.kind!=="pylon"?0:X1+Xt(t).rangeBonus}function Kp(n,e,t,i){return Xr(i).range+Math.max(Cf(n,e),Cf(n,t))}function xd(n,e,t){const i=n.structures.get(e),r=n.structures.get(t);return!i||!r?Number.POSITIVE_INFINITY:we({q:i.q,r:i.r},{q:r.q,r:r.r})}function _d(n,e){const t=Number.isFinite(n.iron)?n.iron:0,i=Number.isFinite(n.crystal)?n.crystal:0;return t<e.costIron?"Not enough iron":i<e.costCrystal?"Not enough crystal":null}function Jp(n,e,t,i){if(e===t)return"Same node";const r=n.structures.get(e),s=n.structures.get(t);return!r||!s?"Missing structure":Z1(n,e,t)?"Already linked":xd(n,e,t)>Kp(n,e,t,i)+1e-6?"Out of range":Rf(n,e)>=Xt(r).linkCap||Rf(n,t)>=Xt(s).linkCap?"Link capacity full":null}function Q1(n,e,t,i,r,s){const o=r-t,a=s-i,l=o*o+a*a;if(l<=1e-8)return ct(n,e,t,i);const c=Dr(((n-t)*o+(e-i)*a)/l,0,1);return ct(n,e,t+c*o,i+c*a)}function Md(n){const e=Ys(n.tier),t=Xr(e);n.tier=e,n.capacityW=t.capacityW,(!Number.isFinite(n.flowW)||n.flowW<0)&&(n.flowW=0),(!Number.isFinite(n.load)||n.load<0)&&(n.load=0),n.overloaded=!!n.overloaded,n.id||(n.id=Kn("wire"))}function j1(n,e){const t=xd(n,e.a,e.b);return Number.isFinite(t)?Math.max(0,t):0}function ev(n,e){if(Ys(e.tier)!==1)return!1;const t=n.structures.get(e.a),i=n.structures.get(e.b);if(!t||!i)return!1;const r=Je(t.q,t.r),s=Je(i.q,i.r);for(const o of n.enemies){if(o.kind!=="leech"&&o.kind!=="boss"||(o.empT??0)<=0&&o.kind!=="leech")continue;const a=Math.hypot(o.x-r.x,o.y-r.y),l=Math.hypot(o.x-s.x,o.y-s.y);if(a<92||l<92)return!0}return!1}function Zp(n,e){const t=Xr(Ys(e.tier)),i=j1(n,e)*t.lossPerHex,r=ev(n,e)?.16:0;return Dr(i+r,0,q1)}function tv(n){return Math.max(1e-6,1-n)}function nv(n){const e=new Map;for(const t of n.structures.keys())e.set(t,[]);for(const t of n.wires)!n.structures.has(t.a)||!n.structures.has(t.b)||(e.get(t.a).push(t.b),e.get(t.b).push(t.a));return e}function iv(n){const e=new Map;for(const t of n.structures.keys())e.set(t,[]);for(const t of n.wires)!n.structures.has(t.a)||!n.structures.has(t.b)||e.get(t.a).push(t.b);return e}function rv(n,e){const t=new Set(e),i=new Map;for(const r of e)i.set(r,[]);for(const r of n.wires)!t.has(r.a)||!t.has(r.b)||!n.structures.has(r.a)||!n.structures.has(r.b)||i.get(r.b).push({wire:r,other:r.a});return i}function sv(n,e){const t=new Set,i=[];for(const r of n.structures.keys()){if(t.has(r))continue;const s=[],o=[r];t.add(r);let a=0;for(;a<o.length;){const l=o[a];a+=1,s.push(l);const c=e.get(l);if(c)for(const u of c)t.has(u)||(t.add(u),o.push(u))}i.push(s)}return i}function ov(n,e,t){const i=new Map,r=[];for(const o of e){const a=n.structures.get(o);!a||!Or(a)||(i.set(o,0),r.push(o))}let s=0;for(;s<r.length;){const o=r[s];s+=1;const a=i.get(o)??0,l=t.get(o);if(l)for(const c of l)i.has(c)||(i.set(c,a+1),r.push(c))}return i}function av(n,e,t){if(n.length===0||e<=0||t<=0)return;let i=e;const r=n.filter(o=>o.storedJ<Co(o));if(r.length===0)return;const s=i/r.length;for(const o of r){const a=Co(o),l=(a-o.storedJ)/t,c=Math.min(s,l,i);c<=0||(o.storedJ=Math.min(a,o.storedJ+c*t),i-=c)}if(!(i<=1e-6))for(const o of r){if(i<=1e-6)break;const a=Co(o);if(o.storedJ>=a)continue;const l=(a-o.storedJ)/t,c=Math.min(l,i);o.storedJ=Math.min(a,o.storedJ+c*t),i-=c}}function cv(n,e,t){if(n.length===0||e<=0||t<=0)return 0;let i=e,r=0;const s=n.filter(a=>a.storedJ>0);if(s.length===0)return 0;const o=i/s.length;for(const a of s){const l=a.storedJ/t,c=Math.min(o,l,i);c<=0||(a.storedJ=Math.max(0,a.storedJ-c*t),i-=c,r+=c)}if(i<=1e-6)return r;for(const a of s){if(i<=1e-6)break;if(a.storedJ<=0)continue;const l=a.storedJ/t,c=Math.min(l,i);a.storedJ=Math.max(0,a.storedJ-c*t),i-=c,r+=c}return r}function Pf(n,e){for(const t of e.ids){const i=n.structures.get(t);if(i){if(i.netSupplyW=e.supplyW,i.netDemandW=e.demandW,i.powerFill==null&&(i.powerFill=0),i.specialCharge==null&&(i.specialCharge=0),i.specialReadyT==null&&(i.specialReadyT=0),i.overdriveT==null&&(i.overdriveT=0),Or(i)){i.powered=!0,i.powerRatio=1;continue}if(!e.powered||!e.hop.has(i.id)){i.powered=!1,i.powerRatio=0;continue}i.powered=!0,i.powerRatio=(i.empT??0)>0?e.powerRatio*.48:e.powerRatio}}}function lv(n,e){const t=e<=0?0:Math.min(1,e*2.6);for(const i of n.structures.values()){i.powerFill==null&&(i.powerFill=0);let r=0;if(Or(i))r=1;else if(i.kind==="capacitor"){const s=Co(i);r=s>0?Math.max(0,Math.min(1,i.storedJ/s)):0,!i.powered&&i.storedJ<=0&&(r=0)}else r=i.powered?Math.max(0,Math.min(1,i.powerRatio)):0;if(e<=0){i.powerFill<=0&&r>0?i.powerFill=Math.min(r,.08):r<=0&&(i.powerFill=0);continue}i.powerFill+=(r-i.powerFill)*t,Math.abs(r-i.powerFill)<.004&&(i.powerFill=r)}}function uv(n){return n>=.85?3:n>=.35?2:1}function If(n,e){return e*(G1+Dr(n,0,qp)*V1)}function dv(n){if(n.speed>=0){for(;n.t>=1;)n.t-=1;for(;n.t<0;)n.t+=1}else{for(;n.t<=0;)n.t+=1;for(;n.t>1;)n.t-=1}}function fv(n,e,t){const i=new Map;for(const a of t)for(const l of a.ids)i.set(l,a);const r=new Map;for(const a of n.wires)r.set(a.id,a);const s=[],o=new Map;for(const a of n.pulses){const l=r.get(a.wireId);if(!l)continue;const c=i.get(l.a);!c||!c.powered||(a.t+=e*a.speed,dv(a),s.push(a),o.set(a.wireId,(o.get(a.wireId)??0)+1))}for(const a of n.wires){if(!i.get(a.a)?.powered)continue;const c=1,u=uv(a.load);let d=o.get(a.id)??0;for(;d>u;)for(let f=s.length-1;f>=0;f--)if(s[f].wireId===a.id){s.splice(f,1),d-=1;break}for(;d<u;){const f=If(a.load,c);s.push({wireId:a.id,t:d/u,speed:f}),d+=1}for(const f of s){if(f.wireId!==a.id)continue;const h=Math.abs(If(a.load,1));f.speed=c*h}o.set(a.id,d)}n.pulses=s.filter(a=>{const l=r.get(a.wireId);return l?!!i.get(l.a)?.powered:!1})}function Lf(n,e,t,i,r){if(e.has(n))return[n];const s=new Map,o=new Set([n]),a=[n];let l=0,c=null;for(;l<a.length;){const f=a[l];if(l+=1,e.has(f)&&f!==n){c=f;break}const h=t.get(f);if(h){for(const p of h)if(!o.has(p.other)){if(r){const v=Number.isFinite(p.wire.capacityW)?p.wire.capacityW:0;if(p.wire.flowW+i>v+1e-6)continue}o.add(p.other),s.set(p.other,{prev:f,wire:p.wire}),a.push(p.other)}}}if(!c)return null;const u=[c];let d=c;for(;d!==n;){const f=s.get(d);if(!f)return null;d=f.prev,u.push(d)}return u.reverse(),u}function hv(n,e,t){const i=n.get(e);if(!i)return null;for(const r of i)if(r.other===t)return r.wire;return null}function pv(n,e,t,i){if(e.length<2||t<=0)return;let r=t;for(let s=0;s<e.length-1;s++){const o=e[s],a=e[s+1],l=hv(i,o,a);if(!l)return;const c=r/tv(Zp(n,l));l.flowW+=c,r=c}}function mv(n,e,t){const i=new Set,r=[];for(const s of e){const o=n.structures.get(s);if(!o)continue;Or(o)&&i.add(s);const a=Yp(o);a>0&&r.push({id:s,demandW:a})}if(i.size!==0){r.sort((s,o)=>o.demandW-s.demandW);for(const s of r){if(i.has(s.id))continue;const o=Lf(s.id,i,t,s.demandW,!0)??Lf(s.id,i,t,s.demandW,!1);o&&pv(n,o,s.demandW,t)}}}function gv(n,e){const t=new Set(e);let i=0;for(const r of n.wires)!t.has(r.a)||!t.has(r.b)||(i+=Math.max(0,r.flowW)*Zp(n,r));return i}function Df(n,e){const t=new Set(e);let i=!1,r=1;for(const s of n.wires){if(!t.has(s.a)||!t.has(s.b))continue;const o=s.capacityW>0?s.capacityW:Xr(Ys(s.tier)).capacityW;s.capacityW=o,s.flowW=Math.max(0,Number.isFinite(s.flowW)?s.flowW:0),s.load=o>0?s.flowW/o:s.flowW>0?qp:0,s.overloaded=s.flowW>o+1e-6,s.overloaded&&(i=!0,r=Math.min(r,o/Math.max(s.flowW,1e-6)))}return{overload:i,throttle:r}}function vv(n,e,t,i){const r=ov(n,e,iv(n));let s=0,o=0,a=!1;const l=[],c=rv(n,e);for(const x of e){const S=n.structures.get(x);if(!S)continue;Or(S)&&(a=!0,s+=K1(n,S));const D=Or(S)||r.has(x);if(D&&(S.kind==="capacitor"||la(S)>0)){const L=Co(S);S.storedJ=Dr(Number.isFinite(S.storedJ)?S.storedJ:0,0,L),l.push(S)}D&&(o+=Yp(S))}for(const x of e){const S=c.get(x);if(S)for(const D of S)D.wire.flowW=0}let u=s,d=0,f=!1,h=!1,p=!1,v=0;if(!a){Df(n,e);const x={ids:e,supplyW:0,demandW:o,lineLossW:0,brownout:!1,overload:!1,powered:!1,powerRatio:0,hasGenerator:!1,hop:r};return Pf(n,x),x}mv(n,e,c);let m=gv(n,e);e.some(x=>{const S=n.structures.get(x);return!!(S&&S.kind==="pylon"&&S.tier>=2)})&&(m*=.72);const _=o+m,M=e.some(x=>{const S=n.structures.get(x);return!!(S&&S.tier>=2&&(S.kind==="pylon"||S.kind==="capacitor"))})?.38:H1;if(_<=u)av(l,u-_,i),d=m,u=Math.max(0,u-d),p=!0,v=1;else{const x=_-u;if(u+=cv(l,x,i),p=!0,_<=u)d=m,u=Math.max(0,u-d),v=1;else{const S=_>1e-6?u/_:0;d=m*S;const D=Math.max(0,u-d);u=D,f=o>D+1e-6,v=o>1e-6?Math.max(M,D/o):1}}const T=Df(n,e);T.overload&&(h=!0,v=Math.max(W1,v*T.throttle)),o>u+1e-6&&(f=!0);const A={ids:e,supplyW:u,demandW:o,lineLossW:d,brownout:f,overload:h,powered:p,powerRatio:v,hasGenerator:a,hop:r};return Pf(n,A),A}function cc(n,e,t){const i=$p(n),r=Jp(n,e,t,i);return r||_d(n,Xr(i))}function Yl(n,e,t){if(cc(n,e,t)!==null)return!1;const i=Xr($p(n));return _d(n,i)!==null?!1:(n.iron-=i.costIron,n.crystal-=i.costCrystal,n.wires.push({id:Kn("wire"),a:e,b:t,load:0,tier:i.tier,capacityW:i.capacityW,flowW:0,overloaded:!1}),!0)}function xv(n,e){const t=n.wires.find(a=>a.id===e);if(!t)return"Missing wire";if(Md(t),t.tier>=3)return"Already max tier";const i=t.tier+1;if(n.hqTier<i)return"Tech locked";const r=Xr(i);if(!n.structures.has(t.a)||!n.structures.has(t.b))return"Missing structure";if(xd(n,t.a,t.b)>Kp(n,t.a,t.b,i)+1e-6)return"Out of range";const o=_d(n,r);return o||(n.iron-=r.costIron,n.crystal-=r.costCrystal,t.tier=i,t.capacityW=r.capacityW,t.overloaded=t.flowW>t.capacityW+1e-6,t.load=t.capacityW>0?t.flowW/t.capacityW:0,null)}function _v(n){let e=0,t=0;for(const i of[1,2,3]){if(i>n.tier)break;e+=On[i].costIron,t+=On[i].costCrystal}return{iron:e,crystal:t}}function Mv(n,e){const t=n.wires.find(r=>r.id===e);if(!t)return!1;const i=t.a;t.a=t.b,t.b=i;for(const r of n.pulses)r.wireId===e&&(r.t=1-r.t,r.speed=Math.abs(r.speed));return!0}function yd(n,e){const t=n.wires.findIndex(i=>i.id===e);t<0||(n.wires.splice(t,1),n.pulses=n.pulses.filter(i=>i.wireId!==e))}function yv(n,e){const t=n.wires.find(r=>r.id===e);if(!t)return null;const i=_v(t);return yd(n,e),n.iron+=i.iron,n.crystal+=i.crystal,i}function Sv(n,e,t,i){const r=n.wires.find(c=>c.id===e);if(!r)return!1;Md(r);const s=t==="a"?r.b:r.a,o=t==="a"?r.a:r.b;if(i===s)return!1;if(i===o)return!0;if(!n.structures.has(i))return!1;const a=n.wires.findIndex(c=>c.id===e);return a<0?!1:(n.wires.splice(a,1),Jp(n,s,i,r.tier)!==null?(n.wires.splice(a,0,r),!1):(t==="a"?r.a=i:r.b=i,n.wires.splice(a,0,r),!0))}function lc(n,e,t,i){let r=null;for(const s of n.wires){const o=n.structures.get(s.a),a=n.structures.get(s.b);if(!o||!a)continue;const l=Je(o.q,o.r),c=Je(a.q,a.r),u=Q1(e,t,l.x,l.y,c.x,c.y);if(u>i||r&&u>=r.d)continue;const d=ct(e,t,l.x,l.y),f=ct(e,t,c.x,c.y);r={wireId:s.id,end:d<=f?"a":"b",d:u}}return r?{wireId:r.wireId,end:r.end,dist:r.d}:null}function Sn(n,e){const t=Number.isFinite(e)?Math.max(0,e):0;Array.isArray(n.wires)||(n.wires=[]),Array.isArray(n.pulses)||(n.pulses=[]);for(const d of n.wires)Md(d),d.flowW=0,d.load=0,d.overloaded=!1;const i=nv(n),r=sv(n,i),s=[];let o=0,a=0,l=0,c=!1,u=!1;for(const d of r){const f=vv(n,d,i,t);s.push(f),o+=f.supplyW,a+=f.demandW,l+=f.lineLossW,f.brownout&&(c=!0),f.overload&&(u=!0)}fv(n,t,s),lv(n,t),n.grid={supplyW:o,demandW:a,brownout:c,overload:u,networks:s.length,lineLossW:l}}const Qp=36;function bv(n){return n==="boss"?{size:"shower",amounts:[10,8,8,8,7,7]}:n==="brute"?{size:"core",amounts:[16]}:n==="shield"?{size:"core",amounts:[12]}:n==="splitter"?{size:"core",amounts:[8]}:n==="leech"?{size:"scrap",amounts:[5]}:n==="flanker"?{size:"scrap",amounts:[4]}:n==="shard"?{size:"scrap",amounts:[2]}:{size:"scrap",amounts:[3]}}function Nf(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=36+Math.random()*70;n.particles.push({x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.28+Math.random()*.22,maxLife:.5,size:1.4+Math.random()*1.8,color:i,kind:"spark"})}}function wv(n,e){Array.isArray(n.drops)||(n.drops=[]);const t=bv(e.kind),i=rd(e.x,e.y),r=Je(i.q,i.r);t.amounts.forEach((s,o)=>{const a=t.amounts.length>1?11:0,l=o/Math.max(1,t.amounts.length)*Math.PI*2+.4,c={id:Kn("fe"),q:i.q,r:i.r,x:r.x+Math.cos(l)*a,y:r.y+Math.sin(l)*a,amount:s,size:t.size,age:0};n.drops.push(c)})}function Ev(n,e){Array.isArray(n.drops)||(n.drops=[]);for(const t of n.drops)t.age+=e}function Kl(n,e,t,i=Qp){if(!Array.isArray(n.drops)||n.drops.length===0)return null;let r=null,s=i;for(const o of n.drops){const a=Math.hypot(o.x-e,o.y-t);a<=s&&(s=a,r=o)}return r}function jp(n,e,t){return Array.isArray(n.drops)?n.drops.find(i=>i.q===e&&i.r===t)??null:null}function Tv(n,e){const t=n.drops.findIndex(i=>i.id===e.id);t<0||(n.drops.splice(t,1),n.iron+=e.amount,n.floats.push({x:e.x,y:e.y-8,text:`+${e.amount} Fe`,life:1.25,color:"#ffe7a8",icon:"iron"}),Nf(n,e.x,e.y,"#f6d48a",e.size==="shower"?14:e.size==="core"?10:7),Nf(n,e.x,e.y,"#f8fafc",4),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("pickup"))}function Av(n,e,t){const i=Je(e.q,e.r),r=(t?Kl(n,t.x,t.y,Qp):null)??Kl(n,i.x,i.y,22)??jp(n,e.q,e.r);return r?(Tv(n,r),!0):!1}const Rc={tesla:"EMP Chain Nova",railgun:"Orbital Hyper-Beam",mortar:"Cluster Barrage",prism:"Solar Flare",pulse:"Bullet Storm",cryo:"Flash Freeze Pulse"};function Cc(n){if(n.kind==="capacitor")return Math.max(la(n),id);const e=Op(n);return e>0?e:Math.max(ot(n.kind).drawW,1)}function Sd(n){if(n.kind==="capacitor")return Math.max(0,n.storedJ);const e=Cc(n),t=Ns(n),i=Math.max(t,e*.35);return Math.max(0,(n.powerFill??0)*i)}function Pc(n){const e=ot(n.kind);return e.isLoad||n.kind==="capacitor"||e.isTurret}function bd(n,e,t){const i=Math.max(1,ua(e,t,n)),r=Math.max(0,e.netSupplyW||n.grid.supplyW),s=Math.max(0,e.netDemandW||0),o=r>1e-6?i/r:1,a=s*o,l=s>r+1e-6||n.grid.overload,c=a/i*100,u=l?Math.max(c,s/Math.max(1,r)*100):Math.max(0,Math.min(100,c)),d=ot(e.kind);let f=`${Math.round(i)} W output`;return e.kind==="hq"?f=`HQ core · ${Math.round(i)} W`:d.isGenerator?f=`${Math.round(i)} W · ${d.genW} W base`:d.affinity&&(f=`${d.blurb}`),{pct:u,drawnW:a,maxW:i,overload:l,affinity:f}}const Fn=At*Math.sqrt(3),Jl=260,Rv=.14,Cv=.16,$i=.05,Pv=7.5,Ic=1.8,wd=300,e0=420,t0=148,n0=210,i0=160,Iv=12,Lv=11,Uf=13,Dv=1.35,Nv=Dv*Fn,Uv=.2,Fv=.16,kv=.08,Ov=.52,Ff=.55,Bv=4.4,kf=.98,zv=.7,Hv=.52,Wv=.94,Ed="#3ee8ff",Ka="#9af7ff",Us="#c084fc",xs="#ffe7a8",Lc="#fb923c",Dc="#ff6a2a",Xn="#7dd3fc",$o="#f0abfc",Gv="#e2e8f0",Td=new Set(["pulse","tesla","railgun","mortar","cryo","prism"]),Po=[],Ja=[],uc=new Map,Ad={pulse:{fireInterval:.45,damage:9,splash:0,chain:0,isTurret:!0},tesla:{fireInterval:.7,damage:7,splash:0,chain:1,isTurret:!0},railgun:{fireInterval:1.15,damage:28,splash:0,chain:0,isTurret:!0},mortar:{fireInterval:1.35,damage:16,splash:1.15,chain:0,isTurret:!0},cryo:{fireInterval:.34,damage:3.2,splash:0,chain:0,isTurret:!0},prism:{fireInterval:.08,damage:5.5,splash:0,chain:0,isTurret:!0}};function Nc(n,e){return Wp(n,e)*At*Math.sqrt(3)}function Vv(n,e){e<=0||(qv(n,e),mx(n,e),Xv(n,e),ux(n,e),_x(n))}function qv(n,e){for(const t of n.structures.values())Rd(t),t.flash=Math.max(0,t.flash-e),t.flash<=0&&t.kind!=="prism"&&(t.firing=!1),t.recoil=Math.max(0,t.recoil-e*Pv),Td.has(t.kind)&&((!t.powered||t.powerRatio<=$i)&&(t.firing=!1,t.charge=Math.max(0,t.charge-e*Ic)),t.overdriveT==null&&(t.overdriveT=0),t.specialCharge==null&&(t.specialCharge=0),t.overdriveT>0&&(t.overdriveT=Math.max(0,t.overdriveT-e)),(t.empT??0)>0&&(t.empT=Math.max(0,t.empT-e)));for(const t of n.enemies.slice())t.recoil==null&&(t.recoil=0),t.shred==null&&(t.shred=0),t.burn==null&&(t.burn=0),t.melt==null&&(t.melt=0),t.burn>0&&t.hp>0&&Rn(n,t,4.2*e,"napalm",0)}function Rd(n){n.recoil==null&&(n.recoil=0),n.charge==null&&(n.charge=0),n.branch===void 0&&(n.branch=null),n.powerFill==null&&(n.powerFill=0),n.specialCharge==null&&(n.specialCharge=0),n.specialReadyT==null&&(n.specialReadyT=0),n.overdriveT==null&&(n.overdriveT=0),n.netSupplyW==null&&(n.netSupplyW=0),n.netDemandW==null&&(n.netDemandW=0)}function Xv(n,e){for(const t of n.structures.values()){if(!Td.has(t.kind)||t.hp<=0)continue;if(Rd(t),!t.powered||t.powerRatio<=$i){t.firing=!1,t.kind==="prism"&&(t.charge=Math.max(0,t.charge-e*Ic));continue}const i=Je(t.q,t.r),r=Nc(t,n),s=s0(n,i.x,i.y,r);if(s&&(t.angle=Math.atan2(s.y-i.y,s.x-i.x)),Yv(n,t,i.x,i.y,r,e,s),t.kind==="cryo"){Jv(n,t,i.x,i.y,r,e,s);continue}if(t.kind==="prism"){Qv(n,t,i.x,i.y,r,e,s);continue}if(t.kind==="railgun"){tx(n,t,i.x,i.y,r,e,s);continue}const o=t.overdriveT>0?3:1;t.cooldown>0&&(t.cooldown-=e*Math.max($i,t.powerRatio)*o),!(t.cooldown>0||!s)&&(nx(n,t,s,i.x,i.y),t.cooldown=Cd(t)/o,Uc(t),t.overdriveT>0&&wi(n,"pulse",i.x,i.y,s.x,s.y,.12,"#fef08a",s.id))}}function $v(n){return n.powered&&n.powerRatio>=kf&&(n.powerFill??0)>=kf}function Yv(n,e,t,i,r,s,o){if(n.phase==="combat"){if(!$v(e)){e.specialCharge=Math.max(0,(e.specialCharge??0)-s*.12);return}if(e.specialCharge=Math.min(1,(e.specialCharge??0)+s/Bv),e.specialCharge<1){e.specialReadyT=0;return}e.specialReadyT=(e.specialReadyT??0)+s,!(!o||e.specialReadyT<1.8)&&(r0(n,e,t,i,r,o),e.specialCharge=0,e.specialReadyT=0)}}function Kv(n,e){const t=n.structures.get(e);if(!t||!Td.has(t.kind))return"No turret selected";if(n.phase!=="combat")return"Specials fire during waves";if((t.specialCharge??0)<.995)return"Special still charging";if(Rd(t),!t.powered||t.powerRatio<=$i)return"Turret unpowered";const i=Je(t.q,t.r),r=Nc(t,n),s=s0(n,i.x,i.y,r);return s?(r0(n,t,i.x,i.y,r,s),t.specialCharge=0,t.specialReadyT=0,null):"No target in range"}function r0(n,e,t,i,r,s){const o=Rc[e.kind]??"Overcharge";if(Fs(n,t,i-22,o,"#fde68a"),Uc(e,1.35),Array.isArray(n.sfx)||(n.sfx=[]),e.kind==="tesla"){n.sfx.push("emp"),fn(n,t,i,Us,r*.42),fn(n,t,i,"#f5d0fe",r*.28),hn(n,7.4);for(const a of n.enemies.slice())a.hp<=0||ct(t,i,a.x,a.y)>r||(l0(n,t,i,a.x,a.y,a.id),qt(n,a.x,a.y,Us,6),Rn(n,a,zi(e,n)*1.55,"tesla",Math.atan2(a.y-i,a.x-t)),a.slow=Math.max(a.slow,1.7));return}if(e.kind==="railgun"){n.sfx.push("hyperbeam");const a=Math.atan2(s.y-i,s.x-t);e.angle=a;const l=r*1.35,c=t+Math.cos(a)*l,u=i+Math.sin(a)*l;Fc(n,t,i,a,"#fff7d6"),wi(n,"rail",t,i,c,u,.28,"#fff4c2",s.id),wi(n,"gauss",t,i,c,u,.24,"#7af0ff",s.id),dc(n,t,i,c,u,"#fff4c2"),hn(n,14.5);const d=Ld(n,t,i,c,u,28);d.length===0&&d.push(s);for(const f of d)Rn(n,f,zi(e,n)*2.35,"rail",a),qt(n,f.x,f.y,"#fff4c2",7);return}if(e.kind==="mortar"){n.sfx.push("cluster"),hn(n,11.2);const a=Zl(n,t,i,r,3,""),l=a.length>0?a:[s];for(;l.length<3;)l.push(s);for(let c=0;c<3;c++){const u=l[c]??s;c0(n,t,i,u,zi(e,n)*1.15,1.35,!0,!1),fn(n,u.x,u.y,Lc,10)}return}if(e.kind==="prism"){n.sfx.push("flare"),hn(n,6.8);const a=Zl(n,t,i,r,3,"");a.length===0&&a.push(s);for(const l of a)wi(n,"prism",t,i,l.x,l.y,.22,"#fdf4ff",l.id),wi(n,"prism",t,i,l.x,l.y,.18,$o,l.id),dc(n,t,i,l.x,l.y,"#f0abfc"),Rn(n,l,zi(e,n)*2.1,"prism",Math.atan2(l.y-i,l.x-t));fn(n,t,i,"#fdf4ff",16);return}if(e.kind==="cryo"){n.sfx.push("freeze"),hn(n,5.6),fn(n,t,i,Xn,r*.4),fn(n,t,i,"#e0f2fe",r*.26);for(const a of n.enemies.slice())a.hp<=0||ct(t,i,a.x,a.y)>r||(a.frozen=Math.max(a.frozen??0,2),a.slow=Math.max(a.slow,2),Rn(n,a,zi(e,n)*1.2,"cryo",Math.atan2(a.y-i,a.x-t)),qt(n,a.x,a.y,Xn,5));return}n.sfx.push("storm"),e.overdriveT=1.35,hn(n,4.2),fn(n,t,i,"#fef08a",12),qt(n,t,i,Ed,10)}function Jv(n,e,t,i,r,s,o){const a=$s(e.powerRatio);if(e.tier>=1&&(e.charge=(e.charge??0)+s*Math.max($i,e.powerRatio),e.charge>=2.4)){e.charge=0;const c=r*(.72+.28*a);fn(n,t,i,Xn,c*.42),fn(n,t,i,"#e0f2fe",c*.26);for(const u of n.enemies.slice())u.hp<=0||ct(t,i,u.x,u.y)>c||(u.slow=Math.max(u.slow,1.35+.45*a),e.tier>=2&&e.branch==="a"&&(u.frozen=Math.max(u.frozen??0,.35*a)),qt(n,u.x,u.y,Xn,2))}if(e.tier>=2&&e.branch==="b"){const c=Zv(n,t,i,r);c&&(c.slow=Math.min(c.slow>0&&c.slow<=1?c.slow:1,.12+(1-a)*.3),c.frozen=Math.max(c.frozen??0,.18*a),e.angle=Math.atan2(c.y-i,c.x-t),wi(n,"cryo",t,i,c.x,c.y,.08,Xn,c.id),e.firing=!0)}if(e.cooldown>0&&(e.cooldown-=s*Math.max($i,e.powerRatio)),!o){e.tier>=2&&e.branch==="b"&&e.firing||(e.firing=!1);return}if(e.firing=!0,e.flash=Math.max(e.flash,.08),e.cooldown>0)return;let l=zi(e,n);e.branch==="a"&&(o.frozen>0||o.slow>0)&&(l*=1.55+.4*a),lx(n,t,i,o,l,e.branch==="a"),o.slow=Math.max(o.slow,1.15+.25*a),Fc(n,t,i,e.angle,Xn),e.cooldown=Cd(e),Uc(e,.55)}function Zv(n,e,t,i){let r=null,s=-1;for(const o of n.enemies){if(o.hp<=0||ct(e,t,o.x,o.y)>i)continue;const a=o.speed*2+o.maxHp*.04+(o.kind==="boss"?40:o.kind==="brute"||o.kind==="splitter"?18:o.kind==="leech"?14:0);a>s&&(r=o,s=a)}return r}function Qv(n,e,t,i,r,s,o){if(!o){e.firing=!1,e.charge=Math.max(0,e.charge-s*Ic);return}const a=e.tier>=1,l=e.branch==="b"?Ff*1.55:Ff;a?e.charge=Math.min(1,e.charge+s*l*Math.max($i,e.powerRatio)):e.charge=Math.max(.35,Math.min(.45,e.charge+s*.2)),e.firing=!0,e.flash=Math.max(e.flash,.06),e.recoil=Math.max(e.recoil,.22+e.charge*.35);const c=ex(n,e,t,i,r,o),u=zi(e,n),d=a?jv(e):1,f=u*d*(e.branch==="b"?1.12:1),h=a?.35+e.charge*1.15:.28;for(const p of c){const v=c.length>1?.62:1;let m=f*v*s*Math.max(.35,e.powerRatio);(p.kind==="brute"||p.kind==="boss")&&(m*=1.35),e.branch==="b"&&(p.melt=Math.min(8,(p.melt??0)+s*3.4*$s(e.powerRatio)),m*=1+e.charge*.85),Rn(n,p,m,"prism",e.angle),wi(n,"prism",t,i,p.x,p.y,kv,$o,p.id);const g=n.projectiles[n.projectiles.length-1];g&&(g.arc=h),Math.random()<.45&&dc(n,t,i,p.x,p.y,$o)}e.charge>.72&&Math.random()<s*4&&hn(n,.35)}function jv(n){const e=n.branch==="b"?.42:.55,t=n.branch==="b"?2.35:1.7;return e+(t-e)*n.charge}function ex(n,e,t,i,r,s){const o=[s];if(!(e.tier>=2&&e.branch==="a"))return o;const a=$s(e.powerRatio)>=.55?2:1,l=Zl(n,t,i,r,3,s.id);for(const c of l){if(o.length>=1+a)break;o.push(c)}return o}function tx(n,e,t,i,r,s,o){if(e.cooldown>0&&(e.cooldown-=s*Math.max($i,e.powerRatio)),!o){e.charge=Math.max(0,e.charge-s*Ic),e.firing=!1;return}if(e.cooldown>0){e.charge=Math.max(0,e.charge-s*.4);return}e.firing=!0,e.flash=Math.max(e.flash,.05);const a=Math.max($i,e.powerRatio)/Ov;e.charge=Math.min(1,e.charge+s*a),!(e.charge<1)&&(ox(n,e,o,t,i,r),e.charge=0,e.cooldown=Cd(e),Uc(e,1))}function nx(n,e,t,i,r){const s=zi(e,n);switch(Fc(n,i,r,e.angle,xx(e)),e.kind){case"pulse":ix(n,e,i,r,t,s),hn(n,.7);break;case"tesla":rx(n,e,t,s,i,r),hn(n,1.15);break;case"mortar":ax(n,e,i,r,t,s),hn(n,6.2);break}}function ix(n,e,t,i,r,s){const o=$s(e.powerRatio),a=e.tier>=2&&e.branch==="b",l=e.tier>=2&&e.branch==="a",c=e.tier>=1&&!l&&!a,u=a?"gauss":"pulse",d=a?Ka:Ed,f=a?e0:wd,h=l?o>=.55?4:2:a?o>=.55?3:2:c?2:1,p=h===1?s:s*(l?.34:a?.42:.58),v=l?.06:a?.03:c?.08:0;if(a){const m=Math.atan2(r.y-i,r.x-t),g=Math.min(Nc(e,n),ct(t,i,r.x,r.y)+Fn*1.4),_=t+Math.cos(m)*g,b=i+Math.sin(m)*g;wi(n,"gauss",t,i,_,b,.14,Ka,r.id);const M=Ld(n,t,i,_,b,12);M.length===0&&M.push(r);for(let T=0;T<M.length;T++){const A=M[T];Rn(n,A,p*Math.max(.55,1-T*.1),"gauss",m),qt(n,A.x,A.y,Ka,4)}return}for(let m=0;m<h;m++){const g=h===1?0:(m-(h-1)/2)*v;Dd(n,u,t,i,r,p,f,d,g,1.5);const _=n.projectiles[n.projectiles.length-1];_&&((c||l)&&(_.shred=Math.max(1,Math.round(1+o))),l&&o>=.4&&(_.ricochet=!0))}}function rx(n,e,t,i,r,s){const o=$s(e.powerRatio),a=sx(e,o),l=new Set;let c=r,u=s,d=t,f=0;for(;d;){l.add(d.id),l0(n,c,u,d.x,d.y,d.id),qt(n,d.x,d.y,Us,5);const h=Math.max(.45,1-f*.08);if(Rn(n,d,i*h,"tesla",Math.atan2(d.y-u,d.x-c)),e.tier>=1&&(d.slow=Math.max(d.slow,.28+.22*o)),e.tier>=2&&e.branch==="b"&&(d.slow=Math.max(d.slow,1.15+.4*o)),e.tier>=2&&e.branch==="a"&&(Po.push({x:d.x,y:d.y,radius:Fn*(.55+.25*o),dps:Math.max(2.2,i*.22*o),life:1.6+.6*o}),fn(n,d.x,d.y,Us,8)),c=d.x,u=d.y,f+=1,f>a)break;d=o0(n,c,u,Nv,l)}if(e.tier>=2&&e.branch==="b")for(const h of n.structures.values()){if(h.id===e.id||!ot(h.kind).isTurret)continue;const p=Je(h.q,h.r);ct(r,s,p.x,p.y)>Fn*2.4||(h.specialCharge=Math.min(1,(h.specialCharge??0)+.08*o))}}function sx(n,e){return n.tier<=0?1:n.tier===1?e>=.5?3:2:n.branch==="a"?e>=.55?4:3:e>=.5?3:2}function ox(n,e,t,i,r,s){const o=zi(e,n),a=$s(e.powerRatio),l=e.tier>=1,c=Math.atan2(t.y-r,t.x-i);e.angle=c;const u=l?s*1.08:Math.min(s,ct(i,r,t.x,t.y)+Fn*.2),d=i+Math.cos(c)*u,f=r+Math.sin(c)*u,h=l?16:10;Fc(n,i,r,c,xs),wi(n,l?"gauss":"rail",i,r,d,f,Fv,xs,t.id),dc(n,i,r,d,f,xs),qt(n,t.x,t.y,xs,8),hn(n,l?8.4:7.2);const p=l?Ld(n,i,r,d,f,h):[t];p.length===0&&p.push(t);for(let v=0;v<p.length;v++){const m=p[v],g=o*Math.max(.55,1-v*(l?.08:.18));Rn(n,m,g,l?"gauss":"rail",c),e.tier>=2&&e.branch==="b"&&(m.burn=Math.max(m.burn??0,2.2*a),qt(n,m.x,m.y,Dc,3)),qt(n,m.x,m.y,xs,4),m.kind==="boss"&&hn(n,9.5)}if(e.tier>=2&&e.branch==="a"){const v=Fn*(1.15+.35*a);for(const m of n.enemies){if(m.hp<=0)continue;const g=a0(m.x,m.y,i,r,d,f),_=i+(d-i)*g,b=r+(f-r)*g;ct(m.x,m.y,_,b)>v||u0(m,_,b,.18*a)}fn(n,t.x,t.y,"#c4b5fd",10)}}function ax(n,e,t,i,r,s){const o=Pd(e.kind),a=Math.max(.7,o.splash||1.15)*(e.branch==="b"?1.18:1),l=e.tier>=2&&e.branch==="a";c0(n,t,i,r,s,a,l,!1);const u=n.projectiles[n.projectiles.length-1];u&&(u.cluster=e.tier>=1,u.concussion=e.tier>=2&&e.branch==="b")}function Cd(n){const e=Pd(n.kind);let t=e.fireInterval>0?e.fireInterval:Ad[Id(n.kind)].fireInterval;return n.kind==="pulse"&&n.tier>=2&&n.branch==="a"&&(t*=.48),n.kind==="pulse"&&n.tier>=1&&n.branch!=="a"&&(t*=.92),n.kind==="cryo"&&n.branch==="b"&&(t*=.9),n.kind==="tesla"&&n.tier>=2&&n.branch==="a"&&(t*=1.08),t}function zi(n,e){const t=Gp(n,e);if(Number.isFinite(t)&&t>0)return t;const i=Pd(n.kind),r=Math.max(0,Math.min(Wl.length-1,n.tier|0));return(i.damage>0?i.damage:Ad[Id(n.kind)].damage)*(Wl[r]??1)}function Pd(n){const e=ot(n);if(e&&e.isTurret)return e;const t=Id(n),i=Ad[t];return{kind:n,name:n,short:n,blurb:"",costIron:0,costCrystal:0,maxHp:1,genW:0,drawW:0,fireDrawW:0,wireRange:0,pipeRange:0,attackRange:2.4,fireInterval:i.fireInterval,damage:i.damage,splash:i.splash,chain:i.chain,isGenerator:!1,isTurret:!0,isLoad:!0,affinity:null,affinityMult:1,branches:null}}function Id(n){return n==="tesla"||n==="railgun"||n==="mortar"||n==="cryo"||n==="prism"?n:"pulse"}function Uc(n,e=1){n.firing=!0,n.flash=Rv,n.recoil=e}function s0(n,e,t,i){let r=null,s=1/0,o=1/0;for(const a of n.enemies){if(a.hp<=0)continue;const l=ct(e,t,a.x,a.y);if(l>i)continue;const c=cx(a);(c<s-1e-6||Math.abs(c-s)<=1e-6&&l<o)&&(r=a,s=c,o=l)}return r}function cx(n){const e=Math.max(0,n.path.length-n.pathIndex),t=Je(0,0);return e*1e4+ct(n.x,n.y,t.x,t.y)}function o0(n,e,t,i,r){let s=null,o=i;for(const a of n.enemies){if(a.hp<=0||r.has(a.id))continue;const l=ct(e,t,a.x,a.y);l<=o&&(s=a,o=l)}return s}function Zl(n,e,t,i,r,s){const o=[];for(const a of n.enemies){if(a.hp<=0||a.id===s)continue;const l=ct(e,t,a.x,a.y);l<=i&&o.push({e:a,d:l})}return o.sort((a,l)=>a.d-l.d),o.slice(0,r).map(a=>a.e)}function Ld(n,e,t,i,r,s){const o=[];for(const a of n.enemies){if(a.hp<=0)continue;const l=a0(a.x,a.y,e,t,i,r),c=e+(i-e)*l,u=t+(r-t)*l;ct(a.x,a.y,c,u)<=s&&o.push({e:a,t:l})}return o.sort((a,l)=>a.t-l.t),o.map(a=>a.e)}function a0(n,e,t,i,r,s){const o=r-t,a=s-i,l=o*o+a*a;return l<=1e-6?0:Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/l))}function Dd(n,e,t,i,r,s,o,a,l,c){const u=Math.atan2(r.y-i,r.x-t)+l;n.projectiles.push({id:Kn(e),kind:e,x:t,y:i,tx:r.x,ty:r.y,vx:Math.cos(u)*o,vy:Math.sin(u)*o,damage:s,splash:0,life:c,targetId:r.id,color:a,arc:0})}function lx(n,e,t,i,r,s){Dd(n,"cryo",e,t,i,r,n0,Xn,0,1.4);const o=n.projectiles[n.projectiles.length-1];o&&s&&(o.splash=.35)}function c0(n,e,t,i,r,s,o,a){const l=i.x-e,c=i.y-t,u=Math.hypot(l,c)||1,d=o?i0:t0,f=u/d,h=o?"napalm":"mortar",p=Kn(h),v=36+Math.min(42,u*.18);uc.set(p,{ox:e,oy:t,total:u,peak:v,well:a}),n.projectiles.push({id:p,kind:h,x:e,y:t,tx:i.x,ty:i.y,vx:l/u*d,vy:c/u*d,damage:r,splash:s,life:f+.4,targetId:i.id,color:o?Dc:Lc,arc:0})}function wi(n,e,t,i,r,s,o,a,l){n.projectiles.push({id:Kn(e),kind:e,x:t,y:i,tx:r,ty:s,vx:0,vy:0,damage:0,splash:0,life:o,targetId:l,color:a,arc:0})}function l0(n,e,t,i,r,s){const a=i-e,l=r-t,c=Math.hypot(a,l)||1,u=-l/c,d=a/c;let f=e,h=t;for(let p=1;p<=5;p++){const v=p/5,m=p===5?0:(Math.random()-.5)*16,g=e+a*v+u*m,_=t+l*v+d*m;wi(n,"arc",f,h,g,_,Uv,Us,s),f=g,h=_}}function ux(n,e){const t=[];for(const i of n.projectiles){if(i.arc==null&&(i.arc=0),i.kind==="rail"||i.kind==="arc"||i.kind==="prism"||i.kind==="gauss"&&i.damage<=0){i.life-=e,i.life>0&&t.push(i);continue}if(i.kind==="pulse"||i.kind==="gauss"){dx(n,i,e,i.kind==="gauss"?e0:wd,i.kind==="gauss"?Lv:Iv)&&t.push(i);continue}if(i.kind==="cryo"){fx(n,i,e)&&t.push(i);continue}if(i.kind==="mortar"||i.kind==="napalm"){hx(n,i,e)&&t.push(i);continue}t.push(i)}n.projectiles=t}function dx(n,e,t,i,r){const s=d0(n,e.targetId);s&&(e.tx=s.x,e.ty=s.y),Nd(e,e.tx,e.ty,i),e.x+=e.vx*t,e.y+=e.vy*t,e.life-=t;const o=s&&ct(e.x,e.y,s.x,s.y)<=r?s:f0(n,e.x,e.y,r);if(o){const a=e.kind==="gauss"?"gauss":"pulse";if(Rn(n,o,e.damage,a,Math.atan2(e.vy,e.vx)),e.shred&&(o.shred=Math.min(8,(o.shred??0)+e.shred)),qt(n,o.x,o.y,e.color,5),hn(n,e.kind==="gauss"?1.1:.45),e.ricochet){const l=o0(n,o.x,o.y,Fn*1.6,new Set([o.id]));if(l){Dd(n,"pulse",o.x,o.y,l,e.damage*.55,wd,e.color,0,1.1);const c=n.projectiles[n.projectiles.length-1];c&&(c.shred=e.shred)}}return!1}return e.life<=0?(qt(n,e.x,e.y,e.color,3),!1):!0}function fx(n,e,t){const i=d0(n,e.targetId);i&&(e.tx=i.x,e.ty=i.y),Nd(e,e.tx,e.ty,n0),e.x+=e.vx*t,e.y+=e.vy*t,e.life-=t;const r=i&&ct(e.x,e.y,i.x,i.y)<=Uf?i:f0(n,e.x,e.y,Uf);if(r){let s=e.damage;return e.splash>0&&r.slow>0&&(s*=1.12),Rn(n,r,s,"cryo",Math.atan2(e.vy,e.vx)),r.slow=Math.max(r.slow,1.5),e.splash>0&&(r.frozen=Math.max(r.frozen??0,.45)),qt(n,r.x,r.y,Xn,4),fn(n,r.x,r.y,Xn,5),!1}return!(e.life<=0)}function hx(n,e,t){const i=Math.hypot(e.tx-e.x,e.ty-e.y),r=e.kind==="napalm"?i0:t0;e.life-=t;const s=uc.get(e.id);if(s){const o=ct(e.x,e.y,e.tx,e.ty),a=Math.max(0,Math.min(1,1-o/Math.max(1,s.total)));e.arc=s.peak*4*a*(1-a)}else e.arc=Math.max(e.arc,28);return i<=r*t+4||e.life<=0?(e.x=e.tx,e.y=e.ty,e.arc=0,px(n,e),uc.delete(e.id),!1):(Nd(e,e.tx,e.ty,r),e.x+=e.vx*t,e.y+=e.vy*t,!0)}function px(n,e){const t=e.splash*Fn,i=e.kind==="napalm",r=uc.get(e.id)?.well===!0;fn(n,e.x,e.y,e.color,i?10:8),qt(n,e.x,e.y,e.color,12),p0(n,e.x,e.y,i?6:5),g0(n,e.x,e.y,i?Dc:"#c4b5a0",5),hn(n,i?6.8:6.4),i?Po.push({x:e.x,y:e.y,radius:t*.92,dps:Math.max(3.5,e.damage*.28),life:2.4}):r&&Ja.push({x:e.x,y:e.y,radius:t*1.15,life:.55,strength:86});const s=n.enemies.filter(o=>o.hp>0&&ct(e.x,e.y,o.x,o.y)<=t);for(const o of s){if(r&&u0(o,e.x,e.y,.42),Rn(n,o,e.damage,i?"napalm":"mortar",Math.atan2(o.y-e.y,o.x-e.x)),i&&(o.slow=Math.max(o.slow,2.1),o.burn=Math.max(o.burn??0,2.4)),e.concussion){const a=Math.atan2(o.y-e.y,o.x-e.x);o.x+=Math.cos(a)*16,o.y+=Math.sin(a)*16,o.slow=Math.max(o.slow,1.8)}qt(n,o.x,o.y,e.color,3),o.kind==="boss"&&hn(n,8)}if(e.cluster&&!e.concussion)for(let o=0;o<3;o++){const a=Math.PI*2*o/3+.4,l=e.x+Math.cos(a)*Fn*.42,c=e.y+Math.sin(a)*Fn*.42;fn(n,l,c,Lc,6);const u=n.enemies.filter(d=>d.hp>0&&ct(l,c,d.x,d.y)<=Fn*.55);for(const d of u)Rn(n,d,e.damage*.38,"mortar",a)}}function mx(n,e){for(let t=Po.length-1;t>=0;t--){const i=Po[t];if(i.life-=e,i.life<=0){Po.splice(t,1);continue}Math.random()<e*8&&p0(n,i.x,i.y,1);for(const r of n.enemies.slice())r.hp<=0||ct(i.x,i.y,r.x,r.y)>i.radius||(r.slow=Math.max(r.slow,1.35),Rn(n,r,i.dps*e,"napalm",0))}for(let t=Ja.length-1;t>=0;t--){const i=Ja[t];if(i.life-=e,i.life<=0){Ja.splice(t,1);continue}fn(n,i.x,i.y,"#c4b5fd",7);for(const r of n.enemies){if(r.hp<=0)continue;const s=ct(i.x,i.y,r.x,r.y);if(s>i.radius||s<1)continue;const o=i.strength*e*(1-s/i.radius)/Math.max(18,s);r.x+=(i.x-r.x)*o,r.y+=(i.y-r.y)*o}}}function u0(n,e,t,i){n.x+=(e-n.x)*i,n.y+=(t-n.y)*i}function Nd(n,e,t,i){const r=e-n.x,s=t-n.y,o=Math.hypot(r,s)||1;n.vx=r/o*i,n.vy=s/o*i}function d0(n,e){if(e)return n.enemies.find(t=>t.id===e&&t.hp>0)}function f0(n,e,t,i){let r,s=i;for(const o of n.enemies){if(o.hp<=0)continue;const a=ct(e,t,o.x,o.y);a<=s&&(r=o,s=a)}return r}function Of(n,e){if((n.melt??0)>=4)return 1;const t=e==="prism"||e==="gauss"||e==="rail";let i=1;n.kind==="brute"||n.kind==="splitter"?i=t?Wv:zv:n.kind==="boss"&&(i=t?.9:Hv),n.kind==="flanker"&&e==="cryo"&&(i*=1.35),(n.kind==="swarmer"||n.kind==="shard")&&(e==="pulse"||e==="mortar"||e==="napalm")&&(i*=1.2);const r=Math.max(0,n.shred??0);return r>0&&(i=Math.min(1,i+r*.06)),(n.melt??0)>0&&(i=Math.min(1,i+n.melt*.08)),i}function Rn(n,e,t,i,r){if(e.hp<=0||t<=0)return;let s=t*Of(e,i);e.hitFlash=Cv,e.recoil=Math.min(1.4,.55+t*.012),e.lastHit=i;const o=3.2+Math.min(7,t*.08);if(e.x+=Math.cos(r)*o*.15,e.y+=Math.sin(r)*o*.15,e.shield>0){const a=i==="tesla"?2.5:1,l=Math.min(e.shield,s*a);e.shield-=l,s-=l/a,e.shield<=0&&(fn(n,e.x,e.y,"#9ec4ff",11),qt(n,e.x,e.y,"#dbeafe",12),Fs(n,e.x,e.y-16,"SHIELD BREAK","#93c5fd"),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("shatter"))}s>0&&(e.hp-=s),(e.kind==="brute"||e.kind==="splitter")&&(i==="rail"||i==="prism"||i==="gauss")&&(e.shred=Math.min(8,(e.shred??0)+1.4),qt(n,e.x,e.y,"#fde68a",5)),t>=1.2&&Fs(n,e.x,e.y-10,`${Math.max(1,Math.round(t*Of(e,i)))}`,i==="cryo"?Xn:"#f8fafc"),e.kind==="boss"&&t>=8&&hn(n,3.6),e.hp<=0&&h0(n,e)}function h0(n,e){const t=n.enemies.indexOf(e);if(t<0)return;if(n.enemies.splice(t,1),n.kills+=1,Fs(n,e.x,e.y-18,"KILL","#fde68a"),qt(n,e.x,e.y,"#f8fafc",8),fn(n,e.x,e.y,"#fde68a",e.kind==="boss"?14:8),g0(n,e.x,e.y,gx(e),e.kind==="boss"?14:e.kind==="brute"?9:6),m0(n,e.x,e.y,"#fff7d6"),wv(n,e),e.kind==="boss"?(hn(n,14),n.crystal+=8,dd(n,480),Fs(n,e.x,e.y-28,"+CORE BOUNTY","#7af0ff"),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("boom")):e.kind==="brute"&&hn(n,2.4),e.kind==="splitter"&&(e.lastHit==="mortar"||e.lastHit==="napalm"||e.lastHit==="tesla"||e.lastHit==="cryo"||vx(n,e)),(e.frozen??0)>0||(e.slow??0)>0)for(const r of n.structures.values()){if(r.kind!=="cryo"||r.tier<2||r.branch!=="a")continue;const s=Je(r.q,r.r);if(!(ct(s.x,s.y,e.x,e.y)>Nc(r,n)+Fn)){fn(n,e.x,e.y,Xn,12),qt(n,e.x,e.y,Xn,10);for(const o of n.enemies.slice())o.hp<=0||ct(e.x,e.y,o.x,o.y)>Fn*1.15||Rn(n,o,7+(r.powerRatio??0)*5,"cryo",Math.atan2(o.y-e.y,o.x-e.x));break}}if((e.melt??0)>=3){fn(n,e.x,e.y,$o,14),qt(n,e.x,e.y,"#fdf4ff",12),hn(n,4.2);for(const r of n.enemies.slice())r.hp<=0||ct(e.x,e.y,r.x,r.y)>Fn*1.05||Rn(n,r,9,"prism",Math.atan2(r.y-e.y,r.x-e.x))}}function gx(n){return n.kind==="boss"?"#fda4af":n.kind==="brute"?"#c45a4a":n.kind==="shield"?"#6a8cff":n.kind==="flanker"?"#ff8a3d":n.kind==="leech"?"#c084fc":n.kind==="splitter"||n.kind==="shard"?"#67e8f9":Gv}function vx(n,e){for(let t=0;t<3;t++){const i=Math.PI*2*t/3,r=Math.max(10,Math.round(e.maxHp*.22));n.enemies.push({id:Kn("e"),kind:"shard",x:e.x+Math.cos(i)*10,y:e.y+Math.sin(i)*10,hp:r,maxHp:r,shield:0,maxShield:0,speed:58,path:e.path.slice(),pathIndex:e.pathIndex,hitFlash:0,slow:0,frozen:0,recoil:0,shred:0,burn:0,melt:0,empT:0,lastHit:"",bossId:null,abilityT:0})}Fs(n,e.x,e.y-20,"SPLIT","#67e8f9")}function hn(n,e){n.shake=Math.max(n.shake,e)}function xx(n){return n.kind==="tesla"?Us:n.kind==="railgun"?xs:n.kind==="mortar"?n.branch==="a"?Dc:Lc:n.kind==="cryo"?Xn:n.kind==="prism"?$o:n.kind==="pulse"&&n.tier>=2&&n.branch==="b"?Ka:Ed}function Fs(n,e,t,i,r){n.floats.push({x:e,y:t,text:i,life:.85,color:r})}function Fc(n,e,t,i,r){qt(n,e+Math.cos(i)*10,t+Math.sin(i)*10,r,3),m0(n,e+Math.cos(i)*12,t+Math.sin(i)*12,r)}function qt(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=40+Math.random()*90;Ks(n,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.18+Math.random()*.16,maxLife:.34,size:1.4+Math.random()*1.6,color:i,kind:"spark",z:2+Math.random()*6,vz:20+Math.random()*40})}}function p0(n,e,t,i=4){for(let r=0;r<i;r++)Ks(n,{x:e+(Math.random()-.5)*8,y:t+(Math.random()-.5)*8,vx:(Math.random()-.5)*18,vy:-12-Math.random()*16,life:.35+Math.random()*.2,maxLife:.55,size:3+Math.random()*3,color:"#94a3b8",kind:"smoke",z:4+Math.random()*8,vz:10+Math.random()*18})}function fn(n,e,t,i,r=6){Ks(n,{x:e,y:t,vx:0,vy:0,life:.28,maxLife:.28,size:r,color:i,kind:"ring",z:.4,vz:0})}function m0(n,e,t,i){Ks(n,{x:e,y:t,vx:0,vy:0,life:.1,maxLife:.1,size:7,color:i,kind:"flash",z:6,vz:0})}function g0(n,e,t,i,r){for(let s=0;s<r;s++){const o=Math.random()*Math.PI*2,a=30+Math.random()*110;Ks(n,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,life:.45+Math.random()*.4,maxLife:.85,size:1.8+Math.random()*2.6,color:i,kind:"debris",z:3+Math.random()*10,vz:50+Math.random()*90})}}function dc(n,e,t,i,r,s){const o=Math.random();Ks(n,{x:e+(i-e)*o,y:t+(r-t)*o,vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,life:.12,maxLife:.12,size:2.2,color:s,kind:"beam",z:8,vz:4})}function Ks(n,e){n.particles.length>=Jl&&n.particles.shift(),n.particles.push(e)}function _x(n){n.particles.length>Jl&&n.particles.splice(0,n.particles.length-Jl)}function Mx(n){for(const e of n.enemies.slice())e.hp=0,h0(n,e)}const Ud={swarmer:{kind:"swarmer",name:"Volt Swarmer",role:"Fast scout pack",traits:"Fragile drones that flood slow sniper lanes.",counter:"Pulse Autocannon and Plasma Mortar splash.",color:"#ff5d7a"},brute:{kind:"brute",name:"Aegis Juggernaut",role:"Heavy armored walker",traits:"Thick plating cuts kinetic damage until shredded or melted.",counter:"Railgun, Prism Laser, or T2 Shredder.",color:"#c45a4a"},shield:{kind:"shield",name:"Shield Strider",role:"Energy-barrier mech",traits:"Hex shield drinks heavy single hits.",counter:"Arc Tesla Coil shreds shields at 2.5×.",color:"#6a8cff"},leech:{kind:"leech",name:"Grid Leech",role:"EMP saboteur drone",traits:"Purple EMP pulses sap nearby turrets and dim Copper wires.",counter:"HV / Superconductor, Capacitors, Railgun focus fire.",color:"#c084fc"},flanker:{kind:"flanker",name:"Phase Skimmer",role:"Hover flanker",traits:"Darts open ground and slips past slow guns.",counter:"Cryo Stasis Emitter slow and freeze fields.",color:"#ff8a3d"},splitter:{kind:"splitter",name:"Fracture Core",role:"Splitter construct",traits:"Breaks into 3 fast shards unless shattered by AoE.",counter:"Plasma Mortar splash or Tesla chain.",color:"#67e8f9"},shard:{kind:"shard",name:"Fracture Shard",role:"Mini shard",traits:"Fast leftover crystal from a Fracture Core.",counter:"Pulse Autocannon and splash.",color:"#a5f3fc"},boss:{kind:"boss",name:"Boss Mech",role:"Wave boss",traits:"Weak-point core, shield recharge, EMP shockwave.",counter:"Focus the glowing core with Rail / Prism after Tesla strips the shield.",color:"#ff4d6d"}};function yx(n){return n>=10?"leviathan":"titan"}function kc(n){return n==="leviathan"?"Blackout Leviathan":"Kilowatt Titan"}function Sx(n,e){return n==="boss"?kc(e):Ud[n].name}function bx(n){return n.phase==="combat"?Math.max(1,n.wave):Math.min(Is,Math.max(1,n.wave+1))}const li={q:0,r:0},Bf=5,wx=2.6,Ex=9,Tx={swarmer:4,brute:12,shield:7,flanker:6,leech:5,splitter:9,shard:3,boss:22},v0=new Set(["pulse","tesla","railgun","mortar","cryo","prism"]),zf=[[{kind:"swarmer",count:8}],[{kind:"swarmer",count:12},{kind:"flanker",count:2}],[{kind:"swarmer",count:10},{kind:"brute",count:3}],[{kind:"swarmer",count:8},{kind:"shield",count:3},{kind:"flanker",count:3}],[{kind:"swarmer",count:10},{kind:"brute",count:2},{kind:"shield",count:2},{kind:"boss",count:1}],[{kind:"swarmer",count:12},{kind:"leech",count:3},{kind:"flanker",count:3}],[{kind:"swarmer",count:10},{kind:"splitter",count:3},{kind:"shield",count:3}],[{kind:"swarmer",count:14},{kind:"brute",count:4},{kind:"leech",count:3},{kind:"flanker",count:4}],[{kind:"swarmer",count:12},{kind:"splitter",count:3},{kind:"shield",count:4},{kind:"leech",count:3}],[{kind:"swarmer",count:14},{kind:"brute",count:4},{kind:"shield",count:3},{kind:"leech",count:3},{kind:"boss",count:1}],[{kind:"swarmer",count:16},{kind:"flanker",count:6},{kind:"splitter",count:4},{kind:"leech",count:3}],[{kind:"brute",count:6},{kind:"shield",count:5},{kind:"splitter",count:3},{kind:"leech",count:4}],[{kind:"swarmer",count:18},{kind:"flanker",count:6},{kind:"brute",count:5},{kind:"shield",count:4}],[{kind:"swarmer",count:16},{kind:"leech",count:5},{kind:"splitter",count:4},{kind:"flanker",count:5},{kind:"brute",count:4}],[{kind:"swarmer",count:18},{kind:"brute",count:6},{kind:"shield",count:5},{kind:"leech",count:4},{kind:"splitter",count:4},{kind:"flanker",count:5},{kind:"boss",count:1}]];function Ax(n,e){switch(n){case"swarmer":return{hp:22+e*3,speed:52,shield:0};case"brute":return{hp:90+e*10,speed:26,shield:0};case"shield":return{hp:40+e*5,speed:32,shield:35+e*4};case"flanker":return{hp:28+e*4,speed:64,shield:0};case"leech":return{hp:36+e*5,speed:38,shield:0};case"splitter":return{hp:78+e*8,speed:28,shield:0};case"shard":return{hp:16+e*2,speed:58,shield:0};case"boss":return e>=15?{hp:1280+e*24,speed:14,shield:160}:e>=10?{hp:920+e*20,speed:15,shield:120}:{hp:420+e*16,speed:17,shield:70}}}function ui(n){return{q:n.q,r:n.r}}function $r(n){return n.q===0&&n.r===0}function da(n){return n<=0?1:n>Is?Is:n}function fc(n){const e=n[n.length-1];return!!e&&$r(e)}function Rx(n){return n?n.impassable===!0||n.biome==="ridge":!0}function Js(n,e){if(!zn(e,n.radius))return!1;const t=Xs(n.tiles,e);return t?$r(e)||t.portal||t.biome==="hq"?!0:!Rx(t):!1}function Cx(n){const e=[];for(const t of n.tiles.values())t.portal&&e.push({q:t.q,r:t.r});return e.sort((t,i)=>{const r=Je(t.q,t.r),s=Je(i.q,i.r);return Math.atan2(r.y,r.x)-Math.atan2(s.y,s.x)}),e}function Px(n){return n.slice().sort((e,t)=>{const i=Je(e.q,e.r),r=Je(t.q,t.r);return Math.atan2(i.y,i.x)-Math.atan2(r.y,r.x)})}function Ix(n){const e=new Set;if(!Xs(n.tiles,li))return e;const i=[ui(li)];for(e.add(de(0,0));i.length>0;){const r=i.shift();for(const s of Pt(r)){const o=de(s.q,s.r);e.has(o)||!Js(n,s)||(e.add(o),i.push(s))}}return e}function Lx(n,e){let t=null,i=-1;for(const r of n.tiles.values()){const s={q:r.q,r:r.r};if(!Js(n,s)||$r(s)||!e.has(de(s.q,s.r)))continue;const o=we(s,li);o>i&&(i=o,t=s)}return t}function Dx(n,e,t,i){let r=null,s=1/0;for(const o of n.tiles.values()){const a={q:o.q,r:o.r},l=de(a.q,a.r);if(t.has(l)||$r(a)||!Js(n,a)||!i.has(l))continue;const c=we(a,li)>=n.radius?0:4,u=we(a,e)+c;u<s&&(s=u,r=a)}return r}function Oc(n){const e=Cx(n),t=Ix(n),i=[],r=new Set,s=o=>{const a=de(o.q,o.r);if(r.has(a))return;if(Js(n,o)&&t.has(a)){i.push(ui(o)),r.add(a);return}const l=Dx(n,o,r,t);l&&(i.push(ui(l)),r.add(de(l.q,l.r)))};for(const o of e)s(o);if(i.length===0){const o=Lx(n,t);return o?[o]:[ui(li)]}return Px(i)}function Nx(n,e){const t=Xs(n.tiles,e);if(!t?.structureId)return!1;const i=n.structures.get(t.structureId);return!!i&&v0.has(i.kind)}function Ux(n,e,t,i,r,s){const o=r-t,a=s-i,l=o*o+a*a;if(l<=1e-6)return ct(n,e,t,i);let c=((n-t)*o+(e-i)*a)/l;return c=Math.max(0,Math.min(1,c)),ct(n,e,t+o*c,i+a*c)}function x0(n,e,t){return t?0:Xs(n.tiles,e)?.claimed&&!$r(e)?.38:0}function Fx(n,e,t,i,r,s){let o=1;const a=$r(t);o+=x0(n,t,s),!s&&Nx(n,t)&&!a&&(o+=.95);const l=Je(e.q,e.r),c=Je(0,0),u=Je(t.q,t.r);return Ux(u.x,u.y,l.x,l.y,c.x,c.y)<At*1.35&&(o+=.62),((c.x-l.x)*(u.y-l.y)-(c.y-l.y)*(u.x-l.x))*i<0&&(o+=.38),o+=sn(t.q,t.r,r)*.28,o}function kx(n,e,t,i,r,s,o){const a=Xs(n.tiles,t);let l=0;return a?.biome==="stream"&&a.landmark!=="bridge"&&(l+=i==="flanker"?.15:1.15),a?.landmark==="bridge"&&(l-=.12),a?.biome==="highland"&&(l+=.18),i==="flanker"?Fx(n,e,t,r,s,o.ignoreClaimed)+l:1+x0(n,t,o.ignoreClaimed)+l}function Hf(n,e){const t=[];let i=e;for(;i;)t.push(Mp(i)),i=n.get(i);return t.reverse(),t}function Wf(n,e,t,i){const r=de(e.q,e.r),s=de(0,0),o=da(n.wave),l=Ec(n.seed+o*9176+e.q*31+e.r*17>>>0)()<.5?-1:1,c=n.seed+o*131+(t==="flanker"?77:0)|0,u=[],d=new Map,f=new Map,h=new Set;d.set(r,0),u.push({key:r,g:0,f:we(e,li)});let p=r,v=we(e,li);for(;u.length>0;){let m=0;for(let T=1;T<u.length;T++){const A=u[T],x=u[m];(A.f<x.f||A.f===x.f&&A.g>x.g)&&(m=T)}const g=u.splice(m,1)[0];if(h.has(g.key))continue;const _=d.get(g.key);if(_!==void 0&&g.g>_)continue;h.add(g.key);const b=Mp(g.key),M=we(b,li);if(M<v&&(v=M,p=g.key),g.key===s)return Hf(f,s);for(const T of Pt(b)){if(!Js(n,T))continue;const A=de(T.q,T.r);if(h.has(A))continue;const x=kx(n,e,T,t,l,c,i),S=g.g+x,D=d.get(A);D!==void 0&&S>=D||(f.set(A,g.key),d.set(A,S),u.push({key:A,g:S,f:S+we(T,li)}))}}return Hf(f,p)}function ks(n,e,t){const i=ui(e);if($r(i))return[ui(li)];const r=Wf(n,i,t,{ignoreClaimed:!1});if(fc(r))return r;const s=Wf(n,i,t,{ignoreClaimed:!0});return fc(s)||s.length>r.length?s:r.length>0?r:[i]}function _0(n){const e=da(n)-1;return zf[e]??zf[0]}function Ox(n){const e=n.phase==="combat"?Math.max(1,n.wave):Math.min(Is,Math.max(1,n.wave+1));return _0(e).map(t=>({kind:t.kind,count:t.count}))}function Bx(n,e){return e.map(t=>ks(n,t,"swarmer"))}function M0(n,e){const t=da(e),i=Oc(n),r=Ec(n.seed+t*4099>>>0),s=Math.floor(r()*Math.max(1,i.length)),o=[];let a=s;for(const c of _0(t)){const u=new Array(i.length).fill(0);for(let d=0;d<c.count;d++){const f=a%i.length;u[f]=(u[f]??0)+1,a+=1}for(let d=0;d<i.length;d++){const f=u[d]??0;f>0&&o.push({kind:c.kind,count:f,portal:d})}}const l=Bx(n,i);return n.pathPreview=l,{index:t,enemies:o,preview:l}}function y0(n){const t=Oc(n).map(i=>ks(n,i,"swarmer"));return n.pathPreview=t,t}function zx(n,e,t){if(Js(n,e)&&fc(ks(n,e,t)))return ui(e);const i=Oc(n);for(const r of i)if(fc(ks(n,r,t)))return ui(r);return i[0]?ui(i[0]):ui(e)}function S0(n,e,t){const i=da(n.wave),r=Ax(e,i),s=zx(n,t,e),o=Je(s.q,s.r),a=ks(n,s,e),l={id:Kn("e"),kind:e,x:o.x,y:o.y,hp:r.hp,maxHp:r.hp,shield:r.shield,maxShield:r.shield,speed:r.speed,path:a,pathIndex:0,hitFlash:0,slow:0,frozen:0,recoil:0,shred:0,burn:0,melt:0,empT:0,lastHit:"",bossId:e==="boss"?yx(i):null,abilityT:e==="boss"?2.4:e==="leech"?1.1:0};n.enemies.push(l),e==="boss"&&(n.shake=Math.max(n.shake,8.5),n.toast=`${kc(l.bossId)} inbound`,n.toastT=2.6,Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("klaxon"))}function Hx(n){n.wave===0&&(n.wave=1);const e=da(n.wave);n.wave=e;const t=M0(n,e),i=Oc(n),r=Ec(n.seed+e>>>0),s=[],o=[];for(const l of t.enemies){const c=i[l.portal]??i[0];for(let u=0;u<l.count;u++){const d={kind:l.kind,portal:ui(c)};l.kind==="boss"?o.push(d):s.push(d)}}for(let l=s.length-1;l>0;l--){const c=Math.floor(r()*(l+1)),u=s[l];s[l]=s[c],s[c]=u}n.spawnQueue=[];let a=.18+r()*.16;for(const l of s)n.spawnQueue.push({kind:l.kind,portal:l.portal,delay:a}),a+=.28+r()*.27;for(const l of o)a+=.55+r()*.35,n.spawnQueue.push({kind:l.kind,portal:l.portal,delay:a});n.pathPreview=t.preview,n.phase="combat"}function Wx(n){return(n.frozen??0)>0?0:n.slow<=0?1:n.slow<=1?Math.max(.25,n.slow):.45}function Gx(n,e){const t=Tx[e.kind];n.hqHp=Math.max(0,n.hqHp-t);const i=e.kind==="boss"?16:e.kind==="brute"?11:7;n.shake=Math.max(n.shake,i);const r=Je(0,0);n.floats.push({x:r.x+(Math.random()-.5)*18,y:r.y-22,text:`-${t}`,life:1.15,color:"#ff6b5a"})}function Vx(n,e){n.hitFlash>0&&(n.hitFlash=Math.max(0,n.hitFlash-e)),n.recoil>0&&(n.recoil=Math.max(0,n.recoil-e*Ex)),n.slow>1&&(n.slow=Math.max(0,n.slow-e)),(n.frozen??0)>0&&(n.frozen=Math.max(0,n.frozen-e)),(n.shred??0)>0&&(n.shred=Math.max(0,n.shred-e*.35)),(n.burn??0)>0&&(n.burn=Math.max(0,n.burn-e)),(n.melt??0)>0&&(n.melt=Math.max(0,n.melt-e*.2)),(n.empT??0)>0&&(n.empT=Math.max(0,n.empT-e)),(n.abilityT??0)>0&&(n.abilityT=Math.max(0,n.abilityT-e))}function qx(n){const e=Math.max(0,Math.min(n.pathIndex,n.path.length-1)),t=n.path[e];return t||li}function Xx(n,e,t){e.path.length===0&&(e.path=ks(n,qx(e),e.kind),e.pathIndex=0),Vx(e,t),Yx(n,e);let i=e.speed*Wx(e)*t;for(;i>0&&e.pathIndex<e.path.length;){const o=e.path[e.pathIndex],a=Je(o.q,o.r),l=ct(e.x,e.y,a.x,a.y);if(l<=Bf||l<=i){e.x=a.x,e.y=a.y,i-=l,e.pathIndex+=1;continue}const c=1/l;e.x+=(a.x-e.x)*c*i,e.y+=(a.y-e.y)*c*i,i=0}const r=e.path[e.path.length-1];return(e.pathIndex>=e.path.length||r!==void 0&&r.q===0&&r.r===0&&e.pathIndex>=e.path.length-1&&ct(e.x,e.y,0,0)<=Bf)&&r&&r.q===0&&r.r===0?(Gx(n,e),!0):!1}function Gf(n,e,t,i){for(const r of n.structures.values()){if(!$x(r.kind))continue;const s=Je(r.q,r.r);ct(e.x,e.y,s.x,s.y)>t||(r.empT=Math.max(r.empT??0,i),r.flash=Math.max(r.flash,.28))}}function $x(n){return v0.has(n)||n==="pylon"||n==="extractor"||n==="capacitor"}function Yx(n,e){e.kind==="leech"&&(e.abilityT??0)<=0&&(e.abilityT=2.15,e.empT=.55,Gf(n,e,118,1.45),n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.42,maxLife:.42,size:16,color:"#c084fc",kind:"ring",z:4}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("emp")),e.kind==="boss"&&(e.abilityT??0)<=0&&(e.abilityT=6.2,e.shield<e.maxShield*.55&&(e.shield=Math.min(e.maxShield,e.shield+e.maxShield*.38),n.floats.push({x:e.x,y:e.y-18,text:"SHIELD RECHARGE",life:.9,color:"#fda4af"})),Gf(n,e,150,1.7),e.empT=.7,n.shake=Math.max(n.shake,5.4),n.particles.push({x:e.x,y:e.y,vx:0,vy:0,life:.5,maxLife:.5,size:22,color:"#c084fc",kind:"ring",z:5}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("emp"))}function Kx(n){if(n.toast="Wave clear",n.toastT=wx,n.wave>=Is){n.phase="victory",n.won=!0;return}n.phase="prep",n.prepLeft=dg,y0(n)}function Jx(n,e){if(n.phase!=="combat"||e<=0)return;for(const i of n.spawnQueue)i.delay-=e;for(;n.spawnQueue.length>0&&(n.spawnQueue[0]?.delay??1)<=0;){const i=n.spawnQueue.shift();S0(n,i.kind,i.portal)}const t=[];for(const i of n.enemies){if(i.hp<=0)continue;Xx(n,i,e)||t.push(i)}if(n.enemies=t,n.hqHp<=0){n.phase="defeat",n.won=!1;return}n.enemies.length===0&&n.spawnQueue.length===0&&Kx(n)}const Zx=2;function Fd(n){const e=[];for(const t of n.tiles.values())t.visible=!1,t.claimed&&e.push(t);for(const t of n.tiles.values())for(const i of e)if(we(t,i)<=Zx){t.visible=!0,t.explored=!0;break}}function kd(n){return!!n?.visible}function b0(n){return!!(n?.explored||n?.visible)}const rr="hq",Qx={q:0,r:0},w0=3.4,jx=1.6,e_=.55,t_=.35,n_=.2,Vf=96,i_=.6,r_=1;function qf(n){return n.kind==="pylon"?w0:Go}function s_(n,e,t){return n.pipes.some(i=>i.a===e&&i.b===t||i.a===t&&i.b===e)}function o_(n,e){return n.kind==="pylon"||e.kind==="pylon"?w0:Math.max(qf(n),qf(e))}function a_(n,e,t,i,r,s){const o=r-t,a=s-i,l=o*o+a*a;if(l<=1e-8)return ct(n,e,t,i);const c=Math.max(0,Math.min(1,((n-t)*o+(e-i)*a)/l));return ct(n,e,t+c*o,i+c*a)}function Ss(n,e){if(e===rr)return[rr];if(!n.structures.has(e)||!n.structures.has(rr))return null;const t=new Map;for(const l of n.structures.keys())t.set(l,[]);for(const l of n.pipes)t.get(l.a)?.push(l.b),t.get(l.b)?.push(l.a);const i=new Map,r=[e];i.set(e,null);let s=0;for(;s<r.length;){const l=r[s++];if(l===rr)break;for(const c of t.get(l)??[])i.has(c)||!n.structures.has(c)||(i.set(c,l),r.push(c))}if(!i.has(rr))return null;const o=[];let a=rr;for(;a;)o.push(a),a=i.get(a)??null;return o.reverse(),o}function Xf(n,e,t){const i=Ss(n,e.id);if(!i||i.length<2)return!1;const r=[];for(const l of i){const c=n.structures.get(l);if(!c)return!1;r.push(Je(c.q,c.r))}const s=r[0],o=e.tier>=2,a={x:s.x,y:s.y,path:r,index:1,kind:t,speed:o?Vf*1.18:Vf,value:o?2:1,refined:o};return n.packets.push(a),!0}function c_(n){return n==="iron"?jx:n==="crystal"?e_:t_}function l_(n,e){const t=Math.max(1,e.value??1);e.kind==="iron"?n.iron+=t:e.kind==="crystal"?n.crystal+=t:n.rare+=t;const i=e.kind==="iron"?`+${t} iron`:e.kind==="crystal"?`+${t} crystal`:`+${t} rare`,r=e.kind==="iron"?"#dfe7f2":e.kind==="crystal"?"#e0b6ff":"#7dffd2";n.floats.push({x:e.x,y:e.y-12,text:i,life:.8,color:r})}function $f(n,e){const t=[];for(const i of n.packets){if(i.path.length<2)continue;let r=i.speed*e;for(;r>0&&i.index<i.path.length;){const s=i.path[i.index],o=ct(i.x,i.y,s.x,s.y);o<=r||o<.35?(i.x=s.x,i.y=s.y,r-=o,i.index+=1):(i.x+=(s.x-i.x)/o*r,i.y+=(s.y-i.y)/o*r,r=0)}i.index>=i.path.length?l_(n,i):t.push(i)}n.packets=t}function E0(n){const e=n.rare;return typeof e=="number"&&Number.isFinite(e)?e:0}function u_(n,e){const t=E0(e);return t>0?t:n.tier>=2?Math.round(r_*i_):0}function d_(n,e){const t=Number.isFinite(e)?Math.max(0,e):0;if(t<=0){$f(n,0);return}for(const i of n.structures.values()){if(i.kind!=="extractor")continue;const r=n.tiles.get(de(i.q,i.r));if(!r?.resource)continue;const s=Xt(i);i.powered&&i.powerRatio>n_&&(i.extractBuffer+=c_(r.resource)*s.extractMult*i.powerRatio*t,i.tier>=1&&i.powerRatio>=.7&&(i.charge=(i.charge??0)+t*.22*i.powerRatio,i.charge>=1&&(i.charge=0,Xf(n,i,(r.resource==="rare","rare"))))),!(i.extractBuffer<1)&&Xf(n,i,r.resource)&&(i.extractBuffer-=1)}$f(n,t)}function T0(n,e){return!!Ss(n,e)}function f_(n,e){const t=n.structures.get(e);if(!t||t.kind!=="extractor")return!1;if(Ss(n,e)||Bs(n,e,rr))return!0;const i=[...n.structures.values()].filter(r=>r.id!==e&&(r.kind==="hq"||r.kind==="pylon"||r.kind==="extractor"));i.sort((r,s)=>we(t,r)-we(t,s));for(const r of i)if(!(!Ss(n,r.id)&&r.kind!=="hq")&&Bs(n,e,r.id))return!!Ss(n,e);return!!Ss(n,e)}function Yo(n){return n==="hq"||n==="extractor"||n==="pylon"}function Os(n,e,t){if(e===t)return"Same node";const i=n.structures.get(e),r=n.structures.get(t);return!i||!r?"Missing structure":!Yo(i.kind)||!Yo(r.kind)?"Pipes link Extractors, Relays, and HQ":s_(n,e,t)?"Already piped":we({q:i.q,r:i.r},{q:r.q,r:r.r})>o_(i,r)+1e-6?"Out of pipe range":null}function Bs(n,e,t){return Os(n,e,t)!==null?!1:(n.pipes.push({id:Kn("pipe"),a:e,b:t}),!0)}function Od(n,e){n.pipes=n.pipes.filter(t=>t.id!==e)}function h_(n,e,t,i){const r=n.pipes.find(c=>c.id===e);if(!r)return!1;const s=t==="a"?r.b:r.a,o=t==="a"?r.a:r.b;if(i===s)return!1;if(i===o)return!0;if(!n.structures.has(i))return!1;const a=n.pipes.findIndex(c=>c.id===e);return a<0?!1:(n.pipes.splice(a,1),Os(n,s,i)!==null?(n.pipes.splice(a,0,r),!1):(t==="a"?r.a=i:r.b=i,n.pipes.splice(a,0,r),!0))}function hc(n,e,t,i){let r=null;for(const s of n.pipes){const o=n.structures.get(s.a),a=n.structures.get(s.b);if(!o||!a)continue;const l=Je(o.q,o.r),c=Je(a.q,a.r),u=a_(e,t,l.x,l.y,c.x,c.y);if(u>i||r&&u>=r.d)continue;const d=ct(e,t,l.x,l.y),f=ct(e,t,c.x,c.y);r={pipeId:s.id,end:d<=f?"a":"b",d:u}}return r?{pipeId:r.pipeId,end:r.end,dist:r.d}:null}function Ql(n,e){const t=we(e,Qx);return{iron:8+t*3,crystal:t>=6?1:0}}function A0(n,e){if(!zn(e,n.radius))return"Off the map";const t=n.tiles.get(de(e.q,e.r));if(!t)return"Off the map";if(t.claimed)return"Already claimed";if(!Pt(e).some(o=>n.tiles.get(de(o.q,o.r))?.claimed))return"Must expand from claimed land";const r=Ql(n,e);if(n.iron<r.iron)return"Not enough iron";if(n.crystal<r.crystal)return"Not enough crystal";n.iron-=r.iron,n.crystal-=r.crystal,t.claimed=!0,Fd(n);const s=C1(n,t);return s&&(n.toast=s,n.toastT=2.8),null}function R0(n,e,t){const i=kr(n,e,t);if(i)return i;const r=ot(e);if(n.iron<r.costIron)return"Not enough iron";if(n.crystal<r.costCrystal)return"Not enough crystal";const s=n.tiles.get(de(t.q,t.r));if(!s)return"Off the map";n.iron-=r.costIron,n.crystal-=r.costCrystal;const o=Kn(e),a={id:o,kind:e,q:t.q,r:t.r,hp:r.maxHp,maxHp:r.maxHp,tier:0,branch:null,powered:r.isGenerator,powerRatio:r.isGenerator?1:0,firing:!1,cooldown:0,storedJ:0,extractBuffer:0,angle:0,flash:0,recoil:0,charge:0,powerFill:0,specialCharge:0,specialReadyT:0,overdriveT:0,netSupplyW:0,netDemandW:0,dropT:.46,empT:0};n.structures.set(o,a),s.structureId=o,n.built+=1;const l=Je(t.q,t.r);for(let c=0;c<14;c++){const u=Math.PI*2*c/14;n.particles.push({x:l.x,y:l.y,vx:Math.cos(u)*(40+c%3*18),vy:Math.sin(u)*(40+c%3*18),life:.28+c%4*.04,maxLife:.4,size:2.2,color:c%2===0?"#7af0ff":"#fde68a",kind:"spark",z:4,vz:30})}return n.particles.push({x:l.x,y:l.y,vx:0,vy:0,life:.32,maxLife:.32,size:16,color:"#7af0ff",kind:"ring",z:.6}),Fd(n),null}function Bd(n,e,t){const i=n.structures.get(e);if(!i)return"No structure";const r=gd(i);if(!r)return"Cannot upgrade";const s=Ip(i.tier+1);if(n.hqTier<s)return"Tech locked";const o=E0(r);if(n.iron<r.iron)return"Not enough iron";if(n.crystal<r.crystal)return"Not enough crystal";if(n.rare<o)return"Not enough rare";if($l(i)&&!t)return n.pendingBranchId=e,"Choose a Tier 3 specialization";n.iron-=r.iron,n.crystal-=r.crystal,n.rare-=o,$l(i)&&t?(i.branch=t,i.tier=2):i.tier+=1,i.flash=.7,i.dropT=.46,n.pendingBranchId===e&&(n.pendingBranchId=null);const a=Je(i.q,i.r),l=i.tier>=2?i.branch==="b"?"#10b981":"#f43f5e":"#f59e0b";for(let c=0;c<18;c++){const u=Math.PI*2*c/18;n.particles.push({x:a.x,y:a.y,vx:Math.cos(u)*(52+c%4*16),vy:Math.sin(u)*(52+c%4*16),life:.32+c%5*.04,maxLife:.48,size:2.4,color:c%2===0?l:"#f8fafc",kind:"spark",z:6,vz:42})}return n.particles.push({x:a.x,y:a.y,vx:0,vy:0,life:.38,maxLife:.38,size:20,color:l,kind:"ring",z:.8}),n.particles.push({x:a.x,y:a.y,vx:0,vy:0,life:.16,maxLife:.16,size:12,color:"#fff7d6",kind:"flash",z:8}),Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("upgrade"),null}function p_(n,e){if(e===rr)return;const t=n.structures.get(e);if(!t||t.kind==="hq")return;const i=vd(t);n.iron+=i.iron,n.crystal+=i.crystal,n.rare+=u_(t,i);const r=n.wires.filter(a=>a.a===e||a.b===e).map(a=>a.id);for(const a of r)yd(n,a);const s=n.pipes.filter(a=>a.a===e||a.b===e).map(a=>a.id);for(const a of s)Od(n,a);const o=n.tiles.get(de(t.q,t.r));o&&o.structureId===e&&(o.structureId=null),n.structures.delete(e),n.selectedStructureId===e&&(n.selectedStructureId=null),n.wireFromId===e&&(n.wireFromId=null),n.pipeFromId===e&&(n.pipeFromId=null),n.pendingBranchId===e&&(n.pendingBranchId=null)}function pc(n=Math.random()*1e9|0){const e=pg(n,gf),t={id:"hq",kind:"hq",q:0,r:0,hp:Mo,maxHp:Mo,tier:0,powered:!0,powerRatio:1,firing:!1,cooldown:0,storedJ:0,extractBuffer:0,angle:0,flash:0,branch:null,recoil:0,charge:0,powerFill:1,specialCharge:0,specialReadyT:0,overdriveT:0,netSupplyW:vp,netDemandW:0,dropT:0,empT:0},i={seed:n,radius:gf,tiles:e.tiles,structures:new Map([["hq",t]]),wires:[],pipes:[],enemies:[],projectiles:[],particles:[],floats:[],drops:[],packets:[],pulses:[],iron:ag,crystal:cg,rare:lg,hqHp:Mo,hqMaxHp:Mo,hqTier:1,hqChargeKJ:0,hqChargeRateW:0,relicBonusW:0,pendingUnlocks:[],newTech:[],wave:0,maxWaves:Is,phase:"prep",prepLeft:ug,speed:1,hoverHex:null,spawnQueue:[],grid:{supplyW:Pp(1),demandW:0,brownout:!1,overload:!1,networks:1,lineLossW:0},time:0,kills:0,built:0,toast:"",toastT:0,selectedHex:null,selectedStructureId:null,wireFromId:null,pipeFromId:null,mode:"inspect",buildKind:null,wireTier:1,selectedWireId:null,selectedPipeId:null,pendingBranchId:null,pathPreview:[],shake:0,won:!1,sfx:[],pendingBuildHex:null},r=i.tiles.get(de(0,0));return r&&(r.structureId="hq"),Fd(i),i.pathPreview=y0(i),Sn(i,0),i}function m_(n,e){if(n.phase==="victory"||n.phase==="defeat"){Yf(n,e);return}n.speed!==1&&n.speed!==2&&(n.speed=1);const t=e*n.speed;n.time+=t,n.phase==="prep"&&(n.prepLeft=Math.max(0,n.prepLeft-t),n.prepLeft<=0&&C0(n)),n.toastT>0&&(n.toastT-=e),n.shake>0&&(n.shake=Math.max(0,n.shake-e*8)),Vv(n,t),Jx(n,t),Ev(n,t),d_(n,t),Sn(n,t),h1(n,t),Yf(n,t),n.hqHp<=0&&(n.phase="defeat",n.toast="HQ offline",n.toastT=4)}function Yf(n,e){for(const t of n.particles)t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vy+=18*e;n.particles=n.particles.filter(t=>t.life>0).slice(-240);for(const t of n.floats)t.life-=e,t.y-=22*e;n.floats=n.floats.filter(t=>t.life>0);for(const t of n.enemies)t.recoil>0&&(t.recoil=Math.max(0,t.recoil-e*5));for(const t of n.structures.values())t.flash>0&&(t.flash=Math.max(0,t.flash-e)),t.recoil>0&&(t.recoil=Math.max(0,t.recoil-e*6)),t.firing&&t.flash<=0&&(t.firing=!1),(t.dropT??0)>0&&(t.dropT=Math.max(0,t.dropT-e*2.4))}function Dn(n){return n.phase==="combat"}function jl(n,e){const t=n.tiles.get(de(e.q,e.r));return!t||t.claimed?!1:Pt(e).some(i=>n.tiles.get(de(i.q,i.r))?.claimed)}function C0(n){if(n.phase!=="prep")return;n.prepLeft=0,n.wave+=1;const e=M0(n,n.wave);n.pathPreview=e.preview,Hx(n),n.mode="inspect",n.buildKind=null,n.pendingBuildHex=null,n.wireFromId=null,n.pipeFromId=null,n.toast=`Wave ${n.wave} inbound`,n.toastT=2.4,Array.isArray(n.sfx)||(n.sfx=[]),n.sfx.push("horn")}function g_(n,e,t){const i=n.structures.get(e),r=n.structures.get(t);if(!i||!r)return"Need node";const s=i.kind==="extractor"||r.kind==="extractor",o=Yo(i.kind)&&Yo(r.kind),a=cc(n,e,t),l=Os(n,e,t);if(s&&o&&!l){Bs(n,e,t);const c=i.kind==="extractor"&&r.kind!=="extractor"?t:e,u=c===e?t:e,d=cc(n,c,u)===null&&Yl(n,c,u);return n.wireFromId=t,Sn(n,0),d?"Pipe + wire locked":"Pipe locked"}return a?l?a??l:(Bs(n,e,t),n.wireFromId=t,"Pipe locked"):(Yl(n,e,t),n.wireFromId=t,Sn(n,0),"Wire locked")}function Io(n,e){if(Dn(n)&&e!=="inspect"){n.toast="Wave Active — Build Locked",n.toastT=1.8;return}n.mode=e,n.wireFromId=null,n.pipeFromId=null,e!=="build"&&(n.buildKind=null,n.pendingBuildHex=null)}function v_(n){n.speed=n.speed===1?2:1}function nl(n){n.selectedHex=null,n.selectedStructureId=null,n.selectedWireId=null,n.selectedPipeId=null,n.pendingBranchId=null}function x_(n,e){const t=n.tiles.get(de(e.q,e.r));if(!t){n.selectedHex=null,n.selectedStructureId=null;return}n.selectedHex=e,n.selectedStructureId=t.structureId,n.selectedWireId=null,n.selectedPipeId=null}function P0(n){if(n.mode!=="build"||!n.buildKind||!n.pendingBuildHex)return"Select a valid hex";if(Dn(n))return"Wave Active — Build Locked";const e=n.pendingBuildHex,t=R0(n,n.buildKind,e);if(t)return t;const i=ot(n.buildKind);return n.pendingBuildHex=null,n.buildKind=null,n.mode="inspect",Sn(n,0),`${i.name} online`}function __(n){n.pendingBuildHex=null,n.buildKind=null,(n.mode==="build"||n.mode==="wire"||n.mode==="pipe")&&(n.mode="inspect"),n.wireFromId=null,n.pipeFromId=null}function I0(n){if(Dn(n))return"Wave Active — Build Locked";if(!n.selectedHex)return"Select a frontier hex";const e=A0(n,n.selectedHex);return e||(Sn(n,0),n.toast&&/relic|capacitor/i.test(n.toast)?n.toast:"Territory claimed")}function M_(n){if(Dn(n))return"Wave Active — Build Locked";const e=n.selectedStructureId,t=e?n.structures.get(e):void 0;return!t||t.kind!=="extractor"?"Select an extractor":f_(n,t.id)?"Pipe locked":"No pipe route to HQ"}function y_(n,e){n.wires.find(i=>i.id===e)&&(n.selectedWireId=e,n.selectedPipeId=null,n.selectedHex=null,n.selectedStructureId=null,n.pendingBranchId=null)}function Kf(n,e){n.pipes.find(i=>i.id===e)&&(n.selectedPipeId=e,n.selectedWireId=null,n.selectedHex=null,n.selectedStructureId=null,n.pendingBranchId=null)}function eu(n){if(Dn(n))return"Wave Active — Build Locked";if(!n.selectedPipeId)return"Select a pipe";const e=n.pipes.find(t=>t.id===n.selectedPipeId);return e?(Od(n,e.id),n.selectedPipeId=null,"Pipe deleted"):"Missing pipe"}function tu(n){if(Dn(n))return"Wave Active — Build Locked";if(!n.selectedWireId)return"Select a wire";const e=yv(n,n.selectedWireId);return e?(n.selectedWireId=null,Sn(n,0),e.iron||e.crystal?`Wire deleted · +${e.iron} Fe${e.crystal?` · +${e.crystal} ◆`:""}`:"Wire deleted"):"Missing wire"}function nu(n,e,t,i,r){const s=n.tiles.get(de(e.q,e.r));if(!s||Av(n,e,t))return null;if(n.mode==="inspect"){const o=t??Je(e.q,e.r),a=Je(e.q,e.r);if(!(!!s.structureId&&Math.hypot(o.x-a.x,o.y-a.y)<11)){const c=lc(n,o.x,o.y,22),u=hc(n,o.x,o.y,20);let d=null;if(i&&r?d=(r.dist??0)<=(i.dist??0)?"pipe":"wire":r?d="pipe":i?d="wire":c&&u?d=u.dist<=c.dist?"pipe":"wire":u?d="pipe":c&&(d="wire"),d==="pipe"){const f=r??u;if(f)return Kf(n,f.pipeId),"Resource Pipe selected"}if(d==="wire"){const f=i??c;if(f){y_(n,f.wireId);const h=n.wires.find(v=>v.id===f.wireId),p=h?On[h.tier]:null;return h&&p?`${p.name} · ${Math.round(h.flowW)} / ${p.capacityW} W`:"Wire selected"}}}}if(x_(n,e),Dn(n)&&n.mode!=="inspect")return"Wave Active — Build Locked";if(n.mode==="build"&&n.buildKind){if(!s.visible)return"Shrouded in fog";const o=kr(n,n.buildKind,e);return o||(n.pendingBuildHex={q:e.q,r:e.r},null)}if(n.mode==="wire"){const o=t??Je(e.q,e.r),a=Je(e.q,e.r);if(!(!!s.structureId&&Math.hypot(o.x-a.x,o.y-a.y)<12)){const c=i??lc(n,o.x,o.y,18),u=r??hc(n,o.x,o.y,16);if(c&&(!u||(c.dist??0)<=(u.dist??99)))return Mv(n,c.wireId)?(n.selectedWireId=c.wireId,n.selectedPipeId=null,n.wireFromId=null,Sn(n,0),"Flow reversed"):"Missing wire";if(u)return Kf(n,u.pipeId),n.wireFromId=null,"Pipe selected"}return s.structureId?n.wireFromId?n.wireFromId===s.structureId?(n.wireFromId=null,null):g_(n,n.wireFromId,s.structureId):(n.wireFromId=s.structureId,n.selectedWireId=null,n.selectedPipeId=null,"Source set"):(n.wireFromId=null,"Tap a building")}if(n.mode==="pipe"){if(!s.structureId)return n.pipeFromId=null,"Need node";if(!n.pipeFromId){const a=n.structures.get(s.structureId);return!a||!Yo(a.kind)?"Need Extractor, Relay, or HQ":(n.pipeFromId=s.structureId,"PIPE · ●")}if(n.pipeFromId===s.structureId)return n.pipeFromId=null,null;const o=Os(n,n.pipeFromId,s.structureId);return o||(Bs(n,n.pipeFromId,s.structureId),n.pipeFromId=s.structureId,"Conduit locked")}return null}function S_(n,e){if(Dn(n))return"Wave Active — Build Locked";if(n.selectedWireId&&!n.selectedStructureId)return L0(n,n.selectedWireId);if(!n.selectedStructureId)return"Select a structure";const t=Bd(n,n.selectedStructureId,e);return t||Sn(n,0),t||(n.pendingBranchId?"Choose a Tier 3 specialization":"Tech tier increased")}function b_(n,e){if(Dn(n))return"Wave Active — Build Locked";const t=n.pendingBranchId??n.selectedStructureId;if(!t)return"Select a turret";const i=Bd(n,t,e);return i||(Sn(n,0),n.pendingBranchId=null),i??"Specialization locked"}function w_(n,e){if(Dn(n)){n.toast="Wave Active — Build Locked",n.toastT=1.8;return}if(!ld(n,e)){n.toast="Tech locked",n.toastT=1.8;return}n.wireTier=e}function L0(n,e){if(Dn(n))return"Wave Active — Build Locked";const t=xv(n,e);if(t)return t;const i=n.wires.find(r=>r.id===e);return n.selectedWireId=e,Sn(n,0),i?`${On[i.tier].name} online`:"Cable upgraded"}function E_(n){return Dn(n)?"Wave Active — Build Locked":!n.selectedStructureId||n.selectedStructureId==="hq"?"Cannot sell HQ":(p_(n,n.selectedStructureId),n.selectedStructureId=null,Sn(n,0),"Structure recycled")}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zd="187",T_=0,Jf=1,A_=2,Lo=1,R_=2,yo=3,fr=0,Bn=1,nn=2,As=0,Do=1,Br=2,Zf=3,Qf=4,C_=5,_s=100,P_=101,I_=102,L_=103,D_=104,N_=200,U_=201,F_=202,k_=203,D0=204,N0=205,O_=206,B_=207,z_=208,H_=209,W_=210,G_=211,V_=212,q_=213,X_=214,iu=0,ru=1,su=2,Ko=3,ou=4,au=5,cu=6,lu=7,U0=0,$_=1,Y_=2,Vi=0,F0=1,k0=2,O0=3,Bc=4,B0=5,z0=6,H0=7,W0=300,zs=301,Jo=302,il=303,rl=304,Zo=1e3,Gi=1001,uu=1002,bn=1003,K_=1004,ga=1005,kn=1006,sl=1007,ar=1008,qn=1009,G0=1010,V0=1011,Qo=1012,Hd=1013,Ri=1014,Ei=1015,Ci=1016,Wd=1017,Gd=1018,Hs=1020,q0=35902,X0=35899,$0=1021,Y0=1022,Ti=1023,hr=1026,cr=1027,K0=1028,Vd=1029,zr=1030,qd=1031,Xd=1033,Za=33776,Qa=33777,ja=33778,ec=33779,du=35840,fu=35841,hu=35842,pu=35843,mu=36196,gu=37492,vu=37496,xu=37488,_u=37489,mc=37490,Mu=37491,yu=37808,Su=37809,bu=37810,wu=37811,Eu=37812,Tu=37813,Au=37814,Ru=37815,Cu=37816,Pu=37817,Iu=37818,Lu=37819,Du=37820,Nu=37821,Uu=36492,Fu=36494,ku=36495,Ou=36283,Bu=36284,gc=36285,zu=36286,J_=3200,Hu=0,Z_=1,sr="",Ln="srgb",vc="srgb-linear",xc="linear",Tt="srgb",ol=7680,Q_=519,j_=512,eM=513,tM=514,J0=515,nM=516,iM=517,Z0=518,Q0=519,rM=35044,jf="300 es",di=2e3,jo=2001;function sM(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _c(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function oM(){const n=_c("canvas");return n.style.display="block",n}const eh={};function th(...n){const e="THREE."+n.shift();console.log(e,...n)}function j0(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=j0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function bt(...n){n=j0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function tc(...n){const e=n.join(" ");e in eh||(eh[e]=!0,Ge(...n))}function aM(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const cM={[iu]:iu,[su]:cu,[ou]:ou,[Ko]:au,[ru]:ru,[cu]:su,[lu]:lu,[au]:Ko};class Yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nh=1234567;const No=Math.PI/180,ea=180/Math.PI;function Zs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function $d(n,e){return(n%e+e)%e}function lM(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function uM(n,e,t){return n!==e?(t-n)/(e-n):0}function Uo(n,e,t){return(1-t)*n+t*e}function dM(n,e,t,i){return Uo(n,e,1-Math.exp(-t*i))}function fM(n,e=1){return e-Math.abs($d(n,e*2)-e)}function hM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function pM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gM(n,e){return n+Math.random()*(e-n)}function vM(n){return n*(.5-Math.random())}function xM(n){n!==void 0&&(nh=n);let e=nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _M(n){return n*No}function MM(n){return n*ea}function yM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function SM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function em(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bM(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),h=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*h,a*u,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tm(n,e){if(e.constructor===Float32Array)return n;const t=Yd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function nm(n,e){if(e.constructor===Float32Array)return n;const t=Yd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const wM={DEG2RAD:No,RAD2DEG:ea,generateUUID:Zs,clamp:at,euclideanModulo:$d,mapLinear:lM,inverseLerp:uM,lerp:Uo,damp:dM,pingpong:fM,smoothstep:hM,smootherstep:pM,randInt:mM,randFloat:gM,randFloatSpread:vM,seededRandom:xM,degToRad:_M,radToDeg:MM,isPowerOfTwo:yM,ceilPowerOfTwo:SM,floorPowerOfTwo:em,setQuaternionFromProperEuler:bM,normalize:nm,denormalize:tm};class Be{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],p=s[o+2],v=s[o+3];if(d!==v||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*v;m<0&&(f=-f,h=-h,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b,l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+v*a}else{l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+v*a;const _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-a*h,e[t+2]=c*p+u*h+a*f-l*d,e[t+3]=u*p-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),h=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){const h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ih.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const al=new U,ih=new Kr;class Ke{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],v=r[0],m=r[3],g=r[6],_=r[1],b=r[4],M=r[7],T=r[2],A=r[5],x=r[8];return s[0]=o*v+a*_+l*T,s[3]=o*m+a*b+l*A,s[6]=o*g+a*M+l*x,s[1]=c*v+u*_+d*T,s[4]=c*m+u*b+d*A,s[7]=c*g+u*M+d*x,s[2]=f*v+h*_+p*T,s[5]=f*m+h*b+p*A,s[8]=f*g+h*M+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,p=t*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=h*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return tc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(e,t)),this}rotate(e){return tc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-e)),this}translate(e,t){return tc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cl=new Ke,rh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function EM(){const n={enabled:!0,workingColorSpace:vc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=Rs(r.r),r.g=Rs(r.g),r.b=Rs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sr?xc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vc]:{primaries:e,whitePoint:i,transfer:xc,toXYZ:rh,fromXYZ:sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:rh,fromXYZ:sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}const ft=EM();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let rs;class TM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rs===void 0&&(rs=_c("canvas")),rs.width=e.width,rs.height=e.height;const r=rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_c("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let AM=0;class Kd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ll(r[o].image)):s.push(ll(r[o]))}else s=ll(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ll(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?TM.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let RM=0;const ul=new U;class Cn extends Yr{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,i=Gi,r=Gi,s=kn,o=ar,a=Ti,l=qn,c=Cn.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=Zs(),this.name="",this.source=new Kd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zo:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case uu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zo:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case uu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=W0;Cn.DEFAULT_ANISOTROPY=1;class Gt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,M=(h+1)/2,T=(g+1)/2,A=(u+f)/4,x=(d+v)/4,S=(p+m)/4;return b>M&&b>T?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=A/i,s=x/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=x/s,r=S/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CM extends Yr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Kd(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends CM{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class im extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class PM extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Lt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,f,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,h,p,v,m)}set(e,t,i,r,s,o,a,l,c,u,d,f,h,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,h=o*d,p=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,p=c*u,v=c*d;t[0]=f+v*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,p=c*u,v=c*d;t[0]=f-v*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,h=o*d,p=a*u,v=a*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-v*d}else if(e.order==="XZY"){const f=o*l,h=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(IM,e,LM)}lookAt(e,t,i){const r=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Zi.crossVectors(i,Wn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Zi.crossVectors(i,Wn)),Zi.normalize(),va.crossVectors(Wn,Zi),r[0]=Zi.x,r[4]=va.x,r[8]=Wn.x,r[1]=Zi.y,r[5]=va.y,r[9]=Wn.y,r[2]=Zi.z,r[6]=va.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],b=i[7],M=i[11],T=i[15],A=r[0],x=r[4],S=r[8],D=r[12],L=r[1],k=r[5],G=r[9],Q=r[13],F=r[2],Y=r[6],N=r[10],V=r[14],te=r[3],J=r[7],se=r[11],fe=r[15];return s[0]=o*A+a*L+l*F+c*te,s[4]=o*x+a*k+l*Y+c*J,s[8]=o*S+a*G+l*N+c*se,s[12]=o*D+a*Q+l*V+c*fe,s[1]=u*A+d*L+f*F+h*te,s[5]=u*x+d*k+f*Y+h*J,s[9]=u*S+d*G+f*N+h*se,s[13]=u*D+d*Q+f*V+h*fe,s[2]=p*A+v*L+m*F+g*te,s[6]=p*x+v*k+m*Y+g*J,s[10]=p*S+v*G+m*N+g*se,s[14]=p*D+v*Q+m*V+g*fe,s[3]=_*A+b*L+M*F+T*te,s[7]=_*x+b*k+M*Y+T*J,s[11]=_*S+b*G+M*N+T*se,s[15]=_*D+b*Q+M*V+T*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*h-c*f,b=a*h-c*d,M=a*f-l*d,T=o*h-c*u,A=o*f-l*u,x=o*d-a*u;return t*(v*_-m*b+g*M)-i*(p*_-m*T+g*A)+r*(p*b-v*T+g*x)-s*(p*M-v*A+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*a-i*o,b=t*l-r*o,M=t*c-s*o,T=i*l-r*a,A=i*c-s*a,x=r*c-s*l,S=u*v-d*p,D=u*m-f*p,L=u*g-h*p,k=d*m-f*v,G=d*g-h*v,Q=f*g-h*m,F=_*Q-b*G+M*k+T*L-A*D+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/F;return e[0]=(a*Q-l*G+c*k)*Y,e[1]=(r*G-i*Q-s*k)*Y,e[2]=(v*x-m*A+g*T)*Y,e[3]=(f*A-d*x-h*T)*Y,e[4]=(l*L-o*Q-c*D)*Y,e[5]=(t*Q-r*L+s*D)*Y,e[6]=(m*M-p*x-g*b)*Y,e[7]=(u*x-f*M+h*b)*Y,e[8]=(o*G-a*L+c*S)*Y,e[9]=(i*L-t*G-s*S)*Y,e[10]=(p*A-v*M+g*_)*Y,e[11]=(d*M-u*A-h*_)*Y,e[12]=(a*D-o*k-l*S)*Y,e[13]=(t*k-i*D+r*S)*Y,e[14]=(v*b-p*T-m*_)*Y,e[15]=(u*T-d*b+f*_)*Y,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,p=s*d,v=o*u,m=o*d,g=a*d,_=l*c,b=l*u,M=l*d,T=i.x,A=i.y,x=i.z;return r[0]=(1-(v+g))*T,r[1]=(h+M)*T,r[2]=(p-b)*T,r[3]=0,r[4]=(h-M)*A,r[5]=(1-(f+g))*A,r[6]=(m+_)*A,r[7]=0,r[8]=(p+b)*x,r[9]=(m-_)*x,r[10]=(1-(f+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ss.set(r[0],r[1],r[2]).length();const a=ss.set(r[4],r[5],r[6]).length(),l=ss.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ii.copy(this);const c=1/o,u=1/a,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,t.setFromRotationMatrix(ii),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=di,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let p,v;if(l)p=s/(o-s),v=o*s/(o-s);else if(a===di)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===jo)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=di,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r);let p,v;if(l)p=1/(o-s),v=o/(o-s);else if(a===di)p=-2/(o-s),v=-(o+s)/(o-s);else if(a===jo)p=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ss=new U,ii=new Lt,IM=new U(0,0,0),LM=new U(1,1,1),Zi=new U,va=new U,Wn=new U,oh=new Lt,ah=new Kr;class pr{constructor(e=0,t=0,i=0,r=pr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pr.DEFAULT_ORDER="XYZ";class Jd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let DM=0;const ch=new U,os=new Kr,Li=new Lt,xa=new U,ho=new U,NM=new U,UM=new Kr,lh=new U(1,0,0),uh=new U(0,1,0),dh=new U(0,0,1),fh={type:"added"},FM={type:"removed"},as={type:"childadded",child:null},dl={type:"childremoved",child:null};class $t extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new U,t=new pr,i=new Kr,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ke}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,t){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xa.copy(e):xa.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(ho,xa,this.up):Li.lookAt(xa,ho,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),os.setFromRotationMatrix(Li),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),as.child=e,this.dispatchEvent(as),as.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(FM),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,NM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,UM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}$t.DEFAULT_UP=new U(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Oe extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kM={type:"move"};class fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},_a={h:0,s:0,l:0};function hl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class st{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=$d(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=hl(o,s,e+1/3),this.g=hl(o,s,e),this.b=hl(o,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Ln){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){const i=rm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return ft.workingToColorSpace(Tn.copy(this),e),Math.round(at(Tn.r*255,0,255))*65536+Math.round(at(Tn.g*255,0,255))*256+Math.round(at(Tn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Tn.copy(this),t);const i=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Ln){ft.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,i=Tn.g,r=Tn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(_a);const i=Uo(Qi.h,_a.h,t),r=Uo(Qi.s,_a.s,t),s=Uo(Qi.l,_a.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new st;st.NAMES=rm;class Zd{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new st(e),this.near=t,this.far=i}clone(){return new Zd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sm extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pr,this.environmentIntensity=1,this.environmentRotation=new pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ri=new U,Di=new U,pl=new U,Ni=new U,cs=new U,ls=new U,hh=new U,ml=new U,gl=new U,vl=new U,xl=new Gt,_l=new Gt,Ml=new Gt;class oi{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ri.subVectors(e,t),r.cross(ri);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ri.subVectors(r,t),Di.subVectors(i,t),pl.subVectors(e,t);const o=ri.dot(ri),a=ri.dot(Di),l=ri.dot(pl),c=Di.dot(Di),u=Di.dot(pl),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return s.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return xl.setScalar(0),_l.setScalar(0),Ml.setScalar(0),xl.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,i),Ml.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xl,s.x),o.addScaledVector(_l,s.y),o.addScaledVector(Ml,s.z),o}static isFrontFacing(e,t,i,r){return ri.subVectors(i,t),Di.subVectors(e,t),ri.cross(Di).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ri.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return oi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;cs.subVectors(r,i),ls.subVectors(s,i),ml.subVectors(e,i);const l=cs.dot(ml),c=ls.dot(ml);if(l<=0&&c<=0)return t.copy(i);gl.subVectors(e,r);const u=cs.dot(gl),d=ls.dot(gl);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(cs,o);vl.subVectors(e,s);const h=cs.dot(vl),p=ls.dot(vl);if(p>=0&&h<=p)return t.copy(s);const v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(ls,a);const m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return hh.subVectors(s,r),a=(d-u)/(d-u+(h-p)),t.copy(r).addScaledVector(hh,a);const g=1/(m+v+f);return o=v*g,a=f*g,t.copy(i).addScaledVector(cs,o).addScaledVector(ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(s,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),ya.subVectors(this.max,po),us.subVectors(e.a,po),ds.subVectors(e.b,po),fs.subVectors(e.c,po),ji.subVectors(ds,us),er.subVectors(fs,ds),br.subVectors(us,fs);let t=[0,-ji.z,ji.y,0,-er.z,er.y,0,-br.z,br.y,ji.z,0,-ji.x,er.z,0,-er.x,br.z,0,-br.x,-ji.y,ji.x,0,-er.y,er.x,0,-br.y,br.x,0];return!yl(t,us,ds,fs,ya)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,us,ds,fs,ya))?!1:(Sa.crossVectors(ji,er),t=[Sa.x,Sa.y,Sa.z],yl(t,us,ds,fs,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ui=[new U,new U,new U,new U,new U,new U,new U,new U],si=new U,Ma=new Jr,us=new U,ds=new U,fs=new U,ji=new U,er=new U,br=new U,po=new U,ya=new U,Sa=new U,wr=new U;function yl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){wr.fromArray(n,s);const a=r.x*Math.abs(wr.x)+r.y*Math.abs(wr.y)+r.z*Math.abs(wr.z),l=e.dot(wr),c=t.dot(wr),u=i.dot(wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Qt=new U,ba=new Be;let OM=0;class Ur extends Yr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rM,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?Yd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):nm(e,this.array)}}class om extends Ur{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class am extends Ur{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends Ur{constructor(e,t,i){super(new Float32Array(e),t,i)}}const BM=new Jr,mo=new U,Sl=new U;class zc{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):BM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);const t=mo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(mo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(Sl)),this.expandByPoint(mo.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zM=0;const jn=new Lt,bl=new $t,hs=new U,Gn=new Jr,go=new Jr,_n=new U;class vn extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sM(e)?am:om)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,i){return jn.makeTranslation(e,t,i),this.applyMatrix4(jn),this}scale(e,t,i){return jn.makeScale(e,t,i),this.applyMatrix4(jn),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];go.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(Gn.min,go.min),Gn.expandByPoint(_n),_n.addVectors(Gn.max,go.max),Gn.expandByPoint(_n)):(Gn.expandByPoint(go.min),Gn.expandByPoint(go.max))}Gn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(e,c),_n.add(hs)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ur(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new U,l[D]=new U;const u=new U,d=new U,f=new U,h=new Be,p=new Be,v=new Be,m=new U,g=new U;function _(D,L,k){c[D]=c[L]=c[k]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,k),h.fromBufferAttribute(s,D),p.fromBufferAttribute(s,L),v.fromBufferAttribute(s,k),d.sub(u),f.sub(u),p.sub(h),v.sub(h);const G=1/(p.x*v.y-v.x*p.y);isFinite(G)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(G),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(G),a[D].add(m),a[L].add(m),a[k].add(m),l[D].add(g),l[L].add(g),l[k].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,L=b.length;D<L;++D){const k=b[D],G=k.start,Q=k.count;for(let F=G,Y=G+Q;F<Y;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new U,T=new U,A=new U,x=new U;function S(D){A.fromBufferAttribute(r,D),x.copy(A);const L=a[D];M.copy(L),M.sub(A.multiplyScalar(A.dot(L))).normalize(),T.crossVectors(x,L);const G=T.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,G)}for(let D=0,L=i.count;D<L;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ur(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let f=0,h=e.count;f<h;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let h=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new Ur(f,u,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new U,HM=new U,WM=new Ke;class Oi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=wl.subVectors(i,t).cross(HM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(wl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||WM.getNormalMatrix(e),r=this.coplanarPoint(wl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let GM=0;class Qs extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Do,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=D0,this.blendDst=N0,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Fi=new U,El=new U,wa=new U,Ea=new U;class Qd{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){El.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(El);const s=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=Ea.dot(this.direction),l=-Ea.dot(wa),c=Ea.lengthSq(),u=Math.abs(1-o*o);let d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=s*u,d>=0)if(f>=-p)if(f<=p){const v=1/u;d*=v,f*=v,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(El).addScaledVector(wa,f),h}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);const i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=i.x-o.x,_=i.y-o.y,b=i.z-o.z,M=Math.abs(l),T=Math.abs(c),A=Math.abs(u);let x,S,D,L,k,G,Q,F,Y,N,V,te;if(M>=T&&M>=A?(D=l,G=d,Y=p,te=g,l>=0?(x=c,S=u,L=f,k=h,Q=v,F=m,N=_,V=b):(x=u,S=c,L=h,k=f,Q=m,F=v,N=b,V=_)):T>=A?(D=c,G=f,Y=v,te=_,c>=0?(x=u,S=l,L=h,k=d,Q=m,F=p,N=b,V=g):(x=l,S=u,L=d,k=h,Q=p,F=m,N=g,V=b)):(D=u,G=h,Y=m,te=b,u>=0?(x=l,S=c,L=d,k=f,Q=p,F=v,N=g,V=_):(x=c,S=l,L=f,k=d,Q=v,F=p,N=_,V=g)),D===0)return null;const J=x/D,se=S/D,fe=1/D,De=L-J*G,Ve=k-se*G,ne=Q-J*Y,Se=F-se*Y,Re=N-J*te,ze=V-se*te,Me=Re*Se-ze*ne,Xe=De*ze-Ve*Re,Dt=ne*Ve-Se*De;if(r){if(Me<0||Xe<0||Dt<0)return null}else if((Me<0||Xe<0||Dt<0)&&(Me>0||Xe>0||Dt>0))return null;const He=Me+Xe+Dt;if(He===0)return null;const mt=fe*(Me*G+Xe*Y+Dt*te);return(He>0?mt<0:mt>0)?null:this.at(mt/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.combine=U0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ph=new Lt,Er=new Qd,Ta=new zc,mh=new U,Aa=new U,Ra=new U,Ca=new U,Tl=new U,Pa=new U,gh=new U,Ia=new U;class ht extends $t{constructor(e=new vn,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Pa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(Tl.fromBufferAttribute(d,e),o?Pa.addScaledVector(Tl,u):Pa.addScaledVector(Tl.sub(t),u))}t.add(Pa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Er.copy(e.ray).recast(e.near),!(Ta.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Ta,mh)===null||Er.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(ph.copy(s).invert(),Er.copy(e.ray).applyMatrix4(ph),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,T=b;M<T;M+=3){const A=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);r=La(this,g,e,i,c,u,d,A,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const _=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=La(this,o,e,i,c,u,d,_,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=_,T=b;M<T;M+=3){const A=M,x=M+1,S=M+2;r=La(this,g,e,i,c,u,d,A,x,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const _=m,b=m+1,M=m+2;r=La(this,o,e,i,c,u,d,_,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function VM(n,e,t,i,r,s,o,a){let l;if(e.side===Bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===fr,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:n}}function La(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Aa),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Ca);const u=VM(n,e,t,i,Aa,Ra,Ca,gh);if(u){const d=new U;oi.getBarycoord(gh,Aa,Ra,Ca,d),r&&(u.uv=oi.getInterpolatedAttribute(r,a,l,c,d,new Be)),s&&(u.uv1=oi.getInterpolatedAttribute(s,a,l,c,d,new Be)),o&&(u.normal=oi.getInterpolatedAttribute(o,a,l,c,d,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};oi.getNormal(Aa,Ra,Ca,f.normal),u.face=f,u.barycoord=d}return u}class qM extends Cn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=bn,u=bn,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Tr=new zc,XM=new Be(.5,.5),Da=new U;class ta{constructor(e=new Oi,t=new Oi,i=new Oi,r=new Oi,s=new Oi,o=new Oi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],v=s[9],m=s[10],g=s[11],_=s[12],b=s[13],M=s[14],T=s[15];if(r[0].setComponents(c-o,h-u,g-p,T-_).normalize(),r[1].setComponents(c+o,h+u,g+p,T+_).normalize(),r[2].setComponents(c+a,h+d,g+v,T+b).normalize(),r[3].setComponents(c-a,h-d,g-v,T-b).normalize(),i)r[4].setComponents(l,f,m,M).normalize(),r[5].setComponents(c-l,h-f,g-m,T-M).normalize();else if(r[4].setComponents(c-l,h-f,g-m,T-M).normalize(),t===di)r[5].setComponents(c+l,h+f,g+m,T+M).normalize();else if(t===jo)r[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);const t=XM.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Da.x=r.normal.x>0?e.max.x:e.min.x,Da.y=r.normal.y>0?e.max.y:e.min.y,Da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vh=new Lt;class jd{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];vh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ta),i[r].setFromProjectionMatrix(vh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ta),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new jd().copy(this)}}class Hc extends Qs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mc=new U,yc=new U,xh=new Lt,vo=new Qd,Na=new zc,Al=new U,_h=new U;class ef extends $t{constructor(e=new vn,t=new Hc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Mc.fromBufferAttribute(t,r-1),yc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Mc.distanceTo(yc);e.setAttribute("lineDistance",new pt(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),Na.radius+=s,e.ray.intersectsSphere(Na)===!1)return;xh.copy(r).invert(),vo.copy(e.ray).applyMatrix4(xh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=c){const g=u.getX(v),_=u.getX(v+1),b=Ua(this,e,vo,l,g,_,v);b&&t.push(b)}if(this.isLineLoop){const v=u.getX(p-1),m=u.getX(h),g=Ua(this,e,vo,l,v,m,p-1);g&&t.push(g)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=c){const g=Ua(this,e,vo,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Ua(this,e,vo,l,p-1,h,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ua(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Mc.fromBufferAttribute(a,r),yc.fromBufferAttribute(a,s),t.distanceSqToSegment(Mc,yc,Al,_h)>i)return;Al.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Al);if(!(c<e.near||c>e.far))return{distance:c,point:_h.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Mh=new U,yh=new U;class $M extends ef{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Mh.fromBufferAttribute(t,r),yh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Mh.distanceTo(yh);e.setAttribute("lineDistance",new pt(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class YM extends ef{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class cm extends Cn{constructor(e=[],t=zs,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sh extends Cn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ws extends Cn{constructor(e,t,i=Ri,r,s,o,a=bn,l=bn,c,u=hr,d=1){if(u!==hr&&u!==cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class lm extends Ws{constructor(e,t=Ri,i=zs,r,s,o=bn,a=bn,l,c=hr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class um extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zr extends vn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,h=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(d,2));function p(v,m,g,_,b,M,T,A,x,S,D){const L=M/x,k=T/S,G=M/2,Q=T/2,F=A/2,Y=x+1,N=S+1;let V=0,te=0;const J=new U;for(let se=0;se<N;se++){const fe=se*k-Q;for(let De=0;De<Y;De++){const Ve=De*L-G;J[v]=Ve*_,J[m]=fe*b,J[g]=F,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[g]=A>0?1:-1,u.push(J.x,J.y,J.z),d.push(De/x),d.push(1-se/S),V+=1}}for(let se=0;se<S;se++)for(let fe=0;fe<x;fe++){const De=f+fe+Y*se,Ve=f+fe+Y*(se+1),ne=f+(fe+1)+Y*(se+1),Se=f+(fe+1)+Y*se;l.push(De,Ve,Se),l.push(Ve,ne,Se),te+=6}a.addGroup(h,te,D),h+=te,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class tf extends vn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new U,u=new Be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const h=i+d/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qr extends vn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],h=[];let p=0;const v=[],m=i/2;let g=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(h,2));function _(){const M=new U,T=new U;let A=0;const x=(t-e)/i;for(let S=0;S<=s;S++){const D=[],L=S/s,k=L*(t-e)+e;for(let G=0;G<=r;G++){const Q=G/r,F=Q*l+a,Y=Math.sin(F),N=Math.cos(F);T.x=k*Y,T.y=-L*i+m,T.z=k*N,d.push(T.x,T.y,T.z),M.set(Y,x,N).normalize(),f.push(M.x,M.y,M.z),h.push(Q,1-L),D.push(p++)}v.push(D)}for(let S=0;S<r;S++)for(let D=0;D<s;D++){const L=v[D][S],k=v[D+1][S],G=v[D+1][S+1],Q=v[D][S+1];(e>0||D!==0)&&(u.push(L,k,Q),A+=3),(t>0||D!==s-1)&&(u.push(k,G,Q),A+=3)}c.addGroup(g,A,0),g+=A}function b(M){const T=p,A=new Be,x=new U;let S=0;const D=M===!0?e:t,L=M===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,m*L,0),f.push(0,L,0),h.push(.5,.5),p++;const k=p;for(let G=0;G<=r;G++){const F=G/r*l+a,Y=Math.cos(F),N=Math.sin(F);x.x=D*N,x.y=m*L,x.z=D*Y,d.push(x.x,x.y,x.z),f.push(0,L,0),A.x=Y*.5+.5,A.y=N*.5*L+.5,h.push(A.x,A.y),p++}for(let G=0;G<r;G++){const Q=T+G,F=k+G;M===!0?u.push(F,F+1,Q):u.push(F+1,F,Q),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class na extends Qr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new na(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class js extends vn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const b=new U,M=new U,T=new U;for(let A=0;A<t.length;A+=3)h(t[A+0],b),h(t[A+1],M),h(t[A+2],T),l(b,M,T,_)}function l(_,b,M,T){const A=T+1,x=[];for(let S=0;S<=A;S++){x[S]=[];const D=_.clone().lerp(M,S/A),L=b.clone().lerp(M,S/A),k=A-S;for(let G=0;G<=k;G++)G===0&&S===A?x[S][G]=D:x[S][G]=D.clone().lerp(L,G/k)}for(let S=0;S<A;S++)for(let D=0;D<2*(A-S)-1;D++){const L=Math.floor(D/2);D%2===0?(f(x[S][L+1]),f(x[S+1][L]),f(x[S][L])):(f(x[S][L+1]),f(x[S+1][L+1]),f(x[S+1][L]))}}function c(_){const b=new U;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(_),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function u(){const _=new U;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];const M=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(M,1-T)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){const b=o[_+0],M=o[_+2],T=o[_+4],A=Math.max(b,M,T),x=Math.min(b,M,T);A>.9&&x<.1&&(b<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function h(_,b){const M=_*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){const _=new U,b=new U,M=new U,T=new U,A=new Be,x=new Be,S=new Be;for(let D=0,L=0;D<s.length;D+=9,L+=6){_.set(s[D+0],s[D+1],s[D+2]),b.set(s[D+3],s[D+4],s[D+5]),M.set(s[D+6],s[D+7],s[D+8]),A.set(o[L+0],o[L+1]),x.set(o[L+2],o[L+3]),S.set(o[L+4],o[L+5]),T.copy(_).add(b).add(M).divideScalar(3);const k=m(T);v(A,L+0,_,k),v(x,L+2,b,k),v(S,L+4,M,k)}}function v(_,b,M,T){T<0&&_.x===1&&(o[b]=_.x-1),M.x===0&&M.z===0&&(o[b]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.vertices,e.indices,e.radius,e.detail)}}class nf extends js{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nf(e.radius,e.detail)}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Be:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],o=[],a=new U,l=new Lt;for(let h=0;h<=e;h++){const p=h/e;r[h]=this.getTangentAt(p,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(at(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(at(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class dm extends Yi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Be){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class KM extends dm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function rf(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const bh=new U,wh=new U,Rl=new rf,Cl=new rf,Pl=new rf;class ia extends Yi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(wh.subVectors(r[0],r[1]).add(r[0]),c=wh);const d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(bh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=bh),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Rl.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,v,m),Cl.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,v,m),Pl.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Cl.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Pl.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Rl.calc(l),Cl.calc(l),Pl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Eh(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function JM(n,e){const t=1-n;return t*t*e}function ZM(n,e){return 2*(1-n)*n*e}function QM(n,e){return n*n*e}function Fo(n,e,t,i){return JM(n,e)+ZM(n,t)+QM(n,i)}function jM(n,e){const t=1-n;return t*t*t*e}function e2(n,e){const t=1-n;return 3*t*t*n*e}function t2(n,e){return 3*(1-n)*n*n*e}function n2(n,e){return n*n*n*e}function ko(n,e,t,i,r){return jM(n,e)+e2(n,t)+t2(n,i)+n2(n,r)}class i2 extends Yi{constructor(e=new Be,t=new Be,i=new Be,r=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Be){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ko(e,r.x,s.x,o.x,a.x),ko(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class r2 extends Yi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ko(e,r.x,s.x,o.x,a.x),ko(e,r.y,s.y,o.y,a.y),ko(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class s2 extends Yi{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class o2 extends Yi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class a2 extends Yi{constructor(e=new Be,t=new Be,i=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Be){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Fo(e,r.x,s.x,o.x),Fo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fm extends Yi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Fo(e,r.x,s.x,o.x),Fo(e,r.y,s.y,o.y),Fo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c2 extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Eh(a,l.x,c.x,u.x,d.x),Eh(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Be().fromArray(r))}return this}}var l2=Object.freeze({__proto__:null,ArcCurve:KM,CatmullRomCurve3:ia,CubicBezierCurve:i2,CubicBezierCurve3:r2,EllipseCurve:dm,LineCurve:s2,LineCurve3:o2,QuadraticBezierCurve:a2,QuadraticBezierCurve3:fm,SplineCurve:c2});class sf extends js{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sf(e.radius,e.detail)}}class Wc extends js{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wc(e.radius,e.detail)}}class Gc extends vn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,h=[],p=[],v=[],m=[];for(let g=0;g<u;g++){const _=g*f-o;for(let b=0;b<c;b++){const M=b*d-s;p.push(M,-_,0),v.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){const b=_+c*g,M=_+c*(g+1),T=_+1+c*(g+1),A=_+1+c*g;h.push(b,M,A),h.push(M,T,A)}this.setIndex(h),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gc(e.width,e.height,e.widthSegments,e.heightSegments)}}class mr extends vn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let d=e;const f=(t-e)/r,h=new U,p=new Be;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){const g=s+m/i*o;h.x=d*Math.cos(g),h.y=d*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}d+=f}for(let v=0;v<r;v++){const m=v*(i+1);for(let g=0;g<i;g++){const _=g+m,b=_,M=_+i+1,T=_+i+2,A=_+1;a.push(b,M,A),a.push(M,T,A)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ra extends vn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new U,f=new U,h=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){const _=[],b=g/i,M=o+b*a,T=e*Math.cos(M),A=Math.sqrt(e*e-T*T);let x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const D=S/t,L=r+D*s;d.x=-A*Math.cos(L),d.y=T,d.z=A*Math.sin(L),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(D+x,1-b),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){const b=u[g][_+1],M=u[g][_],T=u[g+1][_],A=u[g+1][_+1];(g!==0||o>0)&&h.push(b,M,A),(g!==i-1||l<Math.PI)&&h.push(M,T,A)}this.setIndex(h),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class of extends js{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new of(e.radius,e.detail)}}class Vc extends vn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],d=[],f=new U,h=new U,p=new U;for(let v=0;v<=i;v++){const m=o+v/i*a;for(let g=0;g<=r;g++){const _=g/r*s;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/r),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=r;m++){const g=(r+1)*v+m-1,_=(r+1)*(v-1)+m-1,b=(r+1)*(v-1)+m,M=(r+1)*v+m;l.push(g,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class bi extends vn{constructor(e=new fm(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new Be;let u=new U;const d=[],f=[],h=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(h,2));function v(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),_(),g()}function m(b){u=e.getPointAt(b/t,u);const M=o.normals[b],T=o.binormals[b];for(let A=0;A<=r;A++){const x=A/r*Math.PI*2,S=Math.sin(x),D=-Math.cos(x);l.x=D*M.x+S*T.x,l.y=D*M.y+S*T.y,l.z=D*M.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let M=1;M<=r;M++){const T=(r+1)*(b-1)+(M-1),A=(r+1)*b+(M-1),x=(r+1)*b+M,S=(r+1)*(b-1)+M;p.push(T,A,S),p.push(A,x,S)}}function _(){for(let b=0;b<=t;b++)for(let M=0;M<=r;M++)c.x=b/t,c.y=M/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new bi(new l2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Gs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Th(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Th(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function In(n){const e={};for(let t=0;t<n.length;t++){const i=Gs(n[t]);for(const r in i)e[r]=i[r]}return e}function Th(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function u2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const d2={clone:Gs,merge:In};var f2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hr extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f2,this.fragmentShader=h2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=u2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(r.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class p2 extends Hr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $n extends Qs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class m2 extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class g2 extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class af extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class pm extends af{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Il=new Lt,Ah=new U,Rh=new U;class mm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ta,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===jo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fa=new U,ka=new Kr,vi=new U;class gm extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,ka,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,ka,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fa,ka,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,ka,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const tr=new U,Ch=new Be,Ph=new Be;class Vn extends gm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,Ch,Ph),t.subVectors(Ph,Ch)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(No*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class v2 extends mm{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}}class x2 extends af{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new v2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vm extends gm{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _2 extends mm{constructor(){super(new vm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cs extends af{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new _2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ps=-90,ms=1;class Wu extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vn(ps,ms,e,t);r.layers=this.layers,this.add(r);const s=new Vn(ps,ms,e,t);s.layers=this.layers,this.add(s);const o=new Vn(ps,ms,e,t);o.layers=this.layers,this.add(o);const a=new Vn(ps,ms,e,t);a.layers=this.layers,this.add(a);const l=new Vn(ps,ms,e,t);l.layers=this.layers,this.add(l);const c=new Vn(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class M2 extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Ih=new Lt;class y2{constructor(e,t,i=0,r=1/0){this.ray=new Qd(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Jd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ih.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(e,t=!0,i=[]){return Gu(e,this,i,t),i.sort(Lh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Gu(e[r],this,i,t);return i.sort(Lh),i}}function Lh(n,e){return n.distance-e.distance}function Gu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Gu(s[o],e,t,!0)}}function Dh(n,e,t,i){const r=S2(i);switch(t){case $0:return n*e;case K0:return n*e/r.components*r.byteLength;case Vd:return n*e/r.components*r.byteLength;case zr:return n*e*2/r.components*r.byteLength;case qd:return n*e*2/r.components*r.byteLength;case Y0:return n*e*3/r.components*r.byteLength;case Ti:return n*e*4/r.components*r.byteLength;case Xd:return n*e*4/r.components*r.byteLength;case Za:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ja:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fu:case pu:return Math.max(n,16)*Math.max(e,8)/4;case du:case hu:return Math.max(n,8)*Math.max(e,8)/2;case mu:case gu:case xu:case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vu:case mc:case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Uu:case Fu:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ou:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gc:case zu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S2(n){switch(n){case qn:case G0:return{byteLength:1,components:1};case Qo:case V0:case Ci:return{byteLength:2,components:1};case Wd:case Gd:return{byteLength:2,components:4};case Ri:case Hd:case Ei:return{byteLength:4,components:1};case q0:case X0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zd}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xm(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function b2(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){const p=d[f],v=d[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){const v=d[h];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var w2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E2=`#ifdef USE_ALPHAHASH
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
#endif`,T2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P2=`#ifdef USE_AOMAP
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
#endif`,I2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L2=`#ifdef USE_BATCHING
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
#endif`,D2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k2=`#ifdef USE_IRIDESCENCE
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
#endif`,O2=`#ifdef USE_BUMPMAP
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
#endif`,B2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$2=`#define PI 3.141592653589793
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
} // validated`,Y2=`vec3 transformedNormal = objectNormal;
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
#endif`,K2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j2="gl_FragColor = linearToOutputTexel( gl_FragColor );",ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ay=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ly=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,py=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,My=`PhysicalMaterial material;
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
#endif`,yy=`uniform sampler2D dfgLUT;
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
}`,Sy=`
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dy=`#if defined( USE_POINTS_UV )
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
#endif`,Ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ky=`#if defined( USE_MORPHCOLORS )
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
#endif`,Oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`#ifdef USE_MORPHTARGETS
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
#endif`,zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xy=`#ifdef USE_NORMALMAP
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
#endif`,$y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cS=`float getShadowMask() {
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
}`,lS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uS=`#ifdef USE_SKINNING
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
#endif`,dS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fS=`#ifdef USE_SKINNING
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
#endif`,hS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vS=`#ifdef USE_TRANSMISSION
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
#endif`,xS=`#ifdef USE_TRANSMISSION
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wS=`uniform sampler2D t2D;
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
}`,ES=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform float backgroundBlurriness;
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
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CS=`#include <common>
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
}`,PS=`#if DEPTH_PACKING == 3200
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
}`,IS=`#define DISTANCE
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
}`,LS=`#define DISTANCE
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
}`,DS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,US=`uniform float scale;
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
}`,FS=`uniform vec3 diffuse;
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
}`,kS=`#include <common>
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
}`,OS=`uniform vec3 diffuse;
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
}`,BS=`#define LAMBERT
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
}`,zS=`#define LAMBERT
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
}`,HS=`#define MATCAP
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
}`,WS=`#define MATCAP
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
}`,GS=`#define NORMAL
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
}`,VS=`#define NORMAL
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
}`,qS=`#define PHONG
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
}`,XS=`#define PHONG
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
}`,$S=`#define STANDARD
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
}`,YS=`#define STANDARD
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
}`,KS=`#define TOON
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
}`,JS=`#define TOON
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
}`,ZS=`uniform float size;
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
}`,QS=`uniform vec3 diffuse;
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
}`,jS=`#include <common>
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
}`,eb=`uniform vec3 color;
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
}`,tb=`uniform float rotation;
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
}`,nb=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:w2,alphahash_pars_fragment:E2,alphamap_fragment:T2,alphamap_pars_fragment:A2,alphatest_fragment:R2,alphatest_pars_fragment:C2,aomap_fragment:P2,aomap_pars_fragment:I2,batching_pars_vertex:L2,batching_vertex:D2,begin_vertex:N2,beginnormal_vertex:U2,bsdfs:F2,iridescence_fragment:k2,bumpmap_pars_fragment:O2,clipping_planes_fragment:B2,clipping_planes_pars_fragment:z2,clipping_planes_pars_vertex:H2,clipping_planes_vertex:W2,color_fragment:G2,color_pars_fragment:V2,color_pars_vertex:q2,color_vertex:X2,common:$2,defaultnormal_vertex:Y2,displacementmap_pars_vertex:K2,displacementmap_vertex:J2,emissivemap_fragment:Z2,emissivemap_pars_fragment:Q2,colorspace_fragment:j2,colorspace_pars_fragment:ey,envmap_fragment:ty,envmap_common_pars_fragment:ny,envmap_pars_fragment:iy,envmap_pars_vertex:ry,envmap_physical_pars_fragment:my,envmap_vertex:sy,fog_vertex:oy,fog_pars_vertex:ay,fog_fragment:cy,fog_pars_fragment:ly,gradientmap_pars_fragment:uy,lightmap_pars_fragment:dy,lights_lambert_fragment:fy,lights_lambert_pars_fragment:hy,lights_pars_begin:py,lights_toon_fragment:gy,lights_toon_pars_fragment:vy,lights_phong_fragment:xy,lights_phong_pars_fragment:_y,lights_physical_fragment:My,lights_physical_pars_fragment:yy,lights_fragment_begin:Sy,lights_fragment_maps:by,lights_fragment_end:wy,lightprobes_pars_fragment:Ey,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Ay,logdepthbuf_pars_vertex:Ry,logdepthbuf_vertex:Cy,map_fragment:Py,map_pars_fragment:Iy,map_particle_fragment:Ly,map_particle_pars_fragment:Dy,metalnessmap_fragment:Ny,metalnessmap_pars_fragment:Uy,morphinstance_vertex:Fy,morphcolor_vertex:ky,morphnormal_vertex:Oy,morphtarget_pars_vertex:By,morphtarget_vertex:zy,normal_fragment_begin:Hy,normal_fragment_maps:Wy,normal_pars_fragment:Gy,normal_pars_vertex:Vy,normal_vertex:qy,normalmap_pars_fragment:Xy,clearcoat_normal_fragment_begin:$y,clearcoat_normal_fragment_maps:Yy,clearcoat_pars_fragment:Ky,iridescence_pars_fragment:Jy,opaque_fragment:Zy,packing:Qy,premultiplied_alpha_fragment:jy,project_vertex:eS,dithering_fragment:tS,dithering_pars_fragment:nS,roughnessmap_fragment:iS,roughnessmap_pars_fragment:rS,shadowmap_pars_fragment:sS,shadowmap_pars_vertex:oS,shadowmap_vertex:aS,shadowmask_pars_fragment:cS,skinbase_vertex:lS,skinning_pars_vertex:uS,skinning_vertex:dS,skinnormal_vertex:fS,specularmap_fragment:hS,specularmap_pars_fragment:pS,tonemapping_fragment:mS,tonemapping_pars_fragment:gS,transmission_fragment:vS,transmission_pars_fragment:xS,uv_pars_fragment:_S,uv_pars_vertex:MS,uv_vertex:yS,worldpos_vertex:SS,background_vert:bS,background_frag:wS,backgroundCube_vert:ES,backgroundCube_frag:TS,cube_vert:AS,cube_frag:RS,depth_vert:CS,depth_frag:PS,distance_vert:IS,distance_frag:LS,equirect_vert:DS,equirect_frag:NS,linedashed_vert:US,linedashed_frag:FS,meshbasic_vert:kS,meshbasic_frag:OS,meshlambert_vert:BS,meshlambert_frag:zS,meshmatcap_vert:HS,meshmatcap_frag:WS,meshnormal_vert:GS,meshnormal_frag:VS,meshphong_vert:qS,meshphong_frag:XS,meshphysical_vert:$S,meshphysical_frag:YS,meshtoon_vert:KS,meshtoon_frag:JS,points_vert:ZS,points_frag:QS,shadow_vert:jS,shadow_frag:eb,sprite_vert:tb,sprite_frag:nb},Te={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Si={basic:{uniforms:In([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:In([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:In([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:In([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:In([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new st(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:In([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:In([Te.points,Te.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:In([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:In([Te.common,Te.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:In([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:In([Te.sprite,Te.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:In([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:In([Te.lights,Te.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Si.physical={uniforms:In([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Oa={r:0,b:0,g:0},ib=new Lt,_m=new Ke;_m.set(-1,0,0,0,1,0,0,0,1);function rb(n,e,t,i,r,s){const o=new st(0);let a=r===!0?0:1,l,c,u=null,d=0,f=null;function h(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){const M=_.backgroundBlurriness>0;b=e.get(b,M)}return b}function p(_){let b=!1;const M=h(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),b=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,b){const M=h(b);M&&M.isCubeTexture?(c===void 0&&(c=new ht(new Zr(1,1,1),new Hr({name:"BackgroundCubeMaterial",uniforms:Gs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ib.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_m),c.material.toneMapped=ft.getTransfer(M.colorSpace)!==Tt,(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ht(new Gc(2,2),new Hr({name:"BackgroundMaterial",uniforms:Gs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,b){_.getRGB(Oa,hm(n)),t.buffers.color.setClear(Oa.r,Oa.g,Oa.b,b,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:v,dispose:g}}function sb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(k,G,Q,F,Y){let N=!1;const V=d(k,F,Q,G);s!==V&&(s=V,c(s.object)),N=h(k,F,Q,Y),N&&p(k,F,Q,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(k,G,Q,F),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function u(k){return n.deleteVertexArray(k)}function d(k,G,Q,F){const Y=F.wireframe===!0;let N=i[G.id];N===void 0&&(N={},i[G.id]=N);const V=k.isInstancedMesh===!0?k.id:0;let te=N[V];te===void 0&&(te={},N[V]=te);let J=te[Q.id];J===void 0&&(J={},te[Q.id]=J);let se=J[Y];return se===void 0&&(se=f(l()),J[Y]=se),se}function f(k){const G=[],Q=[],F=[];for(let Y=0;Y<t;Y++)G[Y]=0,Q[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Q,attributeDivisors:F,object:k,attributes:{},index:null}}function h(k,G,Q,F){const Y=s.attributes,N=G.attributes;let V=0;const te=Q.getAttributes();for(const J in te)if(te[J].location>=0){const fe=Y[J];let De=N[J];if(De===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(De=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(De=k.instanceColor)),fe===void 0||fe.attribute!==De||De&&fe.data!==De.data)return!0;V++}return s.attributesNum!==V||s.index!==F}function p(k,G,Q,F){const Y={},N=G.attributes;let V=0;const te=Q.getAttributes();for(const J in te)if(te[J].location>=0){let fe=N[J];fe===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(fe=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(fe=k.instanceColor));const De={};De.attribute=fe,fe&&fe.data&&(De.data=fe.data),Y[J]=De,V++}s.attributes=Y,s.attributesNum=V,s.index=F}function v(){const k=s.newAttributes;for(let G=0,Q=k.length;G<Q;G++)k[G]=0}function m(k){g(k,0)}function g(k,G){const Q=s.newAttributes,F=s.enabledAttributes,Y=s.attributeDivisors;Q[k]=1,F[k]===0&&(n.enableVertexAttribArray(k),F[k]=1),Y[k]!==G&&(n.vertexAttribDivisor(k,G),Y[k]=G)}function _(){const k=s.newAttributes,G=s.enabledAttributes;for(let Q=0,F=G.length;Q<F;Q++)G[Q]!==k[Q]&&(n.disableVertexAttribArray(Q),G[Q]=0)}function b(k,G,Q,F,Y,N,V){V===!0?n.vertexAttribIPointer(k,G,Q,Y,N):n.vertexAttribPointer(k,G,Q,F,Y,N)}function M(k,G,Q,F){v();const Y=F.attributes,N=Q.getAttributes(),V=G.defaultAttributeValues;for(const te in N){const J=N[te];if(J.location>=0){let se=Y[te];if(se===void 0&&(te==="instanceMatrix"&&k.instanceMatrix&&(se=k.instanceMatrix),te==="instanceColor"&&k.instanceColor&&(se=k.instanceColor)),se!==void 0){const fe=se.normalized,De=se.itemSize,Ve=e.get(se);if(Ve===void 0)continue;const ne=Ve.buffer,Se=Ve.type,Re=Ve.bytesPerElement,ze=Se===n.INT||Se===n.UNSIGNED_INT||se.gpuType===Hd;if(se.isInterleavedBufferAttribute){const Me=se.data,Xe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Dt=se.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let He=0;He<J.locationSize;He++)g(J.location+He,Me.meshPerAttribute);k.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let He=0;He<J.locationSize;He++)m(J.location+He);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let He=0;He<J.locationSize;He++)b(J.location+He,De/J.locationSize,Se,fe,Xe*Re,(Dt+De/J.locationSize*He)*Re,ze)}else{if(se.isInstancedBufferAttribute){for(let Me=0;Me<J.locationSize;Me++)g(J.location+Me,se.meshPerAttribute);k.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Me=0;Me<J.locationSize;Me++)m(J.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Me=0;Me<J.locationSize;Me++)b(J.location+Me,De/J.locationSize,Se,fe,De*Re,De/J.locationSize*Me*Re,ze)}}else if(V!==void 0){const fe=V[te];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(J.location,fe);break;case 3:n.vertexAttrib3fv(J.location,fe);break;case 4:n.vertexAttrib4fv(J.location,fe);break;default:n.vertexAttrib1fv(J.location,fe)}}}}_()}function T(){D();for(const k in i){const G=i[k];for(const Q in G){const F=G[Q];for(const Y in F){const N=F[Y];for(const V in N)u(N[V].object),delete N[V];delete F[Y]}}delete i[k]}}function A(k){if(i[k.id]===void 0)return;const G=i[k.id];for(const Q in G){const F=G[Q];for(const Y in F){const N=F[Y];for(const V in N)u(N[V].object),delete N[V];delete F[Y]}}delete i[k.id]}function x(k){for(const G in i){const Q=i[G];for(const F in Q){const Y=Q[F];if(Y[k.id]===void 0)continue;const N=Y[k.id];for(const V in N)u(N[V].object),delete N[V];delete Y[k.id]}}}function S(k){for(const G in i){const Q=i[G],F=k.isInstancedMesh===!0?k.id:0,Y=Q[F];if(Y!==void 0){for(const N in Y){const V=Y[N];for(const te in V)u(V[te].object),delete V[te];delete Y[N]}delete Q[F],Object.keys(Q).length===0&&delete i[G]}}}function D(){L(),o=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function ob(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function ab(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Ti&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qn&&x!==Ei&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:A}}function cb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Oi,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{const _=s?0:i,b=_*4;let M=g.clippingState||null;l.value=M,M=u(p,f,b,h);for(let T=0;T!==b;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=h+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=h;b!==v;++b,M+=4)o.copy(d[b]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class cf extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new cm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zr(5,5,5),s=new Hr({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:As});s.uniforms.tEquirect.value=t;const o=new ht(r,s),a=t.minFilter;return t.minFilter===ar&&(t.minFilter=kn),new Wu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Nh=256,lb=3,ub=20,Mm=256,ym=16,db=3,fb=new U,hb=new st;class Sc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wu(1,10,null),this._boxMesh=new ht(new Zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=fb}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(hb));const m=new Wu(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nh,em(e))}_fromTexture(e,t){e.mapping===zs||e.mapping===Jo?this._setSize(e.image.length===0?Nh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Uh(e,!1,!1),i=Math.log2(e)-lb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zs||e.mapping===Jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pb(),this._integrationMaterial=mb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ym);for(let o=0;o<=i;o++){const a=Sc.lodToRoughness(o,i);if(o>i-db)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Mm*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Uh(n,e,t){return new cf(n,{minFilter:ar,generateMipmaps:e,type:Ci,colorSpace:vc,depthBuffer:t})}function fa(n,e,t){return new Hr({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Bn,blending:As,depthTest:!1,depthWrite:!1})}function pb(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mm}u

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
	`)}function mb(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function gb(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ub}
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
	`)}function Fh(){return fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kh(){return fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?o(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===il||h===rl)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new cf(p.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,p=h===il||h===rl,v=h===zs||h===Jo;if(p||v){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Sc(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Sc(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===il?f.mapping=zs:h===rl&&(f.mapping=Jo),f}function l(f){let h=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&h++;return h===p}function c(f){const h=f.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function xb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&tc("WebGLRenderer: "+i+" extension not supported."),r}}}function _b(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);const v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",a),r[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){const v=p.attributes;for(const m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?am:om,M=new b(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){const x=v.array;g=v.version;for(let S=0,D=0;S<_;S+=3){const L=x[S+0],k=x[S+1],G=x[S+2];T[D++]=L,T[D++]=k,T[D++]=k,T[D++]=G,T[D++]=G,T[D++]=L}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){const D=x+0,L=x+1,k=x+2;T[S++]=D,T[S++]=L,T[S++]=L,T[S++]=k,T[S++]=k,T[S++]=D}}M.version=g;const A=s.get(p);A&&e.remove(A),s.set(p,M)}function f(p){const v=s.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return s.get(p)}function h(){for(const p in r){const v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function Mb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*o,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let v=0;for(let m=0;m<h;m++)v+=f[m];t.update(v,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:bt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Sb(n,e,t){const i=new WeakMap,r=new Gt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let L=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",L)};var h=L;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let T=a.attributes.position.count*M,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const x=new Float32Array(T*A*4*d),S=new im(x,T,A,d);S.type=Ei,S.needsUpdate=!0;const D=M*4;for(let k=0;k<d;k++){const G=g[k],Q=_[k],F=b[k],Y=T*A*4*k;for(let N=0;N<G.count;N++){const V=N*D;p===!0&&(r.fromBufferAttribute(G,N),x[Y+V+0]=r.x,x[Y+V+1]=r.y,x[Y+V+2]=r.z,x[Y+V+3]=0),v===!0&&(r.fromBufferAttribute(Q,N),x[Y+V+4]=r.x,x[Y+V+5]=r.y,x[Y+V+6]=r.z,x[Y+V+7]=0),m===!0&&(r.fromBufferAttribute(F,N),x[Y+V+8]=r.x,x[Y+V+9]=r.y,x[Y+V+10]=r.z,x[Y+V+11]=F.itemSize===4?r.w:1)}}f={count:d,texture:S,size:new Be(T,A)},i.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function bb(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const wb={[F0]:"LINEAR_TONE_MAPPING",[k0]:"REINHARD_TONE_MAPPING",[O0]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[z0]:"AGX_TONE_MAPPING",[H0]:"NEUTRAL_TONE_MAPPING",[B0]:"CUSTOM_TONE_MAPPING"};function Eb(n,e,t,i,r,s){const o=new Ai(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new vn;u.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pt([0,2,0,0,2,0],2));const d=new p2({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ht(u,d),h=new vm(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,_=null,b=[],M=!1;this.setSize=function(T,A){o.setSize(T,A),a!==null&&a.setSize(T,A),l!==null&&l.setSize(T,A);for(let x=0;x<b.length;x++){const S=b[x];S.setSize&&S.setSize(T,A)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;const A=o.width,x=o.height;b.length>0&&a===null&&(a=new Ai(A,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(A,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&b.some(D=>D.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ws(A,x),s===!0&&(c.format=cr,c.type=Hs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let D=0;D<b.length;D++){const L=b[D];L.setSize&&L.setSize(A,x),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,A){if(m||T.toneMapping===Vi&&b.length===0)return!1;if(_=A,A!==null){const x=A.width,S=A.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Vi,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=g,m=!0;let x=o,S=a;for(let D=0;D<b.length;D++){const L=b[D];L.enabled!==!1&&(L.render(T,S,x,A),L.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},ft.getTransfer(p)===Tt&&(d.defines.SRGB_TRANSFER="");const D=wb[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(f,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Sm=new Cn,bm=new Ws(1,1),wm=new lm(1),Em=new im,Tm=new PM,Am=new cm,Oh=[],Bh=[],zh=new Float32Array(16),Hh=new Float32Array(9),Wh=new Float32Array(4);function eo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Oh[r];if(s===void 0&&(s=new Float32Array(r),Oh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function qc(n,e){let t=Bh[e];t===void 0&&(t=new Int32Array(e),Bh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function Rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function Cb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function Pb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Wh.set(i),n.uniformMatrix2fv(this.addr,!1,Wh),gn(t,i)}}function Ib(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Hh.set(i),n.uniformMatrix3fv(this.addr,!1,Hh),gn(t,i)}}function Lb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;zh.set(i),n.uniformMatrix4fv(this.addr,!1,zh),gn(t,i)}}function Db(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function Ub(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function Fb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function kb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function Bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function Xc(n){return n.version===0&&(n.compareFunction=Q0,n.needsUpdate=!0),n}function Hb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Xc(bm):s=Sm,t.setTexture2D(e||s,r)}function Wb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Tm,r)}function Gb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Xc(wm):s=Am,t.setTextureCube(e||s,r)}function Vb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Em,r)}function qb(n){switch(n){case 5126:return Tb;case 35664:return Ab;case 35665:return Rb;case 35666:return Cb;case 35674:return Pb;case 35675:return Ib;case 35676:return Lb;case 5124:case 35670:return Db;case 35667:case 35671:return Nb;case 35668:case 35672:return Ub;case 35669:case 35673:return Fb;case 5125:return kb;case 36294:return Ob;case 36295:return Bb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Vb}}function Xb(n,e){n.uniform1fv(this.addr,e)}function $b(n,e){const t=eo(e,this.size,2);n.uniform2fv(this.addr,t)}function Yb(n,e){const t=eo(e,this.size,3);n.uniform3fv(this.addr,t)}function Kb(n,e){const t=eo(e,this.size,4);n.uniform4fv(this.addr,t)}function Jb(n,e){const t=eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zb(n,e){const t=eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qb(n,e){const t=eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jb(n,e){n.uniform1iv(this.addr,e)}function ew(n,e){n.uniform2iv(this.addr,e)}function tw(n,e){n.uniform3iv(this.addr,e)}function nw(n,e){n.uniform4iv(this.addr,e)}function iw(n,e){n.uniform1uiv(this.addr,e)}function rw(n,e){n.uniform2uiv(this.addr,e)}function sw(n,e){n.uniform3uiv(this.addr,e)}function ow(n,e){n.uniform4uiv(this.addr,e)}function aw(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Xc(bm):o=Sm;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function cw(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Tm,s[o])}function lw(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Xc(wm):o=Am;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function uw(n,e,t){const i=this.cache,r=e.length,s=qc(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Em,s[o])}function dw(n){switch(n){case 5126:return Xb;case 35664:return $b;case 35665:return Yb;case 35666:return Kb;case 35674:return Jb;case 35675:return Zb;case 35676:return Qb;case 5124:case 35670:return jb;case 35667:case 35671:return ew;case 35668:case 35672:return tw;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return rw;case 36295:return sw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return aw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return lw;case 36289:case 36303:case 36311:case 36292:return uw}}class fw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qb(t.type)}}class hw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dw(t.type)}}class pw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ll=/(\w+)(\])?(\[|\.)?/g;function Gh(n,e){n.seq.push(e),n.map[e.id]=e}function mw(n,e,t){const i=n.name,r=i.length;for(Ll.lastIndex=0;;){const s=Ll.exec(i),o=Ll.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Gh(t,c===void 0?new fw(a,n,e):new hw(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new pw(a),Gh(t,d)),t=d}}}class nc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);mw(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Vh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const gw=37297;let vw=0;function xw(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const qh=new Ke;function _w(n){ft._getMatrix(qh,ft.workingColorSpace,n);const e=`mat3( ${qh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case xc:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+xw(n.getShaderSource(e),a)}else return s}function Mw(n,e){const t=_w(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yw={[F0]:"Linear",[k0]:"Reinhard",[O0]:"Cineon",[Bc]:"ACESFilmic",[z0]:"AgX",[H0]:"Neutral",[B0]:"Custom"};function Sw(n,e){const t=yw[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ba=new U;function bw(){ft.getLuminanceCoefficients(Ba);const n=Ba.x.toFixed(4),e=Ba.y.toFixed(4),t=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ww(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Ew(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tw(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function So(n){return n!==""}function $h(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(n){return n.replace(Aw,Rw)}function Rw(n,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vu(t)}const Cw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(n){return n.replace(Cw,Pw)}function Pw(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Iw={[Lo]:"SHADOWMAP_TYPE_PCF",[yo]:"SHADOWMAP_TYPE_VSM"};function Lw(n){return Iw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dw={[Jo]:"ENVMAP_MODE_REFRACTION"};function Nw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Dw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Uw={[U0]:"ENVMAP_BLENDING_MULTIPLY",[$_]:"ENVMAP_BLENDING_MIX",[Y_]:"ENVMAP_BLENDING_ADD"};function Fw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Uw[n.combine]||"ENVMAP_BLENDING_NONE"}function kw(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Lw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Nw(t),d=Fw(t),f=ww(t),h=Ew(s),p=r.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(So).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(So).join(`
`),m.length>0&&(m+=`
`)):(v=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?et.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Sw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Mw("linearToOutputTexel",t.outputColorSpace),bw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=Vu(o),o=$h(o,t),o=Yh(o,t),a=Vu(a),a=$h(a,t),a=Yh(a,t),o=Kh(o),a=Kh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+v+o,b=g+m+a,M=Vh(r,r.VERTEX_SHADER,_),T=Vh(r,r.FRAGMENT_SHADER,b);r.attachShader(p,M),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function A(L){if(n.debug.checkShaderErrors){const k=r.getProgramInfoLog(p)||"",G=r.getShaderInfoLog(M)||"",Q=r.getShaderInfoLog(T)||"",F=k.trim(),Y=G.trim(),N=Q.trim();let V=!0,te=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,M,T);else{const J=Xh(r,M,"vertex"),se=Xh(r,T,"fragment");bt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+J+`
`+se)}else F!==""?Ge("WebGLProgram: Program Info Log:",F):(Y===""||N==="")&&(te=!1);te&&(L.diagnostics={runnable:V,programLog:F,vertexShader:{log:Y,prefix:v},fragmentShader:{log:N,prefix:m}})}r.deleteShader(M),r.deleteShader(T),x=new nc(r,p),S=Tw(r,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(p,gw)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let Ow=0;class Bw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new zw(e),t.set(e,i)),i}}class zw{constructor(e){this.id=Ow++,this.code=e,this.usedTimes=0}}function Hw(n){return n===zr||n===mc||n===gc}function Ww(n,e,t,i,r,s){const o=new Jd,a=new Bw,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,D,L,k,G){const Q=L.fog,F=k.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||Y,N),te=f[x.type];let J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));const se=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,fe=se!==void 0?se.length:0;let De=0;F.morphAttributes.position!==void 0&&(De=1),F.morphAttributes.normal!==void 0&&(De=2),F.morphAttributes.color!==void 0&&(De=3);let Ve,ne,Se,Re;if(te){const be=Si[te];Ve=be.vertexShader,ne=be.fragmentShader}else{Ve=x.vertexShader,ne=x.fragmentShader;const be=a.getVertexShaderStage(x),St=a.getFragmentShaderStage(x);a.update(x,be,St),Se=be.id,Re=St.id}const ze=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Xe=k.isInstancedMesh===!0,Dt=k.isBatchedMesh===!0,He=!!x.map,mt=!!x.matcap,gt=!!V,je=gt&&V.isPMREMTexture===!0,Ht=!!x.aoMap,Ot=!!x.lightMap,on=!!x.bumpMap&&x.wireframe===!1,Rt=!!x.normalMap,Pn=!!x.displacementMap,Nt=!!x.emissiveMap,an=!!x.metalnessMap,cn=!!x.roughnessMap,ln=x.anisotropy>0,B=x.clearcoat>0,Yt=x.diffuseRoughness>0,Mt=x.dispersion>0,yt=x.retroreflectivity>0,ve=x.iridescence>0,It=x.sheen>0,ke=x.transmission>0,We=ln&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,y=B&&!!x.clearcoatNormalMap,X=B&&!!x.clearcoatRoughnessMap,he=Yt&&!!x.diffuseRoughnessMap,re=ve&&!!x.iridescenceMap,pe=ve&&!!x.iridescenceThicknessMap,me=It&&!!x.sheenColorMap,ee=It&&!!x.sheenRoughnessMap,ie=!!x.specularMap,R=!!x.specularColorMap,P=!!x.specularIntensityMap,W=ke&&!!x.transmissionMap,z=ke&&!!x.thicknessMap,oe=!!x.gradientMap,ce=!!x.alphaMap,le=x.alphaTest>0,xe=!!x.alphaHash,Ie=!!x.extensions;let ue=Vi;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ue=n.toneMapping);const Fe=je?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ye={shaderID:te,shaderType:x.type,shaderName:x.name,vertexShader:Ve,fragmentShader:ne,defines:x.defines,customVertexShaderID:Se,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Dt,batchingColor:Dt&&k._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&k.instanceColor!==null,instancingMorph:Xe&&k.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:mt,envMap:gt,envMapMode:gt&&V.mapping,envMapPMREM:je,envMapMaxLod:je?Fe.length-1:null,envMapSize:je?Fe[0].width:null,aoMap:Ht,lightMap:Ot,bumpMap:on,normalMap:Rt,displacementMap:Pn,emissiveMap:Nt,normalMapObjectSpace:Rt&&x.normalMapType===Z_,normalMapTangentSpace:Rt&&x.normalMapType===Hu,packedNormalMap:Rt&&x.normalMapType===Hu&&Hw(x.normalMap.format),metalnessMap:an,roughnessMap:cn,anisotropy:ln,anisotropyMap:We,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:Yt,diffuseRoughnessMap:he,dispersion:Mt,retroreflection:yt,iridescence:ve,iridescenceMap:re,iridescenceThicknessMap:pe,sheen:It,sheenColorMap:me,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:R,specularIntensityMap:P,transmission:ke,transmissionMap:W,thicknessMap:z,gradientMap:oe,opaque:x.transparent===!1&&x.blending===Do&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:le,alphaHash:xe,combine:x.combine,mapUv:He&&h(x.map.channel),aoMapUv:Ht&&h(x.aoMap.channel),lightMapUv:Ot&&h(x.lightMap.channel),bumpMapUv:on&&h(x.bumpMap.channel),normalMapUv:Rt&&h(x.normalMap.channel),displacementMapUv:Pn&&h(x.displacementMap.channel),emissiveMapUv:Nt&&h(x.emissiveMap.channel),metalnessMapUv:an&&h(x.metalnessMap.channel),roughnessMapUv:cn&&h(x.roughnessMap.channel),anisotropyMapUv:We&&h(x.anisotropyMap.channel),clearcoatMapUv:C&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&h(x.sheenRoughnessMap.channel),specularMapUv:ie&&h(x.specularMap.channel),specularColorMapUv:R&&h(x.specularColorMap.channel),specularIntensityMapUv:P&&h(x.specularIntensityMap.channel),transmissionMapUv:W&&h(x.transmissionMap.channel),thicknessMapUv:z&&h(x.thicknessMap.channel),alphaMapUv:ce&&h(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Rt||ln),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(He||ce),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:De,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ie&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&x.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){const S=f[x.type];let D;if(S){const L=Si[S];D=d2.clone(L.uniforms)}else D=x.uniforms;return D}function b(x,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new kw(n,S,x,r),c.push(D),u.set(S,D)),D}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function A(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:A}}function Gw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Vw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,v,m,g){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[e]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=p,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,h,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);const b=a(f,h,p,v,m,g);p.transmission>0?i.push(b):p.transparent===!0?r.push(b):t.push(b)}function c(f,h,p,v,m,g){const _=a(f,h,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(f,h){t.length>1&&t.sort(f||Vw),i.length>1&&i.sort(h||Zh),r.length>1&&r.sort(h||Zh)}function d(){for(let f=e,h=n.length;f<h;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function qw(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Qh,n.set(i,[o])):r>=s.length?(o=new Qh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Xw(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new st};break;case"SpotLight":t={position:new U,direction:new U,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function $w(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Yw=0;function Kw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jw(n){const e=new Xw,t=$w(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,s=new Lt,o=new Lt;function a(c){let u=0,d=0,f=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,_=0,b=0,M=0,T=0,A=0,x=0,S=0,D=0,L=0;c.sort(Kw);for(let G=0,Q=c.length;G<Q;G++){const F=c[G],Y=F.color,N=F.intensity,V=F.distance;let te=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===zr?te=F.shadow.map.texture:te=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=Y.r*N,d+=Y.g*N,f+=Y.b*N;else if(F.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(F.sh.coefficients[J],N);L++}else if(F.isSunLight){const J=e.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const se=F.shadow,fe=t.get(F);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[p]=fe,i.sunShadowMap[p]=te;const De=se.getViewportCount();for(let Ve=0;Ve<De;Ve++)i.sunShadowMatrix[v+Ve]=se.getMatrix(Ve),i.sunShadowCascade[v+Ve]=se._cascadeData[Ve];v+=De,p++}i.sun[h]=J,h++}else if(F.isDirectionalLight){const J=e.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const se=F.shadow,fe=t.get(F);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,i.directionalShadow[m]=fe,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=F.shadow.matrix,T++}i.directional[m]=J,m++}else if(F.isSpotLight){const J=e.get(F);J.position.setFromMatrixPosition(F.matrixWorld),J.color.copy(Y).multiplyScalar(N),J.distance=V,J.coneCos=Math.cos(F.angle),J.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),J.decay=F.decay,i.spot[_]=J;const se=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,se.updateMatrices(F),F.castShadow&&D++),i.spotLightMatrix[_]=se.matrix,F.castShadow){const fe=t.get(F);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,i.spotShadow[_]=fe,i.spotShadowMap[_]=te,x++}_++}else if(F.isRectAreaLight){const J=e.get(F);J.color.copy(Y).multiplyScalar(N),J.halfWidth.set(F.width*.5,0,0),J.halfHeight.set(0,F.height*.5,0),i.rectArea[b]=J,b++}else if(F.isPointLight){const J=e.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),J.distance=F.distance,J.decay=F.decay,F.castShadow){const se=F.shadow,fe=t.get(F);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,fe.shadowCameraNear=se.camera.near,fe.shadowCameraFar=se.camera.far,i.pointShadow[g]=fe,i.pointShadowMap[g]=te,i.pointShadowMatrix[g]=F.shadow.matrix,A++}i.point[g]=J,g++}else if(F.isHemisphereLight){const J=e.get(F);J.skyColor.copy(F.color).multiplyScalar(N),J.groundColor.copy(F.groundColor).multiplyScalar(N),i.hemi[M]=J,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const k=i.hash;(k.sunLength!==h||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==_||k.rectAreaLength!==b||k.hemiLength!==M||k.numSunShadows!==p||k.numDirectionalShadows!==T||k.numPointShadows!==A||k.numSpotShadows!==x||k.numSpotMaps!==S||k.numLightProbes!==L)&&(i.sun.length=h,i.directional.length=m,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=L,k.sunLength=h,k.directionalLength=m,k.pointLength=g,k.spotLength=_,k.rectAreaLength=b,k.hemiLength=M,k.numSunShadows=p,k.numDirectionalShadows=T,k.numPointShadows=A,k.numSpotShadows=x,k.numSpotMaps=S,k.numLightProbes=L,i.version=Yw++)}function l(c,u){let d=0,f=0,h=0,p=0,v=0,m=0;const g=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){const M=c[_];if(M.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),f++}else if(M.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function jh(n){const e=new Jw(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Zw(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new jh(n),e.set(r,[a])):s>=o.length?(a=new jh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Qw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jw=`uniform sampler2D shadow_pass;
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
}`,eE=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],tE=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ep=new Lt,xo=new U,Dl=new U;function nE(n,e,t){let i=new ta;const r=new Be,s=new Be,o=new Gt,a=new m2,l=new g2,c={},u=t.maxTextureSize,d={[fr]:Bn,[Bn]:fr,[nn]:nn},f=new Hr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Qw,fragmentShader:jw}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const p=new vn;p.setAttribute("position",new Ur(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let g=this.type;this.render=function(A,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===R_&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);const D=n.getRenderTarget(),L=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),G=n.state;G.setBlending(As),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Q=g!==this.type;Q&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Y=>Y.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Y=A.length;F<Y;F++){const N=A[F],V=N.shadow;if(V===void 0){Ge("WebGLShadowMap:",N,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const te=V.getFrameExtents();r.multiply(te),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,V.mapSize.y=s.y));const J=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=J,V.map===null||Q===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===yo){if(N.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ai(r.x,r.y,{format:zr,type:Ci,minFilter:kn,magFilter:kn,generateMipmaps:!1}),V.map.texture.name=N.name+".shadowMap",V.map.depthTexture=new Ws(r.x,r.y,Ei),V.map.depthTexture.name=N.name+".shadowMapDepth",V.map.depthTexture.format=hr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn}else N.isPointLight?(V.map=new cf(r.x),V.map.depthTexture=new lm(r.x,Ri)):(V.map=new Ai(r.x,r.y),V.map.depthTexture=new Ws(r.x,r.y,Ri)),V.map.depthTexture.name=N.name+".shadowMap",V.map.depthTexture.format=hr,this.type===Lo?(V.map.depthTexture.compareFunction=J?Z0:J0,V.map.depthTexture.minFilter=kn,V.map.depthTexture.magFilter=kn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);const se=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();N.isPointLight!==!0&&V.updateMatrices(N,S);const fe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let De=0;De<se;De++){const Ve=V.getCamera(De);if(N.isPointLight){const ne=V.camera,Se=V.matrix,Re=N.distance||ne.far;Re!==ne.far&&(ne.far=Re,ne.updateProjectionMatrix()),xo.setFromMatrixPosition(N.matrixWorld),ne.position.copy(xo),Dl.copy(ne.position),Dl.add(eE[De]),ne.up.copy(tE[De]),ne.lookAt(Dl),ne.updateMatrixWorld(),Se.makeTranslation(-xo.x,-xo.y,-xo.z),ep.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ep,ne.coordinateSystem,ne.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,De),n.clear();else{De===0&&(n.setRenderTarget(V.map),n.clear());const ne=V.getViewport(De);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),G.viewport(o)}i=V.getFrustum(De),M(x,S,Ve,N,fe,this.type)}V.isPointLightShadow!==!0&&this.type===yo&&_(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(D,L,k)};function _(A,x){const S=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ai(r.x,r.y,{format:zr,type:Ci}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,v,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,S,h,v,null)}function b(A,x,S,D){let L=null;const k=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)L=k;else if(L=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const G=L.uuid,Q=x.uuid;let F=c[G];F===void 0&&(F={},c[G]=F);let Y=F[Q];Y===void 0&&(Y=L.clone(),F[Q]=Y,x.addEventListener("dispose",T)),L=Y}if(L.visible=x.visible,L.wireframe=x.wireframe,D===yo?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const G=n.properties.get(L);G.light=S}return L}function M(A,x,S,D,L,k){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&k===yo)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const F=e.update(A),Y=A.material;if(Array.isArray(Y)){const N=F.groups;for(let V=0,te=N.length;V<te;V++){const J=N[V],se=Y[J.materialIndex];if(se&&se.visible){const fe=b(A,se,D,k);A.onBeforeShadow(n,A,x,S,F,fe,J),n.renderBufferDirect(S,null,F,fe,A,J),A.onAfterShadow(n,A,x,S,F,fe,J)}}}else if(Y.visible){const N=b(A,Y,D,k);A.onBeforeShadow(n,A,x,S,F,N,null),n.renderBufferDirect(S,null,F,N,A,null),A.onAfterShadow(n,A,x,S,F,N,null)}}const Q=A.children;for(let F=0,Y=Q.length;F<Y;F++)M(Q[F],x,S,D,L,k)}function T(A){A.target.removeEventListener("dispose",T);for(const S in c){const D=c[S],L=A.target.uuid;L in D&&(D[L].dispose(),delete D[L])}}}function iE(n,e){function t(){let P=!1;const W=new Gt;let z=null;const oe=new Gt(0,0,0,0);return{setMask:function(ce){z!==ce&&!P&&(n.colorMask(ce,ce,ce,ce),z=ce)},setLocked:function(ce){P=ce},setClear:function(ce,le,xe,Ie,ue){ue===!0&&(ce*=Ie,le*=Ie,xe*=Ie),W.set(ce,le,xe,Ie),oe.equals(W)===!1&&(n.clearColor(ce,le,xe,Ie),oe.copy(W))},reset:function(){P=!1,z=null,oe.set(-1,0,0,0)}}}function i(){let P=!1,W=!1,z=null,oe=null,ce=null;return{setReversed:function(le){if(W!==le){const xe=e.get("EXT_clip_control");le?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),W=le;const Ie=ce;ce=null,this.setClear(Ie)}},getReversed:function(){return W},setTest:function(le){le?Me(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(le){z!==le&&!P&&(n.depthMask(le),z=le)},setFunc:function(le){if(W&&(le=cM[le]),oe!==le){switch(le){case iu:n.depthFunc(n.NEVER);break;case ru:n.depthFunc(n.ALWAYS);break;case su:n.depthFunc(n.LESS);break;case Ko:n.depthFunc(n.LEQUAL);break;case ou:n.depthFunc(n.EQUAL);break;case au:n.depthFunc(n.GEQUAL);break;case cu:n.depthFunc(n.GREATER);break;case lu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=le}},setLocked:function(le){P=le},setClear:function(le){ce!==le&&(ce=le,W&&(le=1-le),n.clearDepth(le))},reset:function(){P=!1,z=null,oe=null,ce=null,W=!1}}}function r(){let P=!1,W=null,z=null,oe=null,ce=null,le=null,xe=null,Ie=null,ue=null;return{setTest:function(Fe){P||(Fe?Me(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Fe){W!==Fe&&!P&&(n.stencilMask(Fe),W=Fe)},setFunc:function(Fe,Ye,be){(z!==Fe||oe!==Ye||ce!==be)&&(n.stencilFunc(Fe,Ye,be),z=Fe,oe=Ye,ce=be)},setOp:function(Fe,Ye,be){(le!==Fe||xe!==Ye||Ie!==be)&&(n.stencilOp(Fe,Ye,be),le=Fe,xe=Ye,Ie=be)},setLocked:function(Fe){P=Fe},setClear:function(Fe){ue!==Fe&&(n.clearStencil(Fe),ue=Fe)},reset:function(){P=!1,W=null,z=null,oe=null,ce=null,le=null,xe=null,Ie=null,ue=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,M=null,T=null,A=null,x=null,S=new st(0,0,0),D=0,L=!1,k=null,G=null,Q=null,F=null,Y=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,te=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=te>=1):J.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=te>=2);let se=null,fe={};const De=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),ne=new Gt().fromArray(De),Se=new Gt().fromArray(Ve);function Re(P,W,z,oe){const ce=new Uint8Array(4),le=n.createTexture();n.bindTexture(P,le),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<z;xe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(W+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return le}const ze={};ze[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(Ko),on(!1),Rt(Jf),Me(n.CULL_FACE),Ht(As);function Me(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Xe(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Dt(P,W){return f[P]!==W?(n.bindFramebuffer(P,W),f[P]=W,P===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=W),P===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=W),!0):!1}function He(P,W){let z=p,oe=!1;if(P){z=h.get(W),z===void 0&&(z=[],h.set(W,z));const ce=P.textures;if(z.length!==ce.length||z[0]!==n.COLOR_ATTACHMENT0){for(let le=0,xe=ce.length;le<xe;le++)z[le]=n.COLOR_ATTACHMENT0+le;z.length=ce.length,oe=!0}}else z[0]!==n.BACK&&(z[0]=n.BACK,oe=!0);oe&&n.drawBuffers(z)}function mt(P){return v!==P?(n.useProgram(P),v=P,!0):!1}const gt={[_s]:n.FUNC_ADD,[P_]:n.FUNC_SUBTRACT,[I_]:n.FUNC_REVERSE_SUBTRACT};gt[L_]=n.MIN,gt[D_]=n.MAX;const je={[N_]:n.ZERO,[U_]:n.ONE,[F_]:n.SRC_COLOR,[D0]:n.SRC_ALPHA,[W_]:n.SRC_ALPHA_SATURATE,[z_]:n.DST_COLOR,[O_]:n.DST_ALPHA,[k_]:n.ONE_MINUS_SRC_COLOR,[N0]:n.ONE_MINUS_SRC_ALPHA,[H_]:n.ONE_MINUS_DST_COLOR,[B_]:n.ONE_MINUS_DST_ALPHA,[G_]:n.CONSTANT_COLOR,[V_]:n.ONE_MINUS_CONSTANT_COLOR,[q_]:n.CONSTANT_ALPHA,[X_]:n.ONE_MINUS_CONSTANT_ALPHA};function Ht(P,W,z,oe,ce,le,xe,Ie,ue,Fe){if(P===As){m===!0&&(Xe(n.BLEND),m=!1);return}if(m===!1&&(Me(n.BLEND),m=!0),P!==C_){if(P!==g||Fe!==L){if((_!==_s||T!==_s)&&(n.blendEquation(n.FUNC_ADD),_=_s,T=_s),Fe)switch(P){case Do:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Br:n.blendFunc(n.ONE,n.ONE);break;case Zf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:bt("WebGLState: Invalid blending: ",P);break}else switch(P){case Do:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zf:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",P);break}b=null,M=null,A=null,x=null,S.set(0,0,0),D=0,g=P,L=Fe}return}ce=ce||W,le=le||z,xe=xe||oe,(W!==_||ce!==T)&&(n.blendEquationSeparate(gt[W],gt[ce]),_=W,T=ce),(z!==b||oe!==M||le!==A||xe!==x)&&(n.blendFuncSeparate(je[z],je[oe],je[le],je[xe]),b=z,M=oe,A=le,x=xe),(Ie.equals(S)===!1||ue!==D)&&(n.blendColor(Ie.r,Ie.g,Ie.b,ue),S.copy(Ie),D=ue),g=P,L=!1}function Ot(P,W){P.side===nn?Xe(n.CULL_FACE):Me(n.CULL_FACE);let z=P.side===Bn;W&&(z=!z),on(z),P.blending===Do&&P.transparent===!1?Ht(As):Ht(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const oe=P.stencilWrite;a.setTest(oe),oe&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Nt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function on(P){k!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),k=P)}function Rt(P){P!==T_?(Me(n.CULL_FACE),P!==G&&(P===Jf?n.cullFace(n.BACK):P===A_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),G=P}function Pn(P){P!==Q&&(V&&n.lineWidth(P),Q=P)}function Nt(P,W,z){P?(Me(n.POLYGON_OFFSET_FILL),(F!==W||Y!==z)&&(F=W,Y=z,o.getReversed()&&(W=-W,z=-z),n.polygonOffset(W,z))):Xe(n.POLYGON_OFFSET_FILL)}function an(P){P?Me(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function cn(P){P===void 0&&(P=n.TEXTURE0+N-1),se!==P&&(n.activeTexture(P),se=P)}function ln(P,W,z){z===void 0&&(se===null?z=n.TEXTURE0+N-1:z=se);let oe=fe[z];oe===void 0&&(oe={type:void 0,texture:void 0},fe[z]=oe),(oe.type!==P||oe.texture!==W)&&(se!==z&&(n.activeTexture(z),se=z),n.bindTexture(P,W||ze[P]),oe.type=P,oe.texture=W)}function B(){const P=fe[se];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Yt(){try{n.compressedTexImage2D(...arguments)}catch(P){bt("WebGLState:",P)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(P){bt("WebGLState:",P)}}function yt(){try{n.texSubImage2D(...arguments)}catch(P){bt("WebGLState:",P)}}function ve(){try{n.texSubImage3D(...arguments)}catch(P){bt("WebGLState:",P)}}function It(){try{n.compressedTexSubImage2D(...arguments)}catch(P){bt("WebGLState:",P)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(P){bt("WebGLState:",P)}}function We(){try{n.texStorage2D(...arguments)}catch(P){bt("WebGLState:",P)}}function C(){try{n.texStorage3D(...arguments)}catch(P){bt("WebGLState:",P)}}function y(){try{n.texImage2D(...arguments)}catch(P){bt("WebGLState:",P)}}function X(){try{n.texImage3D(...arguments)}catch(P){bt("WebGLState:",P)}}function he(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function re(P,W){d[P]!==W&&(n.pixelStorei(P,W),d[P]=W)}function pe(P){ne.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),ne.copy(P))}function me(P){Se.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Se.copy(P))}function ee(P,W){let z=c.get(W);z===void 0&&(z=new WeakMap,c.set(W,z));let oe=z.get(P);oe===void 0&&(oe=n.getUniformBlockIndex(W,P.name),n.uniformBlockBinding(W,oe,oe),z.set(P,oe))}function ie(P,W,z){const ce=c.get(W).get(P);l[ce]!==z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,z),l[ce]=z)}function R(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},se=null,fe={},f={},l={},h=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,M=null,T=null,A=null,x=null,S=new st(0,0,0),D=0,L=!1,k=null,G=null,Q=null,F=null,Y=null,ne.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Me,disable:Xe,bindFramebuffer:Dt,drawBuffers:He,useProgram:mt,setBlending:Ht,setMaterial:Ot,setFlipSided:on,setCullFace:Rt,setLineWidth:Pn,setPolygonOffset:Nt,setScissorTest:an,activeTexture:cn,bindTexture:ln,unbindTexture:B,compressedTexImage2D:Yt,compressedTexImage3D:Mt,texImage2D:y,texImage3D:X,pixelStorei:re,getParameter:he,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:We,texStorage3D:C,texSubImage2D:yt,texSubImage3D:ve,compressedTexSubImage2D:It,compressedTexSubImage3D:ke,scissor:pe,viewport:me,reset:R}}function rE(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,d=new Set;let f;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return m?new OffscreenCanvas(C,y):_c("canvas")}function _(C,y,X){let he=1;const re=We(C);if((re.width>X||re.height>X)&&(he=X/Math.max(re.width,re.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const pe=Math.floor(he*re.width),me=Math.floor(he*re.height);f===void 0&&(f=g(pe,me));const ee=y?g(pe,me):f;return ee.width=pe,ee.height=me,ee.getContext("2d").drawImage(C,0,0,pe,me),Ge("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+pe+"x"+me+")."),ee}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function b(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,y,X,he,re,pe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me;he&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=y;if(y===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8),X===n.UNSIGNED_SHORT&&me&&(ee=me.R16_EXT),X===n.SHORT&&me&&(ee=me.R16_SNORM_EXT)),y===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),y===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8),X===n.UNSIGNED_SHORT&&me&&(ee=me.RG16_EXT),X===n.SHORT&&me&&(ee=me.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),y===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),y===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),y===n.RGB&&(X===n.UNSIGNED_SHORT&&me&&(ee=me.RGB16_EXT),X===n.SHORT&&me&&(ee=me.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),y===n.RGBA){const ie=pe?xc:ft.getTransfer(re);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=ie===Tt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&me&&(ee=me.RGBA16_EXT),X===n.SHORT&&me&&(ee=me.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(C,y){let X;return C?y===null||y===Ri||y===Hs?X=n.DEPTH24_STENCIL8:y===Ei?X=n.DEPTH32F_STENCIL8:y===Qo&&(X=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ri||y===Hs?X=n.DEPTH_COMPONENT24:y===Ei?X=n.DEPTH_COMPONENT32F:y===Qo&&(X=n.DEPTH_COMPONENT16),X}function S(C,y){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==bn&&C.minFilter!==kn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function D(C){const y=new WeakRef(C);i.get(C).__ref=y,p.add(y),v.register(C,y,y)}function L(C){const y=i.get(C).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function k(C){Q(C.target)}function G(C){F(C.target)}function Q(C){C.removeEventListener("dispose",k),L(C),N(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",G),L(C),te(C)}function Y(){for(const C of p){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):Q(y))}p.clear(),d.clear()}function N(C){const y=i.get(C);if(y.__webglInit===void 0)return;const X=C.source,he=h.get(X);if(he){const re=he[y.__cacheKey];re.usedTimes--,re.usedTimes===0&&V(C),Object.keys(he).length===0&&h.delete(X)}i.remove(C)}function V(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const X=C.source,he=h.get(X);delete he[y.__cacheKey],o.memory.textures--}function te(C){const y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const X=C.depthTexture;if(X&&X.renderTarget===C&&Q(X),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(y.__webglFramebuffer[re]))for(let pe=0;pe<y.__webglFramebuffer[re].length;pe++)n.deleteFramebuffer(y.__webglFramebuffer[re][pe]);else n.deleteFramebuffer(y.__webglFramebuffer[re]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[re])}else{if(Array.isArray(y.__webglFramebuffer))for(let re=0;re<y.__webglFramebuffer.length;re++)n.deleteFramebuffer(y.__webglFramebuffer[re]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let re=0;re<y.__webglColorRenderbuffer.length;re++)y.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[re]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const he=C.textures;for(let re=0,pe=he.length;re<pe;re++){const me=i.get(he[re]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(he[re])}i.remove(C)}let J=0;function se(){J=0}function fe(){return J}function De(C){J=C}function Ve(){const C=J;return C>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,C}function ne(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Se(C,y){const X=i.get(C);if(C.isVideoTexture&&It(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){const he=C.image;if(he===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(X,C,y);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+y)}function Re(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Ot(X,C,y);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+y)}function ze(C,y){const X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Ot(X,C,y);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+y)}function Me(C,y){const X=i.get(C);if(C.version>0&&X.__version!==C.version){on(X,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+y)}const Xe={[Zo]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[uu]:n.MIRRORED_REPEAT},Dt={[bn]:n.NEAREST,[K_]:n.NEAREST_MIPMAP_NEAREST,[ga]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[sl]:n.LINEAR_MIPMAP_NEAREST,[ar]:n.LINEAR_MIPMAP_LINEAR},He={[j_]:n.NEVER,[Q0]:n.ALWAYS,[eM]:n.LESS,[J0]:n.LEQUAL,[tM]:n.EQUAL,[Z0]:n.GEQUAL,[nM]:n.GREATER,[iM]:n.NOTEQUAL};function mt(C,y){if(y.type===Ei&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===kn||y.magFilter===sl||y.magFilter===ga||y.magFilter===ar||y.minFilter===kn||y.minFilter===sl||y.minFilter===ga||y.minFilter===ar)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Xe[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Xe[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Xe[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Dt[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Dt[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,He[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===bn||y.minFilter!==ga&&y.minFilter!==ar||y.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function gt(C,y){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",k),D(y));const he=y.source;let re=h.get(he);re===void 0&&(re={},h.set(he,re));const pe=ne(y);if(pe!==C.__cacheKey){re[pe]===void 0&&(re[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[pe].usedTimes++;const me=re[C.__cacheKey];me!==void 0&&(re[C.__cacheKey].usedTimes--,me.usedTimes===0&&V(y)),C.__cacheKey=pe,C.__webglTexture=re[pe].texture}return X}function je(C,y,X){return Math.floor(Math.floor(C/X)/y)}function Ht(C,y,X,he){const pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,X,he,y.data);else{pe.sort((P,W)=>P.start-W.start);let me=0;for(let P=1;P<pe.length;P++){const W=pe[me],z=pe[P],oe=W.start+W.count,ce=je(z.start,y.width,4),le=je(W.start,y.width,4);z.start<=oe+1&&ce===le&&je(z.start+z.count-1,y.width,4)===ce?W.count=Math.max(W.count,z.start+z.count-W.start):(++me,pe[me]=z)}pe.length=me+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),R=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let P=0,W=pe.length;P<W;P++){const z=pe[P],oe=Math.floor(z.start/4),ce=Math.ceil(z.count/4),le=oe%y.width,xe=Math.floor(oe/y.width),Ie=ce,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(n.TEXTURE_2D,0,le,xe,Ie,ue,X,he,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,R)}}function Ot(C,y,X){let he=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(he=n.TEXTURE_3D);const re=gt(C,y),pe=y.source;t.bindTexture(he,C.__webglTexture,n.TEXTURE0+X);const me=i.get(pe);if(pe.version!==me.__version||re===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ue=ft.getPrimaries(ft.workingColorSpace),Fe=y.colorSpace===sr?null:ft.getPrimaries(y.colorSpace),Ye=y.colorSpace===sr||ue===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ie=_(y.image,!1,r.maxTextureSize);ie=ke(y,ie);const R=s.convert(y.format,y.colorSpace),P=s.convert(y.type);let W=A(y.internalFormat,R,P,y.normalized,y.colorSpace,y.isVideoTexture);mt(he,y);let z;const oe=y.mipmaps,ce=y.isVideoTexture!==!0,le=me.__version===void 0||re===!0,xe=pe.dataReady,Ie=S(y,ie);if(y.isDepthTexture)W=x(y.format===cr,y.type),le&&(ce?t.texStorage2D(n.TEXTURE_2D,1,W,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,W,ie.width,ie.height,0,R,P,null));else if(y.isDataTexture)if(oe.length>0){ce&&le&&t.texStorage2D(n.TEXTURE_2D,Ie,W,oe[0].width,oe[0].height);for(let ue=0,Fe=oe.length;ue<Fe;ue++)z=oe[ue],ce?xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,z.width,z.height,R,P,z.data):t.texImage2D(n.TEXTURE_2D,ue,W,z.width,z.height,0,R,P,z.data);y.generateMipmaps=!1}else ce?(le&&t.texStorage2D(n.TEXTURE_2D,Ie,W,ie.width,ie.height),xe&&Ht(y,ie,R,P)):t.texImage2D(n.TEXTURE_2D,0,W,ie.width,ie.height,0,R,P,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,W,oe[0].width,oe[0].height,ie.depth);for(let ue=0,Fe=oe.length;ue<Fe;ue++)if(z=oe[ue],y.format!==Ti)if(R!==null)if(ce){if(xe)if(y.layerUpdates.size>0){const Ye=Dh(z.width,z.height,y.format,y.type);for(const be of y.layerUpdates){const St=z.data.subarray(be*Ye/z.data.BYTES_PER_ELEMENT,(be+1)*Ye/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,be,z.width,z.height,1,R,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,z.width,z.height,ie.depth,R,z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,W,z.width,z.height,ie.depth,0,z.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,z.width,z.height,ie.depth,R,P,z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,W,z.width,z.height,ie.depth,0,R,P,z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&le&&t.texStorage2D(n.TEXTURE_2D,Ie,W,oe[0].width,oe[0].height);for(let ue=0,Fe=oe.length;ue<Fe;ue++)z=oe[ue],y.format!==Ti?R!==null?ce?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,z.width,z.height,R,z.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,W,z.width,z.height,0,z.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,z.width,z.height,R,P,z.data):t.texImage2D(n.TEXTURE_2D,ue,W,z.width,z.height,0,R,P,z.data)}else if(y.isDataArrayTexture)if(ce){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,W,ie.width,ie.height,ie.depth),xe)if(y.layerUpdates.size>0){const ue=Dh(ie.width,ie.height,y.format,y.type);for(const Fe of y.layerUpdates){const Ye=ie.data.subarray(Fe*ue/ie.data.BYTES_PER_ELEMENT,(Fe+1)*ue/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,ie.width,ie.height,1,R,P,Ye)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,R,P,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,W,ie.width,ie.height,ie.depth,0,R,P,ie.data);else if(y.isData3DTexture)ce?(le&&t.texStorage3D(n.TEXTURE_3D,Ie,W,ie.width,ie.height,ie.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,R,P,ie.data)):t.texImage3D(n.TEXTURE_3D,0,W,ie.width,ie.height,ie.depth,0,R,P,ie.data);else if(y.isFramebufferTexture){if(le)if(ce)t.texStorage2D(n.TEXTURE_2D,Ie,W,ie.width,ie.height);else{let ue=ie.width,Fe=ie.height;for(let Ye=0;Ye<Ie;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,W,ue,Fe,0,R,P,null),ue>>=1,Fe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ie.parentNode!==ue){ue.appendChild(ie),d.add(y),ue.onpaint=Fe=>{const Ye=Fe.changedElements;for(const be of d)Ye.includes(be.image)&&(be.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const Ye=n.RGBA,be=n.RGBA,St=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,be,St,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ce&&le){const ue=We(oe[0]);t.texStorage2D(n.TEXTURE_2D,Ie,W,ue.width,ue.height)}for(let ue=0,Fe=oe.length;ue<Fe;ue++)z=oe[ue],ce?xe&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,R,P,z):t.texImage2D(n.TEXTURE_2D,ue,W,R,P,z);y.generateMipmaps=!1}else if(ce){if(le){const ue=We(ie);t.texStorage2D(n.TEXTURE_2D,Ie,W,ue.width,ue.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,R,P,ie)}else t.texImage2D(n.TEXTURE_2D,0,W,R,P,ie);b(y)&&y.mipmapsAutoUpdate===!0&&M(he),me.__version=pe.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function on(C,y,X){if(y.image.length!==6)return;const he=gt(C,y),re=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);const pe=i.get(re);if(re.version!==pe.__version||he===!0){t.activeTexture(n.TEXTURE0+X);const me=ft.getPrimaries(ft.workingColorSpace),ee=y.colorSpace===sr?null:ft.getPrimaries(y.colorSpace),ie=y.colorSpace===sr||me===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const R=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,W=[];for(let be=0;be<6;be++)!R&&!P?W[be]=_(y.image[be],!0,r.maxCubemapSize):W[be]=P?y.image[be].image:y.image[be],W[be]=ke(y,W[be]);const z=W[0],oe=s.convert(y.format,y.colorSpace),ce=s.convert(y.type);let le=A(y.internalFormat,oe,ce,y.normalized,y.colorSpace);const xe=y.isVideoTexture!==!0,Ie=pe.__version===void 0||he===!0,ue=re.dataReady;let Fe=S(y,z);mt(n.TEXTURE_CUBE_MAP,y);let Ye;if(y.isDepthTexture){if(le=x(y.format===cr,y.type),Ie)if(xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,z.width,z.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,z.width,z.height,0,oe,ce,null)}else if(R){xe&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,le,z.width,z.height);for(let be=0;be<6;be++){Ye=W[be].mipmaps;for(let St=0;St<Ye.length;St++){const Wt=Ye[St];y.format!==Ti?oe!==null?xe?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,0,0,Wt.width,Wt.height,oe,Wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,le,Wt.width,Wt.height,0,Wt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,0,0,Wt.width,Wt.height,oe,ce,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,le,Wt.width,Wt.height,0,oe,ce,Wt.data)}}}else{if(Ye=y.mipmaps,xe&&Ie){Ye.length>0&&Fe++;const be=We(W[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,le,be.width,be.height)}for(let be=0;be<6;be++)if(P){xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,W[be].width,W[be].height,oe,ce,W[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,W[be].width,W[be].height,0,oe,ce,W[be].data);for(let St=0;St<Ye.length;St++){const pi=Ye[St].image[be].image;xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,0,0,pi.width,pi.height,oe,ce,pi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,le,pi.width,pi.height,0,oe,ce,pi.data)}}else{xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,oe,ce,W[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,oe,ce,W[be]);for(let St=0;St<Ye.length;St++){const Wt=Ye[St];xe?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,0,0,oe,ce,Wt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,le,oe,ce,Wt.image[be])}}}b(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pe.__version=re.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Rt(C,y,X,he,re,pe){const me=s.convert(X.format,X.colorSpace),ee=s.convert(X.type),ie=A(X.internalFormat,me,ee,X.normalized,X.colorSpace),R=i.get(y),P=i.get(X);if(P.__renderTarget=y,!R.__hasExternalTextures){const W=Math.max(1,y.width>>pe),z=Math.max(1,y.height>>pe);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,pe,ie,W,z,y.depth,0,me,ee,null):t.texImage2D(re,pe,ie,W,z,0,me,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ve(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,re,P.__webglTexture,0,yt(y)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,re,P.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pn(C,y,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const he=y.depthTexture,re=he&&he.isDepthTexture?he.type:null,pe=x(y.stencilBuffer,re),me=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(y),pe,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(y),pe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,pe,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,C)}else{const he=y.textures;for(let re=0;re<he.length;re++){const pe=he[re],me=s.convert(pe.format,pe.colorSpace),ee=s.convert(pe.type),ie=A(pe.internalFormat,me,ee,pe.normalized,pe.colorSpace);ve(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(y),ie,y.width,y.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(y),ie,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ie,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(C,y,X){const he=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(y.depthTexture);re.__renderTarget=y;const pe=he?y.depthTexture.image[0]:y.depthTexture.image;(!re.__webglTexture||pe.width!==y.width||pe.height!==y.height)&&(pe.width=y.width,pe.height=y.height,y.depthTexture.needsUpdate=!0),he?Me(y.depthTexture,0):Se(y.depthTexture,0);const me=re.__webglTexture,ee=yt(y),ie=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,R=y.depthTexture.format===cr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===hr)ve(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,ie,me,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,R,ie,me,0);else if(y.depthTexture.format===cr)ve(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,ie,me,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,R,ie,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(C){const y=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const he=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),he){const re=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,he.removeEventListener("dispose",re)};he.addEventListener("dispose",re),y.__depthDisposeCallback=re}y.__boundDepthTexture=he}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let he=0;he<6;he++)Nt(y.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],C,0):Nt(y.__webglFramebuffer,C,0);else if(X){y.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[he]),y.__webglDepthbuffer[he]===void 0)y.__webglDepthbuffer[he]=n.createRenderbuffer(),Pn(y.__webglDepthbuffer[he],C,!1);else{const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=y.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Pn(y.__webglDepthbuffer,C,!1);else{const re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(C,y,X){const he=i.get(C);y!==void 0&&Rt(he.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&an(C)}function ln(C){const y=C.texture,X=i.get(C),he=i.get(y);C.addEventListener("dispose",G),D(C);const re=C.textures,pe=C.isWebGLCubeRenderTarget===!0,me=re.length>1;if(me||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=y.version,o.memory.textures++),pe){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let ie=0;ie<y.mipmaps.length;ie++)X.__webglFramebuffer[ee][ie]=n.createFramebuffer()}else X.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<y.mipmaps.length;ee++)X.__webglFramebuffer[ee]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(me)for(let ee=0,ie=re.length;ee<ie;ee++){const R=i.get(re[ee]);R.__webglTexture===void 0&&(R.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ve(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){const ie=re[ee];X.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);const R=s.convert(ie.format,ie.colorSpace),P=s.convert(ie.type),W=A(ie.internalFormat,R,P,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),z=yt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,z,W,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Pn(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),mt(n.TEXTURE_CUBE_MAP,y);for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)Rt(X.__webglFramebuffer[ee][ie],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else Rt(X.__webglFramebuffer[ee],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);b(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ee=0,ie=re.length;ee<ie;ee++){const R=re[ee],P=i.get(R);let W=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(W=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,P.__webglTexture),mt(W,R),Rt(X.__webglFramebuffer,C,R,n.COLOR_ATTACHMENT0+ee,W,0),b(R)&&M(W)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,he.__webglTexture),mt(ee,y),y.mipmaps.length>0)for(let ie=0;ie<y.mipmaps.length;ie++)Rt(X.__webglFramebuffer[ie],C,y,n.COLOR_ATTACHMENT0,ee,ie);else Rt(X.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,ee,0);b(y)?M(ee):y.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&an(C)}function B(C){const y=C.textures;for(let X=0,he=y.length;X<he;X++){const re=y[X];if(b(re)&&re.mipmapsAutoUpdate===!0){const pe=T(C),me=i.get(re).__webglTexture;t.bindTexture(pe,me),M(pe),t.unbindTexture()}}}const Yt=[];function Mt(C){if(C.samples>0){if(ve(C)===!1){const y=C.textures,X=C.width,he=C.height;let re=n.COLOR_BUFFER_BIT;const pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(C),ee=y.length>1;if(ee)for(let R=0;R<y.length;R++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let R=0;R<y.length;R++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[R]);const P=i.get(y[R]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,X,he,0,0,X,he,re,n.NEAREST),l===!0&&(Yt.length=0,Yt.push(n.COLOR_ATTACHMENT0+R),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Yt.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let R=0;R<y.length;R++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,me.__webglColorRenderbuffer[R]);const P=i.get(y[R]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function yt(C){return Math.min(r.maxSamples,C.samples)}function ve(C){const y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function It(C){const y=o.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function ke(C,y){const X=C.colorSpace,he=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==vc&&X!==sr&&(ft.getTransfer(X)===Tt?(he!==Ti||re!==qn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",X)),y}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=se,this.getTextureUnits=fe,this.setTextureUnits=De,this.setTexture2D=Se,this.setTexture2DArray=Re,this.setTexture3D=ze,this.setTextureCube=Me,this.rebindTextures=cn,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ve,this.dispose=Y}function sE(n,e){function t(i,r=sr){let s;const o=ft.getTransfer(r);if(i===qn)return n.UNSIGNED_BYTE;if(i===Wd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===q0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===X0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===G0)return n.BYTE;if(i===V0)return n.SHORT;if(i===Qo)return n.UNSIGNED_SHORT;if(i===Hd)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Ci)return n.HALF_FLOAT;if(i===$0)return n.ALPHA;if(i===Y0)return n.RGB;if(i===Ti)return n.RGBA;if(i===hr)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===K0)return n.RED;if(i===Vd)return n.RED_INTEGER;if(i===zr)return n.RG;if(i===qd)return n.RG_INTEGER;if(i===Xd)return n.RGBA_INTEGER;if(i===Za||i===Qa||i===ja||i===ec)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ec)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===du||i===fu||i===hu||i===pu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===du)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mu||i===gu||i===vu||i===xu||i===_u||i===mc||i===Mu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===mu||i===gu)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===xu)return s.COMPRESSED_R11_EAC;if(i===_u)return s.COMPRESSED_SIGNED_R11_EAC;if(i===mc)return s.COMPRESSED_RG11_EAC;if(i===Mu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yu||i===Su||i===bu||i===wu||i===Eu||i===Tu||i===Au||i===Ru||i===Cu||i===Pu||i===Iu||i===Lu||i===Du||i===Nu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===yu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Su)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Au)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ru)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Iu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Du)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nu)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uu||i===Fu||i===ku)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Uu)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ku)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ou||i===Bu||i===gc||i===zu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ou)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const oE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aE=`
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

}`;class cE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new um(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Hr({vertexShader:oE,fragmentShader:aE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Gc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lE extends Yr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",m=new cE,g={},_=t.getContextAttributes();let b=null,M=null;const T=[],A=[],x=new Be;let S=null,D=null;const L=new Vn;L.viewport=new Gt;const k=new Vn;k.viewport=new Gt;const G=[L,k],Q=new M2;let F=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Se=T[ne];return Se===void 0&&(Se=new fl,T[ne]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ne){let Se=T[ne];return Se===void 0&&(Se=new fl,T[ne]=Se),Se.getGripSpace()},this.getHand=function(ne){let Se=T[ne];return Se===void 0&&(Se=new fl,T[ne]=Se),Se.getHandSpace()};function N(ne){const Se=A.indexOf(ne.inputSource);if(Se===-1)return;const Re=T[Se];Re!==void 0&&(Re.update(ne.inputSource,ne.frame,c||o),Re.dispatchEvent({type:ne.type,data:ne.inputSource}))}function V(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",te);for(let ne=0;ne<T.length;ne++){const Se=A[ne];Se!==null&&(A[ne]=null,T[ne].disconnect(Se))}F=null,Y=null,m.reset();for(const ne in g)delete g[ne];if(e.setRenderTarget(b),h=null,f=null,d=null,r=null,M=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){const ne=D.camera;ne.fov=D.fov,ne.zoom=D.zoom,ne.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",V),r.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,ze=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=_.stencil?cr:hr,ze=_.stencil?Hs:Ri);const Xe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ai(f.textureWidth,f.textureHeight,{format:Ti,type:qn,depthTexture:new Ws(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Ai(h.framebufferWidth,h.framebufferHeight,{format:Ti,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(ne){for(let Se=0;Se<ne.removed.length;Se++){const Re=ne.removed[Se],ze=A.indexOf(Re);ze>=0&&(A[ze]=null,T[ze].disconnect(Re))}for(let Se=0;Se<ne.added.length;Se++){const Re=ne.added[Se];let ze=A.indexOf(Re);if(ze===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=A.length){A.push(Re),ze=Xe;break}else if(A[Xe]===null){A[Xe]=Re,ze=Xe;break}if(ze===-1)break}const Me=T[ze];Me&&Me.connect(Re)}}function J(ne,Se){Se===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Se.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let Se=ne.near,Re=ne.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),Q.near=k.near=L.near=Se,Q.far=k.far=L.far=Re,(F!==Q.near||Y!==Q.far)&&(r.updateRenderState({depthNear:Q.near,depthFar:Q.far}),F=Q.near,Y=Q.far),Q.layers.mask=ne.layers.mask|6,L.layers.mask=Q.layers.mask&-5,k.layers.mask=Q.layers.mask&-3;const ze=ne.parent,Me=Q.cameras;J(Q,ze);for(let Xe=0;Xe<Me.length;Xe++)J(Me[Xe],ze);Q.projectionMatrix.copy(L.projectionMatrix),Q.projectionMatrixInverse.copy(L.projectionMatrixInverse),D===null&&ne.isPerspectiveCamera&&(D={camera:ne,fov:ne.fov,zoom:ne.zoom}),se(ne,Q,ze)};function se(ne,Se,Re){Re===null?ne.matrix.copy(Se.matrixWorld):(ne.matrix.copy(Re.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Se.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Se.projectionMatrix),ne.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=ea*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function(ne){return g[ne]};let fe=null;function De(ne,Se){if(u=Se.getViewerPose(c||o),p=Se,u!==null){const Re=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let ze=!1;Re.length!==Q.cameras.length&&(Q.cameras.length=0,ze=!0);for(let He=0;He<Re.length;He++){const mt=Re[He];let gt=null;if(h!==null)gt=h.getViewport(mt);else{const Ht=d.getViewSubImage(f,mt);gt=Ht.viewport,He===0&&(e.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),e.setRenderTarget(M))}let je=G[He];je===void 0&&(je=new Vn,je.layers.enable(He),je.viewport=new Gt,G[He]=je),je.matrix.fromArray(mt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(mt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(gt.x,gt.y,gt.width,gt.height),He===0&&(Q.matrix.copy(je.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),ze===!0&&Q.cameras.push(je)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const He=d.getDepthInformation(Re[0]);He&&He.isValid&&He.texture&&m.init(He,r.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let He=0;He<Re.length;He++){const mt=Re[He].camera;if(mt){let gt=g[mt];gt||(gt=new um,g[mt]=gt);const je=d.getCameraImage(mt);gt.sourceTexture=je}}}}for(let Re=0;Re<T.length;Re++){const ze=A[Re],Me=T[Re];ze!==null&&Me!==void 0&&Me.update(ze,Se,c||o)}fe&&fe(ne,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),p=null}const Ve=new xm;Ve.setAnimationLoop(De),this.setAnimationLoop=function(ne){fe=ne},this.dispose=function(){}}}const uE=new Lt,Rm=new Ke;Rm.set(-1,0,0,0,1,0,0,0,1);function dE(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,hm(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),b=_.envMap,M=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(uE.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function fE(n,e,t,i){let r={},s={};function o(_,b){const M=b.program;i.uniformBlockBinding(_,M,r[_.id])}function a(_,b){let M=r[_.id];M===void 0&&(p(_),M=l(_),r[_.id]=M,_.addEventListener("dispose",m));const T=b.program;i.updateUBOMapping(_,T);const A=e.render.frame;s[_.id]!==A&&(c(_),s[_.id]=A)}function l(_){const b=n.createBuffer(),M=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){const b=r[_.id],M=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,x=M.length;A<x;A++){const S=M[A];if(Array.isArray(S))for(let D=0,L=S.length;D<L;D++)u(S[D],A,D,T);else u(S,A,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,b,M,T){if(f(_,b,M,T)===!0){const A=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){const L=x[D],k=v(L,!0);d(L,_.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function d(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function f(_,b,M,T){const A=_.value,x=b+"_"+M;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);const S=T[x];let D=!1;for(let L=0;L<A.length;L++)h(A[L],S,L)===!0&&(D=!0);return D}return h(A,T,x)}function h(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{const T=b[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){const b=_.uniforms;let M=0;const T=16;for(let x=0,S=b.length;x<S;x++){const D=Array.isArray(b[x])?b[x]:[b[x]];for(let L=0,k=D.length;L<k;L++){const G=D[L],Q=Array.isArray(G.value)?G.value:[G.value],F=Array.isArray(b[x])||Array.isArray(G.value);let Y=M;for(let V=0,te=Q.length;V<te;V++){const J=Q[V],se=v(J,F),fe=M%T,De=fe%se.boundary,Ve=fe+De;M+=De,Ve!==0&&T-Ve<se.storage&&(M+=T-Ve),V===0&&(Y=M),M+=se.storage}const N=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new N((M-Y)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Y}}const A=M%T;return A>0&&(M+=T-A),_.__size=M,_.__cache={},this}function v(_,b){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const b=_.target;b.removeEventListener("dispose",m),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(const _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:g}}const hE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function pE(){return xi===null&&(xi=new qM(hE,16,16,zr,Ci),xi.name="DFG_LUT",xi.minFilter=kn,xi.magFilter=kn,xi.wrapS=Gi,xi.wrapT=Gi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class Cm{constructor(e={}){const{canvas:t=oM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=qn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const v=h,m=new Set([Xd,qd,Vd]),g=new Set([qn,Ri,Qo,Hs,Wd,Gd]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const x=[],S=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let k=!1,G=null,Q=null,F=null,Y=null;this._outputColorSpace=Ln;let N=0,V=0,te=null,J=-1,se=null;const fe=new Gt,De=new Gt;let Ve=null;const ne=new st(0);let Se=0,Re=t.width,ze=t.height,Me=1,Xe=null,Dt=null;const He=new Gt(0,0,Re,ze),mt=new Gt(0,0,Re,ze);let gt=!1;const je=new ta,Ht=new jd;let Ot=!1,on=!1;const Rt=new Lt,Pn=new U,Nt=new Gt,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let cn=!1;function ln(){return te===null?Me:1}let B=i;function Yt(w,O){return t.getContext(w,O)}let Mt,yt,ve,It,ke,We,C,y,X,he,re,pe,me,ee,ie,R,P,W,z,oe,ce,le,xe;try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zd}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){const O="webgl2";if(B=Yt(O,w),B===null)throw Yt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(w){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",be,!1),bt("WebGLRenderer: "+w.message),w}function Ie(){Mt=new xb(B),Mt.init(),ce=new sE(B,Mt),yt=new ab(B,Mt,e,ce),ve=new iE(B,Mt),yt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),Q=B.createFramebuffer(),F=B.createFramebuffer(),Y=B.createFramebuffer(),It=new yb(B),ke=new Gw,We=new rE(B,Mt,ve,ke,yt,ce,It),C=new vb(L),y=new b2(B),le=new sb(B,y),X=new _b(B,y,It,le),he=new bb(B,X,y,le,It),W=new Sb(B,yt,We),ie=new cb(ke),re=new Ww(L,C,Mt,yt,le,ie),pe=new dE(L,ke),me=new qw,ee=new Zw(Mt),P=new rb(L,C,ve,he,p,l),R=new nE(L,he,yt),xe=new fE(B,It,yt,ve),z=new ob(B,Mt,It),oe=new Mb(B,Mt,It),It.programs=re.programs,L.capabilities=yt,L.extensions=Mt,L.properties=ke,L.renderLists=me,L.shadowMap=R,L.state=ve,L.info=It}v!==qn&&(D=new Eb(v,t.width,t.height,a,r,s));const ue=new lE(L,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=Mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w!==void 0&&(Me=w,this.setSize(Re,ze,!1))},this.getSize=function(w){return w.set(Re,ze)},this.setSize=function(w,O,Z=!0){if(ue.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,ze=O,t.width=Math.floor(w*Me),t.height=Math.floor(O*Me),Z===!0&&(t.style.width=w+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Re*Me,ze*Me).floor()},this.setDrawingBufferSize=function(w,O,Z){Re=w,ze=O,Me=Z,t.width=Math.floor(w*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===qn){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(fe)},this.getViewport=function(w){return w.copy(He)},this.setViewport=function(w,O,Z,q){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,O,Z,q),ve.viewport(fe.copy(He).multiplyScalar(ln()).round())},this.getScissor=function(w){return w.copy(mt)},this.setScissor=function(w,O,Z,q){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,O,Z,q),ve.scissor(De.copy(mt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(w){ve.setScissorTest(gt=w)},this.setOpaqueSort=function(w){Xe=w},this.setTransparentSort=function(w){Dt=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,Z=!0){let q=0;if(w){let $=!1;if(te!==null){const _e=te.texture.format;$=m.has(_e)}if($){const _e=te.texture.type,Ce=g.has(_e),ge=P.getClearColor(),Ee=P.getClearAlpha(),Ne=ge.r,qe=ge.g,nt=ge.b;Ce?(_[0]=Ne,_[1]=qe,_[2]=nt,_[3]=Ee,B.clearBufferuiv(B.COLOR,0,_)):(b[0]=Ne,b[1]=qe,b[2]=nt,b[3]=Ee,B.clearBufferiv(B.COLOR,0,b))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),me.dispose(),ee.dispose(),We.dispose(),ke.dispose(),C.dispose(),he.dispose(),X.dispose(),le.dispose(),xe.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ts),ue.removeEventListener("sessionend",no),mi.stop()};function Fe(w){w.preventDefault(),th("WebGLRenderer: Context Lost."),k=!0}function Ye(){th("WebGLRenderer: Context Restored."),k=!1;const w=It.autoReset,O=R.enabled,Z=R.autoUpdate,q=R.needsUpdate,$=R.type;Ie(),It.autoReset=w,R.enabled=O,R.autoUpdate=Z,R.needsUpdate=q,R.type=$}function be(w){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function St(w){const O=w.target;O.removeEventListener("dispose",St),Wt(O)}function Wt(w){pi(w),ke.remove(w)}function pi(w){const O=ke.get(w).programs;O!==void 0&&(O.forEach(function(Z){re.releaseProgram(Z)}),w.isShaderMaterial&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Z,q,$,_e){O===null&&(O=an);const Ce=$.isMesh&&$.matrixWorld.determinantAffine()<0,ge=ha(w,O,Z,q,$);ve.setMaterial(q,Ce);let Ee=Z.index,Ne=1;if(q.wireframe===!0){if(Ee=X.getWireframeAttribute(Z),Ee===void 0)return;Ne=2}const qe=Z.drawRange,nt=Z.attributes.position;let Pe=qe.start*Ne,it=(qe.start+qe.count)*Ne;_e!==null&&(Pe=Math.max(Pe,_e.start*Ne),it=Math.min(it,(_e.start+_e.count)*Ne)),Ee!==null?(Pe=Math.max(Pe,0),it=Math.min(it,Ee.count)):nt!=null&&(Pe=Math.max(Pe,0),it=Math.min(it,nt.count));const zt=it-Pe;if(zt<0||zt===1/0)return;le.setup($,q,ge,Z,Ee);let Et,ut=z;if(Ee!==null&&(Et=y.get(Ee),ut=oe,ut.setIndex(Et)),$.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*ln()),ut.setMode(B.LINES)):ut.setMode(B.TRIANGLES);else if($.isLine){let Kt=q.linewidth;Kt===void 0&&(Kt=1),ve.setLineWidth(Kt*ln()),$.isLineSegments?ut.setMode(B.LINES):$.isLineLoop?ut.setMode(B.LINE_LOOP):ut.setMode(B.LINE_STRIP)}else $.isPoints?ut.setMode(B.POINTS):$.isSprite&&ut.setMode(B.TRIANGLES);if($.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))ut.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Kt=$._multiDrawStarts,Le=$._multiDrawCounts,xn=$._multiDrawCount,vt=Ee?y.get(Ee).bytesPerElement:1,Jn=ke.get(q).currentProgram.getUniforms();for(let un=0;un<xn;un++)Jn.setValue(B,"_gl_DrawID",un),ut.render(Kt[un]/vt,Le[un])}else if($.isInstancedMesh)ut.renderInstances(Pe,zt,$.count);else if(Z.isInstancedBufferGeometry){const Kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,Kt);ut.renderInstances(Pe,zt,Le)}else ut.render(Pe,zt)};function es(w,O,Z,q){G!==null&&w.isNodeMaterial&&G.setObject(q,w),Ot===!0&&ie.setState(w,Z,!1),w.transparent===!0&&w.side===nn&&w.forceSinglePass===!1?(w.side=Bn,w.needsUpdate=!0,Pi(w,O,q),w.side=fr,w.needsUpdate=!0,Pi(w,O,q),w.side=nn):Pi(w,O,q)}this.compile=function(w,O,Z=null){Z===null&&(Z=w),G!==null&&G.renderStart(w,O,Z),A=ee.get(Z),A.init(O),S.push(A),Z.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),w!==Z&&w.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),on=this.localClippingEnabled,Ot=ie.init(this.clippingPlanes,on),Ot===!0&&ie.setGlobalState(this.clippingPlanes,O),G!==null&&R.render(A.state.shadowsArray,Z,O);const q=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const _e=$.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){const ge=_e[Ce];es(ge,Z,O,$),q.add(ge)}else es(_e,Z,O,$),q.add(_e)}),A=S.pop(),G!==null&&G.renderEnd(),q},this.compileAsync=function(w,O,Z=null){const q=this.compile(w,O,Z);return new Promise($=>{function _e(){if(q.forEach(function(Ce){const Ee=ke.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&q.delete(Ce)}),q.size===0){$(w);return}setTimeout(_e,10)}Mt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Mr=null;function Jc(w){Mr&&Mr(w)}function ts(){mi.stop()}function no(){mi.start()}const mi=new xm;mi.setAnimationLoop(Jc),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(w){Mr=w,ue.setAnimationLoop(w),w===null?mi.stop():mi.start()},ue.addEventListener("sessionstart",ts),ue.addEventListener("sessionend",no),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;G!==null&&G.renderStart(w,O);const Z=ue.enabled===!0&&ue.isPresenting===!0,q=D!==null&&(te===null||Z)&&D.begin(L,te);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,O,te),A=ee.get(w,S.length),A.init(O),A.state.textureUnits=We.getTextureUnits(),S.push(A),Rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ht.setFromArrayCamera(O):je.setFromProjectionMatrix(Rt,di,O.reversedDepth),on=this.localClippingEnabled,Ot=ie.init(this.clippingPlanes,on),T=me.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Ce=L.xr.getDepthSensingMesh();Ce!==null&&yr(Ce,O,-1/0,L.sortObjects)}yr(w,O,0,L.sortObjects),T.finish(),G!==null&&G.updateLights(A.state.lightsArray),L.sortObjects===!0&&T.sort(Xe,Dt),cn=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,cn&&P.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&ie.beginShadows();const $=A.state.shadowsArray;if(R.render($,w,O),Ot===!0&&ie.endShadows(),(q&&D.hasRenderPass())===!1){const Ce=T.opaque,ge=T.transmissive;if(A.setupLights(),O.isArrayCamera){const Ee=O.cameras;if(ge.length>0)for(let Ne=0,qe=Ee.length;Ne<qe;Ne++){const nt=Ee[Ne];ro(Ce,ge,w,nt)}cn&&P.render(w);for(let Ne=0,qe=Ee.length;Ne<qe;Ne++){const nt=Ee[Ne];io(T,w,nt,nt.viewport)}}else ge.length>0&&ro(Ce,ge,w,O),cn&&P.render(w),io(T,w,O)}te!==null&&V===0&&(We.updateMultisampleRenderTarget(te),We.updateRenderTargetMipmap(te)),q&&D.end(L),w.isScene===!0&&w.onAfterRender(L,w,O),le.resetDefaultState(),J=-1,se=null,S.pop(),S.length>0?(A=S[S.length-1],We.setTextureUnits(A.state.textureUnits),Ot===!0&&ie.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,G!==null&&G.renderEnd()};function yr(w,O,Z,q){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){const Ce=O.isArrayCamera?Ht:je;if(!w.frustumCulled||w.intersectsFrustum(Ce)){q&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);const ge=he.update(w),Ee=w.material;Ee.visible&&T.push(w,ge,Ee,Z,Nt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){const Ce=O.isArrayCamera?Ht:je;if(!w.frustumCulled||w.intersectsFrustum(Ce)){const ge=he.update(w),Ee=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Nt.copy(ge.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ee)){const Ne=ge.groups;for(let qe=0,nt=Ne.length;qe<nt;qe++){const Pe=Ne[qe],it=Ee[Pe.materialIndex];it&&it.visible&&T.push(w,ge,it,Z,Nt.z,Pe,O)}}else Ee.visible&&T.push(w,ge,Ee,Z,Nt.z,null,O)}}}const _e=w.children;for(let Ce=0,ge=_e.length;Ce<ge;Ce++)yr(_e[Ce],O,Z,q)}function io(w,O,Z,q){const{opaque:$,transmissive:_e,transparent:Ce}=w;A.setupLightsView(Z),Ot===!0&&ie.setGlobalState(L.clippingPlanes,Z),q&&ve.viewport(fe.copy(q)),$.length>0&&Sr($,O,Z),_e.length>0&&Sr(_e,O,Z),Ce.length>0&&Sr(Ce,O,Z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ro(w,O,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){const Pe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Ai(1,1,{generateMipmaps:!0,type:Pe?Ci:qn,minFilter:ar,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const _e=A.state.transmissionRenderTarget[q.id],Ce=q.viewport||fe;_e.setSize(Ce.z*L.transmissionResolutionScale,Ce.w*L.transmissionResolutionScale);const ge=L.getRenderTarget(),Ee=L.getActiveCubeFace(),Ne=L.getActiveMipmapLevel();L.setRenderTarget(_e),L.getClearColor(ne),Se=L.getClearAlpha(),Se<1&&L.setClearColor(16777215,.5),L.clear(),cn&&P.render(Z);const qe=L.toneMapping;L.toneMapping=Vi;const nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),Ot===!0&&ie.setGlobalState(L.clippingPlanes,q),Sr(w,Z,q),We.updateMultisampleRenderTarget(_e),We.updateRenderTargetMipmap(_e),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let it=0,zt=O.length;it<zt;it++){const Et=O[it],{object:ut,geometry:Kt,material:Le,group:xn}=Et;if(Le.side===nn&&ut.layers.test(q.layers)){const vt=Le.side;Le.side=Bn,Le.needsUpdate=!0,so(ut,Z,q,Kt,Le,xn),Le.side=vt,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(We.updateMultisampleRenderTarget(_e),We.updateRenderTargetMipmap(_e))}L.setRenderTarget(ge,Ee,Ne),L.setClearColor(ne,Se),nt!==void 0&&(q.viewport=nt),L.toneMapping=qe}function Sr(w,O,Z){const q=O.isScene===!0?O.overrideMaterial:null;for(let $=0,_e=w.length;$<_e;$++){const Ce=w[$],{object:ge,geometry:Ee,group:Ne}=Ce;let qe=Ce.material;qe.allowOverride===!0&&q!==null&&(qe=q),ge.layers.test(Z.layers)&&so(ge,O,Z,Ee,qe,Ne)}}function so(w,O,Z,q,$,_e){G!==null&&$.isNodeMaterial&&G.setObject(w,$),w.onBeforeRender(L,O,Z,q,$,_e),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(L,O,Z,q,w,_e),$.transparent===!0&&$.side===nn&&$.forceSinglePass===!1?($.side=Bn,$.needsUpdate=!0,L.renderBufferDirect(Z,O,q,$,w,_e),$.side=fr,$.needsUpdate=!0,L.renderBufferDirect(Z,O,q,$,w,_e),$.side=nn):L.renderBufferDirect(Z,O,q,$,w,_e),w.onAfterRender(L,O,Z,q,$,_e)}function oo(w){let O=0;for(const Z of w)Z.texture!==null&&O++;return O}function Pi(w,O,Z){O.isScene!==!0&&(O=an);const q=ke.get(w),$=A.state.lights,_e=A.state.shadowsArray,Ce=$.state.version,ge=re.getParameters(w,$.state,_e,O,Z,A.state.lightProbeGridArray),Ee=re.getProgramCacheKey(ge);let Ne=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=C.get(w.envMap||q.environment,qe),q.envMapRotation=q.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",St),Ne=new Map,q.programs=Ne,q.programVariants=new Map);let nt=Ne.get(Ee);if(nt!==void 0){if(q.currentProgram===nt&&q.lightsStateVersion===Ce)return ao(w,ge),nt}else ge.uniforms=re.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,Z,ge),w.onBeforeCompile(ge,L),nt=re.acquireProgram(ge,Ee),Ne.set(Ee,nt),q.uniforms=ge.uniforms;const Pe=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=ie.uniform),ao(w,ge),q.needsLights=co(w),q.lightsStateVersion=Ce,q.needsLights&&(Pe.ambientLightColor.value=$.state.ambient,Pe.lightProbe.value=$.state.probe,Pe.sunLights.value=$.state.sun,Pe.sunLightShadows.value=$.state.sunShadow,Pe.directionalLights.value=$.state.directional,Pe.directionalLightShadows.value=$.state.directionalShadow,Pe.spotLights.value=$.state.spot,Pe.spotLightShadows.value=$.state.spotShadow,Pe.rectAreaLights.value=$.state.rectArea,Pe.ltc_1.value=$.state.rectAreaLTC1,Pe.ltc_2.value=$.state.rectAreaLTC2,Pe.pointLights.value=$.state.point,Pe.pointLightShadows.value=$.state.pointShadow,Pe.hemisphereLights.value=$.state.hemi,Pe.sunShadowMatrix.value=$.state.sunShadowMatrix,Pe.sunShadowCascade.value=$.state.sunShadowCascade,Pe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Pe.spotLightMatrix.value=$.state.spotLightMatrix,Pe.spotLightMap.value=$.state.spotLightMap,Pe.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=oo(A.state.lightProbeGridArray),q.currentProgram=nt,q.uniformsList=null,nt}function ns(w,O,Z,q,$){const _e=ke.get(w),Ce=_e.currentProgram.id+","+q+","+$;let ge=_e.programVariants.get(Ce);return ge===void 0?(ge=Pi(w,O,Z),_e.programVariants.set(Ce,ge)):(_e.currentProgram=ge,_e.uniformsList=null,_e.outputColorSpace=q,_e.toneMapping=$),ge}function is(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=nc.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ao(w,O){const Z=ke.get(w);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function ha(w,O,Z,q,$){O.isScene!==!0&&(O=an),We.resetTextureUnits();const _e=O.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,ge=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ft.workingColorSpace,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ne=C.get(q.envMap||Ce,Ee),qe=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,nt=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!Z.morphAttributes.position,it=!!Z.morphAttributes.normal,zt=!!Z.morphAttributes.color;let Et=Vi;q.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Et=L.toneMapping);const ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Kt=ut!==void 0?ut.length:0,Le=ke.get(q),xn=A.state.lights;if(Ot===!0&&(on===!0||w!==se)){const Ct=w===se&&q.id===J;ie.setState(q,w,Ct)}let vt=!1,Jn=!1;q.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==xn.state.version||$.isBatchedMesh&&Le.batching===!1||!$.isBatchedMesh&&Le.batching===!0||$.isBatchedMesh&&Le.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Le.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Le.instancing===!1||!$.isInstancedMesh&&Le.instancing===!0||$.isSkinnedMesh&&Le.skinning===!1||!$.isSkinnedMesh&&Le.skinning===!0||$.isInstancedMesh&&Le.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Le.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Le.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Le.instancingMorph===!1&&$.morphTexture!==null||Le.envMap!==Ne||q.fog===!0&&Le.fog!==_e||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ie.numPlanes||Le.numIntersection!==ie.numIntersection)||Le.vertexAlphas!==qe||Le.vertexTangents!==nt||Le.morphTargets!==Pe||Le.morphNormals!==it||Le.morphColors!==zt||Le.morphTargetsCount!==Kt||Le.numLightProbeGrids!==oo(A.state.lightProbeGridArray)?vt=!0:(Le.outputColorSpace!==ge||Le.toneMapping!==Et)&&(Jn=!0):(vt=!0,Le.__version=q.version);let un=Le.currentProgram;(vt===!0||Jn===!0)&&(un=Jn===!0?ns(q,O,$,ge,Et):Pi(q,O,$),G&&q.isNodeMaterial&&G.onUpdateProgram(q,un,Le));let Ji=!1,Zn=!1,gi=!1;const dt=un.getUniforms(),Jt=Le.uniforms;if(ve.useProgram(un.program)&&(Ji=!0,Zn=!0,gi=!0),q.id!==J&&(J=q.id,Zn=!0),Ji||se!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(B,"projectionMatrix",w.projectionMatrix),dt.setValue(B,"viewMatrix",w.matrixWorldInverse);const ye=dt.map.cameraPosition;ye!==void 0&&ye.setValue(B,Pn.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&dt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&dt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),se!==w&&(se=w,Zn=!0,gi=!0)}if(Le.needsLights&&(xn.state.sunShadowMap.length>0&&dt.setValue(B,"sunShadowMap",xn.state.sunShadowMap,We),xn.state.directionalShadowMap.length>0&&dt.setValue(B,"directionalShadowMap",xn.state.directionalShadowMap,We),xn.state.spotShadowMap.length>0&&dt.setValue(B,"spotShadowMap",xn.state.spotShadowMap,We),xn.state.pointShadowMap.length>0&&dt.setValue(B,"pointShadowMap",xn.state.pointShadowMap,We)),$.isSkinnedMesh){dt.setOptional(B,$,"bindMatrix"),dt.setOptional(B,$,"bindMatrixInverse");const Ct=$.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),dt.setValue(B,"boneTexture",Ct.boneTexture,We))}$.isBatchedMesh&&(dt.setOptional(B,$,"batchingTexture"),dt.setValue(B,"batchingTexture",$._matricesTexture,We),dt.setOptional(B,$,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",$._indirectTexture,We),dt.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&dt.setValue(B,"batchingColorTexture",$._colorsTexture,We));const Nn=Z.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&W.update($,Z,un),(Zn||Le.receiveShadow!==$.receiveShadow)&&(Le.receiveShadow=$.receiveShadow,dt.setValue(B,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Jt.envMapIntensity.value=O.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=pE()),Zn){if(dt.setValue(B,"toneMappingExposure",L.toneMappingExposure),Le.needsLights&&pa(Jt,gi),_e&&q.fog===!0&&pe.refreshFogUniforms(Jt,_e),pe.refreshMaterialUniforms(Jt,q,Me,ze,A.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){const Ct=M;let ye=0;for(const _t of A.state.lightProbeGridArray)_t.texture!==null&&(Ct.textures[ye]=_t.texture,Ct.min[ye]=_t.boundingBox.min,Ct.max[ye]=_t.boundingBox.max,Ct.resolution[ye]=_t.resolution,ye++);for(const _t in Ct)Ct[_t].length=ye;Jt.probesSH.value=Ct.textures,Jt.probesMin.value=Ct.min,Jt.probesMax.value=Ct.max,Jt.probesResolution.value=Ct.resolution}nc.upload(B,is(Le),Jt,We)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(nc.upload(B,is(Le),Jt,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&dt.setValue(B,"center",$.center),dt.setValue(B,"modelViewMatrix",$.modelViewMatrix),dt.setValue(B,"normalMatrix",$.normalMatrix),dt.setValue(B,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){const Ct=q.uniformsGroups;for(let ye=0,_t=Ct.length;ye<_t;ye++){const Zt=Ct[ye];xe.update(Zt,un),xe.bind(Zt,un)}}return un}function pa(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function co(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(w,O,Z){const q=ke.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ke.get(w.texture).__webglTexture=O,ke.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){const Z=ke.get(w);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Z=0){te=w,N=O,V=Z;let q=null,$=!1,_e=!1;if(w){const ge=ke.get(w);if(ge.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(B.FRAMEBUFFER,ge.__webglFramebuffer),fe.copy(w.viewport),De.copy(w.scissor),Ve=w.scissorTest,ve.viewport(fe),ve.scissor(De),ve.setScissorTest(Ve),J=-1;return}else if(ge.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(ge.__hasExternalTextures)We.rebindTextures(w,ke.get(w.texture).__webglTexture,ke.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const qe=w.depthTexture;if(ge.__boundDepthTexture!==qe){if(qe!==null&&ke.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}const Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);const Ne=ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?q=Ne[O][Z]:q=Ne[O],$=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?q=ke.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?q=Ne[Z]:q=Ne,fe.copy(w.viewport),De.copy(w.scissor),Ve=w.scissorTest}else fe.copy(He).multiplyScalar(Me).floor(),De.copy(mt).multiplyScalar(Me).floor(),Ve=gt;if(Z!==0&&(q=Q),ve.bindFramebuffer(B.FRAMEBUFFER,q)&&ve.drawBuffers(w,q),ve.viewport(fe),ve.scissor(De),ve.setScissorTest(Ve),$){const ge=ke.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,Z)}else if(_e){const ge=O;for(let Ee=0;Ee<w.textures.length;Ee++){const Ne=ke.get(w.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,Z,ge)}}else if(w!==null&&Z!==0){const ge=ke.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,Z)}J=-1};function lo(w){const O=ke.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=yt.textureFormatReadable(w.format),O.__typeReadable=yt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,Z,q,$,_e,Ce,ge=0){if(!(w&&w.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ve.bindFramebuffer(B.FRAMEBUFFER,Ee);try{const Ne=w.textures[ge],qe=Ne.format,nt=Ne.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);const Pe=lo(Ne);if(Pe.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-q&&Z>=0&&Z<=w.height-$&&B.readPixels(O,Z,q,$,ce.convert(qe),ce.convert(nt),_e)}finally{const Ne=te!==null?ke.get(te).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,O,Z,q,$,_e,Ce,ge=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(O>=0&&O<=w.width-q&&Z>=0&&Z<=w.height-$){ve.bindFramebuffer(B.FRAMEBUFFER,Ee);const Ne=w.textures[ge],qe=Ne.format,nt=Ne.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);const Pe=lo(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.bufferData(B.PIXEL_PACK_BUFFER,_e.byteLength,B.STREAM_READ),B.readPixels(O,Z,q,$,ce.convert(qe),ce.convert(nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const zt=te!==null?ke.get(te).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,zt);const Et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await aM(B,Et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_e),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(it),B.deleteSync(Et),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,Z=0){const q=Math.pow(2,-Z),$=Math.floor(w.image.width*q),_e=Math.floor(w.image.height*q),Ce=O!==null?O.x:0,ge=O!==null?O.y:0;We.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ce,ge,$,_e),ve.unbindTexture()},this.copyTextureToTexture=function(w,O,Z=null,q=null,$=0,_e=0){let Ce,ge,Ee,Ne,qe,nt,Pe,it,zt;const Et=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(Z!==null)Ce=Z.max.x-Z.min.x,ge=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,qe=Z.min.y,nt=Z.isBox3?Z.min.z:0;else{const dt=Math.pow(2,-$);Ce=Math.floor(Et.width*dt),ge=Math.floor(Et.height*dt),w.isDataArrayTexture?Ee=Et.depth:w.isData3DTexture?Ee=Math.floor(Et.depth*dt):Ee=1,Ne=0,qe=0,nt=0}q!==null?(Pe=q.x,it=q.y,zt=q.z):(Pe=0,it=0,zt=0);const ut=ce.convert(O.format),Kt=ce.convert(O.type);let Le;O.isData3DTexture?(We.setTexture3D(O,0),Le=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),Le=B.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),Le=B.TEXTURE_2D),ve.activeTexture(B.TEXTURE0),ve.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const xn=ve.getParameter(B.UNPACK_ROW_LENGTH),vt=ve.getParameter(B.UNPACK_IMAGE_HEIGHT),Jn=ve.getParameter(B.UNPACK_SKIP_PIXELS),un=ve.getParameter(B.UNPACK_SKIP_ROWS),Ji=ve.getParameter(B.UNPACK_SKIP_IMAGES);ve.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,Ne),ve.pixelStorei(B.UNPACK_SKIP_ROWS,qe),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,nt);const Zn=w.isDataArrayTexture||w.isData3DTexture,gi=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const dt=ke.get(w),Jt=ke.get(O),Nn=ke.get(dt.__renderTarget),Ct=ke.get(Jt.__renderTarget);ve.bindFramebuffer(B.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let ye=0;ye<Ee;ye++)Zn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(w).__webglTexture,$,nt+ye),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(O).__webglTexture,_e,zt+ye)),B.blitFramebuffer(Ne,qe,Ne+Ce,qe+ge,Pe,it,Pe+Ce,it+ge,B.DEPTH_BUFFER_BIT,B.NEAREST);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||ke.has(w)){const dt=ke.get(w),Jt=ke.get(O);ve.bindFramebuffer(B.READ_FRAMEBUFFER,F),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,Y);for(let Nn=0;Nn<Ee;Nn++)Zn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,$,nt+Nn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,$),gi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.__webglTexture,_e,zt+Nn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Jt.__webglTexture,_e),$!==0?B.blitFramebuffer(Ne,qe,Ne+Ce,qe+ge,Pe,it,Pe+Ce,it+ge,B.COLOR_BUFFER_BIT,B.NEAREST):gi?B.copyTexSubImage3D(Le,_e,Pe,it,zt+Nn,Ne,qe,Ce,ge):B.copyTexSubImage2D(Le,_e,Pe,it,Ne,qe,Ce,ge);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else gi?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Le,_e,Pe,it,zt,Ce,ge,Ee,ut,Kt,Et.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,_e,Pe,it,zt,Ce,ge,Ee,ut,Et.data):B.texSubImage3D(Le,_e,Pe,it,zt,Ce,ge,Ee,ut,Kt,Et):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_e,Pe,it,Ce,ge,ut,Kt,Et.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_e,Pe,it,Et.width,Et.height,ut,Et.data):B.texSubImage2D(B.TEXTURE_2D,_e,Pe,it,Ce,ge,ut,Kt,Et);ve.pixelStorei(B.UNPACK_ROW_LENGTH,xn),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,Jn),ve.pixelStorei(B.UNPACK_SKIP_ROWS,un),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,Ji),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),ve.unbindTexture()},this.initRenderTarget=function(w){ke.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){N=0,V=0,te=null,ve.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const wt=At,tp=new Map,np=new Map;function hi(n,e){let t=tp.get(n);return t||(t=e(),tp.set(n,t)),t}function ae(n,e,t){return hi(`box:${n}:${e}:${t}`,()=>new Zr(n,e,t))}function Ae(n,e,t,i=8){return hi(`cyl:${n}:${e}:${t}:${i}`,()=>new Qr(n,e,t,i))}function ei(n,e){return hi(`hex:${n}:${e}`,()=>new Qr(n,n*1.04,e,6,1))}function Vt(n,e=10,t=8){return hi(`sph:${n}:${e}:${t}`,()=>new ra(n,e,t))}function fi(n,e,t=7){return hi(`cone:${n}:${e}:${t}`,()=>new na(n,e,t))}function Qe(n,e,t=8,i=16){return hi(`tor:${n}:${e}:${t}:${i}`,()=>new Vc(n,e,t,i))}function Ut(n){return hi(`oct:${n}`,()=>new Wc(n,0))}function gr(n){return hi(`ico:${n}`,()=>new sf(n,0))}function vr(n){return hi(`tet:${n}`,()=>new of(n,0))}function tn(n){return hi(`dod:${n}`,()=>new nf(n,0))}function H(n,e={}){const t=e.opacity,i=t!==void 0&&t<1,r=new $n({color:n,metalness:e.metal??.42,roughness:e.rough??.4,emissive:e.emissive??0,emissiveIntensity:e.eInt??(e.emissive?.55:0),transparent:i,opacity:t??1,side:e.side??fr,depthWrite:i?(t??1)>.55:!0});return r.userData.baseColor=n,r.userData.baseEmissive=e.emissive??0,r.userData.baseEmissiveIntensity=r.emissiveIntensity,r.userData.baseOpacity=t??1,r}function E(n,e,t=0,i=0,r=0,s=!0){const o=new ht(n,e);return o.position.set(t,i,r),o.castShadow=s,o.receiveShadow=s,o}function wn(n,e){return n.add(e),e}function Hn(n,e){const t=new $t;t.name="anchor",t.position.set(0,e,0),n.add(t)}function kt(n,e,t){n.name="spin",n.userData.spinAxis=e,n.userData.spinSpeed=t}const Pm=new Kr().setFromAxisAngle(new U(1,0,0),Math.PI/2),mE=new U(0,1,0);function Yn(n,e,t){n.name=e,n.userData.flatRing=!0,n.userData.spinAxis="y",n.userData.spinSpeed=t,n.quaternion.copy(Pm)}function Ar(n,e,t,i,r,s,o,a){const l=i-n,c=r-e,u=s-t,d=Math.max(.001,Math.hypot(l,c,u)),f=E(ae(o,d,o),a,(n+i)/2,(e+r)/2,(t+s)/2);return f.quaternion.setFromUnitVectors(new U(0,1,0),new U(l/d,c/d,u/d)),f}function Nl(n,e,t){const i=Math.PI/180*(60*n-30);return new U(e*Math.cos(i),t,e*Math.sin(i))}function bc(n,e,t,i,r){const s=new U().subVectors(i,t),o=new U().subVectors(r,t),a=new U().crossVectors(s,o).normalize();n.push(t.x,t.y,t.z,i.x,i.y,i.z,r.x,r.y,r.z),e.push(a.x,a.y,a.z,a.x,a.y,a.z,a.x,a.y,a.z)}function ip(n,e,t,i,r,s){bc(n,e,t,i,r),bc(n,e,t,r,s)}function gE(){const n=[],e=[],s=.33999999999999997,o=.5,a=1-.16,l=[],c=[],u=[];for(let p=0;p<6;p++)l.push(Nl(p,1,-.5)),c.push(Nl(p,1,s)),u.push(Nl(p,a,o));const d=new U(0,-.5,0),f=new U(0,o,0);for(let p=0;p<6;p++){const v=(p+1)%6;bc(n,e,d,l[v],l[p]),ip(n,e,l[p],l[v],c[v],c[p]),ip(n,e,c[p],c[v],u[v],u[p]),bc(n,e,f,u[p],u[v])}const h=new vn;return h.setAttribute("position",new pt(n,3)),h.setAttribute("normal",new pt(e,3)),h.computeBoundingSphere(),h}function vE(){return hi("hexPrismUnit",gE)}const rp=new Map;function qu(n,e,t){const i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)}function sp(n,e){const t=document.createElement("canvas");t.width=64,t.height=64;const i=t.getContext("2d",{willReadFrequently:!0});if(!i)return t;const r=n==="stream"?e?"#6a6a6a":"#2f86a8":n==="desert"?e?"#c8b48a":"#d7a24c":n==="highland"?e?"#8a8070":"#b08458":n==="ridge"?e?"#9a9084":"#7a7066":n==="hq"?e?"#6a7388":"#2c4268":e?"#7d8a62":"#3f8f58";i.fillStyle=r,i.fillRect(0,0,64,64);for(let s=0;s<64;s++)for(let o=0;o<64;o++){const a=qu(o,s,n.length+(e?9:3)),l=n==="highland"||n==="ridge"?Math.sin(s*.55+a*2)*18:0,c=Math.floor((a-.5)*(e?70:46)+l),u=i.getImageData(o,s,1,1);u.data[0]=Math.max(0,Math.min(255,(u.data[0]??0)+c)),u.data[1]=Math.max(0,Math.min(255,(u.data[1]??0)+c)),u.data[2]=Math.max(0,Math.min(255,(u.data[2]??0)+Math.floor(c*.7))),i.putImageData(u,o,s)}if(!e&&(n==="plains"||n==="highland")){i.fillStyle="rgba(20, 48, 24, 0.18)";for(let s=0;s<18;s++)i.fillRect(s*17%64,s*29%64,2,3)}if(!e&&n==="desert"){i.strokeStyle="rgba(255, 236, 190, 0.28)";for(let s=0;s<5;s++)i.beginPath(),i.moveTo(0,8+s*12),i.bezierCurveTo(20,4+s*12,40,14+s*12,64,8+s*12),i.stroke()}return t}function Xu(n){const e=rp.get(n);if(e)return e;const t=new Sh(sp(n,!1)),i=new Sh(sp(n,!0));for(const s of[t,i])s.wrapS=Zo,s.wrapT=Zo,s.repeat.set(2.4,2.4),s.needsUpdate=!0;t.colorSpace=Ln;const r={map:t,rough:i};return rp.set(n,r),r}function xE(n){const e=np.get(n);if(e)return e;let t;switch(n){case"stream":t=H(3820114,{metal:.16,rough:.62,emissive:1192e3,eInt:.12});break;case"desert":t=H(13935178,{metal:.08,rough:.72,emissive:8014352,eInt:.1});break;case"highland":t=H(9070664,{metal:.08,rough:.78,emissive:3811352,eInt:.08});break;case"ridge":t=H(5130306,{metal:.12,rough:.9,emissive:2761240,eInt:.06});break;case"hq":t=H(2768226,{metal:.42,rough:.34,emissive:1192010,eInt:.22});break;default:t=H(3109704,{metal:.04,rough:.82});break}const i=Xu(n);return t.map=i.map,t.roughnessMap=i.rough,t.color.setHex(16777215),np.set(n,t),t}function _E(n,e,t){const i=xE(n).clone(),r=qu(e,t,4);return i.color.setHex(16777215),i.color.offsetHSL((r-.5)*.03,(r-.5)*.08,(qu(e,t,8)-.5)*.1),i.map=Xu(n).map,i.roughnessMap=Xu(n).rough,i}function Ki(n,e,t){return E(ei(n,e),H(t,{metal:.55,rough:.38}),0,e/2,0)}const nr=wt*.94;function ME(n,e){const t=new Oe;t.name="plinth";const i=H(6056832,{metal:.58,rough:.38}),r=H(9347256,{metal:.7,rough:.28}),s=H(2371652,{metal:.5,rough:.42}),o=H(n,{emissive:n,eInt:.9,metal:.22,rough:.2}),a=H(16096779,{emissive:14251782,eInt:.45,metal:.18,rough:.42}),l=H(12042958,{metal:.84,rough:.24}),c=E(ei(nr,1.25),i,0,.62,0);c.rotation.y=-Math.PI/6,t.add(c);const u=E(ei(nr*.78,.42),r,0,1.38,0);u.rotation.y=-Math.PI/6,t.add(u);const d=E(ei(nr*.42,.28),s,0,1.62,0);d.rotation.y=-Math.PI/6,t.add(d);for(let f=0;f<6;f++){const h=Math.PI/3*f-Math.PI/6,p=h+Math.PI/6,v=Math.cos(h)*nr*.9,m=Math.sin(h)*nr*.9,g=3.4+e*.55;t.add(E(ae(2.35,g,2.35),r,v,1.2+g/2,m)),t.add(E(ae(1.35,.42,1.35),o,v,1.2+g+.15,m,!1)),t.add(E(Ae(.32,.32,.22,6),l,v*.72,1.72,m*.72,!1));const _=nr*Math.cos(Math.PI/6),b=Math.cos(p)*_*.98,M=Math.sin(p)*_*.98,T=E(ae(nr*.62,.28,.62),o,b,1.22,M,!1);T.rotation.y=-p,t.add(T);const A=E(ae(2.8,.14,.85),a,b*.78,1.48,M*.78,!1);A.rotation.y=-p+.55,t.add(A);const x=E(ae(nr*.5,.35,.45),r,b*.55,1.7,M*.55);x.rotation.y=-p,t.add(x)}return t}function yE(n){n.updateWorldMatrix(!0,!0);const e=new Jr().setFromObject(n);return e.isEmpty()?wt*.4:Math.max(Math.abs(e.min.x),Math.abs(e.max.x),Math.abs(e.min.z),Math.abs(e.max.z),4)}function SE(n,e,t,i){const r=new Oe;r.userData.kind=n.userData.kind,r.userData.tier=n.userData.tier??t,r.userData.branch=n.userData.branch,r.userData.hqTier=n.userData.hqTier;const s=yE(n),o=wt*.86,l=Math.min(i==="windTurbine"?1.22:i==="pylon"?1.62:i==="hq"?1.12:i==="solarArray"?1.28:1.55,Math.max(1,o/s));return n.scale.multiplyScalar(l),n.position.y=1.45,r.add(ME(e,t)),r.add(n),r}const bE={hq:5104895,waterMill:7001343,windTurbine:12056008,solarArray:16765562,fusion:16742973,pylon:8057087,capacitor:5104895,extractor:16756810,pulse:4122879,tesla:13808895,railgun:16769162,mortar:16486972,cryo:8246268,prism:15772668},wE=[5104895,16756768,16722565,16317180];function EE(n=0){const e=Math.max(0,Math.min(3,Math.floor(n))),t=wE[e]??5104895,i=new Oe;i.userData.kind="hq",i.userData.hqTier=e;const r=H(2899548,{metal:.68,rough:.3}),s=H(4019320,{metal:.62,rough:.28}),o=H(1713206,{metal:.5,rough:.42}),a=H(9085112,{metal:.75,rough:.25}),l=H(t,{emissive:t,eInt:.85+e*.18,metal:.22,rough:.2});i.add(Ki(wt*.78,2.4,1845308)),i.add(E(ei(wt*.62,5.2),r,0,5,0)),i.add(E(ei(wt*.48,4.4),s,0,9.6,0)),i.add(E(ei(wt*.32,3.6+e*.6),r,0,13.6+e*.4,0)),i.add(E(Ae(3.4,4.2,2.2,8),o,0,16.4+e*.5,0));for(let p=0;p<6;p++){const v=Math.PI/3*p+Math.PI/6,m=Math.cos(v)*wt*.58,g=Math.sin(v)*wt*.58;i.add(E(ae(3.2,7.4+e*1.1,3.2),s,m,5.6+e*.4,g)),i.add(E(ae(2.2,1.4,2.2),a,m,9.6+e*.8,g)),i.add(E(ae(.5,1.6+e*.4,1.8),l,m*1.08,6.4,g*1.08,!1))}if(e>=1)for(let p=0;p<6;p++){const v=Math.PI/3*p,m=Math.cos(v)*wt*.42,g=Math.sin(v)*wt*.42;i.add(E(Ae(.38,.5,8.4,6),a,m,14.8,g)),i.add(E(ae(.42,5.2,.42),l,m*1.12,12.4,g*1.12,!1))}if(e>=2)for(let p=0;p<4;p++){const v=Math.PI/2*p+Math.PI/4,m=Math.cos(v)*wt*.7,g=Math.sin(v)*wt*.7;i.add(E(Ae(1.15,1.45,16.5,7),s,m,10.4,g)),i.add(E(Ut(1.15),l,m,19.2,g,!1)),i.add(E(ae(.38,9.4,.38),l,m*.72,12.8,g*.72,!1))}if(e>=3){i.add(E(Ae(1.6,2.1,18.5,8),r,-wt*.28,12.2,wt*.22)),i.add(E(Ae(1.6,2.1,18.5,8),r,wt*.28,12.2,-wt*.22));const p=E(Qe(7.4,.28,8,20),H(16317180,{emissive:8057087,eInt:1.35,metal:.2}),0,22.4,0,!1);p.rotation.x=Math.PI/2,kt(p,"y",.85),i.add(p)}const c=E(gr(3.6+e*.35),H(10155775,{metal:.15,rough:.12,emissive:t,eInt:1.35+e*.12}),0,18.6+e*.8,0,!1);c.name="core",i.add(c);const u=E(Qe(4.6+e*.3,.28,6,14),H(t,{emissive:t,eInt:.8,metal:.3}),0,18.6+e*.8,0,!1);u.rotation.x=Math.PI/2,i.add(u);const d=E(Qe(wt*.5,.38,8,20),H(t,{metal:.35,rough:.22,emissive:t,eInt:.95}),0,12.2,0,!1);Yn(d,"ring0",.9);const f=E(Qe(wt*.34,.3,8,18),H(e>=2?t:16765562,{metal:.4,rough:.22,emissive:e>=2?t:16756768,eInt:.85}),0,16.8+e*.4,0,!1);Yn(f,"ring1",-1.35),i.add(d,f);const h=E(Qe(wt*.78,.72,8,28),H(t,{metal:.18,rough:.16,emissive:t,eInt:1.15,opacity:.72}),0,3.35,0,!1);return Yn(h,"chargeRing",.55),i.add(h),i.add(E(Ae(.45,.7,6.5+e*1.4,6),a,0,22.4+e*1.1,0)),i.add(E(Ut(1.1+e*.12),l,0,26+e*1.6,0,!1)),Hn(i,26.4+e*1.8),i}function TE(n,e,t){const i=n.getObjectByName("chargeRing");if(!i)return;const r=Math.max(0,Math.min(1,e)),s=.72+Math.sin(t*(2.1+r*4.4))*(.16+r*.38);i.scale.setScalar(.9+r*.16);const o=i;o.isMesh&&o.material instanceof $n&&(o.material.transparent=!0,o.material.opacity=.55+r*.4,o.material.emissiveIntensity=(.95+r*2.1)*s)}function AE(n){const e=new Oe;e.userData.kind="waterMill";const t=H(4873320,{metal:.28,rough:.62}),i=H(6968128,{metal:.12,rough:.7}),r=H(9085104,{metal:.7,rough:.3});e.add(Ki(wt*.8,1.8,2372668)),e.add(E(ae(18,8.4,13),t,-2.4,5.8,0)),e.add(E(ae(18.8,1.3,13.6),i,-2.4,10.4,0)),e.add(E(ae(3.2,2.4,2.2),H(1716288,{metal:.3,rough:.4}),-2.2,6.4,4.4)),e.add(E(ae(8.5,1.2,2.4),r,6.4,3.4,0));const s=new Oe;s.position.set(7.6,8.2,0);const o=E(Qe(6.1,.42,6,14),r,0,0,0);o.rotation.y=Math.PI/2,s.add(o),wn(s,E(Ae(.7,.7,2.4,8),r,0,0,0)).rotation.z=Math.PI/2;for(let a=0;a<8;a++){const l=E(ae(.45,5.4,1.7),i,0,0,0);l.rotation.x=a*Math.PI/4,l.position.y=Math.cos(a*Math.PI/4)*3.1,l.position.z=Math.sin(a*Math.PI/4)*3.1,s.add(l)}if(kt(s,"x",1.7),e.add(s),n>=1){e.add(E(ae(4.2,3.4,3.6),t,-6.4,4,4.6)),e.add(E(Ae(1.1,1.1,3.2,8),H(7001343,{emissive:2263210,eInt:.55,metal:.3}),1.4,10.6,-2.2));const a=new Oe;a.position.set(7.6,8.2,-5.4);const l=E(Qe(4.6,.34,6,12),r,0,0,0);l.rotation.y=Math.PI/2,a.add(l);for(let c=0;c<6;c++){const u=E(ae(.38,4.2,1.3),i,0,0,0);u.rotation.x=c*Math.PI/3,u.position.y=Math.cos(c*Math.PI/3)*2.3,u.position.z=Math.sin(c*Math.PI/3)*2.3,a.add(u)}kt(a,"x",2.15),e.add(a),e.add(E(Ae(1.4,1.6,2.8,8),H(7001343,{emissive:2263210,eInt:.7,metal:.3}),-.4,11.2,3.4))}if(n>=2){e.add(E(ae(12.4,.7,9.6),r,-2.2,10,0));const a=E(Vt(1.3,8,6),H(7001343,{emissive:5104895,eInt:.9}),-2.2,11.4,0,!1);a.name="core",e.add(a);const l=E(Qe(8.4,.22,6,16),H(7001343,{emissive:5104895,eInt:.8}),0,2.2,0,!1);l.rotation.x=Math.PI/2,kt(l,"y",.8),e.add(l)}return Hn(e,12.5),e}function RE(n){const e=new Oe;e.userData.kind="windTurbine";const t=38,i=H(14542574,{metal:.35,rough:.38}),r=H(2765636,{metal:.55,rough:.35});e.add(Ki(wt*.8,1.8,2371624)),e.add(E(ae(34,5.6,20),r,0,4.4,-2.2)),e.add(E(ae(35.2,1.25,21.2),i,0,7.6,-2.2));const s=E(Ae(1.15,2.15,t,8),i,0,t/2+1.2,0);s.name="mast",e.add(s),e.add(E(Ae(2.6,3.1,2.2,8),r,0,2.4,0));const o=new Oe;o.name="hub",o.position.set(0,t+1.4,1.6),o.add(E(ae(3.4,2.6,4.6),r,0,0,-1.4)),o.add(E(Vt(1.5,8,6),i,0,0,1.1));const a=new Oe;a.position.set(0,0,1.5);const l=22+n*1.1;for(let c=0;c<3;c++){const u=new Oe;u.rotation.z=c*Math.PI*2/3,u.add(E(ae(1.15,l,.28),i,0,l*.48,0)),u.add(E(ae(1.6,2.2,.4),r,0,1.4,0)),a.add(u)}if(kt(a,"z",2.6),o.add(a),e.add(o),n>=1){e.add(E(ae(2.2,1.1,2.2),H(12056008,{emissive:4050056,eInt:.45}),0,8,0,!1));const c=new Oe;c.position.set(0,t-6.5,-1.8),c.add(E(ae(2.6,2,3.2),r,0,0,.6));const u=new Oe;u.position.set(0,0,-1.4);const d=10.5;for(let f=0;f<3;f++){const h=new Oe;h.rotation.z=f*Math.PI*2/3+.4,h.add(E(ae(.9,d,.24),i,0,d*.48,0)),u.add(h)}kt(u,"z",-2.9),c.add(u),e.add(c)}if(n>=2){wn(e,E(Qe(2.4,.22,6,12),H(12056008,{emissive:6160304,eInt:.7}),0,t*.55,0,!1)).rotation.x=Math.PI/2;const c=E(Qe(7.6,.2,6,16),H(12056008,{emissive:6160304,eInt:.75}),0,3.2,0,!1);c.rotation.x=Math.PI/2,kt(c,"y",.7),e.add(c)}return Hn(e,t+3.2),e.userData.mastH=t,e}function CE(n){const e=new Oe;e.userData.kind="solarArray";const t=H(2765640,{metal:.6,rough:.35}),i=H(1718890,{metal:.92,rough:.12,emissive:2245768,eInt:.22}),r=H(3828394,{metal:.88,rough:.1,emissive:3368618,eInt:.18});e.add(Ki(wt*.8,1.6,2761752)),e.add(E(ae(2.2,4.4,2.2),t,0,3.2,0)),wn(e,E(Ae(.45,.45,10,6),t,-6.2,4.2,3.4)).rotation.z=.5,wn(e,E(Ae(.45,.45,10,6),t,6.2,4.2,3.4)).rotation.z=-.5;const s=new Oe;s.position.set(0,6.6,0),s.rotation.x=-.22;const o=n>=2?3:2,a=2,c=wt*1.52/o-1.05,u=wt*.5,d=c+1.05,f=u+1;for(let h=0;h<a;h++)for(let p=0;p<o;p++){const v=(p-(o-1)/2)*d,m=(h-(a-1)/2)*f;s.add(E(ae(c,.38,u),i,v,0,m)),s.add(E(ae(c*.9,.1,u*.88),r,v,.26,m,!1))}if(s.add(E(ae(o*d+.9,.46,a*f+.9),t,0,-.24,0)),n>=1&&kt(s,"y",.35),e.add(s),n>=1){const h=E(Ut(1.2),H(16765562,{emissive:16756768,eInt:.8}),0,5.4,-4.2,!1);h.name="core",e.add(h),e.add(E(Ae(.7,.9,3.4,8),t,0,6.2,0)),e.add(E(ae(2.4,.4,2.4),H(16765562,{emissive:16756768,eInt:.55}),0,8.1,0,!1))}if(n>=2){const h=E(Qe(9.2,.22,6,16),H(16765562,{emissive:16756768,eInt:.8}),0,2,0,!1);h.rotation.x=Math.PI/2,kt(h,"y",.65),e.add(h)}return Hn(e,11.5),e}function PE(n){const e=new Oe;e.userData.kind="fusion";const t=H(2765640,{metal:.62,rough:.32}),i=H(1712688,{metal:.5,rough:.4}),r=H(16742973,{metal:.18,rough:.16,emissive:16738850,eInt:1.15});e.add(Ki(wt*.7,1.8,2365456)),e.add(E(Ae(7.4,8.2,4.2,8),t,0,3.4,0)),e.add(E(Ae(5.2,6,5.6,8),i,0,8,0));const s=E(Vt(2.8,12,10),r,0,8.4,0,!1);s.name="core",e.add(s);const o=E(Qe(4.4,.28,6,16),H(16765562,{emissive:16756768,eInt:.9}),0,8.4,0,!1);if(o.rotation.x=Math.PI/2,kt(o,"y",1.1),e.add(o),e.add(E(Ae(1.1,1.4,7.2,7),t,-5.4,7.2,3.2)),e.add(E(Ae(1.1,1.4,7.2,7),t,5.4,7.2,-3.2)),n>=1&&(e.add(E(Ae(1.3,1.6,9.4,7),t,5.2,8.4,3.4)),e.add(E(Ae(1.3,1.6,9.4,7),t,-5.2,8.4,-3.4)),e.add(E(Qe(6.2,.22,6,16),r,0,5.6,0,!1)).rotation.x=Math.PI/2),n>=2){const a=E(Qe(9.4,.24,6,18),H(16765562,{emissive:16747069,eInt:.95}),0,2.2,0,!1);a.rotation.x=Math.PI/2,kt(a,"y",.7),e.add(a),e.add(E(Ut(1.3),r,0,13.4,0,!1))}return Hn(e,14.2),e}function IE(n){const e=new Oe;e.userData.kind="pylon";const t=H(9085112,{metal:.78,rough:.28}),i=H(3819096,{metal:.6,rough:.4}),r=36+n*3;e.add(Ki(wt*.4,1.5,2238512));const s=7.2,o=2.1,a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[u,d]of a)e.add(Ar(u*s,1.5,d*s,u*o,r,d*o,.55,t));const l=5;for(let u=1;u<=l;u++){const d=u/(l+.4),f=1.5+(r-1.5)*d,h=s+(o-s)*d;if(e.add(Ar(-h,f,-h,h,f,-h,.32,i)),e.add(Ar(h,f,-h,h,f,h,.32,i)),e.add(Ar(h,f,h,-h,f,h,.32,i)),e.add(Ar(-h,f,h,-h,f,-h,.32,i)),u<l){const p=(u+1)/(l+.4),v=1.5+(r-1.5)*p,m=s+(o-s)*p;e.add(Ar(-h,f,-h,m,v,-m,.22,t)),e.add(Ar(h,f,h,-m,v,m,.22,t))}}e.add(E(ae(6.4,.5,.7),t,0,r-1.2,0)),e.add(E(ae(.7,.5,6.4),t,0,r-1.2,0));for(const u of[-2.4,0,2.4])e.add(E(Ae(.35,.45,2.4,6),H(13227232,{metal:.3,rough:.25}),u,r+.4,0)),e.add(E(Vt(.55,6,5),H(5104895,{emissive:5104895,eInt:.7}),u,r+1.8,0,!1));const c=E(Ut(1),H(8057087,{emissive:5104895,eInt:.9}),0,r+2.6,0,!1);if(c.name="core",e.add(c),n>=1){e.add(E(ae(9.2,.45,.7),t,0,r-6.4,0)),e.add(E(ae(.7,.45,9.2),t,0,r-6.4,0));for(const u of[-3.6,3.6])e.add(E(Ae(.32,.4,2.2,6),H(13227232,{metal:.3,rough:.25}),u,r-5.2,0))}if(n>=2){const u=E(Ae(2.4,.4,1.1,10),H(8057087,{emissive:5104895,eInt:.7,metal:.3}),0,r+4.2,0,!1);kt(u,"y",1.4),e.add(u);const d=E(Qe(3.6,.2,6,14),H(8057087,{emissive:5104895,eInt:.85}),0,r+3.4,0,!1);d.rotation.x=Math.PI/2,kt(d,"y",1.1),e.add(d)}return Hn(e,r+2.2),e}function LE(n){const e=new Oe;e.userData.kind="capacitor";const t=H(2765640,{metal:.58,rough:.36}),i=H(9081763,{metal:.75,rough:.28});e.add(Ki(wt*.58,1.6,1844272)),e.add(E(ae(12.5,6.5,9.5),t,0,4.8,0)),e.add(E(ae(13.2,.8,10.2),i,0,8.3,0)),e.add(E(Ae(1.6,1.8,5.5,8),i,-4.2,11.2,0)),e.add(E(Ae(1.6,1.8,5.5,8),i,4.2,11.2,0));const r=3+(n>=1?1:0);for(let s=0;s<r;s++){const o=(s-(r-1)/2)*3.1,a=E(Ae(1.15,1.15,5.8,8),H(8057087,{metal:.2,rough:.18,emissive:5104895,eInt:.85,opacity:.88}),o,6.2,5.4,!1);s===0&&(a.name="core"),e.add(a),e.add(E(Ae(1.3,1.3,.4,8),i,o,9.2,5.4))}if(n>=1){const s=E(Qe(5.8,.22,6,14),H(5104895,{emissive:5104895,eInt:.7}),0,12.6,0,!1);s.rotation.x=Math.PI/2,kt(s,"y",1.3),e.add(s)}if(n>=2){wn(e,E(Qe(5.4,.28,6,14),H(5104895,{emissive:5104895,eInt:.75}),0,10.4,0,!1)).rotation.x=Math.PI/2,e.add(E(Ae(1.8,2,6.4,8),i,0,12.4,0));const s=E(Qe(7.2,.26,6,16),H(8057087,{emissive:5104895,eInt:.9}),0,3.4,0,!1);s.rotation.x=Math.PI/2,kt(s,"y",.9),e.add(s)}return Hn(e,14.5),e}function DE(n){const e=new Oe;e.userData.kind="extractor";const t=H(6968376,{metal:.4,rough:.5}),i=H(11581632,{metal:.72,rough:.28});e.add(Ki(wt*.8,1.7,2761752)),e.add(E(ae(32,6.4,22),t,-1.2,4.8,0)),e.add(E(ae(5.5,3.4,5.5),H(3813416,{metal:.45,rough:.45}),-3.4,7.2,0)),e.add(E(Ae(1.8,2.2,3.2,8),i,3.6,6.4,0)),e.add(E(ae(2.2,5.5,2.2),t,3.6,9.4,0));const r=new Oe;r.position.set(3.6,4.2,0),r.add(E(fi(1.7,6.4,7),i,0,-1.2,0)),r.add(E(Ae(.45,.7,3.2,6),i,0,2.4,0));for(let s=0;s<3;s++){const o=E(ae(.35,2.4,.7),i,0,-2.4,0);o.rotation.y=s*Math.PI*2/3,o.position.x=Math.cos(s*Math.PI*2/3)*1.1,o.position.z=Math.sin(s*Math.PI*2/3)*1.1,r.add(o)}if(kt(r,"y",4.2),e.add(r),wn(e,E(Ae(.7,.7,6.5,6),i,-5.4,6.8,3.2)).rotation.z=.7,n>=1){e.add(E(ae(3.4,2.2,3.4),t,5.2,3.4,-3.6));const s=new Oe;s.position.set(-3.8,4,-3.2),s.add(E(fi(1.35,5.2,7),i,0,-1,0)),s.add(E(Ae(.38,.55,2.6,6),i,0,2,0)),kt(s,"y",-4.6),e.add(s),e.add(E(Ae(1.4,1.7,2.6,8),i,-3.8,6.2,-3.2))}if(n>=2){const s=E(Ut(1.15),H(14729360,{emissive:13213802,eInt:.7}),-3.4,9.4,0,!1);s.name="core",e.add(s),e.add(E(ae(4.6,3.8,4.2),H(3813416,{metal:.5,rough:.4}),4.8,8.6,2.6)),e.add(E(Ae(.7,.9,3.4,8),H(8257490,{emissive:3462041,eInt:.85}),4.8,11.4,2.6,!1))}return Hn(e,13.2),e}function jr(n){switch(n){case"tesla":return{body:3811928,accent:12616956,glow:13808895};case"railgun":return{body:3814432,accent:16769162,glow:16770984};case"mortar":return{body:3811874,accent:16751194,glow:16486972};case"cryo":return{body:1979204,accent:10148095,glow:8246268};case"prism":return{body:3809344,accent:16739029,glow:15772668};default:return{body:1979204,accent:8057087,glow:4122879}}}function ti(n,e,t,i,r,s,o,a="barrel"){const l=new Oe;l.name=a,l.position.set(r,s,o),l.userData.restX=r,l.userData.restY=s,l.userData.restZ=o;const c=E(Ae(t*.85,t,e,8),i,0,0,e/2);return c.rotation.x=Math.PI/2,l.add(c),n.add(l),l}function Vs(n,e,t){const i=new $t;i.name="muzzle",i.position.set(0,0,e);const r=E(Vt(.55,6,5),H(t,{emissive:t,eInt:.9,metal:.1,rough:.2}),0,0,0,!1);r.name="muzzleGlow",i.add(r),n.add(i)}function to(n,e){const t=jr(n),i=new Oe;i.userData.kind=n,i.add(Ki(wt*.78,1.8,1449e3)),i.add(E(Ae(10.4,12.2,3.8,8),H(1778739,{metal:.58,rough:.36}),0,3.4,0)),i.add(E(Ae(7.6,8.6,2.4,8),H(t.body,{metal:.55,rough:.34}),0,6.2,0)),e>=1&&i.add(E(ae(10.4,1.1,10.4),H(4477030,{metal:.7,rough:.3}),0,5,0));const r=new Oe;return r.name="head",r.position.y=8.2,i.add(r),{root:i,head:r}}function NE(n,e){const{root:t,head:i}=to("pulse",n),r=jr("pulse"),s=H(9085112,{metal:.72,rough:.26}),o=H(r.accent,{metal:.45,rough:.22,emissive:r.glow,eInt:.55});i.add(E(ae(5.6,3.2,5.2),H(r.body,{metal:.55,rough:.32}),0,.4,0)),i.add(E(ae(4.2,1.1,3.4),s,0,2.2,-.4));const a=n>=2&&e==="b",l=n>=2&&e==="a",c=n>=1&&!l&&!a,u=a?16:11+n*.8,d=a?.7:1.05,f=ti(i,u,d,s,c?-1.15:0,.5,2.2);if(wn(f,E(Ae(d*1.25,d*1.25,1.4,8),o,0,0,1.2)).rotation.x=Math.PI/2,Vs(f,u+.4,r.glow),c){const h=ti(i,u*.96,d*.92,s,1.15,.5,2.2,"barrelR");wn(h,E(Ae(d*1.15,d*1.15,1.2,8),o,0,0,1.1)).rotation.x=Math.PI/2,Vs(h,u*.96+.3,r.glow),i.add(E(ae(6.4,2.4,1.1),s,0,.2,-2.6)),i.add(E(ae(1.1,2.8,3.6),s,-3.4,.4,-.4)),i.add(E(ae(1.1,2.8,3.6),s,3.4,.4,-.4))}if(l){const h=new Oe;h.position.set(0,.5,2);for(let p=0;p<6;p++){const v=p*Math.PI/3,m=ti(h,u*.88,.48,s,Math.cos(v)*1.55,Math.sin(v)*1.55,0,`barrel${p}`);m.userData.restX=Math.cos(v)*1.55,m.userData.restY=Math.sin(v)*1.55}kt(h,"z",8.5),i.add(h),wn(i,E(Ae(2.5,2.5,1.8,8),o,0,.5,1.4)).rotation.x=Math.PI/2}if(a){f.add(E(ae(.35,.35,u*.9),o,.9,0,u*.45,!1)),f.add(E(ae(.35,.35,u*.9),o,-.9,0,u*.45,!1));const h=E(Ut(1.5),H(10156031,{emissive:4122879,eInt:1,metal:.15}),0,2.6,-1.2,!1);h.name="core",i.add(h),i.add(E(ae(7.2,1.4,2.2),s,0,-1.4,-1.8))}else n>=1&&!c&&i.add(E(ae(6.4,2.4,1.1),s,0,.2,-2.6));return Hn(t,14),t}function UE(n,e){const{root:t,head:i}=to("tesla",n),r=jr("tesla"),s=H(9075370,{metal:.65,rough:.3}),o=H(r.accent,{metal:.35,rough:.22,emissive:r.glow,eInt:.8});i.add(E(Ae(2.4,3,2.6,8),H(r.body,{metal:.5,rough:.34}),0,.2,0));const a=n>=2&&e==="a",l=n>=2&&e==="b",c=n>=1&&!a&&!l,u=l?14:10+n*1.2,d=new Oe;d.name="barrel",d.position.set(0,1.4,0),d.userData.restX=0,d.userData.restY=1.4,d.userData.restZ=0,d.userData.recoilAxis="y",d.add(E(Ae(.7,1.1,u,7),s,0,u/2,0));const f=3+n+(a?2:0);for(let m=0;m<f;m++){const g=2.2+m*(u/(f+.4)),_=E(Qe(1.7+m%2*.25,.22,6,12),o,0,g,0,!1);_.rotation.x=Math.PI/2,d.add(_)}const h=l?2.6:1.7+n*.2,p=E(gr(h),H(r.glow,{emissive:r.glow,eInt:1.15,metal:.15,rough:.12}),0,u+.6,0,!1);p.name="core",d.add(p),i.add(d);const v=new $t;if(v.name="muzzle",v.position.set(0,u+.6,0),d.add(v),c){for(const m of[-2.6,2.6])i.add(E(Ae(.35,.5,7.2,6),s,m,3.8,.4)),i.add(E(Vt(.75,7,6),o,m,7.6,.4,!1));wn(i,E(Qe(2.8,.2,6,12),o,0,2,0,!1)).rotation.x=Math.PI/2}if(a){for(const m of[-3.2,3.2])i.add(E(Ae(.4,.55,6.5,6),s,m,3.4,0)),i.add(E(Vt(.9,7,6),o,m,6.8,0,!1));i.add(E(Ae(.4,.55,6.5,6),s,0,3.4,-3.2)),i.add(E(Vt(.9,7,6),o,0,6.8,-3.2,!1))}if(l){wn(i,E(Qe(3.4,.28,6,14),o,0,2.2,0,!1)).rotation.x=Math.PI/2;const m=E(Qe(4.2,.18,6,14),o,0,4.4,0,!1);m.rotation.x=Math.PI/2,kt(m,"y",1.6),i.add(m)}return Hn(t,8.2+u+3),t}function FE(n,e){const{root:t,head:i}=to("railgun",n),r=jr("railgun"),s=H(10133672,{metal:.78,rough:.24}),o=H(r.accent,{metal:.5,rough:.2,emissive:r.glow,eInt:.6});i.add(E(ae(6.2,3.4,6.4),H(r.body,{metal:.55,rough:.32}),0,.3,-.4));const a=n>=2&&e==="a",l=n>=2&&e==="b",c=a?20:15+n,u=new Oe;if(u.name="barrel",u.position.set(0,.6,2.4),u.userData.restX=0,u.userData.restY=.6,u.userData.restZ=2.4,u.add(E(ae(.45,.7,c),s,-1.15,0,c/2)),u.add(E(ae(.45,.7,c),s,1.15,0,c/2)),u.add(E(ae(1.6,.35,c*.92),o,0,0,c/2,!1)),u.add(E(ae(3.4,1.6,2.2),s,0,0,1)),Vs(u,c+.3,r.glow),i.add(u),n>=1){i.add(E(ae(1.2,2.8,5.4),s,-3.4,.2,.4)),i.add(E(ae(1.2,2.8,5.4),s,3.4,.2,.4));for(let d=0;d<4;d++)i.add(E(ae(.28,2.2,1.6),s,-4.2,.4,-1.6+d*1.1)),i.add(E(ae(.28,2.2,1.6),s,4.2,.4,-1.6+d*1.1))}if(l){const d=E(Ae(1.3,1.3,4.2,8),o,-2.8,2.4,-1.6,!1),f=E(Ae(1.3,1.3,4.2,8),o,2.8,2.4,-1.6,!1);d.name="core",i.add(d,f),u.add(E(ae(2.2,.28,c*.8),H(16742986,{emissive:16733474,eInt:.9}),0,.7,c*.45,!1))}else if(a){wn(u,E(fi(.7,2.4,6),o,0,0,c+.6)).rotation.x=Math.PI/2;const d=E(Qe(2.2,.18,6,12),H(12891645,{emissive:9133302,eInt:.9}),0,0,c*.55,!1);kt(d,"z",2.4),u.add(d)}return Hn(t,14.5),t}function kE(n,e){const{root:t,head:i}=to("mortar",n),r=jr("mortar"),s=H(9076856,{metal:.6,rough:.34}),o=n>=2&&e==="a",a=n>=2&&e==="b",l=o?16738858:r.accent,c=H(l,{metal:.4,rough:.24,emissive:l,eInt:.6});i.add(E(Ae(3.4,4,2.4,8),H(r.body,{metal:.5,rough:.36}),0,.2,0));const u=new Oe;u.name="barrel",u.position.set(0,1.2,.4),u.rotation.x=-.85,u.userData.restX=0,u.userData.restY=1.2,u.userData.restZ=.4;const d=a?2.5:2+n*.15,f=7.5+n*.6,h=E(Ae(d*.82,d,f,8),s,0,0,f/2);if(h.rotation.x=Math.PI/2,u.add(h),u.add(E(Qe(d*.95,.22,6,12),c,0,0,f,!1)),Vs(u,f+.2,l),i.add(u),n>=1){i.add(E(ae(8.2,2.6,1),s,0,.6,-3.4)),ti(i,5.4,1.05,s,-2.3,1,.2,"barrelL"),ti(i,5.4,1.05,s,2.3,1,.2,"barrelR");const p=i.getObjectByName("barrelL"),v=i.getObjectByName("barrelR");p&&(p.rotation.x=-.85),v&&(v.rotation.x=-.85)}if(o){i.add(E(Ae(1.2,1.2,3.6,8),c,-3.4,1.6,-1.2)),i.add(E(Ae(1.2,1.2,3.6,8),c,3.4,1.6,-1.2)),ti(i,6.2,1.3,s,0,1,.2,"barrelB");const p=i.getObjectByName("barrelB");p&&(p.rotation.x=-.85)}if(a){const p=E(Vt(1.8,8,6),H(6963370,{emissive:8930559,eInt:1,metal:.2}),0,3.4,-1.6,!1);p.name="core",i.add(p),i.add(E(Qe(2.6,.2,6,12),c,0,3.4,-1.6,!1));const v=E(Qe(4.4,.22,6,14),c,0,.6,0,!1);v.rotation.x=Math.PI/2,kt(v,"y",1.5),i.add(v)}return Hn(t,15),t}function OE(n,e){const{root:t,head:i}=to("cryo",n),r=jr("cryo"),s=H(11060436,{metal:.55,rough:.28}),o=H(r.accent,{metal:.2,rough:.16,emissive:r.glow,eInt:.75});i.add(E(ae(5.8,3,5),H(r.body,{metal:.48,rough:.32}),0,.3,0)),i.add(E(Ae(1.3,1.3,3.4,8),o,-2.6,1.8,-1.4,!1)),i.add(E(Ae(1.3,1.3,3.4,8),o,2.6,1.8,-1.4,!1));const a=n>=2&&e==="a",l=n>=2&&e==="b",c=l?9:11+n*.5,u=ti(i,c,l?1.6:1.15,s,0,.5,2);if(wn(u,E(fi(l?2.4:1.5,2.2,7),o,0,0,c+.4,!1)).rotation.x=Math.PI/2,Vs(u,c+1.2,r.glow),n>=1){const d=E(Ut(1.35),o,0,2.6,-1.6,!1);d.name="core",i.add(d);const f=E(Qe(3.8,.22,6,14),o,0,.5,.6,!1);f.rotation.x=Math.PI/2,kt(f,"y",1.2),i.add(f)}if(a)for(let d=0;d<4;d++){const f=E(vr(.9),o,0,0,0,!1),h=d*Math.PI/2;f.position.set(Math.cos(h)*1.8,1.6,1.2),i.add(f)}if(l){i.add(E(Qe(3.6,.24,6,14),o,0,.4,1.2,!1)),ti(i,7.5,.7,s,-2.2,.4,1.6,"barrelL"),ti(i,7.5,.7,s,2.2,.4,1.6,"barrelR");const d=E(Ae(2.2,.5,.8,10),o,0,3.2,-1.8,!1);kt(d,"y",1.8),i.add(d)}return Hn(t,14),t}function BE(n,e){const{root:t,head:i}=to("prism",n),r=jr("prism"),s=H(9072792,{metal:.6,rough:.28}),o=n>=2&&e==="a",a=n>=2&&e==="b",l=a?16742986:r.glow,c=H(l,{metal:.12,rough:.1,emissive:l,eInt:1.05});i.add(E(ae(5.4,3,5.4),H(r.body,{metal:.5,rough:.3}),0,.3,0));const u=1.5+n*.35+(a?.7:0),d=E(Ut(u),c,0,2.4,-.4,!1);d.name="core",i.add(d);const f=10+n,h=ti(i,f,.7,s,0,.6,2.2);if(h.add(E(Ut(1.05),c,0,0,f+.2,!1)),Vs(h,f+.8,l),n>=1&&(wn(i,E(Qe(2.4,.2,6,12),c,0,2.4,-.4,!1)).rotation.x=Math.PI/2,wn(i,E(Qe(3.1,.16,6,12),c,0,2.4,-.4,!1)).rotation.x=Math.PI/2,i.add(E(ae(.35,2.6,.35),s,-2.6,1.4,-1.8)),i.add(E(ae(.35,2.6,.35),s,2.6,1.4,-1.8))),o&&(ti(i,f*.85,.5,s,-2,.5,1.8,"barrelL"),ti(i,f*.85,.5,s,2,.5,1.8,"barrelR"),i.add(E(Ut(.9),c,-2,1.8,.4,!1)),i.add(E(Ut(.9),c,2,1.8,.4,!1))),a){i.add(E(Ae(1.6,1.8,2.4,8),H(16742986,{emissive:16733474,eInt:.9}),0,.2,-2.6,!1));const p=E(Ut(2.1),H(16769162,{emissive:16756768,eInt:1.15}),0,4.2,-.4,!1);p.name="core",i.add(p)}return Hn(t,15),t}function Im(n,e){return n>=2?e==="b"?1096065:16007006:n>=1?16096779:3718648}function zE(n,e){const t=Im(n,e),i=new Oe;i.name="tierKit";const r=E(Qe(12.4,.72,8,24),H(t,{metal:.22,rough:.14,emissive:t,eInt:2.15}),0,.7,0,!1);r.rotation.x=Math.PI/2,r.name="tierRing",i.add(r);const s=E(Qe(8.2,.22,6,18),H(t,{metal:.4,rough:.2,emissive:t,eInt:1.25}),0,3.1,0,!1);s.rotation.x=Math.PI/2,s.name="tierTrim",i.add(s);const o=n>=2?3:n>=1?2:1;for(let a=0;a<o;a++){const l=-Math.PI/2+(a-(o-1)/2)*.46,c=E(Ut(1.15),H(t,{metal:.3,rough:.18,emissive:t,eInt:1.7}),Math.cos(l)*11.2,1.7,Math.sin(l)*11.2,!1);c.name=`tierPip${a}`,i.add(c)}return i}function lf(n,e,t){const r=Math.max(0,Math.min(n==="hq"?3:2,Math.floor(e)));let s;switch(n){case"hq":s=EE(r);break;case"waterMill":s=AE(r);break;case"windTurbine":s=RE(r);break;case"solarArray":s=CE(r);break;case"fusion":s=PE(Math.min(2,r));break;case"pylon":s=IE(r);break;case"capacitor":s=LE(r);break;case"extractor":s=DE(r);break;case"pulse":s=NE(r,t);break;case"tesla":s=UE(r,t);break;case"railgun":s=FE(r,t);break;case"mortar":s=kE(r,t);break;case"cryo":s=OE(r,t);break;case"prism":s=BE(r,t);break}return s.add(zE(Math.min(2,r),t)),s.userData.tier=r,s.userData.branch=t,SE(s,bE[n]??8057087,r,n)}function HE(n){const e=new Oe;if(e.userData.kind=`resource:${n}`,n==="iron"){const t=H(2764854,{metal:.72,rough:.42}),i=H(9279395,{metal:.88,rough:.28,emissive:7175308,eInt:.22}),r=H(14016232,{metal:.94,rough:.16,emissive:12043990,eInt:.38}),s=H(16756810,{metal:.28,rough:.22,emissive:16742936,eInt:1.55}),o=H(12964060,{metal:.7,rough:.22,emissive:9085112,eInt:.55});e.add(E(ei(8.6,1.6),H(1843752,{metal:.4,rough:.7}),0,.8,0));const a=[[.2,4.6,.1,4.6,5.4,4.2],[3.8,3.4,1.6,3.2,3.8,2.8],[-3.6,3.1,-1.2,3,3.4,2.7],[1.5,2.8,-3.4,2.6,2.8,2.4],[-2.4,2.5,3.2,2.4,2.6,2.2],[.4,6.8,-.6,2.2,3.2,2]];for(const[c,u,d,f,h,p]of a){const v=E(tn(1),i,c,u,d);v.scale.set(f,h,p),v.rotation.set(c*.08,d*.12,u*.04),e.add(v);const m=E(gr(.7),r,c*.7,u+h*.42,d*.7,!1);m.scale.set(f*.42,h*.22,p*.42),e.add(m)}const l=[[.4,5.2,1.6,.2],[-1.8,3.8,.4,-.5],[2.2,3.6,-1.4,.7],[-.6,6.4,-1.1,.1]];for(const[c,u,d,f]of l){const h=E(ae(3.4,.28,.42),s,c,u,d,!1);h.rotation.y=f,h.name="core",e.add(h),e.add(E(ae(2.2,.16,.22),o,c,u+.22,d,!1))}e.add(E(tn(1.5),t,4.6,1.6,-2.8)),e.add(E(tn(1.2),t,-4.4,1.4,2.6))}else if(n==="crystal"){const t=H(14137087,{metal:.12,rough:.08,emissive:11889663,eInt:1.2,opacity:.82}),i=H(10155775,{metal:.1,rough:.08,emissive:2282478,eInt:1.05,opacity:.78}),r=H(1709092,{metal:.28,rough:.7});e.add(E(ei(7.8,1.5),r,0,.75,0)),e.add(E(tn(2.4),r,-2.6,1.8,1.4)),e.add(E(tn(2.1),r,2.8,1.6,-1.6));const s=[[.1,8.4,0,1.5,9.6,t],[3.1,6.2,1.2,1.05,6.8,i],[-3,5.8,-1.1,1,6.2,t],[1.3,5.4,-3,.85,5.4,i],[-1.5,5,3,.8,5,t],[2.2,4.4,2.6,.7,4.2,i]];for(const[o,a,l,c,u,d]of s){const f=E(Ut(c),d,o,a,l,!1);f.scale.set(.55,u/(c*2),.55),f.rotation.z=o*.06,f.rotation.x=l*.05,o===.1&&(f.name="core"),e.add(f)}}else{const t=H(8257490,{metal:.18,rough:.1,emissive:3014584,eInt:1.35}),i=H(16769162,{metal:.78,rough:.16,emissive:16760896,eInt:.7});e.add(E(ei(8,2.2),H(1454120,{metal:.45,rough:.36}),0,1.1,0)),e.add(E(Ae(1.15,1.7,10.5,6),i,0,7.2,0));const r=E(gr(3.6),t,0,14.6,0,!1);r.name="core",e.add(r);const s=E(Qe(5,.28,8,18),t,0,14.6,0,!1);Yn(s,"ring0",1.1),e.add(s);const o=E(Qe(3.6,.18,6,16),i,0,14.6,0,!1);Yn(o,"ring1",-1.4),e.add(o),e.add(E(Ut(1.6),i,3.6,10.4,.6,!1)),e.add(E(Ut(1.4),t,-3.2,9.6,-.8,!1))}return e.scale.setScalar(2.55),e}function WE(n,e,t,i,r,s,o){const a=E(Ae(.28,.42,i*.42,5),o,e,i*.2,t,!1);a.rotation.z=r,n.add(a);const l=3;for(let c=0;c<l;c++){const u=E(fi(1.7-c*.28,i*.38,6),s,e+r*1.4,i*.38+c*i*.2,t,!1);u.rotation.z=r*.6,n.add(u)}}function GE(n){if(n==="plains"){const e=new Oe;e.userData.kind="landmark:plains";const t=H(6205016,{metal:.03,rough:.86,emissive:2381864,eInt:.12}),i=H(8244328,{metal:.03,rough:.8}),r=H(9077880,{metal:.08,rough:.9});for(let o=0;o<7;o++){const a=o/7*Math.PI*2+.3,l=3.2+o%3*1.5,c=E(fi(.55,2.1+o%3*.35,4),o%2?t:i,Math.cos(a)*l,1.05,Math.sin(a)*l,!1);c.rotation.z=Math.cos(a)*.28,c.rotation.x=Math.sin(a)*.16,e.add(c)}e.add(E(tn(.7),r,4.4,.45,-2.2,!1)),e.add(E(tn(.5),r,-3.8,.35,3.1,!1)),e.add(E(gr(.42),r,1.2,.3,4.6,!1));const s=E(Vt(3.4,7,5),H(4028997,{metal:.03,rough:.9}),-1.2,.15,-.6,!1);return s.scale.set(1.3,.18,1.05),e.add(s),e}if(n==="stream"){const e=new Oe;e.userData.kind="landmark:stream";const t=H(6969928,{metal:.08,rough:.88}),i=H(9274488,{metal:.1,rough:.84}),r=H(7002367,{metal:.28,rough:.08,emissive:3061482,eInt:.95,opacity:.86}),s=H(14153471,{metal:.05,rough:.1,emissive:8246268,eInt:.7,opacity:.45}),o=E(ae(3.2,1.5,12.5),t,-6.2,.35,0,!1);o.rotation.z=.28;const a=E(ae(3.2,1.5,12.5),t,6.2,.35,0,!1);a.rotation.z=-.28,e.add(o,a);const l=E(Ae(6.4,6.8,.22,14),r,0,.15,0,!1);l.name="water",e.add(l);for(let u=0;u<3;u++){const d=E(ae(4.6,.06,.28),s,-1.2+u*1.1,.32,-2.4+u*2.2,!1);d.name="flow",d.userData.flow=u,e.add(d)}e.add(E(tn(.7),i,-5.4,.7,3.4,!1)),e.add(E(tn(.55),i,5.2,.62,-2.8,!1)),e.add(E(gr(.4),i,4.6,.5,3.6,!1));const c=H(3111512,{metal:.04,rough:.74});return e.add(E(Ae(.16,.22,4.4,4),c,-5.6,2.2,-3.2,!1)),e.add(E(Ae(.14,.2,3.6,4),c,5.5,1.9,2.4,!1)),e}if(n==="highland"){const e=new Oe;e.userData.kind="landmark:highland";const t=H(11569496,{metal:.06,rough:.82}),i=H(4866104,{metal:.12,rough:.86}),r=H(12886122,{metal:.08,rough:.7}),s=[[0,1.1,7.4],[0,2.5,6.6],[0,3.8,5.7]];for(const[a,l,c]of s)e.add(E(Ae(c,c*1.04,1.15,6),l>3?r:l>2?t:i,a,l,.2,!1));const o=E(ae(11.5,.7,1.3),r,0,4.5,5.2,!1);return e.add(o),e.add(E(ae(1.2,.7,10.2),i,-5.4,4.4,0,!1)),e.add(E(tn(1.5),i,3.4,4.8,-2.2,!1)),e.add(E(tn(1.1),t,-2.8,4.6,2.4,!1)),e}return null}function VE(){const n=new Oe;n.userData.kind="portal";const e=H(16735610,{metal:.15,rough:.18,emissive:16724821,eInt:1.15,opacity:.82}),t=H(16747168,{metal:.1,rough:.12,emissive:16733559,eInt:.9,opacity:.35,side:nn});n.add(E(ei(6.4,1.2),H(2757664,{metal:.4,rough:.4}),0,.6,0));for(let l=0;l<3;l++){const c=l*Math.PI*2/3;n.add(E(ae(1.1,8.5,1.1),H(4857904,{metal:.5,rough:.35}),Math.cos(c)*6.2,5,Math.sin(c)*6.2))}const i=E(Qe(7.4,.42,8,22),e,0,9.2,0,!1);Yn(i,"ring0",.8);const r=E(Qe(5.6,.28,8,18),e,0,9.2,0,!1);Yn(r,"ring1",-1.2);const s=E(Ae(5.2,5.2,.18,16),t,0,9.2,0,!1),o=E(gr(1.6),H(16765148,{emissive:16735610,eInt:1.3,metal:.1}),0,9.2,0,!1);o.name="core";const a=new Oe;return kt(a,"y",.55),a.position.y=9.2,a.add(E(ae(.25,.25,10.4),e,0,0,0,!1)),a.add(E(ae(10.4,.25,.25),e,0,0,0,!1)),n.add(i,r,s,o,a),n}function qE(n,e=null){const t=new Oe;switch(t.userData.kind=n,t.userData.bossId=e,n){case"swarmer":{const r=H(16735610,{metal:.42,rough:.32,emissive:11149892,eInt:.48}),s=H(2757144,{metal:.5,rough:.38});t.add(E(ae(5.4,1.5,7.2),r,0,3.4,0)),t.add(E(ae(3.2,1.2,2.4),s,0,4.5,1.6)),t.add(E(Vt(.7,6,5),H(16769256,{emissive:16735610,eInt:1.1}),0,4.4,3.4,!1));const o=new Oe;o.position.y=5.6;for(const[a,l]of[[-2.8,-2.2],[2.8,-2.2],[-2.8,2.2],[2.8,2.2]])o.add(E(Ae(1.45,1.45,.14,8),s,a,0,l));kt(o,"y",12),t.add(o);break}case"brute":{const r=H(12077628,{metal:.68,rough:.28}),s=H(4857884,{metal:.55,rough:.36}),o=H(15253626,{metal:.72,rough:.22,emissive:9067032,eInt:.22});t.add(E(ae(9.2,6,11.4),r,0,5.6,0)),t.add(E(ae(7,2.8,5.6),s,0,9.4,1)),t.add(E(ae(11.2,1.6,3.4),o,0,7.2,.2)),t.add(E(ae(2.6,4.4,2.6),s,-4,2.6,3.2)),t.add(E(ae(2.6,4.4,2.6),s,4,2.6,3.2)),t.add(E(ae(2.6,4.4,2.6),s,-4,2.6,-3.2)),t.add(E(ae(2.6,4.4,2.6),s,4,2.6,-3.2)),t.add(E(ae(1.6,.7,3),H(16746598,{emissive:16729122,eInt:.85}),0,9.6,3.8,!1));break}case"shield":{const r=H(6982911,{metal:.45,rough:.3,emissive:3364266,eInt:.35});t.add(E(Ae(2.6,3.2,4.8,6),r,0,3.8,0)),t.add(E(ei(3.6,1.4),H(2767464,{metal:.5,rough:.35}),0,6.6,0));const s=E(Vt(6.4,6,5),H(10405119,{metal:.08,rough:.08,emissive:6988031,eInt:.7,opacity:.3,side:nn}),0,5.2,0,!1);s.name="shield",t.add(s);const o=E(Qe(6.6,.18,6,6),H(12178687,{emissive:6988031,eInt:.9}),0,5.2,0,!1);Yn(o,"ring0",.7),t.add(o);break}case"flanker":{const r=H(16747069,{metal:.42,rough:.28,emissive:11158544,eInt:.35}),s=H(4859920,{metal:.5,rough:.38}),o=E(fi(2.1,10.4,5),r,0,5.4,1);o.rotation.x=Math.PI/2,t.add(o),t.add(E(ae(8.8,.28,2.2),r,0,5.2,-.4)),t.add(E(Ae(1.6,1.8,.5,10),H(8057087,{emissive:2282478,eInt:.8,opacity:.55}),0,3.6,0,!1)),t.add(E(ae(1.4,1.2,2.8),s,0,5.8,-2.6)),t.add(E(Vt(.5,6,5),H(16769200,{emissive:16747069,eInt:1}),0,5.6,4.8,!1));break}case"leech":{const r=H(8141549,{metal:.4,rough:.3,emissive:5972406,eInt:.55}),s=H(3018852,{metal:.5,rough:.36});t.add(E(Ut(3.4),r,0,5,0)),t.add(E(Ae(.5,.7,4.8,6),s,0,2.4,0));const o=E(Qe(4.6,.22,8,16),H(12616956,{emissive:11032055,eInt:1.1}),0,5,0,!1);o.name="emp",Yn(o,"ring0",1.6),t.add(o),t.add(E(Vt(.8,6,5),H(16109822,{emissive:12616956,eInt:1.2}),0,5.2,2.8,!1));break}case"splitter":{const r=H(6809849,{metal:.18,rough:.16,emissive:2282478,eInt:.7}),s=H(1461859,{metal:.4,rough:.32});t.add(E(Ut(4.2),r,0,6.2,0)),t.add(E(ae(3.2,4.6,3.2),s,-3.4,3.2,0)),t.add(E(ae(3.2,4.6,3.2),s,3.4,3.2,0)),t.add(E(vr(2.2),r,0,11.2,0,!1));break}case"shard":{const r=H(10875900,{metal:.16,rough:.14,emissive:6809849,eInt:.85});t.add(E(vr(2.4),r,0,3.6,0,!1)),t.add(E(Ut(1.3),r,0,2.2,0));break}case"boss":{const r=e==="leviathan",s=H(r?1973067:6955056,{metal:.7,rough:.28}),o=H(r?988970:2756632,{metal:.55,rough:.38}),a=H(r?8490232:16731501,{metal:.25,rough:.2,emissive:r?6514417:16724821,eInt:.95});t.add(E(ae(14.5,6.2,22),s,0,6,0)),t.add(E(ae(10.2,3.6,9),o,0,10.2,-1.4)),t.add(E(ae(16.5,2.4,4.8),s,0,6.8,2.2)),t.add(E(ae(3.6,2.8,7.2),o,-8,6.2,1)),t.add(E(ae(3.6,2.8,7.2),o,8,6.2,1)),wn(t,E(Ae(1.2,1.5,6.2,7),o,-4.6,7,9.2)).rotation.x=Math.PI/2,wn(t,E(Ae(1.2,1.5,6.2,7),o,4.6,7,9.2)).rotation.x=Math.PI/2;const l=E(gr(2.6),a,0,12.6,-1.2,!1);l.name="core",t.add(l);const c=E(Qe(4.8,.3,6,14),a,0,12.6,-1.2,!1);Yn(c,"ring0",1.4),t.add(c);const u=E(Vt(13.4,12,8),H(r?10859772:16747168,{metal:.05,rough:.1,emissive:r?6514417:16731501,eInt:.4,opacity:.18,side:nn}),0,7.6,0,!1);u.name="shield",t.add(u);break}}const i=n==="boss"?1.62:n==="brute"||n==="splitter"?1.32:n==="shard"?.95:1.22;return t.scale.setScalar(i),t}function XE(n){if(n==="none")return null;const e=new Oe;if(e.userData.kind=`landmark:${n}`,n==="geothermal"){const t=H(4860444,{metal:.16,rough:.82}),i=H(6961700,{metal:.12,rough:.74}),r=H(16734751,{metal:.08,rough:.28,emissive:16726784,eInt:1.25}),s=H(16756832,{metal:.05,rough:.2,emissive:16742944,eInt:.9,opacity:.55});for(let l=0;l<7;l++){const c=l/7*Math.PI*2,u=E(tn(1.7),l%2?t:i,Math.cos(c)*5.2,1.3,Math.sin(c)*5.2,!1);u.scale.set(1.15,.7,.9),u.rotation.y=c,e.add(u)}const o=E(Ae(2.4,2.8,.7,8),r,0,.7,0,!1);o.name="core",e.add(o);const a=E(ae(6.4,.22,.45),r,.4,1.05,.2,!1);a.rotation.y=.6,a.name="core",e.add(a),e.add(E(ae(4.2,.18,.35),r,-.6,1.02,-1.1,!1)).rotation.y=-.8;for(let l=0;l<3;l++){const c=E(Vt(1.3-l*.18,6,5),s,(l-1)*1.1,3.2+l*1.3,l%2*.6,!1);c.name="steam",c.userData.steam=l,e.add(c)}return e}if(n==="saltflat"){const t=H(16052194,{metal:.18,rough:.22,emissive:16115376,eInt:.28}),i=H(15194024,{metal:.12,rough:.4}),r=H(9073496,{metal:.1,rough:.8}),s=E(Ae(7.2,7.4,.28,6),i,0,.2,0,!1);return e.add(s),e.add(E(Ut(1.5),t,2.6,1.1,-1.4,!1)),e.add(E(Ut(1.15),t,-2.4,.9,1.8,!1)),e.add(E(vr(1.05),t,.3,1.2,2.4,!1)),e.add(E(ae(3.2,.18,.7),t,-.4,.42,-2.6,!1)),e.add(E(tn(1.3),r,4.2,1,2.6,!1)),e.add(E(tn(.9),r,-4,.8,-2.2,!1)),e}if(n==="rapids"){const t=H(15268863,{metal:.04,rough:.16,emissive:12578815,eInt:.75,opacity:.78}),i=H(14218495,{metal:.02,rough:.1,emissive:10148080,eInt:.35,opacity:.32}),r=[[2.2,.85,-1.4,1.5],[-2.4,.7,1.6,1.2],[.4,1,2.4,1.05],[-.8,.8,-2.2,.9],[1.4,.75,.6,.8]];for(const[o,a,l,c]of r){const u=E(Vt(c,6,5),t,o,a,l,!1);u.name="foam",e.add(u)}const s=E(Vt(2.4,7,5),i,.2,2.2,.1,!1);return s.name="steam",e.add(s),e}if(n==="thicket"){const t=H(3811356,{metal:.06,rough:.9}),i=H(1727548,{metal:.03,rough:.8,emissive:867112,eInt:.12}),r=H(2058840,{metal:.03,rough:.78,emissive:1265220,eInt:.1}),s=H(4020792,{metal:.04,rough:.88});[[.2,-.4,8.4,.04],[3.4,1.6,6.6,-.12],[-3.2,1.8,7.2,.1],[2.2,-3.2,5.8,.16],[-2.6,-2.8,6.4,-.08],[4.4,-1.4,5.2,.06],[-4.2,-.6,5.6,-.14]].forEach(([l,c,u,d],f)=>WE(e,l,c,u,d,f%2?i:r,t));const a=E(tn(1.5),s,1.1,1,2.4,!1);return a.scale.set(1.2,.7,1),e.add(a),e.add(E(tn(1.05),s,-2.2,.7,-1.2,!1)),e}if(n==="bridge"){const t=H(9077112,{metal:.28,rough:.55}),i=H(8057087,{emissive:2282478,eInt:.8});return e.add(E(ae(16.5,1.1,6.4),t,0,1.1,0)),e.add(E(ae(16.8,.22,.35),i,0,1.8,3,!1)),e.add(E(ae(16.8,.22,.35),i,0,1.8,-3,!1)),e}if(n==="relic"){const t=H(9071178,{metal:.45,rough:.5}),i=H(16639626,{emissive:16096779,eInt:.7});return e.add(E(Ae(1.4,1.8,7.2,6),t,0,3.8,0)),e.add(E(ae(5.4,.5,.5),t,0,6.4,0)),e.add(E(Ut(1.3),i,0,8,0,!1)),e}if(n==="capacitor"){const t=H(3359061,{metal:.55,rough:.32}),i=H(8057087,{emissive:2282478,eInt:.9});e.add(E(Ae(2.4,2.6,6.4,8),t,0,3.4,0));const r=E(Qe(2.8,.18,8,14),i,0,4.6,0,!1);return Yn(r,"ring0",1.1),e.add(r),e}return null}function $E(){const n=new rn({color:16056063,transparent:!0,opacity:.95,blending:Br,depthWrite:!1}),e=new ht(Ut(2.15),n);return e.scale.set(.85,.85,1.85),e}function YE(){const n=new Oe;n.userData.kind="ridgeRock";const e=H(6051406,{metal:.1,rough:.92}),t=H(4077876,{metal:.12,rough:.9}),i=H(8226446,{metal:.16,rough:.7}),r=H(15199988,{metal:.04,rough:.55,emissive:12965088,eInt:.18}),s=E(fi(4.6,16.5,5),e,.2,8.4,.1);s.rotation.y=.35;const o=E(fi(3.2,12.2,5),t,4.2,6.4,-2.4);o.rotation.set(.08,.7,.12);const a=E(vr(4.4),i,-3.8,6.6,2.2);a.scale.set(1,1.7,.85),a.rotation.z=.18,n.add(s,o,a);const l=E(fi(1.7,3.2,5),r,.2,15.4,.1,!1),c=E(fi(1.2,2.4,5),r,4.1,11.6,-2.3,!1);n.add(l,c);const u=E(ae(3.2,5.4,2.2),t,-1.6,2.8,-3.4);u.rotation.y=.4,n.add(u),n.add(E(ae(2.4,3.6,1.8),e,2.6,2,3.2));const d=[[5.4,1.1,2.2,1.3],[-5.2,.9,-1.6,1.1],[1.4,.8,5,.9],[-2.2,.7,4.4,.75]];for(const[f,h,p,v]of d){const m=E(tn(v),t,f,h,p,!1);m.scale.set(1.1,.7,.9),n.add(m)}return n.scale.setScalar(2.35),n}function KE(){const n=new Oe;n.userData.kind="dune";const e=H(12882506,{metal:.04,rough:.88}),t=H(14727274,{metal:.03,rough:.8}),i=H(9071176,{metal:.08,rough:.84}),r=E(Vt(5.4,8,6),e,0,1.5,0,!1);r.scale.set(1.55,.42,.72),r.rotation.y=.45;const s=E(Vt(3.8,7,5),t,2.4,1.15,-2.2,!1);s.scale.set(1.35,.36,.62),s.rotation.y=-.3;const o=E(ae(8.2,.45,1.3),t,-.6,.7,2.4,!1);return o.rotation.y=.35,n.add(r,s,o),n.add(E(tn(1.4),i,-3.6,1.1,-2.4,!1)),n.add(E(vr(1.1),i,4.2,.9,2.2,!1)),n.scale.setScalar(2.25),n}function JE(n){const e=new Oe;e.userData.kind="cliff";const t=Math.max(3.2,n),i=[H(5916214,{metal:.08,rough:.9}),H(7231040,{metal:.07,rough:.86}),H(4865074,{metal:.1,rough:.92})],r=3;for(let s=0;s<r;s++){const o=t/r,a=E(ae(wt*.98,o*.96,2.4),i[s],0,-t+o*(s+.5),0,!1);e.add(a)}return e}function ZE(n){const e=new Oe;e.userData.kind="salvage";const t=H(15003125,{metal:.92,rough:.18,emissive:12965092,eInt:.7}),i=H(6977156,{metal:.8,rough:.3,emissive:3819092,eInt:.25}),r=H(16765065,{metal:.45,rough:.16,emissive:16756800,eInt:1.25}),s=n==="shower"?2.15:n==="core"?2.45:1.85,o=new Oe;if(o.name="spin",o.userData.spinAxis="y",o.userData.spinSpeed=n==="scrap"?1.6:1.15,n==="scrap"){const d=E(tn(3.1),t,0,.4,0,!1);d.scale.set(1.2,.78,.95),o.add(d),o.add(E(vr(1.7),i,1.8,.6,.5,!1))}else if(n==="core"){const d=E(ae(5.6,2.3,2.9),t,0,.5,0,!1);d.rotation.y=.3,o.add(d),o.add(E(ae(4.1,1.7,2.3),i,.4,2.1,.2,!1)),o.add(E(Ut(1.4),r,-1.6,1.8,.7,!1))}else o.add(E(ae(4.6,1.9,2.5),t,0,.5,0,!1)),o.add(E(tn(1.9),i,2.1,.9,.9,!1)),o.add(E(vr(1.5),r,-1.8,1.1,-.6,!1));const a=E(ae(1.6,.12,.18),r,.4,1.1,.7,!1);a.name="core",o.add(a),e.add(o);const l=E(Qe(n==="core"?3.6:2.9,.18,6,16),H(16765065,{metal:.3,rough:.2,emissive:16757322,eInt:.95,opacity:.85}),0,-1.4,0,!1);Yn(l,"ring0",1.3),e.add(l);const c=E(Qe(n==="core"?4.3:3.5,.1,6,16),H(14148334,{metal:.4,rough:.18,emissive:12965092,eInt:.55,opacity:.55}),0,-1.2,0,!1);Yn(c,"ring1",-.8),e.add(c);const u=E(Vt(1.15,8,6),H(16770992,{metal:.1,rough:.12,emissive:16760918,eInt:1.4,opacity:.9}),0,2.6,0,!1);return u.name="core",e.add(u),e.scale.setScalar(s),e}function QE(n,e){n.traverse(t=>{const i=t;if(!i.isMesh)return;const r=Array.isArray(i.material)?i.material:[i.material];for(const s of r)s instanceof $n&&e(s,i)})}function jE(n,e){const t=n.userData.spinSpeed??2.2;if(n.userData.flatRing){n.quaternion.setFromAxisAngle(mE,e*t),n.quaternion.multiply(Pm);return}const i=n.userData.spinAxis??"z";n.rotation[i]=e*t}function eT(n){if(n.userData.kind!=="windTurbine")return;const e=n.userData.biome==="highland"||n.position.y>=9.2,t=n.getObjectByName("mast"),i=n.getObjectByName("hub"),r=n.getObjectByName("anchor"),s=n.userData.mastH??38,o=e?1.38:1;t&&(t.scale.y=o,t.position.y=s*o/2+1.2),i&&(i.position.y=s*o+1.4),r&&(r.position.y=s*o+3.2)}function $c(n,e,t,i){eT(n),n.traverse(d=>{if((d.name==="spin"||d.name==="ring0"||d.name==="ring1")&&jE(d,e),d.name==="water"){d.position.y=.15+Math.sin(e*2.2+d.id)*.06;const f=d.material;f instanceof $n&&(f.emissiveIntensity=.5+Math.sin(e*3.1)*.16)}if(d.name==="flow"){const f=d.userData.flow??0;d.position.z=-2.4+(e*3.4+f*2.2)%7-1.2}if(d.name==="foam"){d.userData.baseY===void 0&&(d.userData.baseY=d.position.y);const f=.86+Math.sin(e*5.2+d.id)*.16;d.scale.setScalar(f),d.position.y=d.userData.baseY+Math.sin(e*4.4+d.id)*.12}if(d.name==="steam"){const f=d.userData.steam??0;d.position.y=3.1+f*1.25+(e*1.4+f)%2.4;const h=d.material;h instanceof $n&&(h.opacity=.22+Math.sin(e*2.4+f)*.1,h.transparent=!0)}});const r=.72+Math.sin(e*3.1)*.28,s=[];n.traverse(d=>{d.name==="core"&&s.push(d)});for(const d of s){d.userData.baseScaleX===void 0&&(d.userData.baseScaleX=d.scale.x,d.userData.baseScaleY=d.scale.y,d.userData.baseScaleZ=d.scale.z);const f=.94+r*.1;d.scale.set(d.userData.baseScaleX*f,d.userData.baseScaleY*f,d.userData.baseScaleZ*f);const h=d;if(h.isMesh&&h.material instanceof $n){const p=h.material.userData.baseEmissiveIntensity??1;h.material.emissiveIntensity=p*(.75+r*.55)}}const o=n.getObjectByName("head");o&&i?.angle!==void 0&&(o.rotation.y=Math.PI/2-i.angle);const a=i?.recoil??0;n.traverse(d=>{if(d.name!=="barrel"&&!d.name.startsWith("barrel"))return;const f=d.userData.restX??d.position.x,h=d.userData.restY??d.position.y,p=d.userData.restZ??d.position.z;d.userData.restX=f,d.userData.restY=h,d.userData.restZ=p,d.position.set(f,h,p);const v=a*2.6;d.userData.recoilAxis==="y"?d.position.y-=v*.45:d.translateZ(-v)});const l=i?.firing??!1,c=i?.unpowered??!1;(c||l||!!n.userData.wasUnpowered||!!n.userData.wasFiring)&&QE(n,(d,f)=>{const h=d.userData.baseEmissiveIntensity??d.emissiveIntensity,p=d.userData.baseColor??d.color.getHex();f.name!=="core"&&(d.emissiveIntensity=h),d.color.setHex(p),l&&(f.name==="muzzleGlow"||f.parent?.name==="muzzle")&&(d.emissiveIntensity=h*1.8+.4),c&&(d.emissiveIntensity*=.12,d.color.multiplyScalar(.42))}),n.userData.wasUnpowered=c,n.userData.wasFiring=l}let Ft=null;const qs=new Map,yi=new Map,Ir=new Map,za=new Map,bo=new Map,wo=new Map,Ha=new Map,Wa=[],ki=new Oe,dn=new Oe,Mi=new Oe,ur=new Oe,Ms=new Oe;let _i=null,Ul="";const Xi=new y2,ni=new Be,Lm=new Oi(new U(0,1,0),0);let Dm=-1,op="",gs=0;function xr(n,e,t=0){const i=Je(n,e);return new U(i.x,t*18,i.y)}function _r(n){return(n?.elevation??.25)*(26/18)}function ic(n){if(!Ft)return;const e=Math.min(window.devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;Ft.renderer.setPixelRatio(e),Ft.renderer.setSize(t,i,!1),Ft.camera.aspect=t/Math.max(1,i),Ft.camera.updateProjectionMatrix()}function tT(){return{x:0,y:0,zoom:.78,zoomTarget:.78,tilt:.98}}function nT(n){if(Ft&&Ft.canvas===n)return Ft;const e=new Cm({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});e.setClearColor(461586,1),e.shadowMap.enabled=!0,e.shadowMap.type=Lo,e.outputColorSpace=Ln,e.toneMapping=Bc,e.toneMappingExposure=1.28;const t=new sm;t.fog=new Zd(461586,1600,4200);const i=new Vn(48,1,2,3200);t.add(Mi,ur,Ms,ki,dn);const r=new pm(12049663,2759696,.78);t.add(r);const s=new Cs(16769720,1.72);s.position.set(180,320,90),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=20,s.shadow.camera.far=900,s.shadow.camera.left=-420,s.shadow.camera.right=420,s.shadow.camera.top=420,s.shadow.camera.bottom=-420,t.add(s);const o=new Cs(9099519,.52);o.position.set(-160,90,-140),t.add(o);const a=new Cs(16761994,.22);return a.position.set(40,60,180),t.add(a),Ft={renderer:e,scene:t,camera:i,canvas:n},ic(n),Ft}function iT(n){Mi.clear(),qs.clear(),yi.clear();const e=vE();for(const t of n.tiles.values()){const i=Math.max(.08,t.elevation),r=new ht(e,_E(t.biome,t.q,t.r)),s=xr(t.q,t.r,0),o=Math.max(7,i*26);r.position.set(s.x,o*.5,s.z),r.scale.set(At*.985,o,At*.985),r.receiveShadow=!0,r.castShadow=t.impassable,r.userData.hex={q:t.q,r:t.r};const a=r.material;r.userData.baseColor=a.color.clone(),r.userData.baseEmissive=a.emissive.clone(),r.userData.fog=t.visible?0:t.explored?.42:1,Mi.add(r),qs.set(de(t.q,t.r),r);const l=i*26;if(t.resource){const c=HE(t.resource);c.scale.multiplyScalar(t.resource==="iron"?1.12:1.05),c.position.set(s.x,l,s.z),Mi.add(c),yi.set(`res_${t.q}_${t.r}`,c)}if(t.portal){const c=VE();c.position.set(s.x,l,s.z),Mi.add(c),yi.set(`portal_${t.q}_${t.r}`,c)}if(t.biome==="ridge"||t.impassable){const c=YE();c.scale.y*=1.12,c.position.set(s.x,l,s.z),Mi.add(c),yi.set(`rock_${t.q}_${t.r}`,c)}else if(t.biome==="desert"&&!t.resource){const c=KE();c.position.set(s.x+4,l,s.z-3),Mi.add(c),yi.set(`dune_${t.q}_${t.r}`,c)}else if(!t.resource&&!t.portal&&t.biome!=="hq"){const c=GE(t.biome);c&&(c.scale.multiplyScalar(1.85),c.position.set(s.x,l,s.z),Mi.add(c),yi.set(`mark_${t.q}_${t.r}`,c))}if(t.landmark&&t.landmark!=="none"){const c=XE(t.landmark);c&&(c.scale.multiplyScalar(t.landmark==="thicket"?1.65:1.8),c.position.set(s.x,l,s.z),Mi.add(c),yi.set(`land_${t.q}_${t.r}`,c))}rT(n,t,s,l)}Dm=n.seed}function rT(n,e,t,i){const r=sd(0,0,At*.92),s=new Oe;let o=0;for(let a=0;a<6;a++){const l=r[a],c=r[(a+1)%6],u=(l.x+c.x)*.5,d=(l.y+c.y)*.5;let f,h=1/0;for(const g of Pt(e)){const _=n.tiles.get(de(g.q,g.r));if(!_)continue;const b=Je(_.q,_.r),M=Math.hypot(b.x-(t.x+u),b.y-(t.z+d));M<h&&(h=M,f=_)}const p=(e.elevation-(f?.elevation??0))*26;if(p<4.5)continue;const v=JE(p),m=Math.atan2(u,d);v.position.set(u,0,d),v.rotation.y=m,s.add(v),o+=1}o&&(s.position.set(t.x,i,t.z),Mi.add(s),yi.set(`skirt_${e.q}_${e.r}`,s))}const ap=new st(1713203),sT=new st(2371652);function oT(n){for(const e of n.tiles.values()){const t=de(e.q,e.r),i=qs.get(t);if(!i)continue;const r=i.material,s=e.visible?0:e.explored?.46:1,o=typeof i.userData.fog=="number"?i.userData.fog:s,a=o+(s-o)*.16;i.userData.fog=a;const l=i.userData.baseColor,c=i.userData.baseEmissive;l&&(r.color.copy(l),e.claimed||r.color.multiplyScalar(.62),r.color.lerp(a>.7?ap:sT,a)),c&&r.emissive.copy(c).lerp(ap,a),e.visible?(r.emissiveIntensity=e.claimed?.08:.02,e.biome==="stream"&&(r.emissive.setHex(1732505),r.emissiveIntensity=.18+Math.sin(n.time*2.4+e.q)*.06)):e.explored?r.emissiveIntensity=.03:r.emissiveIntensity=.01+Math.sin(n.time*1.4+e.q*.7+e.r)*.008;const u=b0(e),d=n.mode==="build"&&!!n.buildKind&&hd(n.buildKind)&&n.phase!=="combat"&&e.visible&&kr(n,n.buildKind,e)===null;for(const f of["res","portal","rock","dune","mark","land","skirt"]){const h=yi.get(`${f}_${e.q}_${e.r}`);if(!h)continue;const p=d&&(f==="mark"||f==="land"||f==="dune");h.visible=u&&(e.visible||f==="rock"||f==="skirt")&&!p,h.traverse(v=>{const m=v;if(!m.isMesh)return;const g=Array.isArray(m.material)?m.material:[m.material];for(const _ of g){const b=_;!b||!("opacity"in b)||(e.visible?(b.userData.fogBaseOpacity===void 0&&(b.userData.fogBaseOpacity=b.opacity),b.transparent=b.userData.fogBaseOpacity<1,b.opacity=b.userData.fogBaseOpacity):(b.userData.fogBaseOpacity===void 0&&(b.userData.fogBaseOpacity=b.opacity),b.transparent=!0,b.opacity=Math.min(b.userData.fogBaseOpacity,.28)))}})}}}function vs(n,e){const t=n.tiles.get(de(e.q,e.r)),i=xr(e.q,e.r,_r(t)),r=Ir.get(e.id)?.getObjectByName("anchor");if(r){const s=new U;return r.getWorldPosition(s),s}return i.y+=e.kind==="pylon"?28:16,i}function cp(n,e,t,i=14){const r=[];for(let s=0;s<=i;s++){const o=s/i,a=n.clone().lerp(e,o);a.y-=Math.sin(Math.PI*o)*t,r.push(a)}return r}function aT(n){const e=new Set;for(const t of n.structures.values()){e.add(t.id);let i=Ir.get(t.id);const r=`${t.kind}:${t.tier}:${t.branch??"-"}`;(!i||i.userData.key!==r)&&(i&&ur.remove(i),i=lf(t.kind,t.tier,t.branch),i.userData.key=r,ur.add(i),Ir.set(t.id,i));const s=n.tiles.get(de(t.q,t.r)),o=xr(t.q,t.r,_r(s)),a=Math.max(0,t.dropT??0),l=a>0?Math.sin((1-a/.46)*Math.PI)*10+a*16:0;i.position.set(o.x,o.y+l,o.z);const c=t.flash>.28?1+(t.flash-.28)*.18:1;i.scale.setScalar((a>0?.82+(1-a/.46)*.18:1)*c),i.userData.biome=s?.biome??"plains";const u=ot(t.kind);$c(i,n.time,.016,{firing:t.firing,recoil:t.recoil,angle:t.angle,unpowered:u.isLoad&&!t.powered}),t.kind==="hq"&&TE(i,ud(n),n.time),(t.empT??0)>0&&i.traverse(d=>{const f=d;if(!f.isMesh)return;const h=f.material;h&&"emissiveIntensity"in h&&(h.emissiveIntensity=.2+Math.abs(Math.sin(n.time*28))*1.4)})}for(const[t,i]of Ir)e.has(t)||(ur.remove(i),Ir.delete(t))}function cT(n){const e=new Set;for(const t of n.enemies){e.add(t.id);let i=za.get(t.id);i||(i=qE(t.kind,t.bossId),ur.add(i),za.set(t.id,i));const r=t.path[Math.min(t.pathIndex,Math.max(0,t.path.length-1))],s=r?n.tiles.get(de(r.q,r.r)):void 0,o=_r(s)*18+2;i.position.set(t.x,o,t.y);const a=rd(t.x,t.y),l=n.tiles.get(de(a.q,a.r));if(i.visible=kd(l),t.pathIndex<t.path.length){const d=t.path[t.pathIndex],f=Je(d.q,d.r);i.rotation.y=Math.atan2(f.x-t.x,f.y-t.y)}i.traverse(d=>{if(d.isMesh){const f=d.material;f&&"emissiveIntensity"in f&&(f.emissiveIntensity=t.hitFlash>0?1.6:f.emissiveIntensity)}});const c=t.recoil*2.2;i.position.x-=c,(t.kind==="flanker"||t.kind==="leech")&&(i.position.y+=3.2+Math.sin(n.time*6+t.x)*.6);const u=i.getObjectByName("shield");u&&(u.visible=t.shield>.4),$c(i,n.time,.016,{recoil:t.recoil})}for(const[t,i]of za)e.has(t)||(ur.remove(i),za.delete(t))}function lT(n){const e=new Set,t=Array.isArray(n.drops)?n.drops:[];for(const i of t){e.add(i.id);let r=Ha.get(i.id);r||(r=ZE(i.size),ur.add(r),Ha.set(i.id,r));const s=n.tiles.get(de(i.q,i.r)),o=(s?.elevation??.25)*26,a=Math.min(1,i.age/.42),l=Math.sin(a*Math.PI)*(i.size==="core"?16:12),c=a<1?a:1,u=8.5+Math.sin(n.time*2.6+i.x)*1.1;r.position.set(i.x,o+3.4+l*(1-c*.15)+u*c,i.y),r.visible=!!(s&&(s.visible||s.explored)),$c(r,n.time+i.age)}for(const[i,r]of Ha)e.has(i)||(ur.remove(r),Ha.delete(i))}function Fl(n){return n===3?{core:15984895,glow:12616956}:n===2?{core:8057087,glow:2282478}:{core:16760952,glow:16096779}}function uT(n){n.traverse(e=>{const t=e;t.isMesh&&t.geometry.dispose()})}function dT(n){const e=new Set;for(const i of n.wires){e.add(i.id);const r=n.structures.get(i.a),s=n.structures.get(i.b);if(!r||!s)continue;const o=vs(n,r),a=vs(n,s),l=6+o.distanceTo(a)*.04,c=cp(o,a,l),u=new ia(c),d=i.tier===3?1.85:i.tier===2?1.5:1.2,f=n.selectedWireId===i.id,h=new bi(u,22,f?d*1.55:d,6,!1),p=new bi(u,22,f?d*5.2:d*2.35,8,!1),v=new bi(u,18,8.4,8,!1);let m=bo.get(i.id);if(m){const D=m.getObjectByName("core"),L=m.getObjectByName("halo");let k=m.getObjectByName("hit");D.geometry.dispose(),L.geometry.dispose(),D.geometry=h,L.geometry=p,k?(k.geometry.dispose(),k.geometry=v):(k=new ht(v,new rn({transparent:!0,opacity:0,depthWrite:!1})),k.name="hit",m.add(k)),k.userData.wireId=i.id}else{m=new Oe;const D=Fl(i.tier),L=new ht(h,new $n({color:D.core,emissive:D.glow,emissiveIntensity:.2,metalness:.55,roughness:.42}));L.name="core";const k=new ht(p,new rn({color:D.glow,transparent:!0,opacity:0,blending:Br,depthWrite:!1}));k.name="halo";const G=new ht(v,new rn({transparent:!0,opacity:0,depthWrite:!1}));G.name="hit",G.userData.wireId=i.id,m.add(L,k,G),Ms.add(m),bo.set(i.id,m)}const g=m.getObjectByName("core"),_=m.getObjectByName("halo"),b=g.material,M=_.material,T=Fl(i.tier),A=i.flowW>.4||i.load>.01||r.powered||s.powered;if(i.overloaded||i.load>1){const D=.55+Math.sin(n.time*16)*.45;b.color.setHex(16739194),b.emissive.setHex(16724821),b.emissiveIntensity=.7+D,b.metalness=.35,b.roughness=.28,M.color.setHex(16724821),M.opacity=.28+D*.22,_.visible=!0}else if(!A)b.color.setHex(i.tier===3?7037568:i.tier===2?3822944:6965810),b.emissive.setHex(0),b.emissiveIntensity=0,b.metalness=.35,b.roughness=.72,M.opacity=0,_.visible=!1;else{const D=Math.min(1.2,i.load),L=i.load>.82?Math.sin(n.time*(10+D*8))*.25:0;b.color.setHex(T.core),b.emissive.setHex(i.load>.82?16765056:T.glow),b.emissiveIntensity=.85+D*.9+L,b.metalness=.45,b.roughness=.22,M.color.setHex(i.load>.82?16761165:T.glow),M.opacity=.16+D*.28+Math.max(0,L)*.2,_.visible=!0}if(n.selectedWireId===i.id){const D=.55+Math.sin(n.time*8.4)*.18;b.emissive.setHex(16639626),b.emissiveIntensity=Math.max(b.emissiveIntensity,1.55),M.color.setHex(16639626),M.opacity=D,_.visible=!0}const x=fT(m,T.glow),S=n.time*.62%1;for(let D=0;D<x.children.length;D++){const L=x.children[D],k=(S+D/x.children.length)%1,G=Math.min(.985,k+.04),Q=u.getPointAt(k),F=u.getPointAt(G);L.position.copy(Q),L.position.y+=2.6,L.lookAt(F.x,F.y+2.6,F.z);const N=L.children[0].material;N.color.setHex(n.selectedWireId===i.id?16777215:A?16774864:15265526),N.opacity=A?.96:.78}}for(const[i,r]of bo)e.has(i)||(Ms.remove(r),uT(r),bo.delete(i));const t=new Set;for(const i of n.pipes){t.add(i.id);const r=n.structures.get(i.a),s=n.structures.get(i.b);if(!r||!s)continue;const o=vs(n,r),a=vs(n,s);o.y-=4,a.y-=4;const l=new ia(cp(o,a,4+o.distanceTo(a)*.03)),c=n.selectedPipeId===i.id,u=new bi(l,14,c?1.35:.9,5,!1),d=new bi(l,12,7.6,6,!1);let f=wo.get(i.id);if(f){f.geometry.dispose(),f.geometry=u;let p=f.getObjectByName("hit");p?(p.geometry.dispose(),p.geometry=d):(p=new ht(d,new rn({transparent:!0,opacity:0,depthWrite:!1})),p.name="hit",f.add(p)),p.userData.pipeId=i.id}else{f=new ht(u,new $n({color:12886122,metalness:.45,roughness:.4}));const p=new ht(d,new rn({transparent:!0,opacity:0,depthWrite:!1}));p.name="hit",p.userData.pipeId=i.id,f.add(p),Ms.add(f),wo.set(i.id,f)}const h=f.material;c?(h.color.setHex(16639626),h.emissive.setHex(16498468),h.emissiveIntensity=.85+Math.sin(n.time*8)*.2):(h.color.setHex(12886122),h.emissive.setHex(0),h.emissiveIntensity=0)}for(const[i,r]of wo)t.has(i)||(Ms.remove(r),r.geometry.dispose(),wo.delete(i));for(;Wa.length<n.pulses.length;){const i=$E();Ms.add(i),Wa.push(i)}for(let i=0;i<Wa.length;i++){const r=Wa[i],s=n.pulses[i];if(!s){r.visible=!1;continue}const o=n.wires.find(b=>b.id===s.wireId),a=o?n.structures.get(o.a):void 0,l=o?n.structures.get(o.b):void 0;if(!o||!a||!l){r.visible=!1;continue}const c=vs(n,a),u=vs(n,l),d=(s.t%1+1)%1,f=c.clone().lerp(u,d);f.y-=Math.sin(Math.PI*d)*(6+c.distanceTo(u)*.04),r.visible=!0,r.position.copy(f);const h=Fl(o.tier),p=r.material;o.overloaded||o.load>1?p.color.setHex(16739194):p.color.setHex(h.core);const v=.9+Math.min(1.1,o.load)*.55;r.scale.set(.85*v,.85*v,1.85*v);const m=d+(s.speed>=0?.04:-.04),g=Math.max(0,Math.min(1,m)),_=c.clone().lerp(u,g);_.y-=Math.sin(Math.PI*g)*(6+c.distanceTo(u)*.04),r.lookAt(_)}}function fT(n,e){let t=n.getObjectByName("chevrons");if(t)return t;t=new Oe,t.name="chevrons";for(let i=0;i<5;i++){const r=new Oe,s=new rn({color:e,transparent:!0,opacity:1,depthWrite:!1}),o=new ht(new na(2.7,6.4,3),s);o.rotation.x=Math.PI/2,o.renderOrder=6;const a=new ht(new na(2.15,5.2,3),s);a.rotation.x=Math.PI/2,a.position.z=3.1,a.renderOrder=6,r.add(o,a),t.add(r)}return n.add(t),t}function hT(n){ki.clear();for(const e of n.structures.values()){if(!e.firing)continue;const i=Ir.get(e.id)?.getObjectByName("muzzle");if(!i)continue;const r=new x2(16773570,2.6,30),s=new U;i.getWorldPosition(s),r.position.copy(s),ki.add(r)}for(const e of n.projectiles){const t=new st(e.color);if(e.kind==="rail"||e.kind==="arc"||e.kind==="prism"){const i=new vn().setFromPoints([new U(e.x,16,e.y),new U(e.tx,14,e.ty)]),r=new ef(i,new Hc({color:t,transparent:!0,opacity:.9}));if(ki.add(r),e.kind==="prism"&&(e.arc??0)>.4){const s=new ht(new Qr(.35+e.arc*.55,.35+e.arc*.55,Math.max(1,Math.hypot(e.tx-e.x,e.ty-e.y)),6),new rn({color:t,transparent:!0,opacity:.28+Math.min(.4,e.arc*.2)}));s.position.set((e.x+e.tx)/2,15,(e.y+e.ty)/2),s.lookAt(e.tx,14,e.ty),s.rotateX(Math.PI/2),ki.add(s)}}else{const i=new ht(new ra(e.kind==="mortar"||e.kind==="napalm"?2.4:1.5,8,8),new $n({color:t,emissive:t,emissiveIntensity:1.2})),r=e.kind==="mortar"?16+Math.sin(Math.min(1,e.life)*Math.PI)*(18+e.arc*10):14;i.position.set(e.x,r,e.y),ki.add(i)}}for(const e of n.particles){const t=new ht(e.kind==="ring"?new mr(e.size*.6,e.size,16):new ra(Math.max(.6,e.size*.35),6,6),new rn({color:e.color,transparent:!0,opacity:Math.max(0,e.life/e.maxLife),side:nn}));t.position.set(e.x,12+(e.z??0),e.y),e.kind==="ring"&&(t.rotation.x=-Math.PI/2),ki.add(t)}for(const e of n.packets){const t=new ht(new Wc(e.refined?2.8:2.1),new $n({color:e.kind==="crystal"?14132991:e.kind==="rare"?8257490:14673906,emissive:e.refined?16096779:e.kind==="crystal"?11037695:8965358,emissiveIntensity:e.refined?1.15:.8}));t.position.set(e.x,18,e.y),ki.add(t)}if(n.selectedHex){const e=n.tiles.get(de(n.selectedHex.q,n.selectedHex.r)),t=xr(n.selectedHex.q,n.selectedHex.r,_r(e)),i=n.selectedStructureId?n.structures.get(n.selectedStructureId):void 0,r=i?Im(i.tier,i.branch):16055295,s=new ht(new mr(At*.72,At*.86,6),new rn({color:r,side:nn}));s.rotation.x=-Math.PI/2,s.rotation.z=Math.PI/6,s.position.set(t.x,t.y+1.2,t.z),ki.add(s)}}function _o(n,e,t,i=1.6,r=At*.96){const s=Je(n.q,n.r),o=n.elevation*26+i,a=sd(s.x,s.y,r).map(u=>new U(u.x,o,u.y)),l=new vn().setFromPoints(a);return new YM(l,new Hc({color:e,transparent:!0,opacity:t,depthWrite:!1}))}function pT(n){const e=[];for(const i of n.tiles.values()){if(!i.claimed)continue;const r=Je(i.q,i.r),s=i.elevation*26+1.8,o=sd(r.x,r.y,At*.98),a=Pt(i);for(let l=0;l<6;l++){const c=a[l];if(n.tiles.get(de(c.q,c.r))?.claimed)continue;const d=Je(c.q,c.r);let f=0,h=1/0;for(let m=0;m<6;m++){const g=(o[m].x+o[(m+1)%6].x)/2,_=(o[m].y+o[(m+1)%6].y)/2,b=Math.hypot(g-d.x,_-d.y);b<h&&(h=b,f=m)}const p=o[f],v=o[(f+1)%6];e.push(p.x,s,p.y,v.x,s,v.y)}}const t=new vn;return t.setAttribute("position",new pt(e,3)),new $M(t,new Hc({color:6222079,transparent:!0,opacity:.95}))}function mT(n){const e=n.selectedStructureId;if(!e)return;const t=n.structures.get(e);if(!t)return;const i=n.tiles.get(de(t.q,t.r)),r=xr(t.q,t.r,_r(i)),s=ot(t.kind);if(Pc(t)||t.kind==="capacitor"){const o=Math.max(.02,Math.min(1,t.powerFill??0)),a=o>=.98,l=a?.92:.55+Math.sin(n.time*9)*.22,c=a?16498468:2282478,u=new ht(new mr(At*.58,At*.74,40,1,-Math.PI/2,Math.PI*2*o),new rn({color:c,transparent:!0,opacity:l,side:nn,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(r.x,r.y+1.6,r.z),dn.add(u)}if(s.isTurret&&(t.specialCharge??0)>.02){const o=(t.specialCharge??0)>=.995,a=.35+Math.sin(n.time*(o?8.5:4.2))*(o?.28:.12),l=new ht(new mr(At*.78,At*(o?1.02:.9),36),new rn({color:o?16639626:16096779,transparent:!0,opacity:a,side:nn,depthWrite:!1,blending:Br}));l.rotation.x=-Math.PI/2,l.position.set(r.x,r.y+1.9,r.z),dn.add(l)}}function gT(n,e){n.traverse(i=>{const r=i;r.isMesh&&(r.material=new rn({color:8057087,transparent:!0,opacity:.78,depthWrite:!1}),r.castShadow=!1,r.renderOrder=4)}),n.scale.setScalar(1.18)}function vT(){for(const n of[...dn.children]){if(n===_i){dn.remove(n);continue}n.traverse(e=>{const t=e;(t.isMesh||e.isLine||e.isLineSegments)&&t.geometry?.dispose()}),dn.remove(n)}}function xT(n){vT(),dn.add(pT(n)),mT(n);const e=.45+Math.sin(n.time*4.2)*.35;if(n.phase!=="combat")for(const r of n.tiles.values())!jl(n,r)||!kd(r)||dn.add(_o(r,16765802,.35+e*.55,2.1,At*.9));if((n.mode==="wire"||n.mode==="pipe")&&n.phase!=="combat"){for(const s of n.tiles.values())!s.claimed||!s.visible||dn.add(_o(s,8246268,.28,1.8,At*.98));const r=n.mode==="wire"?n.wireFromId:n.pipeFromId;for(const s of n.structures.values()){const o=n.tiles.get(de(s.q,s.r));if(!o?.visible)continue;let a=!0;if(r&&n.mode==="wire"?(a=cc(n,r,s.id)===null||Os(n,r,s.id)===null,s.id===r&&(a=!0)):r&&(a=Os(n,r,s.id)===null,s.id===r&&(a=!0)),!a)continue;const l=s.id===r?16639626:s.kind==="extractor"?16756810:61695;dn.add(_o(o,l,.95,2.6,At*.9))}}if(n.mode==="build"&&n.buildKind&&n.phase!=="combat"){const r=hd(n.buildKind);for(const s of n.tiles.values()){if(!s.visible||kr(n,n.buildKind,s)!==null)continue;const o=.72+Math.sin(n.time*5.2+s.q)*.18,a=r?ca(n,n.buildKind,s):.5,l=r?E1(a):8057087;dn.add(_o(s,l,.98,2.4,At*.94));const c=xr(s.q,s.r,_r(s)),u=r?4.2:2.6,d=new ht(new mr(At*.74,At*.96,6),new rn({color:l,transparent:!0,opacity:o,depthWrite:!1,side:nn}));d.rotation.x=-Math.PI/2,d.rotation.z=Math.PI/6,d.position.set(c.x,c.y+u,c.z),dn.add(d);const f=new ht(new tf(At*.72,6),new rn({color:l,transparent:!0,opacity:r?.42+a*.28:.28+o*.12,depthWrite:!1,side:nn}));f.rotation.x=-Math.PI/2,f.rotation.z=Math.PI/6,f.position.set(c.x,c.y+u-.25,c.z),dn.add(f)}}_T(n);const i=n.pendingBuildHex;if(n.mode==="build"&&n.buildKind&&i&&n.phase!=="combat"){const r=n.tiles.get(de(i.q,i.r)),s=r&&r.visible&&kr(n,n.buildKind,i)===null;if(r&&s){dn.add(_o(r,16639626,.98,2.4,At*.96));const o=`${n.buildKind}`;(!_i||Ul!==o)&&(_i&&dn.remove(_i),_i=lf(n.buildKind,0,null),Ul=o,gT(_i));const a=xr(r.q,r.r,_r(r));_i.position.set(a.x,a.y+2.4+Math.sin(n.time*2.4)*.8,a.z),dn.add(_i);const l=new ht(new Qr(1.1,3.4,22,10,1,!0),new rn({color:8057087,transparent:!0,opacity:.28,blending:Br,depthWrite:!1,side:nn}));l.position.set(a.x,a.y+14,a.z),dn.add(l);const c=ot(n.buildKind),u=c.isTurret?c.attackRange:c.wireRange;if(u>0){const d=new ht(new mr(u*At*1.55,u*At*1.68,48),new rn({color:6222079,transparent:!0,opacity:.45,side:nn,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.set(a.x,a.y+1.4,a.z),dn.add(d)}}}else _i&&(_i=null,Ul="")}function _T(n){const e=pd(n.seed),t=An[e],i=Je(0,0),r=Je(t.q,t.r),s=r.x-i.x,o=r.y-i.y,a=Math.hypot(s,o)||1,l=s/a,c=o/a,u=n.buildKind==="windTurbine"&&n.mode==="build";for(const d of n.tiles.values()){if(!d.visible&&!d.explored)continue;const f=ql(n,d);if(!f&&!(u&&ca(n,"windTurbine",d)>=.82))continue;const h=xr(d.q,d.r,_r(d));for(let p=0;p<(f?4:3);p++){const v=(n.time*(f?22:14)+p*6+d.q*3)%26-13,m=new ht(new Zr(f?11:7.2,f?.42:.28,f?.42:.28),new rn({color:15792639,transparent:!0,opacity:f?.82:.48,depthWrite:!1,blending:Br}));m.position.set(h.x+l*v,h.y+8.4+p*1.35,h.z+c*v),m.rotation.y=Math.atan2(-c,l),dn.add(m)}}}function MT(n,e,t,i){if(!Ft)return;Number.isFinite(e.zoomTarget)||(e.zoomTarget=e.zoom),e.zoom+=(e.zoomTarget-e.zoom)*.18,gs=Math.max(gs*.86,n.shake);const r=gs?(Math.random()-.5)*gs*1.8:0,s=gs?(Math.random()-.5)*gs*1.2:0,o=720/Math.max(Ps,e.zoom),a=e.tilt;Ft.camera.position.set(e.x+r,90+o*Math.sin(a),e.y+o*Math.cos(a)+s),Ft.camera.lookAt(e.x,8,e.y),Ft.camera.aspect=t/Math.max(1,i),Ft.camera.updateProjectionMatrix()}function yT(n,e,t){const i=nT(n),r=[...e.tiles.values()].map(s=>s.landmark).join("");(e.seed!==Dm||qs.size!==e.tiles.size||r!==op)&&(iT(e),op=r),oT(e);for(const s of yi.values())s.visible&&$c(s,e.time);aT(e),cT(e),lT(e),dT(e),hT(e),xT(e),MT(e,t,n.clientWidth,n.clientHeight),i.renderer.render(i.scene,i.camera)}function Yc(n,e,t,i){if(!Ft)return null;const r=new U(e,t,i);r.project(Ft.camera);const s=n.clientWidth,o=n.clientHeight;return{x:(r.x*.5+.5)*s,y:(-r.y*.5+.5)*o,visible:r.z<1&&r.x>=-1.2&&r.x<=1.2&&r.y>=-1.2&&r.y<=1.2}}function ST(n,e,t){const i=[],r=e.pendingBuildHex;if(e.mode==="build"&&e.buildKind&&r&&e.phase!=="combat"){const s=e.tiles.get(de(r.q,r.r));if(s&&kd(s)&&kr(e,e.buildKind,r)===null){const o=ot(e.buildKind),a=kr(e,e.buildKind,r),l=Je(s.q,s.r),c=Yc(n,l.x,s.elevation*26+22,l.y);if(c?.visible){const u=`${o.costIron} Fe${o.costCrystal?` · ${o.costCrystal} ◆`:""}`;i.push({id:"build",x:c.x,y:c.y,kind:"build",label:a==="Hex is unclaimed"?"Unclaimed":`${o.short} · ${u}`,sub:"",ok:a===null,icon:e.buildKind})}}}return i}function $u(n,e,t){if(!Ft)return null;const i=n.getBoundingClientRect();ni.x=(e-i.left)/i.width*2-1,ni.y=-((t-i.top)/i.height)*2+1,Xi.setFromCamera(ni,Ft.camera);const r=[];for(const l of wo.values()){const c=l.getObjectByName("hit");c&&r.push(c)}const s=Xi.intersectObjects(r,!1),o=s[0]?.object.userData.pipeId;if(!o)return null;const a=s[0].point;return{pipeId:o,end:a.x+a.z>=0?"b":"a",dist:s[0].distance}}function Yu(n,e,t){if(!Ft)return null;const i=n.getBoundingClientRect();ni.x=(e-i.left)/i.width*2-1,ni.y=-((t-i.top)/i.height)*2+1,Xi.setFromCamera(ni,Ft.camera);const r=[];for(const l of bo.values()){const c=l.getObjectByName("hit");c&&r.push(c)}const s=Xi.intersectObjects(r,!1),o=s[0]?.object.userData.wireId;if(!o)return null;const a=s[0].point;return{wireId:o,end:a.x+a.z>=0?"b":"a",dist:s[0].distance}}function Oo(n,e,t,i){if(!Ft)return null;const r=n.getBoundingClientRect();ni.x=(e-r.left)/r.width*2-1,ni.y=-((t-r.top)/r.height)*2+1,Xi.setFromCamera(ni,Ft.camera);const s=Xi.intersectObjects([...qs.values()],!1);if(s[0]?.object.userData.hex)return s[0].object.userData.hex;const o=new U;if(Xi.ray.intersectPlane(Lm,o)){let a=null,l=At*1.2;for(const c of qs.values()){const u=Math.hypot(c.position.x-o.x,c.position.z-o.z);u<l&&(l=u,a=c.userData.hex)}return a}return null}function bT(n){const e=Ir.get(n);if(!e)return null;const t=[],i=[];return e.traverse(r=>{r.name&&(i.push(r.name),(r.name==="barrel"||r.name.startsWith("barrel"))&&t.push(r.name))}),{key:String(e.userData.key??""),barrels:t,nodes:i}}function Nm(n,e,t){if(!Ft)return null;const i=n.getBoundingClientRect();ni.x=(e-i.left)/i.width*2-1,ni.y=-((t-i.top)/i.height)*2+1,Xi.setFromCamera(ni,Ft.camera);const r=new U;return Xi.ray.intersectPlane(Lm,r)?{x:r.x,y:r.z}:null}function wT(n){return{cam:n,pointers:new Map,panLast:null,pinchDist:0,pinchZoom:n.zoom,downAt:0,downPos:null,moved:!1,hold:!1,holdTimer:0,holdBlocked:!1,infoFired:!1,dragKind:"none",dragId:null,dragEnd:"a",dragWorld:null}}function Ku(n,e,t,i){return Nm(t,n,e)??{x:0,y:0}}function ET(n,e,t,i){const r={passive:!1},s=a=>({x:a.clientX,y:a.clientY});n.addEventListener("pointerdown",a=>{if(a.preventDefault(),n.setPointerCapture(a.pointerId),i.onFirstTouch(),t.pointers.set(a.pointerId,s(a)),t.pointers.size===1)t.downAt=performance.now(),t.downPos=s(a),t.moved=!1,t.hold=!1,t.holdBlocked=!1,t.infoFired=!1,t.holdTimer=0,t.panLast=s(a),t.dragKind="none",t.dragId=null,t.dragWorld=null;else if(t.pointers.size===2){const l=[...t.pointers.values()];t.pinchDist=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y),t.pinchZoom=t.cam.zoom,t.cam.zoomTarget=t.cam.zoom,t.panLast=null}},r),n.addEventListener("pointermove",a=>{if(!t.pointers.has(a.pointerId))return;if(a.preventDefault(),t.pointers.set(a.pointerId,s(a)),t.pointers.size===2){const c=[...t.pointers.values()],u=Math.hypot(c[0].x-c[1].x,c[0].y-c[1].y);if(t.pinchDist>8&&u>8){const d=lp(t.cam.zoom*(u/t.pinchDist),Ps,Wo);t.cam.zoom=d,t.cam.zoomTarget=d,t.pinchDist=u}t.moved=!0;return}const l=s(a);if(t.downPos&&Math.hypot(l.x-t.downPos.x,l.y-t.downPos.y)>10&&(t.holdBlocked=!0),t.downPos&&Math.hypot(l.x-t.downPos.x,l.y-t.downPos.y)>16&&(t.moved=!0),i.onHoverHex?.(Oo(n,l.x,l.y,t.cam)),t.hold&&t.dragKind!=="none"&&t.dragId){t.dragWorld=Ku(l.x,l.y,n,t.cam);return}if(t.moved&&t.panLast&&t.dragKind==="none"){const c=l.x-t.panLast.x,u=l.y-t.panLast.y;t.cam.x-=c/t.cam.zoom,t.cam.y-=u/t.cam.zoom,t.panLast=l}else t.panLast=l},r);const o=a=>{if(!t.pointers.has(a.pointerId))return;a.preventDefault();const l=s(a);if(t.pointers.delete(a.pointerId),t.pointers.size<2&&(t.pinchDist=0),t.pointers.size===0){const c=e();if(t.dragKind!=="none"&&t.dragId){const u=Oo(n,l.x,l.y,t.cam),f=(u?c.tiles.get(`${u.q},${u.r}`):void 0)?.structureId??null;t.dragKind==="wire"?i.onRerouteWire(t.dragId,t.dragEnd,f):i.onReroutePipe(t.dragId,t.dragEnd,f)}else if(!t.moved&&t.hold&&t.downPos&&c.mode==="wire"){const u=Yu(n,l.x,l.y),d=$u(n,l.x,l.y);u?i.onDeleteLink?.("wire",u.wireId):d&&i.onDeleteLink?.("pipe",d.pipeId)}else if(!t.moved&&!t.hold&&t.downPos){const u=Oo(n,l.x,l.y,t.cam),d=Yu(n,l.x,l.y),f=$u(n,l.x,l.y);u?i.onTapHex(u,Ku(l.x,l.y,n,t.cam),d,f):i.onTapEmpty?.()}t.panLast=null,t.downPos=null,t.hold=!1,t.holdBlocked=!1,t.infoFired=!1,t.dragKind="none",t.dragId=null,t.dragWorld=null}};n.addEventListener("pointerup",o,r),n.addEventListener("pointercancel",o,r),n.addEventListener("contextmenu",a=>a.preventDefault()),n.addEventListener("touchstart",a=>a.preventDefault(),r),n.addEventListener("touchmove",a=>a.preventDefault(),r),n.addEventListener("wheel",a=>{a.preventDefault();const l=a.deltaY>0?.92:1.08;t.cam.zoomTarget=lp((t.cam.zoomTarget||t.cam.zoom)*l,Ps,Wo)},r)}function TT(n,e,t,i,r){if(!n.downPos||n.moved||n.holdBlocked||n.pointers.size!==1||n.hold)return;n.holdTimer+=i;const s=performance.now()-n.downAt,o=Oo(e,n.downPos.x,n.downPos.y,n.cam),a=o?t.tiles.get(`${o.q},${o.r}`):void 0;if(a?.structureId){if(s<400||n.infoFired)return;n.hold=!0,n.infoFired=!0,r?.(a.structureId);return}if(s<280)return;const l=Ku(n.downPos.x,n.downPos.y,e,n.cam);if(t.phase!=="combat"){if(t.mode==="wire"){const c=lc(t,l.x,l.y,22/n.cam.zoom),u=hc(t,l.x,l.y,16/n.cam.zoom);(c||u)&&(n.hold=!0);return}if(n.hold=!0,t.mode==="inspect"){const c=lc(t,l.x,l.y,22/n.cam.zoom);if(c){n.dragKind="wire",n.dragId=c.wireId,n.dragEnd=c.end,n.dragWorld=l;return}}if(t.mode==="pipe"||t.mode==="inspect"){const c=hc(t,l.x,l.y,16/n.cam.zoom);c&&(n.dragKind="pipe",n.dragId=c.pipeId,n.dragEnd=c.end,n.dragWorld=l)}}}function lp(n,e,t){return Math.max(e,Math.min(t,n))}const AT={pulse:"Bullet Storm — a rapid overdrive burst that shreds nearby enemies.",tesla:"EMP Chain Nova — arcs every enemy in range, slows them, and dumps a heavy shock.",railgun:"Orbital Hyper-Beam — a piercing lance that cuts a line through the wave.",mortar:"Cluster Barrage — three splash shells drop on the densest packs.",prism:"Solar Flare — the beam forks and burns up to three targets.",cryo:"Flash Freeze Pulse — freezes every enemy in range for 2 seconds."},RT={damage:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="7.2"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/><path d="M12 2.6v3.2M12 18.2v3.2M2.6 12h3.2M18.2 12h3.2"/><path d="M16.8 7.2 19.4 4.6M4.6 19.4l2.6-2.6"/></svg>',range:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="M12 3.8v2.2M20.2 12h-2.2"/></svg>',rate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.2 2.8 6.4 13.1h5.1L10.6 21.2l7.2-11.2h-5.2z"/><path d="M4.2 8.4h3.1M3.4 12h2.6M4.2 15.6h3.1"/></svg>',power:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.4 2.6 6.8 13h4.6L10.2 21.4 17.4 10.6h-4.8z"/><path d="M4.4 18.6c1.6-2.4 3.2.8 4.8-1.4"/></svg>',util:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.4 2.6 6.8 13h4.6L10.2 21.4 17.4 10.6h-4.8z"/><path d="M18.6 16.4a4.2 4.2 0 1 1-1.4-3.1"/><path d="M18.8 12.2v3.2h-3.1"/></svg>',cost:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.2 19.2 7.4v9.2L12 20.8 4.8 16.6V7.4z"/><path d="M12 8.1 15.4 12 12 15.9 8.6 12z"/></svg>',special:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.1 14.2 8.6 20.2 9.1 15.7 13l1.5 5.8L12 16.1 6.8 18.8 8.3 13 3.8 9.1 9.8 8.6z"/><path d="M18.8 3.4v2.4M20 4.6h-2.4"/></svg>'};function Um(n){return RT[n]}function Kc(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function CT(n){return n==="crystal"?{value:"0.55/s",name:"crystal"}:n==="rare"?{value:"0.35/s",name:"rare cores"}:{value:"1.6/s",name:"iron"}}const PT="Damage is the hit value of each shot. DPS is that damage times shots per second. Power saturation scales both: a starved turret fires slower and hits softer, while a 100% juiced gun deals its full listed damage.",IT="Range is the firing or coverage radius in hexes. Each upgrade tier adds about 8% reach, and some Tier 3 paths stretch it further. Terrain does not block shots, but fog hides targets until the hex is revealed.",LT="Fire rate is shots per second, the inverse of the cycle interval. Power ratio scales the cooldown, so an underpowered turret cycles slower than its listed rate.",uf="Watts flow from generators through wires to every connected load. Underpowered machines receive a reduced power ratio and run weak. At 100% juiced the machine is fully supplied, turrets fire at full rate, and Overcharge can arm.",DT="Utilization is the share of this generator's Watt output currently drawn by connected loads. Near 100% the grid is tight. Crossing 100%, or a brownout, throttles every load on the network.",NT="Build cost is the iron, crystal, and rare spent to place or upgrade. Extractor yield is ore per second once the mine is powered and piped home. Salvage is the refund when you sell.";function Fm(n){const e=n?Rc[n]:void 0,t=n?AT[n]:void 0;return`Staying at 100% power charges the turret's Overcharge Special over about 4.4 seconds. At full charge, tap Overdrive or wait a moment for it to fire.${e&&t?` This turret's special is ${e}: ${t}`:""} Dropping below full juice drains the charge.`}function km(n,e){return e==="waterMill"?n?.landmark==="rapids"?"This mill sits in fast whitewater, so the wheel turns harder than on a calm reach.":"Water Mills draw power from river current, drop, and how tightly the channel is pinched.":e==="windTurbine"?n?.biome==="highland"?"This turbine stands on an exposed crest where airflow stays strong.":"Wind Turbines follow exposure, ridge height, sheltered lee, and channeled passes.":e==="solarArray"?n?.biome==="desert"||n?.landmark==="saltflat"?"This array sits under open glare with little shade on the panels.":"Solar Arrays follow open sky, salt glare, cliff shade, and canopy cover.":e==="fusion"?n?.landmark==="geothermal"?"This reactor sits on a steam fissure and draws heat straight from the ground.":"Fusion Reactors follow ground heat, cooling water, and nearby crystal veins.":"Generator output follows the geography of the hex it occupies."}function Om(n,e){const t=e>0?n/e:n;return{kind:"damage",label:"Damage",value:`${n.toFixed(0)} · ${t.toFixed(0)} DPS`,title:"Damage / DPS",body:PT}}function Fr(n,e="Range"){return{kind:"range",label:e,value:`${n.toFixed(1)} hx`,title:"Range",body:IT}}function Bm(n){return{kind:"rate",label:"Fire Rate",value:`${(n>0?1/n:0).toFixed(1)}/s`,title:"Fire Rate / Speed",body:LT}}function yn(n,e="Power"){return{kind:"power",label:e,value:n,title:"Power",body:uf}}function UT(n,e,t,i){return{kind:"util",label:"Utilization",value:i?`${Math.round(n)}% HOT`:`${Math.round(n)}%`,title:"Utilization %",body:`${DT} This generator is drawing ${Math.round(e)} W of ${Math.round(t)} W.`}}function Wr(n,e="Cost"){return{kind:"cost",label:e,value:n,title:e==="Yield"?"Yield":e==="Salvage"?"Salvage":"Cost / Yield / Salvage",body:NT}}function Gr(n,e,t){return{kind:"special",label:e,value:n,title:e,body:t}}function FT(n){const e=ot(n),t=[Wr(Kc(e.costIron,e.costCrystal))];return e.isGenerator?(t.push(yn(`+${pn(e.genW)}`,"Output")),t.push(Gr("Geo","Terrain",km(void 0,n)))):n==="capacitor"?(t.push(yn(`${id} J`,"Capacity")),t.push(yn("0 W","Draw"))):n==="extractor"?(t.push(yn(pn(e.drawW),"Draw")),t.push(Wr("1.6/s Fe","Yield")),t.push(Fr(Go,"Pipe"))):n==="pylon"?(t.push(yn(pn(e.drawW),"Draw")),t.push(Fr(e.wireRange,"Wire"))):e.isTurret?(t.push(Om(e.damage,e.fireInterval)),t.push(Fr(e.attackRange)),t.push(Bm(e.fireInterval)),t.push(yn(`${e.drawW}–${e.drawW+e.fireDrawW} W`,"Draw")),t.push(Gr(Rc[n]??"Overcharge","Special",Fm(n)))):t.push(yn(pn(e.drawW),"Draw")),t}function kT(n){const e=On[n];return[Wr(e.costIron||e.costCrystal?`${Kc(e.costIron,e.costCrystal)} / link`:"Free / link"),yn(`${e.capacityW} W`,"Capacity"),Fr(e.range,"Range"),Gr(e.lossPerHex>0?`${(e.lossPerHex*100).toFixed(1)}%/hx`:"None","Line Loss",uf)]}function zm(n,e){const t=ot(e.kind),i=n.tiles.get(de(e.q,e.r)),r=[];if(t.isTurret&&(r.push(Om(Gp(e,n),t.fireInterval)),r.push(Fr(Wp(e,n))),r.push(Bm(t.fireInterval))),t.isGenerator&&i){r.push(yn(`+${pn(ua(e,i,n))}`,"Output"));const s=bd(n,e,i);r.push(UT(s.pct,s.drawnW,s.maxW,s.overload)),r.push(Gr("Live","Terrain",km(i,e.kind)))}else if(e.kind==="capacitor")r.push(yn(`${Math.round(e.storedJ)} / ${la(e)} J`,"Capacity")),Op(e)>0&&r.push(yn(pn(Ns(e)),"Draw"));else if(Pc(e)){const s=Cc(e),o=Sd(e),a=Math.round(Math.max(0,Math.min(1,e.powerFill??0))*100);if(r.push(yn(`${Math.round(o)}/${Math.round(s)} W`,a>=100?"Juiced":"Power")),ot(e.kind).isTurret){const l=Xt(e);r.push(yn(`${l.drawW}–${l.drawW+l.fireDrawW} W`,"Draw"))}}else r.push(yn(pn(Ns(e)),"Draw"));if(e.kind==="extractor"&&i){const s=CT(i.resource),o=T0(n,e.id);r.push(Wr(o?s.value:"No pipe","Yield"))}if(t.isTurret){const s=Math.round(Math.max(0,Math.min(1,e.specialCharge??0))*100);r.push(Gr(`${s}%`,"Special",Fm(e.kind)))}if(e.kind!=="hq"){const s=vd(e);r.push(Wr(Kc(s.iron,s.crystal),"Salvage"))}return r}function OT(n){if((n.selectedPipeId?n.pipes.find(s=>s.id===n.selectedPipeId):void 0)&&!n.selectedHex)return[Gr("Linked","Yield","This Resource Pipe is carrying ore toward HQ. Delete it to snip the route; extractors stop delivering if no path remains."),Fr(Go,"Pipe"),Wr("Free","Cost"),yn("No Watts","Power")];const t=n.selectedWireId?n.wires.find(s=>s.id===n.selectedWireId):void 0;if(t&&!n.selectedHex){const s=On[t.tier];return[yn(`${Math.round(t.flowW)} / ${t.capacityW} W`,"Flow"),Fr(s.range,"Range"),Wr(s.costIron||s.costCrystal?Kc(s.costIron,s.costCrystal):"Free","Cost"),Gr(t.overloaded?"Overload":"Stable","Special",t.overloaded?"This wire is overloaded. Flow above capacity heats the line and can brown out the loads behind it.":uf)]}const i=n.selectedStructureId,r=i?n.structures.get(i):void 0;if(r?.kind==="hq"){const s=n.tiles.get(de(r.q,r.r)),o=s?ua(r,s,n)+(n.relicBonusW||0):0;return[yn(`+${pn(Math.max(1,Math.round(o)))}`,"Base Output"),yn(`${Math.round(n.grid.demandW)} W`,"Grid Load")]}return r?zm(n,r):[]}const BT={hq:"core",waterMill:"generators",windTurbine:"generators",solarArray:"generators",fusion:"generators",pylon:"utility",capacitor:"utility",extractor:"extractor",pulse:"turrets",tesla:"turrets",railgun:"turrets",mortar:"turrets",cryo:"turrets",prism:"turrets"},zT={generators:"Generators",utility:"Utility",extractor:"Extractor",turrets:"Turrets",core:"Command",wire:"Wire",enemy:"Enemy Intel"},HT={pulse:"Fast twin-barrel autocannon. High fire rate, short reach.",tesla:"Chain lightning that jumps between nearby enemies.",railgun:"Long-range hyper-lance. Slow, heavy single shots.",mortar:"Arcing splash shells that punish clustered packs.",cryo:"Chill field with modest damage and a strong slow.",prism:"Ramping beam that cooks armor the longer it holds."},up={hq:"Anchors the grid. Surplus Watts during waves charge the next Base Tier.",waterMill:"Must sit on a river hex. Output follows current, drop, and channel width.",windTurbine:"Output follows exposure, ridge height, and channeled airflow.",solarArray:"Output follows open sky, glare, and cliff shade.",fusion:"Output follows heat, cooling water, and nearby crystal veins.",pylon:"Extends wire and pipe range. Draws 5 W to stay live.",capacitor:"Stores surplus joules to ride out a brownout.",extractor:"Must sit on an iron, crystal, or rare resource node. Draws 40 W."},WT={1:"Short local links between nearby nodes. Free copper, 600 W cap — fine for early guns, tight for railguns.",2:"Heavy trunk lines. Longer reach, 1800 W, and lower line loss for mid-game clusters.",3:"Ultra-high-wattage backbone. 5200 W, longest range, and zero line loss for late-wave grids."};function wc(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function GT(n){const e=ot(n);return e.isGenerator?`Generates ${pn(e.genW)}`:n==="capacitor"?"Stores 1800 J · no idle draw":e.isTurret?`Draws ${pn(e.drawW)} idle · ${pn(e.drawW+e.fireDrawW)} firing`:`Draws ${pn(e.drawW)}`}function VT(n){return n.tier>=2?n.branch==="b"?{label:"T3B",cls:"is-t3b"}:{label:"T3A",cls:"is-t3a"}:n.tier>=1?{label:"T2",cls:"is-t2"}:{label:"T1",cls:"is-t1"}}function qT(n,e){if(n.kind==="hq"){if(!e)return"HQ upgrades only by charging surplus Watts during waves.";const s=aa(e.hqTier),o=s===null?`Core Charge ${Es(e.hqChargeKJ)} kJ · MAX`:`Core Charge ${Es(e.hqChargeKJ)} / ${Es(s)} kJ`,a=e.phase==="combat"&&e.hqChargeRateW>.5?`+${Math.round(e.hqChargeRateW)} W charging`:e.phase==="combat"?"0 W · grid at capacity":"Charges during waves";return`Base Tier ${e.hqTier} · ${o} · ${a}. Surplus Watts during waves fill the core and raise the next Base Tier.`}const t=gd(n),i=Vp(n.kind),r=Xt(n);if(!t){const s=i?.find(o=>o.id===n.branch);return s?`Max tier · ${s.name} · ${r.behavior}`:`Max tier · ${r.behavior}`}return n.tier>=1&&i?`Now: ${r.behavior} · Path A ${i[0].name} ${Ef(n,"a")} / Path B ${i[1].name} ${Ef(n,"b")} · ${wc(t.iron,t.crystal,t.rare??0)}`:`Now: ${r.behavior} · Next: ${L1(n)} · ${wc(t.iron,t.crystal,t.rare??0)}`}function Hm(n){const e=ot(n),t=BT[n],i=[];return up[n]&&i.push(up[n]),e.isTurret&&i.push(HT[n]??e.blurb),{icon:n,name:e.name,category:zT[t],categoryId:t,cost:wc(e.costIron,e.costCrystal),power:GT(n),body:e.blurb,extras:i,stats:FT(n)}}function XT(n){const e=On[n];return{icon:"wire",name:e.name,category:"Wire",categoryId:"wire",cost:e.costIron||e.costCrystal?`${wc(e.costIron,e.costCrystal)} / link`:"Free / link",power:`${e.capacityW} W max`,body:WT[n],extras:[e.lossPerHex>0?`Line loss ${(e.lossPerHex*100).toFixed(1)}% / hex`:"No line loss"],stats:kT(n),tierLabel:`T${n}`,tierClass:n===3?"is-t3a":n===2?"is-t2":"is-t1"}}function Wm(n,e){const t=Hm(e.kind),i=n.tiles.get(de(e.q,e.r)),r=e.kind==="hq"?{label:`Base T${n.hqTier}`,cls:n.hqTier>=3?"is-t3a":n.hqTier>=2?"is-t2":"is-t1"}:VT(e),s=[...t.extras,`${Xt(e).name}: ${Xt(e).behavior}`,qT(e,n)];let o="";if(i&&ot(e.kind).isGenerator){const a=bd(n,e,i);o=`Utilization ${Math.round(a.pct)}% · ${Math.round(a.drawnW)} W / ${Math.round(a.maxW)} W`,s.unshift(a.affinity)}else if(Pc(e)){const a=Cc(e),l=Sd(e),c=Math.round(Math.max(0,Math.min(1,e.powerFill??0))*100),u=e.kind==="capacitor"?"J":"W";if(o=`Power ${Math.round(l)} ${u} / ${Math.round(a)} ${u} (${c}%)`,ot(e.kind).isTurret){const d=Rc[e.kind]??"Overcharge",f=Math.round(Math.max(0,Math.min(1,e.specialCharge??0))*100);o+=` · ${d} ${f}%`}}else o=`${Math.ceil(e.hp)} HP · ${pn(Ns(e))}`;if(i&&ot(e.kind).isGenerator)t.power=`Output ${pn(ua(e,i,n))}`;else if(ot(e.kind).isTurret){const a=Xt(e);t.power=`Draws ${pn(a.drawW)} idle · ${pn(a.drawW+a.fireDrawW)} firing`}else t.power=`Draws ${pn(Ns(e))}`;return{...t,extras:s,stats:zm(n,e),tierLabel:r.label,tierClass:r.cls,live:o}}function dp(n,e,t){const i=Ud[n];return{icon:"inspect",name:Sx(n,t??(n==="boss"?e>=10?"leviathan":"titan":null)),category:"Enemy Intel",categoryId:"enemy",cost:i.role,power:i.traits,body:i.traits,extras:[`Counter: ${i.counter}`,"Paths stay hidden — read the threat, not the route."],stats:[{kind:"special",label:"Role",value:i.role.split(" ")[0]??i.role,title:"Role",body:i.role},{kind:"damage",label:"Trait",value:n==="boss"?"Core":n==="brute"?"Armor":n==="shield"?"Shield":n==="leech"?"EMP":n==="splitter"?"Split":n==="flanker"?"Hover":"Swarm",title:"Trait",body:i.traits},{kind:"range",label:"Counter",value:n==="shield"?"Tesla":n==="brute"||n==="boss"?"Rail":n==="leech"?"HV":n==="flanker"?"Cryo":n==="splitter"?"Mortar":"Pulse",title:"Counter",body:i.counter}],live:n==="boss"?`${kc(t)} · wave ${e}`:`Wave ${e} threat`}}const $T={catGenerators:`<svg viewBox="0 0 24 24" aria-hidden="true">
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
  </svg>`},Gm=new Map,Vm=new Set;let Ga=!1,Ju=!1;const YT=["hq","waterMill","windTurbine","solarArray","fusion","pylon","capacitor","extractor","pulse","tesla","railgun","mortar","cryo","prism"],KT={1:16096779,2:3718648,3:12616956};function JT(n,e){const t=new ia([new U(-9,1.1,.2),new U(-3.4,3.4,2.2),new U(2.8,2.1,-1.6),new U(9,1.3,.4)]),i=new Oe,r=new ht(new bi(t,28,e,8,!1),new $n({color:n,metalness:.72,roughness:.26,emissive:n,emissiveIntensity:.42})),s=new ht(new bi(t,24,e*2.1,8,!1),new rn({color:n,transparent:!0,opacity:.22,depthWrite:!1}));return i.add(s,r),i}function ZT(){const n=new ia([new U(-8.5,1.4,0),new U(-2.2,2.6,1.8),new U(3.4,1.8,-1.2),new U(8.5,1.5,.2)]),e=new Oe,t=new ht(new bi(n,26,1.15,10,!1),new $n({color:3462041,metalness:.55,roughness:.32,emissive:366185,emissiveIntensity:.28})),i=new ht(new Vc(1.45,.28,8,16),new $n({color:11006928,metalness:.7,roughness:.22,emissive:3462041,emissiveIntensity:.3}));return i.rotation.y=Math.PI/2,i.position.set(-8.5,1.4,0),e.add(t,i),e}function QT(n){if(n==="pipe")return{root:ZT(),disposeGeo:!0};if(n==="wire1"||n==="wire2"||n==="wire3"){const e=Number(n.slice(-1));return{root:JT(KT[e],e===3?.72:e===2?.58:.46),disposeGeo:!0}}return{root:lf(n,0,null),disposeGeo:!1}}function jT(n,e){n.traverse(t=>{const i=t;if(!i.isMesh)return;e&&i.geometry.dispose();const r=Array.isArray(i.material)?i.material:[i.material];for(const s of r)s.dispose()})}function e3(n,e){const t=new Jr().setFromObject(e),i=t.getSize(new U),r=t.getCenter(new U);e.position.sub(r),e.position.y+=i.y*.08;const o=Math.max(i.x,i.y,i.z,1)*.72/Math.tan(wM.degToRad(n.fov*.5));n.position.set(o*.78,o*.62,o*.78),n.near=Math.max(.1,o/40),n.far=o*8,n.lookAt(0,i.y*.04,0),n.updateProjectionMatrix()}function t3(n,e,t,i){const{root:r,disposeGeo:s}=QT(i);e.add(r),e3(t,r),n.render(e,t);const o=n.domElement.toDataURL("image/png");return e.remove(r),jT(r,s),o.startsWith("data:image/png")?o:null}function n3(){for(const n of Vm)n()}function qm(n){return Gm.get(n)??null}function i3(n){Vm.add(n),Ju&&n()}function r3(){if(Ga||Ju)return;Ga=!0;const n=[...YT,"wire1","wire2","wire3","pipe"];let e=null;try{e=new Cm({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"})}catch{Ga=!1;return}e.setClearColor(0,0),e.setPixelRatio(1),e.setSize(160,160,!1),e.outputColorSpace=Ln,e.toneMapping=Bc,e.toneMappingExposure=1.48;const t=new sm;t.add(new pm(15924223,2371652,1.55));const i=new Cs(16777215,2.15);i.position.set(8,14,10),t.add(i);const r=new Cs(16773570,.85);r.position.set(4,3,12),t.add(r);const s=new Cs(6809849,1.05);s.position.set(-10,6,-8),t.add(s);const o=new Vn(32,1,.1,240);let a=0;const l=()=>{if(!e)return;const c=n[a];if(!c){e.dispose(),e.forceContextLoss(),Ju=!0,Ga=!1,n3();return}try{const u=t3(e,t,o,c);u&&Gm.set(c,u)}catch{}a+=1,requestAnimationFrame(l)};requestAnimationFrame(l)}const Xm="hexvolt-onboard",Lr=[{id:"generators",label:"Generators",short:"Gen",icon:"catGenerators",kinds:["waterMill","windTurbine","solarArray","fusion"]},{id:"utility",label:"Utility",short:"Util",icon:"catUtility",kinds:["pylon","capacitor"]},{id:"extractor",label:"Extractor",short:"Mine",icon:"catExtractor",kinds:["extractor"]},{id:"turrets",label:"Turrets",short:"Guns",icon:"catTurrets",kinds:["pulse","tesla","railgun","mortar","cryo","prism"]}],df=Lr.flatMap(n=>n.kinds);function rc(n){for(const e of Lr)if(e.kinds.includes(n))return e.id;return"generators"}const s3={hq:"HQ",waterMill:"Mill",windTurbine:"Wind",solarArray:"Solar",fusion:"Fusion",pylon:"Pylon",capacitor:"Cap",extractor:"Mine",pulse:"Pulse",tesla:"Tesla",railgun:"Rail",mortar:"Mortar",cryo:"Cryo",prism:"Prism"},bs={inspect:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.2"/><path d="M16 16.5 20.2 20.7"/></svg>',build:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h16"/><path d="M7 20V10l5-4 5 4v10"/><path d="M10 20v-5h4v5"/></svg>',wire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12c3-6 5 6 8 0s5 6 8 0"/><circle cx="4" cy="12" r="1.4" fill="currentColor"/><circle cx="20" cy="12" r="1.4" fill="currentColor"/></svg>',pipe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h7v8H4z"/><path d="M13 10h7v4h-7"/><path d="M11 12h2"/></svg>',expand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3.4 19.2 7.5v9L12 20.6 4.8 16.5v-9z"/><path d="M12 8.2v7.6M8.2 12h7.6"/></svg>',upgrade:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V6"/><path d="M6.5 11.5 12 6l5.5 5.5"/></svg>',...$T,sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3.2L12 18V6L7.2 10H4z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.6 7a7 7 0 0 1 0 10"/></svg>',mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3.2L12 18V6L7.2 10H4z"/><path d="m16 10 5 5M21 10l-5 5"/></svg>',speed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12a7 7 0 1 0 2-4.9"/><path d="M5 5v4h4"/><path d="M12 12l3.2-2"/></svg>',reroll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 5v5h-5"/></svg>',iron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 18 5 9l4-4h6l4 4-2 9H7z"/></svg>',crystal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 18 9l-6 12L6 9l6-6z"/></svg>',rare:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/></svg>',close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',hq:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 20 8v8l-8 5-8-5V8z"/><circle cx="12" cy="12" r="2.4"/></svg>',elev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18 12 6l8 12"/><path d="M8 18h8"/></svg>'},o3=[{mode:"build",label:"Build",aria:"Build"},{mode:"wire",label:"Wires",aria:"Wires & Pipes"}],Zu=[{title:"Claim the frontier",body:"Tap a glowing frontier hex, then press Expand to claim it."},{title:"Power the guns",body:"Open Wires & Pipes, tap a source, then tap a target. Tap a wire to flip its flow."},{title:"Hold the HQ",body:"Waves launch when the countdown ends. Building locks until the wave clears."}];let rt=null,I=null,Rr=null,ys=!1,Hi=0,fp=0,Qu="",Wi=!1,ju=!1,or="generators";const Eo=new Map;let Bo=null,kl={hp:"",iron:"",crystal:"",rare:"",grid:"",wave:""};const ed=new WeakMap;function hp(n){return n==="plains"?"Plains":n==="desert"?"Salt Flats":n==="stream"?"River":n==="highland"?"Mesa":n==="ridge"?"Canyon":"HQ"}function a3(n){const e=Math.max(0,Math.ceil(n)),t=Math.floor(e/60),i=e%60;return`${t}:${i.toString().padStart(2,"0")}`}function c3(n,e){const t=n.structures.get(e);if(!t)return null;const i=ot(t.kind);if(t.kind==="hq")return ud(n);if(t.kind==="capacitor"){const r=Math.max(1,la(t));return Math.max(0,Math.min(1,t.storedJ/r))}return i.isTurret||i.isLoad||t.kind==="extractor"?Math.max(0,Math.min(1,t.powerFill??0)):null}function Cr(n,e,t=0){const i=[`${n} Fe`];return e>0&&i.push(`${e} ◆`),t>0&&i.push(`${t} ✦`),i.join(" · ")}function pp(n){const e=ot(n);if(e.isGenerator)return`+${pn(e.genW)}`;const t=e.drawW+e.fireDrawW;return pn(t>0?t:e.drawW)}function tt(n,e){n.textContent!==e&&(n.textContent=e)}function ir(n,e,t){if(kl[t]===e){tt(n,e);return}const i=kl[t]!=="";kl[t]=e,tt(n,e),i&&(n.classList.remove("is-pop"),n.offsetWidth,n.classList.add("is-pop"))}function $m(){try{navigator.vibrate?.(12)}catch{}}function Ym(n){I&&(I.infoIcon.innerHTML=bs[n.icon]??"",I.infoIcon.className=`hv-info-ico hv-info-${n.categoryId}`,tt(I.infoTitle,n.name),tt(I.infoBadge,n.category),I.infoBadge.className=`hv-badge hv-info-badge hv-info-${n.categoryId}`,n.tierLabel?(I.infoTier.hidden=!1,tt(I.infoTier,n.tierLabel),I.infoTier.className=`hv-info-tier ${n.tierClass??""}`):I.infoTier.hidden=!0,Km(I.infoStats,n.stats),n.live?(I.infoLive.hidden=!1,tt(I.infoLive,n.live)):I.infoLive.hidden=!0,tt(I.infoBody,n.body),I.infoExtras.replaceChildren(...n.extras.map(e=>K("p","hv-info-extra",e))),I.infoCard.className=`hv-info-card hv-glass hv-info-${n.categoryId}`)}function sa(n,e){I&&(Bo=e,Ym(n),lt(I.info,"is-on",!0),I.infoCard.classList.remove("is-glitch"),I.infoCard.offsetWidth,I.infoCard.classList.add("is-glitch"),$m(),rt?.onInfoOpen?.())}function td(){Bo=null,I&&(lt(I.info,"is-on",!1),nd())}function ff(n,e){const t=n.structures.get(e.id);t&&sa(Wm(n,t),{kind:"placed",id:t.id})}function l3(n){if(!(!Bo||!I)&&Bo.kind==="placed"){const e=n.structures.get(Bo.id);if(!e){td();return}Ym(Wm(n,e))}}function nd(){I&&lt(I.statTip,"is-on",!1)}function u3(n){I&&(I.statTipIcon.innerHTML=Um(n.kind),I.statTipIcon.className=`hv-stat-tip-ico hv-stat-${n.kind}`,tt(I.statTipTitle,n.title),tt(I.statTipBody,n.body),I.statTipCard.className=`hv-stat-tip-card hv-glass hv-stat-${n.kind}`,lt(I.statTip,"is-on",!0),$m(),rt?.onInfoOpen?.())}function d3(n,e){let t=0,i=0,r=0,s=!1;const o=()=>{s=!1,window.clearTimeout(t)};n.addEventListener("pointerdown",a=>{a.stopPropagation(),s=!0,i=a.clientX,r=a.clientY,window.clearTimeout(t),t=window.setTimeout(()=>{s&&u3(ed.get(n)??e)},380)}),n.addEventListener("pointermove",a=>{s&&Math.hypot(a.clientX-i,a.clientY-r)>10&&o()}),n.addEventListener("pointerup",a=>{a.stopPropagation(),o()}),n.addEventListener("pointercancel",o),n.addEventListener("pointerleave",o),n.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation()}),n.addEventListener("contextmenu",a=>{a.preventDefault(),a.stopPropagation()})}function Km(n,e){const t=e.map(s=>`${s.kind}:${s.label}`).join("|"),i=[...n.querySelectorAll(".hv-stat-sq")];if(!(n.dataset.key===t&&i.length===e.length)){n.dataset.key=t,n.dataset.count=String(e.length),n.hidden=e.length===0,n.replaceChildren(...e.map(s=>{const o=K("button",`hv-stat-sq hv-stat-${s.kind}`);o.type="button",o.dataset.kind=s.kind,o.dataset.label=s.label,o.setAttribute("aria-label",`${s.title}: ${s.value}`);const a=K("span","hv-stat-ico");a.innerHTML=Um(s.kind);const l=K("b","hv-stat-val",s.value),c=K("span","hv-stat-lab",s.label);return o.append(a,l,c),ed.set(o,s),d3(o,s),o}));return}e.forEach((s,o)=>{const a=i[o];if(!a)return;ed.set(a,s);const l=a.querySelector(".hv-stat-val");l&&tt(l,s.value),a.setAttribute("aria-label",`${s.title}: ${s.value}`)})}function sc(n,e,t){let i=0,r=0,s=0,o=!1,a=!1;const l=()=>{a=!1,window.clearTimeout(i)};n.addEventListener("pointerdown",c=>{a=!0,o=!1,r=c.clientX,s=c.clientY,window.clearTimeout(i),i=window.setTimeout(()=>{a&&(o=!0,e())},400)}),n.addEventListener("pointermove",c=>{a&&Math.hypot(c.clientX-r,c.clientY-s)>10&&l()}),n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),n.addEventListener("pointerleave",l),n.addEventListener("click",c=>{if(o){c.preventDefault(),c.stopPropagation(),o=!1;return}t()}),n.addEventListener("contextmenu",c=>c.preventDefault())}function lt(n,e,t){n.classList.toggle(e,t)}function Jm(){try{return localStorage.getItem(Xm)==="1"}catch{return!1}}function f3(){try{localStorage.setItem(Xm,"1")}catch{}}function K(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function Mn(n){const e=K("span","hv-svg");return e.innerHTML=bs[n]??"",e.setAttribute("aria-hidden","true"),e}function zo(n,e){const t=K("span","hv-chip-thumb");t.dataset.thumb=n;const i=qm(n);if(i){const r=document.createElement("img");r.src=i,r.alt="",r.draggable=!1,t.append(r)}else t.append(Mn(e));return t}function h3(){for(const n of document.querySelectorAll("[data-thumb]")){const e=n.dataset.thumb,t=e?qm(e):null;if(!t)continue;const i=document.createElement("img");i.src=t,i.alt="",i.draggable=!1,n.replaceChildren(i)}}function p3(n,e){return n==="wire2"||n==="wire3"?n:n==="upgrade2"||n==="upgrade3"||n==="hq4"?"hq":e}function xt(n,e){const t=K("button",n);return t.type="button",t.setAttribute("aria-label",e),t}function Zm(){if(!I)return;const n=Hi>=1&&Hi<=3&&!Jm();if(lt(I.onboard,"is-on",n),!n)return;const e=Zu[Hi-1];e&&(tt(I.onboardStep,`Step ${Hi} / 3`),tt(I.onboardTitle,e.title),tt(I.onboardBody,e.body),I.onboardNext.replaceChildren(document.createTextNode(Hi>=3?"Done":"Next")))}function mp(){f3(),Hi=0,Zm(),rt?.onDismissOnboard()}function Ho(n){ju=n,I&&(lt(I.menu,"is-on",n),I.menuBtn.setAttribute("aria-expanded",n?"true":"false"))}function Bi(){Wi=!1,Ho(!1)}function Va(n,e){const t=K("span","hv-fact");return t.append(Mn(n),K("span",void 0,e)),t}function m3(n,e){if(!I)return;const t=Math.round(Math.max(0,Math.min(1,n/Math.max(1,e)))*100);I.hpBox.hidden=!1,tt(I.hpLabel,`HP ${Math.ceil(n)} / ${Math.ceil(e)}`),I.hpFill.style.width=`${t}%`,I.hpFill.className=`hv-meter-fill is-hp${t<=25?" is-hot":""}`}function g3(n){if(!I)return;const e=n.selectedHex,t=n.selectedStructureId,i=t?n.structures.get(t):void 0,r=e?n.tiles.get(de(e.q,e.r)):i?n.tiles.get(de(i.q,i.r)):void 0,s=n.selectedWireId?n.wires.find(_=>_.id===n.selectedWireId):void 0,o=n.selectedPipeId?n.pipes.find(_=>_.id===n.selectedPipeId):void 0,l=n.mode==="inspect"&&!!(r||s||o);if(lt(I.inspect,"is-on",l),!l){I.powerBox.hidden=!0,I.specialBox.hidden=!0,I.utilBox.hidden=!0,I.coreBox.hidden=!0,I.hpBox.hidden=!0,I.inspectTiers.hidden=!0,I.inspectStats.hidden=!0,I.inspectChips.hidden=!0,I.specialBtn.hidden=!0;return}I.inspectTiers.hidden=!0,I.inspectChips.hidden=!0,I.inspectChips.replaceChildren(),I.hpBox.hidden=!0,I.powerBox.hidden=!0,I.specialBox.hidden=!0,I.utilBox.hidden=!0,I.coreBox.hidden=!0,I.specialBtn.hidden=!0,tt(I.inspectLine,""),tt(I.inspectMeta,""),I.coreUnlocks.hidden=!0,I.utilAffinity.hidden=!0;const c=OT(n);if(I.inspectStats.hidden=c.length===0,c.length&&Km(I.inspectStats,c),!r&&o)tt(I.inspectTitle,"Pipe"),I.inspectIcon.innerHTML=bs.pipe??"",tt(I.inspectBadge,"LINK"),I.inspectBadge.className="hv-badge is-on",I.inspectBadge.style.borderColor="",I.inspectBadge.style.color="";else if(!r&&s)tt(I.inspectTitle,On[s.tier].short),I.inspectIcon.innerHTML=bs.wire??"",tt(I.inspectBadge,s.overloaded?"HOT":`T${s.tier}`),I.inspectBadge.className=`hv-badge ${s.overloaded?"is-off":"is-on"}`,I.inspectBadge.style.borderColor="",I.inspectBadge.style.color="";else if(r){const _=i?ot(i.kind):null,b=!b0(r);if(tt(I.inspectTitle,b?"Fog":_?_.name:wf(r.landmark)||hp(r.biome)),I.inspectIcon.innerHTML=b?bs.inspect??"":bs[i?.kind??(r.resource==="iron"?"iron":r.resource==="crystal"?"crystal":r.resource==="rare"?"rare":"inspect")]??"",i){const M=i.powered||_?.isGenerator===!0;tt(I.inspectBadge,i.kind==="hq"?`T${n.hqTier}`:M?"ON":"OFF"),I.inspectBadge.className=`hv-badge ${M||i.kind==="hq"?"is-on":"is-off"}`,I.inspectBadge.style.borderColor=mf(i.tier,i.branch),I.inspectBadge.style.color=mf(i.tier,i.branch)}else if(b)tt(I.inspectBadge,"FOG"),I.inspectBadge.className="hv-badge",I.inspectBadge.style.borderColor="",I.inspectBadge.style.color="";else if(jl(n,r)&&!r.claimed){const M=Ql(n,r);tt(I.inspectBadge,Cr(M.iron,M.crystal)),I.inspectBadge.className="hv-badge is-claim",I.inspectBadge.style.borderColor="",I.inspectBadge.style.color=""}else tt(I.inspectBadge,r.claimed?"OWNED":"WILD"),I.inspectBadge.className="hv-badge",I.inspectBadge.style.borderColor="",I.inspectBadge.style.color="";if(i&&_)if(m3(i.kind==="hq"?n.hqHp:i.hp,i.kind==="hq"?n.hqMaxHp:i.maxHp),I.inspectTiers.hidden=!1,i.kind==="hq")I.inspectTiers.replaceChildren(...[1,2,3,4].map(M=>K("span",`hv-tier hv-tier-${Math.min(3,M)}${M===n.hqTier?" is-on":M<n.hqTier?" is-done":""}`,`T${M}`)));else{const M=i.tier>=2?3:i.tier>=1?2:1;I.inspectTiers.replaceChildren(...[1,2,3].map(T=>K("span",`hv-tier hv-tier-${T}${T===M?" is-on":T<M?" is-done":""}`,`T${T}`)))}else if(!b){I.inspectChips.hidden=!1;const M=[Va("elev",r.elevation.toFixed(2)),Va("inspect",hp(r.biome))];r.landmark&&r.landmark!=="none"&&M.push(Va("inspect",wf(r.landmark))),r.resource&&M.push(Va(r.resource,r.resource==="iron"?"Fe":r.resource==="crystal"?"◆":"✦")),I.inspectChips.replaceChildren(...M)}if(i&&_&&!b){if(i.kind==="hq"){const M=aa(n.hqTier),T=Math.round(ud(n)*100);I.coreBox.hidden=!1,tt(I.coreLabel,M===null?`${Es(n.hqChargeKJ)} kJ`:`${Es(n.hqChargeKJ)} / ${Es(M)} kJ`),I.coreFill.style.width=`${T}%`,I.coreFill.className=`hv-meter-fill is-core${T>=100?" is-full":T>=70?" is-hot":" is-filling"}`,tt(I.coreRate,n.phase==="combat"?`+${Math.round(n.hqChargeRateW)} W`:"0 W")}else if(_.isGenerator){const M=bd(n,i,r);I.utilBox.hidden=!1;const T=Math.round(M.pct);tt(I.utilLabel,`${T}% · ${Math.round(M.drawnW)} / ${Math.round(M.maxW)} W`),I.utilFill.style.width=`${Math.max(0,Math.min(100,M.pct))}%`,I.utilFill.className=`hv-meter-fill is-util ${M.overload||M.pct>95?"is-hot":M.pct>=70?"is-warm":"is-ok"}`}else if(Pc(i)){const M=Cc(i),T=Sd(i),A=Math.round(Math.max(0,Math.min(1,i.powerFill??0))*100),x=i.kind==="capacitor"?"J":"W";if(I.powerBox.hidden=!1,tt(I.powerLabel,`${Math.round(T)} / ${Math.round(M)} ${x}`),I.powerFill.style.width=`${A}%`,I.powerFill.className=`hv-meter-fill is-charge${A>=100?" is-full":" is-filling"}`,_.isTurret){const S=Math.round(Math.max(0,Math.min(1,i.specialCharge??0))*100);I.specialBox.hidden=!1,tt(I.specialLabel,`${S}%`),I.specialFill.style.width=`${S}%`,I.specialFill.className=`hv-meter-fill is-special${S>=100?" is-ready":""}`,I.specialBtn.hidden=S<100}}}}const u=Dn(n),d=!!i&&i?.kind!=="hq";I.upgradeBtn.hidden=!d,I.sellBtn.hidden=!d,I.wireUpgradeBtn.hidden=!s,I.deleteWireBtn.hidden=!s,I.deletePipeBtn.hidden=!o;const f=!!(r&&!i&&!s&&!o&&jl(n,r)&&!r.claimed);I.expandBtn.hidden=!f;const h=i?.kind==="extractor"?i:void 0,p=!!(h&&!T0(n,h.id));if(I.pipeHqBtn.hidden=!p,I.upgradeBtn.disabled=u,I.sellBtn.disabled=u,I.deleteWireBtn.disabled=u,I.deletePipeBtn.disabled=u,I.expandBtn.disabled=u,I.pipeHqBtn.disabled=u,I.specialBtn.disabled=n.phase!=="combat",f&&r){const _=Ql(n,r);I.expandBtn.disabled=u||n.iron<_.iron||n.crystal<_.crystal,I.expandBtn.replaceChildren(Mn("expand"),document.createTextNode(Cr(_.iron,_.crystal)))}if(s)if(s.tier>=3)I.wireUpgradeBtn.hidden=!0;else{const _=s.tier+1,b=On[_];ld(n,_)?(I.wireUpgradeBtn.disabled=u||n.iron<b.costIron||n.crystal<b.costCrystal,I.wireUpgradeBtn.replaceChildren(document.createTextNode(`Upgrade · ${Cr(b.costIron,b.costCrystal)}`))):I.wireUpgradeBtn.hidden=!0}const v=n.pendingBranchId?n.structures.get(n.pendingBranchId):i,m=v?Vp(v.kind):null,g=!!(m&&v&&(n.pendingBranchId===v.id||$l(v)));if(I.branchBox.hidden=!g,g&&m&&v&&(I.branchA.replaceChildren(document.createTextNode(`A · ${Ro(Ya(v,"a"))}`)),I.branchB.replaceChildren(document.createTextNode(`B · ${Ro(Ya(v,"b"))}`)),I.branchA.disabled=u,I.branchB.disabled=u),d&&i){const _=gd(i);if(!_)I.upgradeBtn.hidden=!0;else{const M=_.rare??0,T=Ip(i.tier+1);if(n.hqTier<T)I.upgradeBtn.hidden=!0;else{I.upgradeBtn.disabled=u||n.iron<_.iron||n.crystal<_.crystal||n.rare<M;const A=Ro(Ya(i));I.upgradeBtn.replaceChildren(document.createTextNode(`Upgrade · ${Cr(_.iron,_.crystal,M)}`),K("span","hv-watt-delta",A))}}const b=vd(i);I.sellBtn.replaceChildren(document.createTextNode(`Sell · ${Cr(b.iron,b.crystal)}`))}}function Ol(n,e){return e.kinds.some(t=>Tc(n,t))}function Qm(n){if(!I)return;const e=n;e&&!Ol(e,Lr.find(t=>t.id===or)??Lr[0])&&(or=Lr.find(t=>Ol(e,t))?.id??"generators");for(const t of Lr){const i=I.cats.get(t.id);if(!i)continue;const r=!e||Ol(e,t);i.hidden=!r,lt(i,"is-on",r&&or===t.id),i.setAttribute("aria-pressed",r&&or===t.id?"true":"false")}for(const t of df){const i=I.chips.get(t);if(!i)continue;const r=!e||Tc(e,t);i.hidden=!r||rc(t)!==or}for(const t of I.wireChips.values())t.hidden=!0;I.pipeChip.hidden=!0}function v3(n){if(I){Qm(n);for(const e of df){const t=I.chips.get(e);if(!t)continue;const i=ot(e);lt(t,"is-sel",n.buildKind===e),lt(t,"is-poor",n.iron<i.costIron||n.crystal<i.costCrystal),lt(t,"is-new",n.newTech.includes(e));const r=t.querySelector(".hv-new-dot");r&&(r.hidden=!n.newTech.includes(e))}for(const[e,t]of I.wireChips){lt(t,"is-new",n.newTech.includes(`wire${e}`));const i=t.querySelector(".hv-new-dot");i&&(i.hidden=!n.newTech.includes(`wire${e}`))}}}function x3(n,e){if(!I)return;const t=document.querySelector("#game");if(!t)return;const i=ST(t,n),r=new Set;for(const s of i){r.add(s.id);let o=Eo.get(s.id);o||(o=K("div","hv-tip"),I.floats.append(o),Eo.set(s.id,o)),o.className=`hv-tip${s.ok?"":" is-bad"}`,o.style.transform=`translate(${s.x}px, ${s.y}px) translate(-50%, -120%)`,o.replaceChildren(),s.icon&&o.append(Mn(s.icon)),o.append(document.createTextNode(s.label))}for(const[s,o]of Eo)r.has(s)||(o.remove(),Eo.delete(s));M3(n,t)}const qa=new Map;function _3(n){const e=I;if(!e)return;const t=document.querySelector("#game");if(!t)return;const i=new Set;for(const r of n.structures.values()){const s=c3(n,r.id);if(s===null)continue;const o=n.tiles.get(de(r.q,r.r));if(!o?.visible)continue;i.add(r.id);let a=qa.get(r.id);a||(a=K("div","hv-charge"),a.append(K("i")),e.floats.append(a),qa.set(r.id,a));const l=Je(r.q,r.r),c=(o.elevation??.25)*26+1.6,u=Yc(t,l.x,c,l.y+18);if(!u?.visible){a.hidden=!0;continue}a.hidden=!1,a.style.transform=`translate(${u.x}px, ${u.y+2}px) translate(-50%, 0)`,a.classList.toggle("is-full",s>=.98);const d=a.firstElementChild;d&&(d.style.width=`${Math.round(s*100)}%`)}for(const[r,s]of qa)i.has(r)||(s.remove(),qa.delete(r))}const Xa=new Map;function M3(n,e){const t=I;if(!t)return;const i=new Set;n.floats.forEach((r,s)=>{const o=`fx-${s}-${r.text}-${Math.round(r.x)}`;i.add(o);let a=Xa.get(o);a||(a=K("div","hv-combat-float"),t.floats.append(a),Xa.set(o,a));const l=rd(r.x,r.y),u=(n.tiles.get(de(l.q,l.r))?.elevation??.25)*26+16,d=Yc(e,r.x,u,r.y);if(!d){a.hidden=!0;return}a.hidden=!d.visible,a.style.color=r.color,a.style.opacity=String(Math.max(0,Math.min(1,r.life/.35))),a.style.transform=`translate(${d.x}px, ${d.y}px) translate(-50%, -120%)`,a.replaceChildren(),r.icon==="iron"&&a.append(Mn("iron")),a.append(document.createTextNode(r.text))});for(const[r,s]of Xa)i.has(r)||(s.remove(),Xa.delete(r))}function y3(n){const e=K("div","hv-strip hv-glass"),t=xt("hv-collapse","Collapse");return t.append(document.createTextNode("⌄")),e.append(t),{wrap:e,collapse:t}}function S3(n,e){rt=e,n.replaceChildren(),Eo.clear(),Wi=!1,ju=!1,or="generators";const t=K("div","hv-root"),i=K("header","hv-hud hv-glass"),r=K("div","hv-stats-inline"),s=K("span","hv-stat-i","♥ 140"),o=K("span","hv-stat-i hv-iron","140 Fe"),a=K("span","hv-stat-i hv-crystal","22 ◆"),l=K("span","hv-stat-i hv-rare","0 ✦"),c=K("span","hv-stat-i hv-grid-readout","⚡ 300/0W"),u=K("span","hv-stat-i hv-wave-timer","WAVE 1 · 0:35");r.append(s,o,a,l,c,u);const d=xt("hv-icon-btn","Menu");d.append(Mn("more")),d.setAttribute("aria-expanded","false");const f=K("div","hv-menu hv-glass"),h=xt("hv-menu-item","Reroll");h.append(Mn("reroll"),K("span",void 0,"Reroll"));const p=xt("hv-menu-item","Sound ON");p.append(Mn("sound"),K("span",void 0,"Sound ON"));const v=xt("hv-menu-item","Speed 1x");v.append(Mn("speed"),K("span",void 0,"1x")),h.addEventListener("click",()=>{rt?.onNewMap(),Ho(!1)}),p.addEventListener("click",()=>rt?.onMute()),v.addEventListener("click",()=>rt?.onSpeed?.()),d.addEventListener("click",ye=>{ye.stopPropagation(),Ho(!ju)}),f.append(h,p,v),i.append(r,d);const m=K("div","hv-zoom"),g=xt("hv-zoom-btn","Zoom in");g.append(K("span",void 0,"+"));const _=xt("hv-zoom-btn","Zoom out");_.append(K("span",void 0,"−")),g.addEventListener("click",()=>rt?.onZoom(1)),_.addEventListener("click",()=>rt?.onZoom(-1)),m.append(g,_);const b=K("div","hv-toast hv-glass"),M=K("div","hv-floats"),T=K("aside","hv-inspect hv-glass"),A=K("div","hv-inspect-top"),x=K("span","hv-inspect-ico"),S=K("h2",void 0,"Hex"),D=K("span","hv-badge","Claimed"),L=xt("hv-close","Close inspector");L.append(Mn("close")),L.addEventListener("click",()=>rt?.onDismissInspect?.()),A.append(x,S,D,L);const k=K("p","hv-inspect-line",""),G=K("p","hv-inspect-meta","");k.hidden=!0,G.hidden=!0;const Q=K("div","hv-inspect-chips");Q.hidden=!0;const F=K("div","hv-tiers");F.hidden=!0;const Y=K("div","hv-stat-grid hv-inspect-stats");Y.hidden=!0;const N=K("div","hv-meter-box"),V=K("div","hv-meter-label","0 / 0"),te=K("div","hv-meter"),J=K("div","hv-meter-fill is-hp");te.append(J),N.append(V,te),N.hidden=!0;const se=K("div","hv-meter-box"),fe=K("div","hv-meter-label","⚡ Power: 0 W / 0 W (0%)"),De=K("div","hv-meter"),Ve=K("div","hv-meter-fill is-charge");De.append(Ve),se.append(fe,De);const ne=K("div","hv-meter-box"),Se=K("div","hv-meter-label","Special: 0%"),Re=K("div","hv-meter"),ze=K("div","hv-meter-fill is-special");Re.append(ze),ne.append(Se,Re);const Me=K("div","hv-meter-box"),Xe=K("div","hv-meter-label","Utilization: 0%"),Dt=K("div","hv-meter"),He=K("div","hv-meter-fill is-util");Dt.append(He);const mt=K("div","hv-meter-sub","");Me.append(Xe,Dt,mt);const gt=K("div","hv-meter-box hv-core-box"),je=K("div","hv-meter-label","Core Charge · 0 / 2,500 kJ"),Ht=K("div","hv-meter hv-core-meter"),Ot=K("div","hv-meter-fill is-core");Ht.append(Ot);const on=K("div","hv-meter-sub","0 W"),Rt=K("div","hv-core-unlocks","");Rt.hidden=!0,gt.append(je,Ht,on),se.hidden=!0,ne.hidden=!0,Me.hidden=!0,gt.hidden=!0;const Pn=K("div","hv-inspect-actions"),Nt=xt("hv-btn hv-btn-cyan","Upgrade");Nt.append(document.createTextNode("Upgrade"));const an=xt("hv-btn","Sell");an.append(document.createTextNode("Sell"));const cn=xt("hv-btn hv-btn-cyan","Upgrade cable");cn.append(document.createTextNode("Upgrade cable"));const ln=xt("hv-btn hv-btn-danger","Delete Wire");ln.append(document.createTextNode("Delete Wire"));const B=xt("hv-btn hv-btn-danger","Delete Pipe");B.append(document.createTextNode("Delete Pipe")),B.hidden=!0;const Yt=xt("hv-btn hv-btn-cyan","Expand");Yt.append(document.createTextNode("Expand")),Yt.hidden=!0;const Mt=xt("hv-btn hv-btn-cyan","Pipe to HQ");Mt.append(document.createTextNode("Pipe")),Mt.hidden=!0;const yt=xt("hv-btn hv-btn-cyan hv-special-btn","Overdrive");yt.append(document.createTextNode("Overdrive")),yt.hidden=!0,Nt.addEventListener("click",()=>rt?.onUpgrade()),an.addEventListener("click",()=>rt?.onSell()),cn.addEventListener("click",()=>rt?.onUpgradeWire?.()),ln.addEventListener("click",()=>rt?.onDeleteWire?.()),B.addEventListener("click",()=>rt?.onDeletePipe?.()),Yt.addEventListener("click",()=>rt?.onExpand?.()),Mt.addEventListener("click",()=>rt?.onPipeHq?.()),yt.addEventListener("click",()=>rt?.onSpecial?.()),Pn.append(yt,Nt,an,cn,ln,B,Yt,Mt);const ve=K("div","hv-branch"),It=xt("hv-btn hv-branch-a","Branch A");It.append(document.createTextNode("Branch A"));const ke=xt("hv-btn hv-branch-b","Branch B");ke.append(document.createTextNode("Branch B")),It.addEventListener("click",()=>rt?.onBranch?.("a")),ke.addEventListener("click",()=>rt?.onBranch?.("b")),ve.append(It,ke),T.append(A,F,Q,N,gt,se,ne,Me,Y,Pn,ve),sc(A,()=>{if(!Rr?.selectedStructureId)return;const ye=Rr.structures.get(Rr.selectedStructureId);ye&&ff(Rr,ye)},()=>{});const We=K("div","hv-confirm hv-glass"),C=K("div","hv-confirm-head"),y=K("span","hv-confirm-ico"),X=K("strong","hv-confirm-name","Build");C.append(y,X);const he=xt("hv-confirm-build","Confirm build");he.append(document.createTextNode("BUILD"));const re=xt("hv-confirm-cancel","Cancel build");re.append(document.createTextNode("CANCEL")),he.addEventListener("click",()=>rt?.onConfirmBuild?.()),re.addEventListener("click",()=>rt?.onCancelBuild?.());const pe=K("div","hv-confirm-badges"),me=K("div","hv-confirm-actions");me.append(re,he),We.append(C,pe,me);const ee=K("div","hv-intel hv-glass"),ie=K("div","hv-intel-wave","WAVE INTEL"),R=K("div","hv-intel-chips");ee.append(ie,R);const P=K("div","hv-boss hv-glass"),W=K("div","hv-boss-name","BOSS"),z=K("div","hv-boss-track"),oe=K("div","hv-boss-fill"),ce=K("div","hv-boss-hp","");z.append(oe),P.append(W,z,ce);const le=y3(),xe=le.wrap;xe.classList.add("hv-build");const Ie=K("div","hv-build-top");Ie.append(le.collapse);const ue=K("div","hv-build-cats"),Fe=new Map;for(const ye of Lr){const _t=xt(`hv-cat hv-cat-${ye.id}`,ye.label);_t.append(Mn(ye.icon),K("span","hv-cat-name",ye.short)),_t.setAttribute("aria-pressed",ye.id==="generators"?"true":"false"),_t.setAttribute("aria-label",ye.label),_t.addEventListener("click",()=>{rt?.onUiClick?.(),or=ye.id,Qm(Rr??void 0)}),Fe.set(ye.id,_t),ue.append(_t)}Ie.append(ue);const Ye=K("div","hv-build-chips"),be=new Map;for(const ye of df){const _t=ot(ye),Zt=xt(`hv-chip hv-chip-${rc(ye)}`,s3[ye]);Zt.append(zo(ye,ye),K("span","hv-chip-name",ot(ye).name),K("span","hv-chip-cost",Cr(_t.costIron,_t.costCrystal)),K("span","hv-chip-watts",pp(ye)),K("span","hv-new-dot","NEW"));const uo=Zt.querySelector(".hv-new-dot");uo&&(uo.hidden=!0),Zt.title=`${ot(ye).name} · ${pp(ye)}`,Zt.hidden=rc(ye)!=="generators",sc(Zt,()=>sa(Hm(ye),{kind:"build",id:ye}),()=>{or=rc(ye),Wi=!1,rt?.onBuild(ye)}),be.set(ye,Zt),Ye.append(Zt)}const St=new Map;for(const ye of[1,2,3]){const _t=On[ye];ye===3||_t.short;const Zt=xt(`hv-chip hv-wire-chip hv-wire-t${ye} hv-chip-links`,_t.name);Zt.append(zo(`wire${ye}`,"wire"),K("span","hv-chip-name",_t.name),K("span","hv-chip-cost",`${_t.capacityW} W`),K("span","hv-new-dot","NEW"));const uo=Zt.querySelector(".hv-new-dot");uo&&(uo.hidden=!0),Zt.hidden=!0,sc(Zt,()=>sa(XT(ye),{kind:"wire",id:ye}),()=>{Wi=!1,rt?.onWireTier?.(ye)}),St.set(ye,Zt)}const Wt=xt("hv-chip hv-chip-links hv-pipe-chip","Resource Pipe");Wt.append(zo("pipe","pipe"),K("span","hv-chip-name","Resource Pipe"),K("span","hv-chip-cost","Free")),Wt.hidden=!0,xe.append(Ie,Ye),le.collapse.addEventListener("click",()=>{Bi(),rt?.onMode("inspect")});const pi=K("div","hv-wires"),es=K("div","hv-link-bar hv-glass"),Mr=xt("hv-link-x","Done");Mr.append(Mn("close"));const Jc=K("span","hv-link-text","Tap source, then target"),ts=xt("hv-link-del","Delete link");ts.append(Mn("close"),K("span",void 0,"Delete")),Mr.addEventListener("click",()=>{Bi(),rt?.onMode("inspect"),rt?.onDismissInspect?.()}),ts.addEventListener("click",()=>{Rr?.selectedPipeId?rt?.onDeletePipe?.():rt?.onDeleteWire?.()}),es.append(Mr,Jc,ts);const no=K("nav","hv-dock"),mi=new Map;for(const ye of o3){const _t=xt("hv-mode",ye.aria);_t.append(Mn(ye.mode==="wire"?"wire":ye.mode),K("span",void 0,ye.label)),_t.addEventListener("click",()=>{if(Ho(!1),_t.classList.contains("is-on")){Bi(),rt?.onMode("inspect"),rt?.onDismissInspect?.();return}if(rt?.onDismissInspect?.(),ye.mode==="wire"){Wi=!1,rt?.onMode("wire");return}Wi=!0,rt?.onMode("build")}),mi.set(ye.mode,_t),no.append(_t)}const yr=K("div","hv-onboard"),io=K("div","hv-card hv-glass"),ro=K("div","hv-step","Step 1 / 3"),Sr=K("h2",void 0,Zu[0].title),so=K("p",void 0,Zu[0].body),oo=K("div","hv-card-actions"),Pi=xt("hv-btn","Skip");Pi.append(document.createTextNode("Skip"));const ns=xt("hv-btn hv-btn-cyan","Next");ns.append(document.createTextNode("Next")),Pi.addEventListener("click",()=>mp()),ns.addEventListener("click",()=>{Hi>=3?mp():Bl(Hi+1)}),oo.append(Pi,ns),io.append(ro,Sr,so,oo),yr.append(io);const is=K("div","hv-end"),ao=K("div","hv-card hv-glass"),ha=K("h2",void 0,"Victory"),pa=K("div","hv-end-stats"),co=ye=>{const _t=K("div","hv-end-stat"),Zt=K("b",void 0,"0");return _t.append(Zt,K("span",void 0,ye)),{box:_t,val:Zt}},lo=co("Waves"),w=co("Kills"),O=co("Built");pa.append(lo.box,w.box,O.box);const Z=xt("hv-btn hv-btn-cyan","Retry");Z.append(document.createTextNode("Retry")),Z.addEventListener("click",()=>rt?.onRetry()),ao.append(ha,pa,Z),is.append(ao);const q=K("div","hv-info"),$=K("div","hv-info-card hv-glass"),_e=K("div","hv-info-top"),Ce=K("span","hv-info-ico"),ge=K("h2",void 0,"Info"),Ee=K("span","hv-badge","Build"),Ne=K("span","hv-info-tier","T1");Ne.hidden=!0;const qe=xt("hv-close","Close info");qe.append(Mn("close")),qe.addEventListener("click",ye=>{ye.stopPropagation(),td(),rt?.onUiClick?.()}),_e.append(Ce,ge,Ee,Ne,qe);const nt=K("div","hv-stat-grid hv-info-stats"),Pe=K("p","hv-info-live","");Pe.hidden=!0;const it=K("p","hv-info-body",""),zt=K("div","hv-info-extras");$.append(_e,nt,Pe,it,zt),q.append($);let Et=!1;q.addEventListener("pointerdown",ye=>{Et=ye.target===q}),q.addEventListener("click",ye=>{Et&&ye.target===q&&td(),Et=!1});const ut=K("div","hv-stat-tip"),Kt=K("div","hv-stat-tip-card hv-glass"),Le=K("div","hv-stat-tip-top"),xn=K("span","hv-stat-tip-ico"),vt=K("h2",void 0,"Stat"),Jn=xt("hv-close","Close stat");Jn.append(Mn("close")),Jn.addEventListener("click",ye=>{ye.stopPropagation(),nd(),rt?.onUiClick?.()}),Le.append(xn,vt,Jn);const un=K("p","hv-stat-tip-body","");Kt.append(Le,un),ut.append(Kt);let Ji=!1;ut.addEventListener("pointerdown",ye=>{ye.stopPropagation(),Ji=ye.target===ut}),ut.addEventListener("click",ye=>{ye.stopPropagation(),Ji&&ye.target===ut&&nd(),Ji=!1});const Zn=K("div","hv-unlock"),gi=K("div","hv-unlock-card hv-glass"),dt=K("div","hv-unlock-kicker","TECH UNLOCKED"),Jt=K("h2","hv-unlock-title","HQ TIER II"),Nn=K("div","hv-unlock-list"),Ct=xt("hv-btn hv-btn-cyan hv-unlock-btn","Continue");Ct.append(document.createTextNode("CONTINUE")),Ct.addEventListener("click",()=>rt?.onDismissUnlock?.()),gi.append(dt,Jt,Nn,Ct),Zn.append(gi),t.append(i,f,m,b,M,T,We,ee,P,xe,es,no,q,ut,Zn,yr,is),n.append(t),I={root:t,hpText:s,iron:o,crystal:a,rare:l,gridText:c,waveTimer:u,menuBtn:d,menu:f,muteBtn:p,speedBtn:v,toast:b,inspect:T,inspectTitle:S,inspectBadge:D,inspectIcon:x,inspectLine:k,inspectMeta:G,inspectChips:Q,inspectTiers:F,inspectStats:Y,hpBox:N,hpLabel:V,hpFill:J,powerBox:se,powerLabel:fe,powerFill:Ve,specialBox:ne,specialLabel:Se,specialFill:ze,utilBox:Me,utilLabel:Xe,utilFill:He,utilAffinity:mt,coreBox:gt,coreLabel:je,coreFill:Ot,coreRate:on,coreUnlocks:Rt,confirm:We,confirmBtn:he,confirmCancel:re,confirmBadges:pe,confirmIcon:y,confirmName:X,intel:ee,intelWave:ie,intelChips:R,bossBar:P,bossName:W,bossFill:oe,bossHp:ce,closeBtn:L,upgradeBtn:Nt,sellBtn:an,wireUpgradeBtn:cn,deleteWireBtn:ln,deletePipeBtn:B,expandBtn:Yt,pipeHqBtn:Mt,specialBtn:yt,unlock:Zn,unlockTitle:Jt,unlockList:Nn,unlockBtn:Ct,branchA:It,branchB:ke,branchBox:ve,build:xe,wires:pi,linkPrompt:es,wireChips:St,pipeChip:Wt,chips:be,cats:Fe,modes:mi,onboard:yr,onboardStep:ro,onboardTitle:Sr,onboardBody:so,onboardNext:ns,end:is,endTitle:ha,endWaves:lo.val,endKills:w.val,endBuilt:O.val,floats:M,info:q,infoCard:$,infoIcon:Ce,infoTitle:ge,infoBadge:Ee,infoTier:Ne,infoStats:nt,infoLive:Pe,infoBody:it,infoExtras:zt,infoClose:qe,statTip:ut,statTipCard:Kt,statTipIcon:xn,statTipTitle:vt,statTipBody:un,statTipClose:Jn},jm(ys),Jm()?Bl(0):Bl(1),i3(h3),r3()}function b3(n){if(!I)return;const e=n.pendingUnlocks[0],t=!!e;if(lt(I.unlock,"is-on",t),!e){I.unlockList.dataset.key="";return}const i=e===2?"II":e===3?"III":"IV";tt(I.unlockTitle,`HQ TIER ${i} UNLOCKED`);const r=String(e);I.unlockList.dataset.key!==r&&(I.unlockList.dataset.key=r,I.unlockList.replaceChildren(...s1[e].map(s=>{const o=K("div","hv-unlock-row"),a=zo(p3(s.key,s.icon),s.icon);return a.classList.add("hv-unlock-ico"),o.append(a,K("strong",void 0,s.name),K("span",void 0,s.blurb)),o})))}function w3(n,e){if(!I)return;Rr=n,ir(I.hpText,`♥ ${Math.ceil(n.hqHp)}`,"hp"),ir(I.iron,`${Math.floor(n.iron)} Fe`,"iron"),ir(I.crystal,`${Math.floor(n.crystal)} ◆`,"crystal"),ir(I.rare,`${Math.floor(n.rare)} ✦`,"rare"),ir(I.gridText,`⚡ ${Math.round(n.grid.supplyW)}/${Math.round(n.grid.demandW)}W`,"grid"),lt(I.gridText,"is-brownout",n.grid.brownout&&!n.grid.overload),lt(I.gridText,"is-overload",n.grid.overload),lt(I.hpText,"is-low",n.hqHp/Math.max(1,n.hqMaxHp)<=.25);const t=n.phase==="prep"?Math.min(n.maxWaves,n.wave+1):Math.max(1,n.wave),i=Dn(n);n.phase==="prep"?ir(I.waveTimer,`WAVE ${t} · ${a3(n.prepLeft)}`,"wave"):n.phase==="combat"?ir(I.waveTimer,`WAVE ${t}`,"wave"):ir(I.waveTimer,n.phase==="victory"?"CLEAR":"OFFLINE","wave"),i&&(Wi=!1,Ho(!1)),lt(I.root,"is-locked",i),I.speedBtn.replaceChildren(Mn("speed"),K("span",void 0,`${n.speed===2?2:1}x`)),I.speedBtn.setAttribute("aria-label",`Speed ${n.speed}x`);for(const[d,f]of I.modes){const h=d==="wire"?n.mode==="wire"||n.mode==="pipe":Wi&&n.mode==="build";lt(f,"is-on",h),f.disabled=i}const r=Wi&&!i&&n.mode==="build",s=!r&&!i&&n.phase!=="combat"&&n.mode==="build"&&!!n.buildKind;lt(I.build,"is-on",r),lt(I.root,"is-building",r),lt(I.root,"is-placing",s),v3(n);for(const[d,f]of I.wireChips)lt(f,"is-sel",n.mode==="wire"&&n.wireTier===d);lt(I.pipeChip,"is-sel",n.mode==="pipe");const o=!i&&(n.mode==="wire"||n.mode==="pipe");lt(I.linkPrompt,"is-on",o);const a=I.linkPrompt.querySelector(".hv-link-text"),l=I.linkPrompt.querySelector(".hv-link-del");if(a){const d=n.wireFromId?"Tap a target":n.selectedWireId?"Flow reversed · tap Delete":n.selectedPipeId?"Pipe selected · tap Delete":"Tap source, then target";a.textContent!==d&&(a.textContent=d)}l&&(l.hidden=!n.selectedWireId&&!n.selectedPipeId);const c=!!(n.mode==="build"&&n.buildKind&&n.pendingBuildHex&&n.phase!=="combat");if(lt(I.confirm,"is-on",s),s){const d=n.mode==="pipe"?"pipe":n.mode==="wire"?`wire${n.wireTier}`:n.buildKind??"pulse",f=n.mode==="pipe"?"pipe":n.mode==="wire"?"wire":n.buildKind??"build";I.confirmIcon.dataset.thumb!==d&&(I.confirmIcon.dataset.thumb=d,I.confirmIcon.replaceChildren(zo(d,f)));const h=n.mode==="pipe"?"Resource Pipe":n.mode==="wire"?On[n.wireTier].name:ot(n.buildKind).name;if(tt(I.confirmName,h),I.confirmBtn.hidden=n.mode!=="build"||!c,c&&n.buildKind){const p=ot(n.buildKind);I.confirmBtn.replaceChildren(document.createTextNode("BUILD"));const v=n.pendingBuildHex?n.tiles.get(de(n.pendingBuildHex.q,n.pendingBuildHex.r)):void 0,g=R1(n.buildKind,v).map(_=>K("span","hv-synergy",_));if(v&&hd(n.buildKind)){const _=ca(n,n.buildKind,v),b=A1(n,n.buildKind,v,p.genW),M=K("span","hv-eff",`${b} W`);M.style.setProperty("--eff",T1(_)),g.unshift(M)}else g.unshift(K("span","hv-eff",Cr(p.costIron,p.costCrystal)));I.confirmBadges.replaceChildren(...g),I.confirmBadges.hidden=g.length===0}else{const p=n.mode==="pipe"?n.pipeFromId?"PIPE · ●":"PIPE":n.mode==="wire"?n.wireFromId?`${On[n.wireTier].short} · ●`:On[n.wireTier].short:"";I.confirmBadges.replaceChildren(...p?[K("span","hv-synergy",p)]:[]),I.confirmBadges.hidden=!p}}else I.confirmBadges.hidden=!0,I.confirmBtn.hidden=!0;E3(n),T3(n),b3(n),g3(n),l3(n),x3(n),_3(n),lt(I.powerFill,"is-overcharge",(I.powerFill.style.width||"")==="100%"),lt(I.specialFill,"is-overcharge",(I.specialFill.style.width||"")==="100%"),n.toastT>0&&n.toast&&n.toast!==Qu&&jt(n.toast),n.toastT<=0&&(Qu="");const u=n.phase==="victory"||n.phase==="defeat";lt(I.end,"is-on",u),lt(I.end,"is-win",n.phase==="victory"),lt(I.end,"is-lose",n.phase==="defeat"),u&&(tt(I.endTitle,n.phase==="victory"?"Victory":"Defeat"),tt(I.endWaves,String(n.phase==="victory"?n.maxWaves:Math.max(1,n.wave))),tt(I.endKills,String(n.kills)),tt(I.endBuilt,String(n.built)))}function jt(n){I&&(Qu=n,tt(I.toast,n),lt(I.toast,"is-on",!0),lt(I.toast,"is-tier",n.startsWith("BASE TIER")),window.clearTimeout(fp),fp=window.setTimeout(()=>{I&&(lt(I.toast,"is-on",!1),lt(I.toast,"is-tier",!1))},n.startsWith("BASE TIER")?4600:2200))}function Bl(n){Hi=n,Zm()}function E3(n){if(!I)return;const e=I.inspect.classList.contains("is-on"),t=I.confirm.classList.contains("is-on"),i=I.unlock.classList.contains("is-on"),r=I.build.classList.contains("is-on"),s=n.phase==="prep"&&!e&&!t&&!i&&!r;if(lt(I.intel,"is-on",s),!s)return;const o=bx(n);tt(I.intelWave,`WAVE ${o} INTEL`);const a=Ox(n),l=a.map(c=>`${c.kind}:${c.count}`).join("|");I.intelChips.dataset.key!==l&&(I.intelChips.dataset.key=l,I.intelChips.replaceChildren(...a.map(c=>{const u=Ud[c.kind],d=xt("hv-intel-chip",u.name);return d.style.setProperty("--intel",u.color),d.append(K("span","hv-intel-name",u.name.split(" ")[0]??u.name),K("span","hv-intel-count",`×${c.count}`)),sc(d,()=>sa(dp(c.kind,o,c.kind==="boss"?o>=10?"leviathan":"titan":null),{kind:"enemy",id:c.kind}),()=>sa(dp(c.kind,o,c.kind==="boss"?o>=10?"leviathan":"titan":null),{kind:"enemy",id:c.kind})),d})))}function T3(n){if(!I)return;const e=n.enemies.find(r=>r.kind==="boss"&&r.hp>0);if(lt(I.bossBar,"is-on",!!e&&n.phase==="combat"),!e)return;tt(I.bossName,kc(e.bossId).toUpperCase());const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100));I.bossFill.style.width=`${t}%`;const i=e.maxShield>0?` · SH ${Math.ceil(e.shield)}`:"";tt(I.bossHp,`${Math.ceil(e.hp)} / ${Math.ceil(e.maxHp)}${i}`)}function jm(n){ys=n,I&&(I.muteBtn.replaceChildren(Mn(ys?"mute":"sound"),K("span",void 0,ys?"Sound OFF":"Sound ON")),I.muteBtn.setAttribute("aria-label",ys?"Sound OFF":"Sound ON"),lt(I.muteBtn,"is-off",ys))}const ai=document.querySelector("#game"),A3=document.querySelector("#ui");let j=pc();const en=tT(),eg=wT(en),Ue=og();let gp=performance.now(),zl=!1,Hl=!1;function R3(){ic(ai),S3(A3,{onMode:t=>{Ue.play("tap"),Io(j,t)},onBuild:t=>{if(Ue.play("tap"),Dn(j)){jt("Wave Active — Build Locked"),Ue.play("deny");return}if(!Tc(j,t)){Ue.play("deny");return}j.newTech=j.newTech.filter(i=>i!==t),j.mode="build",j.buildKind=t,j.pendingBuildHex=null,Bi()},onNewMap:()=>{Ue.play("tap"),j=pc(),en.x=0,en.y=0},onRetry:()=>{Ue.play("tap"),j=pc(j.seed)},onMute:()=>{Ue.unlock(),Ue.setMuted(!Ue.muted()),jm(Ue.muted())},onZoom:t=>{const i=t>0?1.28:.78125;en.zoomTarget=Math.max(Ps,Math.min(Wo,(en.zoomTarget||en.zoom)*i))},onSpeed:()=>{v_(j),Ue.play("tap")},onUpgrade:()=>{const t=S_(j);t&&(jt(t),Ue.play(t.includes("increased")||t.includes("specialization")?"upgrade":"deny"))},onSell:()=>{const t=E_(j);t&&(jt(t),Ue.play("unwire"))},onDismissOnboard:()=>Ue.play("tap"),onWireTier:t=>{if(!ld(j,t)){Ue.play("deny");return}j.newTech=j.newTech.filter(i=>i!==`wire${t}`),Io(j,"wire"),w_(j,t),Bi(),Ue.play("chirp")},onPipeTool:()=>{Io(j,"pipe"),Bi(),Ue.play("chirp")},onBranch:t=>{const i=b_(j,t);i&&(jt(i),Ue.play(i.includes("locked")?"upgrade":"deny"))},onDismissInspect:()=>{nl(j)},onUpgradeWire:()=>{if(!j.selectedWireId){jt("Select a cable"),Ue.play("deny");return}const t=L0(j,j.selectedWireId);t&&(jt(t),Ue.play(t.includes("online")?"upgrade":"deny"))},onConfirmBuild:()=>{const t=P0(j);t&&(jt(t),Ue.play(t.includes("online")?"place":"deny")),t?.includes("online")&&Bi()},onCancelBuild:()=>{__(j),Bi(),Ue.play("tap")},onDeleteWire:()=>{const t=tu(j);t&&(jt(t),Ue.play(t.includes("deleted")?"wiresnap":"deny"))},onDeletePipe:()=>{const t=eu(j);t&&(jt(t),Ue.play(t.includes("deleted")?"unwire":"deny"))},onExpand:()=>{const t=I0(j);t&&(jt(t),Ue.play(t.includes("claimed")?"claim":"deny"))},onPipeHq:()=>{const t=M_(j);t&&(jt(t),Ue.play(t.includes("locked")?"wire":"deny"))},onSpecial:()=>{const t=j.selectedStructureId;if(!t)return;const i=Kv(j,t);i?(jt(i),Ue.play("deny")):Ue.play("upgrade")},onDismissUnlock:()=>{j.pendingUnlocks.length&&j.pendingUnlocks.shift(),Ue.play("tap")},onUiClick:()=>{Ue.play("chirp")},onInfoOpen:()=>{Ue.unlock(),Ue.play("info");try{navigator.vibrate?.(12)}catch{}}});const n=()=>Ue.unlock(),e=["touchstart","touchend","pointerdown","click"];for(const t of e)window.addEventListener(t,n,{capture:!0,passive:!0});ET(ai,()=>j,eg,{onFirstTouch:()=>Ue.unlock(),onHoverHex:t=>{j.hoverHex=t},onTapEmpty:()=>{nl(j),Bi()},onLongPressStructure:t=>{const i=j.structures.get(t);i&&ff(j,i)},onDeleteLink:(t,i)=>{if(t==="wire"){j.selectedWireId=i;const r=tu(j);r&&jt(r),Ue.play(r?.includes("deleted")?"wiresnap":"deny")}else{j.selectedPipeId=i;const r=eu(j);r&&jt(r),Ue.play(r?.includes("deleted")?"unwire":"deny")}},onTapHex:(t,i,r,s)=>{if(!((i?Kl(j,i.x,i.y):null)??jp(j,t.q,t.r))&&j.mode==="inspect"&&!j.selectedWireId&&!j.selectedPipeId&&j.selectedHex&&j.selectedHex.q===t.q&&j.selectedHex.r===t.r){nl(j);return}const a=j.wires.length,l=j.pipes.length,c=j.iron,u=nu(j,t,i,r,s);u&&(jt(u),j.toast=u,j.toastT=2),j.iron>c||(u?.includes("reversed")?Ue.play("chirp"):j.wires.length>a||j.pipes.length>l||j.pipes.length>l?Ue.play("wire"):u&&/need|cannot|Tap|Select|range|iron|crystal|occupied|fog|impassable|unclaimed|Extractor/i.test(u)?Ue.play("deny"):u&&/online|claimed/i.test(u)?Ue.play(u.includes("claimed")?"claim":"place"):Ue.play("tap"))},onRerouteWire:(t,i,r)=>{if(!r){yd(j,t),Ue.play("wiresnap"),jt("Wire disconnected");return}const s=Sv(j,t,i,r);Ue.play(s?"wire":"deny"),jt(s?"Wire rerouted":"Cannot reroute there")},onReroutePipe:(t,i,r)=>{if(!r){Od(j,t),Ue.play("unwire"),jt("Pipe disconnected");return}const s=h_(j,t,i,r);Ue.play(s?"wire":"deny"),jt(s?"Pipe rerouted":"Cannot reroute there")}}),window.addEventListener("resize",()=>ic(ai)),window.addEventListener("orientationchange",()=>setTimeout(()=>ic(ai),80)),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{}),requestAnimationFrame(tg)}function tg(n){const e=Math.min(.05,(n-gp)/1e3);gp=n,TT(eg,ai,j,e,a=>{const l=j.structures.get(a);l&&ff(j,l)});const t=j.phase,i=j.hqHp,r=j.kills,s=j.projectiles.length;if(m_(j,e),Array.isArray(j.sfx)&&j.sfx.length){for(const a of j.sfx)Ue.play(a);j.sfx.length=0}if(j.hqHp<i&&Ue.play("hqhit"),j.kills>r)Ue.play(j.enemies.some(a=>a.kind==="shield")?"shatter":"kill");else if(j.projectiles.length>s){const a=j.projectiles[j.projectiles.length-1];a?.kind==="arc"?Ue.play("tesla"):a?.kind==="rail"||a?.kind==="gauss"?Ue.play("rail"):a?.kind==="mortar"||a?.kind==="napalm"?Ue.play("mortar"):a?.kind==="cryo"?Ue.play("cryo"):a?.kind==="prism"?Ue.play("prism"):Ue.play("pulse")}else j.enemies.some(a=>a.hitFlash>.12)&&Ue.play("hit");j.grid.brownout&&!zl&&(Ue.play("brownout"),zl=!0),j.grid.brownout||(zl=!1),j.grid.overload&&!Hl&&(Ue.play("overload"),Hl=!0),j.grid.overload||(Hl=!1),t!=="victory"&&j.phase==="victory"&&Ue.play("victory"),t!=="defeat"&&j.phase==="defeat"&&Ue.play("defeat");const o=j.grid.supplyW>0?j.grid.demandW/j.grid.supplyW:0;Ue.setHum(Math.min(1.4,o),j.grid.brownout),Ue.tick(e),yT(ai,j,en),w3(j),requestAnimationFrame(tg)}R3();window.__hexvolt={getState:()=>j,getCam:()=>en,newMap:n=>{j=pc(n),en.x=0,en.y=0,en.zoom=.78,en.zoomTarget=.78},setZoom:n=>{en.zoom=Math.max(Ps,Math.min(Wo,n)),en.zoomTarget=en.zoom},setCam:(n,e,t)=>{en.x=n,en.y=e,t!==void 0&&(en.zoom=Math.max(Ps,Math.min(Wo,t)),en.zoomTarget=en.zoom)},claim:(n,e)=>A0(j,{q:n,r:e}),place:(n,e,t)=>{const i=R0(j,n,{q:e,r:t});return i||Sn(j,0),i},wire:(n,e)=>{const t=Yl(j,n,e);return t&&Sn(j,0),t},startWave:()=>C0(j),setHover:(n,e)=>{j.hoverHex={q:n,r:e}},getAudio:()=>({muted:Ue.muted(),state:Ue.contextState()}),tap:(n,e,t,i)=>nu(j,{q:n,r:e},t!==void 0&&i!==void 0?{x:t,y:i}:void 0),screenTap:(n,e)=>{const t=Oo(ai,n,e);if(!t)return null;const i=Nm(ai,n,e)??void 0;return nu(j,t,i,Yu(ai,n,e),$u(ai,n,e))},project:(n,e,t)=>Yc(ai,n,e,t),pipe:(n,e)=>Bs(j,n,e),setPipeMode:()=>Io(j,"pipe"),confirmBuild:()=>P0(j),expandSelected:()=>I0(j),selectWire:n=>{j.selectedWireId=n,j.selectedPipeId=null,j.selectedHex=null,j.selectedStructureId=null},selectPipe:n=>{j.selectedPipeId=n,j.selectedWireId=null,j.selectedHex=null,j.selectedStructureId=null},deleteWire:()=>tu(j),deletePipe:()=>eu(j),setMode:n=>Io(j,n),setBuild:n=>{j.mode="build",j.buildKind=n,j.pendingBuildHex=null},upgrade:(n,e)=>{const t=Bd(j,n,e);return t||Sn(j,0),t},grant:(n=0,e=0,t=0)=>{j.iron+=n,j.crystal+=e,j.rare+=t},modelInfo:n=>bT(n),chargeHq:n=>{dd(j,n),Sn(j,0)},setHqTier:n=>{p1(j,n),Sn(j,0)},slay:()=>{Mx(j)},spawn:(n,e,t)=>{S0(j,n,{q:e,r:t});const i=j.enemies[j.enemies.length-1];if(!i)return;const r=Je(e,t);i.x=r.x,i.y=r.y,i.path=[{q:e,r:t},{q:0,r:0}],i.pathIndex=0},setWave:n=>{j.wave=Math.max(0,Math.floor(n))},revealAll:()=>{for(const n of j.tiles.values())n.visible=!0,n.explored=!0}};
