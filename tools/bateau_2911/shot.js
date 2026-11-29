// « הקפטן מספר » 29.11 : למה ספינת פלדה צפה (Archimède). Plateau capitaine + bac d'eau + balance. Caméra toujours en mouvement.
const T=t, E=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)}, L_=(a,b,k)=>a+(b-a)*k, C=x=>Math.max(0,Math.min(1,x)), SG=(a,b)=>E((T-a)/(b-a));
const A=(window.AMP&&window.AMP.length)?(window.AMP[Math.max(0,Math.min(window.AMP.length-1,Math.floor((window.TS!==undefined?window.TS:T)*30)))]||0):0;
if(!window.__S){
 const S=window.__S={};S.old=sea.children.filter(c=>c.type==='Group'&&c.position.lengthSq()<1);
 const mk=f=>{const V=[];f(V);return vmesh(V)};S.mk=mk;
 const tb=(w,h,d,c,o)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.5,depthWrite:o>.9}));return m};S.tb=tb;
 S.bgA=new THREE.Color('#CFE3F0');sea.background=S.bgA.clone();sea.fog=new THREE.Fog(new THREE.Color('#CFE3F0'),50,260);
 S.stg=new THREE.Group();
 S.stg.add(mk(V=>{addBox(V,10,1.3,7.4,0,.4,0,'#6B4426');addBox(V,10.2,.16,7.6,0,1.08,0,'#8E6A3F');for(let i=-4;i<=4;i++)addBox(V,.06,.02,7.2,i*1.1,1.17,0,'#5B3A20');
  for(const x of [-4.8,4.8])for(const z of [-3.5,0,3.5])addBox(V,.22,1.2,.22,x,1.8,z,'#4A2E18');
  addBox(V,.14,.14,7.4,-4.8,2.35,0,'#4A2E18');addBox(V,.14,.14,7.4,4.8,2.35,0,'#4A2E18');addBox(V,10,.14,.14,0,2.35,-3.5,'#4A2E18')}));
 sea.add(S.stg);
 // capitaine
 const cg=S.cap=new THREE.Group();S.stg.add(cg);cg.position.set(1.9,1.16,-2.7);
 cg.add(mk(V=>{addBox(V,.5,1.2,.5,-.32,.6,0,'#1B2440');addBox(V,.5,1.2,.5,.32,.6,0,'#1B2440');addBox(V,.56,.3,.75,-.32,.15,.12,'#111');addBox(V,.56,.3,.75,.32,.15,.12,'#111');
  addBox(V,1.45,1.6,.85,0,1.95,0,'#22315E');addBox(V,.14,.14,.06,.4,2.4,.45,'#FFD24B');addBox(V,.14,.14,.06,.4,2.0,.45,'#FFD24B');addBox(V,.14,.14,.06,.4,1.6,.45,'#FFD24B');addBox(V,.5,.7,.06,-.35,2.0,.44,'#FFFFFF');addBox(V,1.5,.18,.9,0,1.25,0,'#111')}));
 S.armR=new THREE.Group();S.armL=new THREE.Group();
 for(const [g,s] of [[S.armR,1],[S.armL,-1]]){g.position.set(s*1.0,2.65,0);cg.add(g);g.add(mk(V=>{addBox(V,.42,1.4,.42,0,-.7,0,'#22315E');addBox(V,.36,.34,.36,0,-1.5,0,'#F2C49B');addBox(V,.46,.12,.46,0,-1.25,0,'#FFD24B')}))}
 S.head=new THREE.Group();S.head.position.set(0,3.72,0);cg.add(S.head);
 S.head.add(mk(V=>{addBox(V,1.05,1.05,1.0,0,0,0,'#F2C49B');
  addBox(V,1.12,.2,.9,0,-.5,.08,'#FFFFFF');addBox(V,1.08,.7,.38,0,-.62,.52,'#FFFFFF');addBox(V,.22,.8,.8,-.58,-.35,.15,'#FFFFFF');addBox(V,.22,.8,.8,.58,-.35,.15,'#FFFFFF');
  addBox(V,.9,.2,.2,0,-.1,.58,'#FFFFFF');addBox(V,.22,.22,.16,0,.0,.58,'#E5A07E');
  addBox(V,.26,.07,.06,-.24,.32,.51,'#FFFFFF');addBox(V,.26,.07,.06,.24,.32,.51,'#FFFFFF');
  addBox(V,1.25,.34,1.25,0,.7,0,'#FFFFFF');addBox(V,1.3,.14,1.3,0,.5,0,'#22315E');addBox(V,1.28,.1,.6,0,.45,.7,'#111');addBox(V,.34,.22,.06,0,.72,.64,'#FFD24B')}));
 S.mouth=mk(V=>addBox(V,.38,.12,.08,0,0,0,'#7A1020'));S.mouth.position.set(0,-.27,.55);S.head.add(S.mouth);
 S.eyes=mk(V=>{addBox(V,.14,.16,.06,-.24,.12,.51,'#111');addBox(V,.14,.16,.06,.24,.12,.51,'#111')});S.head.add(S.eyes);
 // ===== bac d'eau =====
 const TK=S.tank=new THREE.Group();TK.position.set(0,1.16,1.0);S.stg.add(TK);
 TK.add(mk(V=>{addBox(V,7.8,.3,3.4,0,.15,0,'#2C3E50');addBox(V,7.2,.2,3.0,0,.4,0,'#3E6A8C');
   for(const x of [-3.7,3.7])for(const z of [-1.6,1.6])addBox(V,.2,2.7,.2,x,1.65,z,'#9FB8C8');
   addBox(V,7.6,.14,.14,0,3.0,1.6,'#9FB8C8');addBox(V,7.6,.14,.14,0,3.0,-1.6,'#9FB8C8');addBox(V,.14,.14,3.2,-3.7,3.0,0,'#9FB8C8');addBox(V,.14,.14,3.2,3.7,3.0,0,'#9FB8C8')}));
 S.water=tb(7.2,2.2,3.0,'#2E8FD6',.34);TK.add(S.water);
 {const gl=tb(7.4,2.5,.05,'#BFE8FF',.06);gl.position.set(0,1.7,1.62);TK.add(gl)}
 S.waterSurf=mk(V=>addBox(V,7.2,.04,3.0,0,0,0,'#8FD3FF'));TK.add(S.waterSurf);
 // clou
 S.nail=new THREE.Group();S.nail.add(mk(V=>{addBox(V,.17,1.4,.17,0,0,0,'#9AA3AE');addBox(V,.46,.14,.46,0,.75,0,'#C8D0DA');addBox(V,.09,.25,.09,0,-.8,0,'#7C8590')}));TK.add(S.nail);
 // navire
 const SH=S.ship=new THREE.Group();TK.add(SH);
 SH.add(mk(V=>{addBox(V,3.4,.18,1.5,0,.09,0,'#4B5563');addBox(V,3.4,.9,.1,0,.5,-.7,'#6B7A8F');addBox(V,.1,.9,1.5,-1.65,.5,0,'#6B7A8F');addBox(V,.1,.9,1.5,1.65,.5,0,'#6B7A8F');addBox(V,.55,.9,.1,2.0,.5,.38,'#6B7A8F');addBox(V,.55,.9,.1,2.0,.5,-.38,'#6B7A8F');addBox(V,.1,.9,.8,2.3,.5,0,'#6B7A8F');
   addBox(V,.9,.8,.9,-1.0,1.4,0,'#F0E8D0');addBox(V,.2,.2,.05,-1.0,1.5,.46,'#1B2440');addBox(V,.2,.2,.05,-.7,1.5,.46,'#1B2440');addBox(V,.3,.6,.3,-1.2,2.1,0,'#C8362B');addBox(V,3.45,.07,1.55,0,.8,0,'#C8362B')}));
 S.front=tb(3.4,.9,.1,'#6B7A8F',1);S.front.position.set(0,.5,.7);SH.add(S.front);
 S.lid=tb(3.4,.1,1.5,'#8E6A3F',1);S.lid.position.set(.0,.98,0);SH.add(S.lid);
 S.air=[];const AG=new THREE.BoxGeometry(.36,.36,.36),AM=new THREE.MeshStandardMaterial({color:'#EAF7FF',transparent:true,opacity:.6,roughness:.4,depthWrite:false});
 for(let ix=0;ix<6;ix++)for(let iy=0;iy<2;iy++)for(let iz=0;iz<3;iz++){const m=new THREE.Mesh(AG,AM);m.position.set(-1.35+ix*.52,.4+iy*.42,-.42+iz*.42);m.userData={y:m.position.y,k:Math.random()};SH.add(m);S.air.push(m)}
 S.iw=tb(3.2,1,1.3,'#3FA0E8',.78);SH.add(S.iw);
 S.hole=mk(V=>{addBox(V,.62,.42,.06,0,0,0,'#F5A623');addBox(V,.46,.28,.08,0,0,0,'#120A06')});S.hole.position.set(.95,.4,.76);SH.add(S.hole);
 S.jets=[];for(let i=0;i<7;i++){const m=tb(.28,.28,.28,'#7FD6FF',.9);SH.add(m);S.jets.push(m)}
 S.bub=[];for(let i=0;i<10;i++){const m=tb(.2,.2,.2,'#FFFFFF',.8);TK.add(m);S.bub.push(m)}
 S.arr=[];for(let i=0;i<3;i++){const g=mk(V=>{addBox(V,.26,.7,.26,0,0,0,'#FFC24B');addBox(V,.9,.16,.3,0,.43,0,'#FFC24B');addBox(V,.6,.16,.3,0,.55,0,'#FFC24B');addBox(V,.3,.16,.3,0,.67,0,'#FFC24B')});TK.add(g);S.arr.push(g)}
 S.ghost=tb(3.4,.55,1.5,'#00E5FF',.92);TK.add(S.ghost);
 S.crates=[];const cp=[[.2,-.3,0],[.2,.3,0],[.8,-.3,0],[.8,.3,0],[1.4,-.3,0],[1.4,.3,0],[.2,0,1],[.8,0,1]];
 cp.forEach((p,i)=>{const c=mk(V=>{addBox(V,.55,.5,.5,0,0,0,'#B5702B');addBox(V,.58,.07,.53,0,.1,0,'#8E5420')});c.userData={p};SH.add(c);S.crates.push(c)});
 S.mark=mk(V=>{addBox(V,.8,.07,.05,0,0,0,'#FFC24B');addBox(V,.07,.4,.05,-.2,.0,0,'#FFC24B');addBox(V,.07,.4,.05,.2,0,0,'#FFC24B');addBox(V,.47,.07,.05,0,.2,0,'#FFC24B');addBox(V,.47,.07,.05,0,-.2,0,'#FFC24B')});S.mark.position.set(.3,.45,.76);SH.add(S.mark);
 // ===== balance =====
 const BG=S.bal=new THREE.Group();BG.position.set(0,1.16,1.0);S.stg.add(BG);
 BG.add(mk(V=>{addBox(V,2.4,.3,1.6,0,.15,0,'#2C3E50');addBox(V,.4,3.1,.4,0,1.7,0,'#8E6A3F');addBox(V,.7,.4,.5,0,3.3,0,'#C9A24B')}));
 S.beam=mk(V=>{addBox(V,5.6,.22,.3,0,0,0,'#C9A24B');addBox(V,.3,.3,.4,-2.8,0,0,'#8E6A3F');addBox(V,.3,.3,.4,2.8,0,0,'#8E6A3F')});S.beam.position.set(0,3.5,.0);BG.add(S.beam);
 const pan=()=>{const g=new THREE.Group();g.add(mk(V=>{addBox(V,2.6,.14,2.0,0,0,0,'#C9A24B');addBox(V,.07,1.5,.07,-1.0,.8,0,'#8E6A3F');addBox(V,.07,1.5,.07,1.0,.8,0,'#8E6A3F')}));BG.add(g);return g};
 S.pL=pan();S.pR=pan();
 S.steel=mk(V=>{addBox(V,.9,.9,.9,0,0,0,'#8A95A3');addBox(V,.92,.08,.92,0,.3,0,'#A9B4C2')});S.steel.position.y=.52;S.pL.add(S.steel);
 S.mini=new THREE.Group();S.mini.add(mk(V=>{addBox(V,3.4,.9,1.5,0,.45,0,'#6B7A8F');addBox(V,3.45,.07,1.55,0,.8,0,'#C8362B');addBox(V,.9,.8,.9,-1.0,1.35,0,'#F0E8D0')}));S.mini.scale.setScalar(.5);S.mini.position.y=.05;S.pL.add(S.mini);
 S.gh2=tb(3.4,.55,1.5,'#7FE8FF',.85);S.gh2.scale.setScalar(.5);S.gh2.position.y=.35;S.pR.add(S.gh2);
 S.wc=[];for(let i=0;i<8;i++){const m=tb(.9,.9,.9,'#3FB6FF',.85);m.position.set((i&1?.5:-.5),.52+(i>>2)*.92,((i>>1)&1?.5:-.5));S.pR.add(m);S.wc.push(m)}
 S.gh=mk(V=>{addBox(V,3.2,.7,1.4,0,.35,0,'#5A3A1E');addBox(V,.14,3,.14,0,2.2,0,'#2A1A0E');addBox(V,.08,2.2,1.5,.1,2.2,0,'#F0E8D0')});sea.add(S.gh);
}
const S=window.__S;try{VMAT.transparent=false;VMAT.opacity=1;VMAT.depthWrite=true}catch(e){}
S.old.forEach(c=>c.visible=false);
S.stg.position.set(0,Math.sin(T*1.2)*.08,0);
S.gh.position.set(14-T*.4,.5+Math.sin(T*1.5)*.15,-22);S.gh.rotation.y=Math.PI/2;S.gh.scale.setScalar(2.2);
// ---- phases
const bal=(T>=7.5&&T<8.75)||(T>=10.18&&T<13.29);
S.tank.visible=!bal;S.bal.visible=bal;
const WL=2.6, SINK=(T>=13.3&&T<17.1)?SG(15.3,17.0):0;
// eau
S.water.position.set(0,.5+1.1+ (T>=6.25&&T<7.5?0.05:0),0);S.water.scale.y=1;
S.waterSurf.position.set(0,WL+.02+Math.sin(T*2)*.01,0);
// navire
const bob=Math.sin(T*2.1)*.045;
let sy=WL-.55+bob, sr=0, sx=1.0;
if(T>=8.75&&T<10.18){sy+=.12*SG(8.75,9.4)}
if(T>=13.3&&T<17.1){sy=L_(WL-.55,.62,SINK)+bob*(1-SINK);sr=.22*SINK}
if(T>=17.1&&T<19){const n=Math.min(8,Math.max(0,Math.floor((T-17.3)/.2)+1));sy=WL-.55-.1*n+bob*.5}
S.ship.position.set(sx,sy,0);S.ship.rotation.z=sr;S.ship.rotation.x=Math.sin(T*1.3)*.012;
S.ship.visible=!bal||false;
const fo=T<4.3?1:(T<4.9?1-.9*SG(4.3,4.9):(T<17.1?.1:1));
S.front.material.opacity=fo;S.lid.material.opacity=fo;S.front.visible=fo>.02;
S.air.forEach(m=>{let sc=1;const ap=C((T-4.55-m.userData.k*.5)/.35);
 if(T<17.1){sc=ap}else sc=T<17.3?0:0;
 if(T>=13.3&&T<17.1){const lv=L_(.15,.95,SG(14.3,16.3));sc=ap*(m.userData.y+.18>lv?1:0)*(1-C((T-16.6)/.4))}
 if(T>=15.2&&T<17.1&&sc>0){m.position.y=m.userData.y+Math.max(0,(T-15.2)*.0)}
 m.scale.setScalar(Math.max(.001,sc));m.position.y=m.userData.y+Math.sin(T*3+m.userData.k*6)*.025;m.visible=sc>.01});
