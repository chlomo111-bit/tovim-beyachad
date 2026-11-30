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
 const SH=S.ship=new THREE.Group();TK.add(SH);
 SH.add(mk(V=>{addBox(V,3.4,.18,1.5,0,.09,0,'#4B5563');addBox(V,3.4,.9,.1,0,.5,-.7,'#6B7A8F');addBox(V,.1,.9,1.5,-1.65,.5,0,'#6B7A8F');addBox(V,.1,.9,1.5,1.65,.5,0,'#6B7A8F');addBox(V,.55,.9,.1,2.0,.5,.38,'#6B7A8F');addBox(V,.55,.9,.1,2.0,.5,-.38,'#6B7A8F');addBox(V,.1,.9,.8,2.3,.5,0,'#6B7A8F');
   addBox(V,.9,.8,.9,-1.0,1.4,0,'#F0E8D0');addBox(V,.2,.2,.05,-1.0,1.5,.46,'#1B2440');addBox(V,.2,.2,.05,-.7,1.5,.46,'#1B2440');addBox(V,.3,.6,.3,-1.2,2.1,0,'#C8362B');addBox(V,3.45,.07,1.55,0,.8,0,'#C8362B')}));

 S.water.visible=false;
 const WTOP=2.6;
 S.wA=tb(7.2,2.1,3.0,'#2E8FD6',.34);S.wA.position.set(0,1.55,0);TK.add(S.wA);
 S.wF=tb(3.6,2.1,3.0,'#9ADCF0',.30);S.wF.position.set(-1.8,1.55,0);TK.add(S.wF);
 S.wS=tb(3.6,2.1,3.0,'#1565B8',.42);S.wS.position.set(1.8,1.55,0);TK.add(S.wS);
 S.sA=mk(V=>addBox(V,7.2,.04,3.0,0,0,0,'#8FD3FF'));TK.add(S.sA);
 S.sF=mk(V=>addBox(V,3.6,.04,3.0,0,0,0,'#D8F6FF'));TK.add(S.sF);
 S.sS=mk(V=>addBox(V,3.6,.04,3.0,0,0,0,'#5FA8E8'));TK.add(S.sS);
 S.front=tb(3.4,.9,.1,'#6B7A8F',1);S.front.position.set(0,.5,.7);SH.add(S.front);
 S.lid=tb(3.4,.1,1.5,'#8E6A3F',1);S.lid.position.set(0,.98,0);SH.add(S.lid);
 // marques de charge sur la coque (face avant z=.77)
 S.marks=mk(V=>{
   addBox(V,.5,.09,.05,-.6,.54,0,'#FFEE00');addBox(V,.09,.42,.05,-.85,.54,0,'#FFEE00');addBox(V,.09,.42,.05,-.35,.54,0,'#FFEE00');addBox(V,.5,.09,.05,-.6,.75,0,'#FFEE00');addBox(V,.5,.09,.05,-.6,.33,0,'#FFEE00');
   addBox(V,1.3,.11,.05,.45,.62,0,'#FFEE00');addBox(V,1.3,.11,.05,.45,.45,0,'#FFB000');
   });
 S.marks.position.set(0,0,.77);SH.add(S.marks);
 S.crates=[];const cp=[[-1.2,-.3,0],[-.5,.3,0],[.2,-.3,0],[.8,.3,0],[1.4,-.3,0],[-.2,.3,1],[.5,-.3,1],[1.1,.3,1]];
 cp.forEach((p,i)=>{const c=mk(V=>{addBox(V,.55,.5,.5,0,0,0,'#B5702B');addBox(V,.58,.07,.53,0,.1,0,'#8E5420')});c.userData={p};SH.add(c);S.crates.push(c)});
 S.warn=tb(3.5,.12,1.6,'#FF3B30',.0);S.warn.position.set(0,.94,0);SH.add(S.warn);
 S.gh=mk(V=>{addBox(V,3.2,.7,1.4,0,.35,0,'#5A3A1E');addBox(V,.14,3,.14,0,2.2,0,'#2A1A0E');addBox(V,.08,2.2,1.5,.1,2.2,0,'#F0E8D0')});sea.add(S.gh);
}
const S=window.__S;try{VMAT.transparent=false;VMAT.opacity=1;VMAT.depthWrite=true}catch(e){}
S.old.forEach(c=>c.visible=false);
S.stg.position.set(0,Math.sin(T*1.2)*.08,0);
S.gh.position.set(14-T*.4,.5+Math.sin(T*1.5)*.15,-22);S.gh.rotation.y=Math.PI/2;S.gh.scale.setScalar(2.2);
const WL=2.6, split=T>=10.1;
S.wA.visible=!split;S.sA.visible=!split;S.wF.visible=split;S.wS.visible=split;S.sF.visible=split;S.sS.visible=split;
S.sA.position.set(0,WL+.02+Math.sin(T*2)*.01,0);S.sF.position.set(-1.8,WL+.02+Math.sin(T*2)*.01,0);S.sS.position.set(1.8,WL+.02+Math.sin(T*2+1)*.01,0);
// draught local waterline w
const dr=(a)=>SG(a,a+.35);
let w=.25;
if(T<10.1){ w=.25+.04*(dr(4.3)+dr(4.8)+dr(5.3)+dr(5.8)+dr(6.3))+.1*(dr(8.2)+dr(8.7)+dr(9.2)); }
else { w=.62; if(T>=11.6&&T<14.6){w=L_(.62,.45,SG(11.9,13.9))}else if(T>=14.6){w=.45}
  if(T>=17.4&&T<19.6){w=L_(.45,.55,SG(17.6,19.4))} if(T>=19.6){w=.55} }
