// « הקפטן מספר » 29.11 : למה ספינת פלדה צפה (Archimède). Plateau capitaine + bac d'eau + balance. Caméra toujours en mouvement.
const T=t, E=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)}, L_=(a,b,k)=>a+(b-a)*k, C=x=>Math.max(0,Math.min(1,x)), SG=(a,b)=>E((T-a)/(b-a));
const A=(window.AMP&&window.AMP.length)?(window.AMP[Math.max(0,Math.min(window.AMP.length-1,Math.floor((window.TS!==undefined?window.TS:T)*30)))]||0):0;
if(!window.__S){
 const S=window.__S={};S.old=sea.children.filter(c=>c.type==='Group'&&c.position.lengthSq()<1);
 const mk=f=>{const V=[];f(V);return vmesh(V)};S.mk=mk;
 const tb=(w,h,d,c,o)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.5,depthWrite:o>.9}));return m};S.tb=tb;
 S.bgA=new THREE.Color('#070d24');sea.background=S.bgA.clone();sea.fog=new THREE.Fog(new THREE.Color('#070d24'),30,120);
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

 // ===== nuit : mer sombre + navire a feux =====
 sea.children.forEach(c=>{if(c.isLight){c.userData.i0=c.intensity;c.intensity=c.intensity*.45}else if(c.isMesh&&c!==S.stg){S.hid=(S.hid||[]);S.hid.push(c)}});
 const TK=S.tank=new THREE.Group();TK.position.set(0,1.16,1.0);S.stg.add(TK);
 const YG=new THREE.Group();TK.add(YG);YG.position.set(0,2.5,0);YG.rotation.y=Math.PI/2;
 const SH=S.ship=new THREE.Group();YG.add(SH);SH.scale.setScalar(1.5);SH.position.y=-.55;
 // coque (etrave = -x), cabine a l'arriere (+x)
 SH.add(mk(V=>{addBox(V,3.4,.2,1.5,0,.1,0,'#3B4252');addBox(V,3.4,.8,.1,0,.55,-.7,'#566077');addBox(V,3.4,.8,.1,0,.55,.7,'#566077');addBox(V,.1,.8,1.5,1.65,.55,0,'#566077');
   addBox(V,3.45,.07,.18,0,.97,-.7,'#C8362B');addBox(V,3.45,.07,.18,0,.97,.7,'#C8362B');
   addBox(V,.5,.7,1.1,-1.9,.45,0,'#566077');addBox(V,.45,.6,.8,-2.25,.4,0,'#566077');addBox(V,.4,.5,.5,-2.55,.35,0,'#566077');
   addBox(V,.9,.8,1.2,1.0,1.4,0,'#D9DEE8');addBox(V,.7,.2,1.0,1.0,1.9,0,'#8E98AC');addBox(V,.06,.16,1.0,.55,1.45,0,'#FFE08A');
   addBox(V,2.6,.04,1.3,-.2,.98,0,'#2A2F3D')}));
 const dark=(c)=>new THREE.MeshBasicMaterial({color:c});
 S.lamR=new THREE.Mesh(new THREE.BoxGeometry(.24,.24,.24),dark('#FF2D2D'));S.lamG=new THREE.Mesh(new THREE.BoxGeometry(.24,.24,.24),dark('#27D96B'));
 S.lamR.position.set(-1.0,1.15,.72);S.lamG.position.set(-1.0,1.15,-.72);SH.add(S.lamR);SH.add(S.lamG);
 const halo=(c)=>new THREE.Mesh(new THREE.SphereGeometry(.32,12,10),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false}));
 S.hR=halo('#FF2D2D');S.hG=halo('#27D96B');S.hR.position.copy(S.lamR.position);S.hG.position.copy(S.lamG.position);SH.add(S.hR);SH.add(S.hG);
 // secteurs de lumiere (112.5 deg depuis la proue, de chaque cote), a plat sur l'eau
 const fan=(side,c)=>{const g=new THREE.BufferGeometry(),P=[0,0,0],I=[];const n=22,A=112.5*Math.PI/180,Rr=7;
   for(let i=0;i<=n;i++){const a=A*i/n;P.push(-Math.cos(a)*Rr,0,Math.sin(a)*Rr*side);if(i>0)I.push(0,i,i+1)}
   g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);
   return new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.0,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}))};
 S.fR=fan(1,'#FF2D2D');S.fG=fan(-1,'#27D96B');S.fR.position.set(-1.0,.3,.72);S.fG.position.set(-1.0,.3,-.72);SH.add(S.fR);SH.add(S.fG);
 // eau de nuit
 S.pier=mk(V=>{addBox(V,3.4,.5,3.4,0,3.2,0,'#6B4426');addBox(V,3.5,.1,3.5,0,3.47,0,'#8E6A3F')});S.pier.position.set(3.7,0,2.2);sea.add(S.pier);S.cap.position.set(3.7,3.52,2.2);S.cap.rotation.y=-.35;S.sea2=new THREE.Mesh(new THREE.CircleGeometry(60,40),new THREE.MeshBasicMaterial({color:'#0b1a3a'}));S.sea2.rotation.x=-Math.PI/2;S.sea2.position.y=3.45;sea.add(S.sea2);
 S.grid=mk(V=>{for(let i=-14;i<=14;i++){addBox(V,.05,.01,40,i*2.2,0,0,'#16305f');addBox(V,40,.01,.05,0,0,i*2.2,'#16305f')}});S.grid.position.y=3.47;sea.add(S.grid);
 S.stars=mk(V=>{for(let i=0;i<60;i++){const a=i*2.399,r=30+((i*37)%25);addBox(V,.18,.18,.18,Math.cos(a)*r,14+((i*53)%22),-18-Math.abs(Math.sin(a))*r,'#FFF6D6')}});sea.add(S.stars);
}
const sn=Math.sin;
const S=window.__S;sea.background=new THREE.Color('#070d24');if(sea.fog){sea.fog.color.set('#070d24');sea.fog.near=40;sea.fog.far=140}try{VMAT.transparent=false;VMAT.opacity=1;VMAT.depthWrite=true}catch(e){}
S.old.forEach(c=>c.visible=false);(S.hid||[]).forEach(c=>{if(c!==S.sea2&&c!==S.grid&&c!==S.stars)c.visible=false});
S.stg.position.set(0,Math.sin(T*1.2)*.04,0);
const TKp=S.tank;
// approche du navire (9.3 -> 12.5) puis il repart (12.5 -> fin)
let zApp=0;if(T>=9.3&&T<12.4)zApp=7.5*SG(9.5,12.4);else if(T>=12.4)zApp=7.5*(1-SG(12.5,16.2))*1+0;
TKp.position.set(0,1.16,1.0+zApp);
S.tank.children[0].rotation.y=Math.PI/2+.02*Math.sin(T*.9);
S.ship.rotation.z=.012*Math.sin(T*1.6);S.ship.position.y=-.55+.03*Math.sin(T*1.9);
// secteurs : apparaissent 2.2 -> 3.2, visibles ensuite
const fa=.30*SG(2.2,3.2);
const pulse=(a,b)=>(T>=a&&T<b)?(1+.7*Math.abs(Math.sin((T-a)*7))):1;
const pR=pulse(4.78,6.05)*pulse(7.3,9.3), pG=pulse(6.14,7.25);
S.fR.material.opacity=fa*(pR>1?1.7:1);S.fG.material.opacity=fa*(pG>1?1.7:1);
// ---- capitaine
const c=S.cap;c.rotation.y=-.35+Math.sin(T*1.1)*.05;S.head.rotation.x=-A*.06+Math.sin(T*2)*.01;S.head.rotation.z=Math.sin(T*1.7)*.03;S.head.rotation.y=Math.sin(T*.8)*.1;
S.mouth.scale.set(1,.35+A*2.6,1);S.mouth.position.y=-.27-A*.07;S.eyes.scale.y=((T%2.6)>2.5)?.15:1;
let xR=0,zR=0,rL=0;
if(T<12.5){xR=-1.3-Math.sin(T*6)*.1;zR=-.25;rL=.3+A*.3}else{zR=-1.9+Math.sin(T*8)*.35;rL=.3+A*.3}
S.armR.rotation.set(xR,0,zR);S.armL.rotation.set(0,0,rL);