const lv=T>=13.3&&T<17.1?L_(.02,.95,SG(14.3,16.3)):0;
S.iw.visible=lv>.03;S.iw.scale.y=Math.max(.01,lv);S.iw.position.set(0,.18+lv/2,0);
const hs=T>=13.9&&T<17.1;S.hole.visible=hs;if(hs){S.hole.scale.setScalar(.2+.8*E((T-13.9)/.25))}
S.jets.forEach((m,i)=>{const on=T>=14.1&&T<16.6;m.visible=on;if(on){const k=((T*1.6+i/7)%1);m.position.set(.95+Math.sin(i)*.12,.4+Math.sin(k*3.14)*.12,.9-k*1.6);m.scale.setScalar(1-k*.4)}});
S.bub.forEach((m,i)=>{let on=false;
 if(T<4.3&&T>1.6){const k=((T-1.6)*.5+i/10)%1;on=true;m.position.set(-1.7+Math.sin(i*2)*.25,.6+k*1.9,Math.cos(i)*.2);m.scale.setScalar(.6)}
 else if(T>=15.4&&T<17.1){const k=((T-15.4)*.7+i/10)%1;on=true;m.position.set(.5+Math.sin(i*3)*1.0,L_(2.0,3.6,k)+(1-SINK)*.2,Math.cos(i*2)*.4);m.scale.setScalar(1.1-k*.6)}
 m.visible=on});