const bob=Math.sin(T*2.1)*.04;
let sx=0; if(split){ sx=-1.8; if(T>=11.6&&T<14.6)sx=L_(-1.8,1.8,SG(11.6,13.9)); else if(T>=14.6)sx=1.8; if(T>=17.4&&T<19.6)sx=L_(1.8,-1.0,SG(17.4,19.4)); if(T>=19.6)sx=-1.0; }
S.ship.position.set(sx,WL-w+bob,0);S.ship.rotation.x=Math.sin(T*1.3)*.012;S.ship.rotation.z=Math.sin(T*1.7)*.01;
// marque pulse
const pulse=(T>=2.0&&T<3.9)||(T>=6.6&&T<7.9);
S.marks.scale.set(1,1,1);
if(pulse)S.marks.position.z=.77+.07*Math.abs(Math.sin(T*9)); else S.marks.position.z=.77;
// caisses
S.crates.forEach((c,i)=>{const t0=[4.3,4.8,5.3,5.8,6.3,8.2,8.7,9.2][i],on=T>=t0&&(T<10.1||i<6);c.visible=on;if(on){const k=C((T-t0)/.3),p=c.userData.p;c.position.set(p[0],L_(3.4,1.28+p[2]*.5,E(k)),p[1])}});
// alerte rouge quand la ligne est sous l'eau
S.warn.material.opacity=(T>=8.2&&T<10.1)?.35+.25*Math.sin(T*14):0;
// ---- capitaine
const c=S.cap;c.rotation.y=Math.sin(T*1.1)*.05;S.head.rotation.x=-A*.06+Math.sin(T*2)*.01;S.head.rotation.z=Math.sin(T*1.7)*.03;S.head.rotation.y=Math.sin(T*.8)*.1;
S.mouth.scale.set(1,.35+A*2.6,1);S.mouth.position.y=-.27-A*.07;S.eyes.scale.y=((T%2.6)>2.5)?.15:1;
let xR=0,zR=0,rL=0;
if(T<19){xR=-1.3-Math.sin(T*6)*.1;zR=-.25;rL=.3+A*.3}else{zR=-1.9+Math.sin(T*8)*.35;rL=.3+A*.3}
S.armR.rotation.set(xR,0,zR);S.armL.rotation.set(0,0,rL);

// ---- caméra
const SEG=[[0,2.0,[3.0,5.8,10.4],[.3,5.0,.8],[-.5,5.4,8.8],[.1,4.8,1]],
[2.0,4.3,[1.5,4.6,6.4],[-.4,4.2,1.6],[.2,4.7,6.0],[-.4,4.2,1.6]],
[4.3,6.3,[-3.0,5.6,10.0],[0,4.8,1],[-1.0,5.6,9.0],[0,4.8,1]],
[6.3,8.2,[1.2,4.4,5.8],[0,4.0,1.6],[.2,4.6,5.2],[0,4.1,1.6]],
[8.2,10.1,[2.8,6.0,10.5],[0,4.6,1],[.6,5.6,9.0],[0,4.2,1]],
[10.1,11.9,[-3.8,5.4,9.2],[-1.8,4.2,1.4],[-2.6,5.0,7.4],[-1.8,4.1,1.4]],
[11.9,14.7,[-1.0,5.2,9.4],[.4,4.2,1.4],[2.4,5.0,7.8],[1.6,4.2,1.4]],
[14.7,17.4,[3.6,6.2,11.0],[.5,5.2,0],[-.6,6.0,13.0],[.3,5.0,0]],
[17.4,19.6,[2.6,5.4,9.0],[1.0,4.2,1.4],[-1.4,5.2,8.2],[-.6,4.2,1.4]],
[19.6,99,[2.0,6.4,11.0],[.5,5.4,-.4],[-.3,6.6,14.0],[.4,5.2,-.5]]];
let sg=SEG[SEG.length-1];for(const s of SEG){if(T>=s[0]&&T<s[1]){sg=s;break}}
const k=C((T-sg[0])/Math.min(sg[1]-sg[0],22.9-sg[0]));
camera.position.set(L_(sg[2][0],sg[4][0],k),L_(sg[2][1],sg[4][1],k),L_(sg[2][2],sg[4][2],k));
controls.target.set(L_(sg[3][0],sg[5][0],k),L_(sg[3][1],sg[5][1],k),L_(sg[3][2],sg[5][2],k));controls.target.y+=0.1;camera.lookAt(controls.target);
window.__i={t:T,A:A};
