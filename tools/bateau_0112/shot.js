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

 const YG=new THREE.Group();TK.add(YG);YG.position.set(0,2.5,0);YG.rotation.y=Math.PI/2;
 const PV=S.pv=new THREE.Group();YG.add(PV);
 const SH=S.ship=new THREE.Group();PV.add(SH);SH.scale.setScalar(1.5);SH.position.y=-.55;
 SH.add(mk(V=>{addBox(V,3.4,.18,1.5,0,.09,0,'#4B5563');addBox(V,3.4,.9,.1,0,.5,-.7,'#6B7A8F');addBox(V,3.4,.9,.1,0,.5,.7,'#6B7A8F');addBox(V,.1,.9,1.5,1.65,.5,0,'#6B7A8F');addBox(V,3.45,.07,.18,0,.96,-.7,'#C8362B');addBox(V,3.45,.07,.18,0,.96,.7,'#C8362B')}));
 S.front=tb(.1,.9,1.5,'#6B7A8F',.12);S.front.position.set(-1.65,.5,0);SH.add(S.front);
 S.bal=mk(V=>{addBox(V,1.3,.4,1.3,0,0,0,'#F2B705');addBox(V,1.32,.08,1.32,0,.22,0,'#FFE066')});SH.add(S.bal);
 S.cr=[];
 S.lr=mk(V=>addBox(V,.2,.2,.2,0,0,0,'#FF2D2D'));S.lg=mk(V=>addBox(V,.2,.2,.2,0,0,0,'#27D96B'));SH.add(S.lr);SH.add(S.lg);
 S.lr.position.set(0,1.15,.72);S.lg.position.set(0,1.15,-.72);S.lr.visible=S.lg.visible=false;
 TK.children[0].visible=false;S.wA=tb(7.2,2.1,6.0,'#1F6FB8',.55);S.wA.position.set(0,1.55,0);TK.add(S.wA);
 S.sA=mk(V=>addBox(V,7.2,.04,6.0,0,0,0,'#58B0F0'));TK.add(S.sA);
 S.gh=mk(V=>{addBox(V,3.2,.7,1.4,0,.35,0,'#5A3A1E');addBox(V,.14,3,.14,0,2.2,0,'#2A1A0E');addBox(V,.08,2.2,1.5,.1,2.2,0,'#F0E8D0')});sea.add(S.gh);
}
const S=window.__S;try{VMAT.transparent=false;VMAT.opacity=1;VMAT.depthWrite=true}catch(e){}
S.old.forEach(c=>c.visible=false);
S.stg.position.set(0,Math.sin(T*1.2)*.08,0);
S.gh.position.set(14-T*.4,.5+Math.sin(T*1.5)*.15,-22);S.gh.rotation.y=Math.PI/2;S.gh.scale.setScalar(2.2);
const WL=2.6;S.sA.position.set(0,WL+.02+Math.sin(T*2)*.01,0);
// roulis
const sn=Math.sin;let R=0;
if(T<1.7)R=.05*sn(T*2);
else if(T<4.5)R=.55*sn((T-1.7)*2.3)*(1-SG(3.7,4.5));
else if(T<7.0)R=.36*sn((T-4.5)*2.5)*(1-SG(5.6,6.9));
else if(T<9.4)R=.05*sn(T*2.2);
else if(T<10.8)R=2.05*SG(9.5,10.7)+.05*sn(T*9);
else if(T<11.5)R=2.05*(1-SG(10.8,11.4));
else R=.1*sn(T*2.4);
S.pv.rotation.x=R;S.pv.parent.position.y=2.5+Math.sin(T*2.1)*.04;
// bloc lourd : bas -> pont -> bas
let by=.3;if(T>=7.3&&T<8.6)by=L_(.3,1.35,SG(7.3,8.6));else if(T>=8.6&&T<10.8)by=1.35;else if(T>=10.8&&T<11.6)by=L_(1.35,.3,SG(10.8,11.6));
S.bal.position.set(0,by,0);S.bal.scale.setScalar(1+((T>=4.6&&T<6.2)?.12*Math.abs(Math.sin((T-4.6)*7)):0));
// caisses : cachees sauf phase finale = en bas a cote du bloc
/*S.cr.forEach((c,i)=>{const on=T>=11.6;c.visible=on;if(on){const k=SG(11.6+i*.15,12.1+i*.15);c.position.set(-1.0+i*.7-(i>1?0:0),L_(1.6,.3,k),0)}});*/
S.lr.visible=S.lg.visible=T>=15.3;const gl=1+.35*Math.abs(Math.sin(T*6));S.lr.scale.setScalar(gl);S.lg.scale.setScalar(gl);

// ---- capitaine
const c=S.cap;c.rotation.y=Math.sin(T*1.1)*.05;S.head.rotation.x=-A*.06+Math.sin(T*2)*.01;S.head.rotation.z=Math.sin(T*1.7)*.03;S.head.rotation.y=Math.sin(T*.8)*.1;
S.mouth.scale.set(1,.35+A*2.6,1);S.mouth.position.y=-.27-A*.07;S.eyes.scale.y=((T%2.6)>2.5)?.15:1;
let xR=0,zR=0,rL=0;
if(T<15.2){xR=-1.3-Math.sin(T*6)*.1;zR=-.25;rL=.3+A*.3}else{zR=-1.9+Math.sin(T*8)*.35;rL=.3+A*.3}
S.armR.rotation.set(xR,0,zR);S.armL.rotation.set(0,0,rL);

// ---- camera
const SEG=[[0,1.5,[2.0,6.8,12.5],[0,4.1,0],[-.4,6.4,11.5],[0,4.1,0]],
[1.5,4.5,[-1.6,6.0,11.5],[0,4.0,0],[1.6,5.8,10.8],[0,4.0,0]],
[4.5,7.0,[1.4,5.2,10.2],[0,3.8,0],[-1.0,5.0,9.4],[0,3.8,0]],
[7.0,9.4,[-1.8,6.4,11.8],[0,4.4,0],[-.9,6.2,11.0],[0,4.4,0]],
[9.4,10.8,[2.4,5.6,10.8],[0,4.0,0],[3.0,5.4,10.0],[0,3.9,0]],
[10.8,12.7,[-1.6,5.4,10.4],[0,3.9,0],[1.0,5.2,9.6],[0,3.9,0]],
[12.7,15.2,[1.8,6.2,12.0],[0,4.2,0],[-.6,6.0,11.2],[0,4.2,0]],
[15.2,99,[1.4,5.4,10.0],[0,4.2,0],[-.2,5.2,9.2],[0,4.2,0]]];
let sg=SEG[SEG.length-1];for(const s of SEG){if(T>=s[0]&&T<s[1]){sg=s;break}}
const k=C((T-sg[0])/Math.min(sg[1]-sg[0],17.7-sg[0]));
const shk=(T>=9.5&&T<10.8)?.12:0;
camera.position.set(L_(sg[2][0],sg[4][0],k)+shk*sn(T*37),L_(sg[2][1],sg[4][1],k)+shk*sn(T*41),L_(sg[2][2],sg[4][2],k));
controls.target.set(L_(sg[3][0],sg[5][0],k),L_(sg[3][1],sg[5][1],k),L_(sg[3][2],sg[5][2],k));controls.target.y+=0.1;camera.lookAt(controls.target);
window.__i={t:T,A:A};