// clou
const nk=C((T-.15)/1.5);S.nail.visible=T<4.3;S.nail.scale.setScalar(1.9);S.nail.position.set(-1.7,L_(4.2,.95,E(nk)),.2);S.nail.rotation.z=L_(.1,1.2,E(nk))+Math.sin(T*5)*.03*(1-nk);
// fantôme eau déplacée
const gs=T>=6.25&&T<7.5;S.ghost.visible=gs;if(gs){const k=E((T-6.25)/.35),u=E((T-6.55)/.65);S.ghost.scale.setScalar(.2+.8*k);S.ghost.position.set(1.0,L_(WL-.28,WL+2.6,u),0)}
// flèches
S.arr.forEach((g,i)=>{const on=T>=8.75&&T<10.18;g.visible=on;if(on){g.position.set(-1.1+i*1.5,.9+((T*1.3+i*.33)%1)*.4,1.8);g.scale.setScalar(1.0+.3*E((T-8.75)/.3))}});
// caisses
S.crates.forEach((c,i)=>{const t0=17.3+i*.2,on=T>=t0&&T<19;c.visible=on;if(on){const k=C((T-t0)/.25),p=c.userData.p;c.position.set(p[0],L_(3.2,1.28+p[2]*.5,E(k)),p[1])}});
// marque (teaser)
const ms=T>=19.9;S.mark.visible=ms;if(ms){S.mark.scale.setScalar(1+.12*Math.sin(T*6))}
// balance
if(bal){
 const heavy=T<8.75?0:(()=>{let n=0;for(let i=0;i<8;i++){if(T>=11.0+i*.2)n++}return n})();
 const th=T<8.75?Math.sin(T*3)*.015:(T<11.0?.3*SG(10.2,10.8):.3*(8-Math.max(1,heavy)-0+1>0?(8-Math.max(1,heavy))/7:0));
 const th2=(T>=10.18&&T<11.0)?.3*SG(10.2,10.8):(T>=11.0?.3*(8-Math.max(1,heavy))/7:th);
 const thx=T<8.75?th:th2;
 S.beam.rotation.z=thx;
 const ex=2.8*Math.cos(thx),ey=3.5+2.8*Math.sin(thx);
 S.pL.position.set(-ex,3.5-2.8*Math.sin(thx)-1.5,0);S.pR.position.set(ex,ey-1.5,0);
 const shipScene=T<8.75;
 S.mini.visible=shipScene;S.gh2.visible=shipScene;S.steel.visible=!shipScene;
 S.wc.forEach((m,i)=>{m.visible=!shipScene&&(i==0||T>=11.0+(i-1)*.2+.2);if(m.visible){const k=i==0?1:C((T-(11.0+(i-1)*.2+.2))/.15);m.scale.setScalar(Math.max(.01,E(k)))}});
}
// ---- capitaine
const c=S.cap;c.rotation.y=Math.sin(T*1.1)*.05;S.head.rotation.x=-A*.06+Math.sin(T*2)*.01;S.head.rotation.z=Math.sin(T*1.7)*.03;S.head.rotation.y=Math.sin(T*.8)*.1;
S.mouth.scale.set(1,.35+A*2.6,1);S.mouth.position.y=-.27-A*.07;S.eyes.scale.y=((T%2.6)>2.5)?.15:1;
let xR=0,zR=0,rL=0;
if(T<19){xR=-1.3-Math.sin(T*6)*.1;zR=-.25;rL=.3+A*.3}else{zR=-1.9+Math.sin(T*8)*.35;rL=.3+A*.3}
S.armR.rotation.set(xR,0,zR);S.armL.rotation.set(0,0,rL);
// ---- caméra
const SEG=[[0,4.3,[3.0,6.0,10.4],[.3,5.2,.8],[-.5,5.6,8.8],[.1,5.0,1]],
[4.3,6.25,[-2.0,5.8,8.6],[.6,5.2,1],[1.6,5.6,7.2],[.6,5.0,1]],
[6.25,7.5,[2.4,5.6,8.8],[.6,5.2,1],[1.0,6.0,8.0],[.6,5.4,1]],
[7.5,8.75,[-.4,5.8,13.6],[0,5.4,1],[.5,5.8,12.2],[0,5.4,1]],
[8.75,10.18,[-1.8,4.9,8.6],[.5,4.9,1],[-.1,5.0,7.4],[.5,5.0,1]],
[10.18,13.29,[3.0,5.8,14.0],[0,5.4,1],[-1.0,5.6,12.4],[0,5.3,1]],
[13.29,17.1,[2.8,5.8,8.6],[.7,5.0,1],[.5,5.0,7.4],[.6,4.5,1]],
[17.1,19.0,[-2.4,5.8,9.2],[.5,5.0,1],[.5,5.4,8.2],[.5,4.6,1]],
[19.0,99,[2.0,6.4,11.0],[.5,5.4,-.4],[-.3,6.6,14.0],[.4,5.2,-.5]]];
let sg=SEG[SEG.length-1];for(const s of SEG){if(T>=s[0]&&T<s[1]){sg=s;break}}
const k=C((T-sg[0])/Math.min(sg[1]-sg[0],22.7-sg[0]));
camera.position.set(L_(sg[2][0],sg[4][0],k),L_(sg[2][1],sg[4][1],k),L_(sg[2][2],sg[4][2],k));
controls.target.set(L_(sg[3][0],sg[5][0],k),L_(sg[3][1],sg[5][1],k),L_(sg[3][2],sg[5][2],k));controls.target.y+=0.8;camera.lookAt(controls.target);
window.__i={t:T,A:A};