// camera
const C0=new THREE.Vector3();S.ship.getWorldPosition(C0);C0.y+=1.0;
const sh=.0;let al,R,hh,tg=[0,0,0];
if(T<2.15){al=L_(0,5,SG(0,2.15));R=L_(12.5,11.2,SG(0,2.15));hh=L_(5.2,4.6,SG(0,2.15));tg=[1.6,1.0,.4]}
else if(T<4.7){al=L_(0,-30,SG(2.15,4.7));R=L_(11.2,10.0,SG(2.15,4.7));hh=L_(4.6,4.0,SG(2.15,4.7));tg=[1.4,.8,.6]}
else if(T<6.1){al=L_(58,74,SG(4.7,6.1));R=L_(9.5,8.4,SG(4.7,6.1));hh=L_(3.6,3.0,SG(4.7,6.1));tg=[0,.4,0]}
else if(T<7.3){al=L_(-58,-74,SG(6.1,7.3));R=L_(9.5,8.4,SG(6.1,7.3));hh=L_(3.6,3.0,SG(6.1,7.3));tg=[0,.4,0]}
else if(T<9.3){al=L_(78,52,SG(7.3,9.3));R=L_(11,9.2,SG(7.3,9.3));hh=L_(6.5,4.6,SG(7.3,9.3));tg=[-.3,.2,0]}
else if(T<12.5){const k9=SG(9.32,10.9);al=70*(1-k9)*(T<10.9?1:0);R=L_(10.5,8.6,SG(9.3,12.5));hh=L_(3.4,2.4,SG(9.3,12.5));tg=[0,.5,0]}
else{const k=SG(12.5,16.2);al=L_(0,-40,k);R=L_(9,13.5,k);hh=L_(2.8,5.0,k);tg=[1.6,1.0,.2]}
const ar=al*Math.PI/180;const shk=(T>=10.9&&T<12.4)?.07:0;
camera.position.set(C0.x+R*Math.sin(ar)+shk*sn(T*37),C0.y+hh-1.0+shk*sn(T*41),C0.z+R*Math.cos(ar));
controls.target.set(C0.x+tg[0],C0.y+tg[1],C0.z+tg[2]);camera.lookAt(controls.target);
S.cap.visible=!(T>=4.6&&T<12.4);
// feux : visibles seulement dans leur secteur (112,5 deg depuis la proue ; chevauchement ~8 deg droit devant)
const lv=S.ship.worldToLocal(camera.position.clone());const rr=Math.hypot(lv.x,lv.z)||1;const th=Math.acos(Math.max(-1,Math.min(1,-lv.x/rr)))*180/Math.PI;
const inR=(lv.z>0&&th<=112.5)||th<8, inG=(lv.z<0&&th<=112.5)||th<8;
const gl=1+.25*Math.abs(Math.sin(T*6));
S.hR.visible=inR;S.hG.visible=inG;S.hR.scale.setScalar(gl*pR);S.hG.scale.setScalar(gl*pG);
S.lamR.material.color.set(inR?'#FF4040':'#3a0a0a');S.lamG.material.color.set(inG?'#33FF80':'#0a2a14');
window.__i={t:T,A:A,al:al,th:th,inR:inR,inG:inG};
