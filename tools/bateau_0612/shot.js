// « הקפטן מספר » 06.12 : למה ספינה משאירה פס לבן מאחוריה (sillage = bulles, ~10 min).
const T=t, E=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)}, L_=(a,b,k)=>a+(b-a)*k, C=x=>Math.max(0,Math.min(1,x)), SG=(a,b)=>E((T-a)/(b-a));
const A=(window.AMP&&window.AMP.length)?(window.AMP[Math.max(0,Math.min(window.AMP.length-1,Math.floor((window.TS!==undefined?window.TS:T)*30)))]||0):0;
if(!window.__S){
 const S=window.__S={};S.old=sea.children.filter(c=>c.type==='Group'&&c.position.lengthSq()<1);
 const mk=f=>{const V=[];f(V);return vmesh(V)};S.mk=mk;
 const tb=(w,h,d,c,o)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.5,depthWrite:o>.9}));return m};S.tb=tb;
 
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
 sea.children.forEach(c=>{if(c.isLight){c.userData.i0=c.intensity}else if(c.isMesh&&c!==S.stg){S.hid=(S.hid||[]);S.hid.push(c)}});
 const TK=S.tank=new THREE.Group();TK.position.set(0,1.16,1.0);S.stg.add(TK);
 const YG=new THREE.Group();TK.add(YG);YG.position.set(0,2.5,0);YG.rotation.y=Math.PI;
 const SH=S.ship=new THREE.Group();YG.add(SH);SH.scale.setScalar(1.8);SH.position.y=-.55;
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

 S.lamR.visible=false;S.lamG.visible=false;S.hR.visible=false;S.hG.visible=false;
 // pontoon + eau de jour
 S.pier=mk(V=>{addBox(V,3.4,.5,3.4,0,3.2,0,'#6B4426');addBox(V,3.5,.1,3.5,0,3.47,0,'#8E6A3F')});S.pier.position.set(3.7,0,2.2);sea.add(S.pier);S.cap.position.set(3.7,3.52,2.2);S.cap.rotation.y=-.1;

 const hs=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};S.hs=hs;
 // mer transparente + fond sombre pour voir l'helice et les bulles sous l'eau
 S.sea2=new THREE.Mesh(new THREE.PlaneGeometry(1200,700),new THREE.MeshBasicMaterial({color:'#2a8fd0',transparent:true,opacity:.42,depthWrite:false}));S.sea2.rotation.x=-Math.PI/2;S.sea2.position.set(60,3.45,0);S.sea2.renderOrder=2;sea.add(S.sea2);
 S.deep=new THREE.Mesh(new THREE.PlaneGeometry(1200,700),new THREE.MeshBasicMaterial({color:'#0b3a66'}));S.deep.rotation.x=-Math.PI/2;S.deep.position.set(60,1.2,0);sea.add(S.deep);
 S.grid=mk(V=>{for(let i=-60;i<=60;i++){addBox(V,.07,.01,200,i*5.2,0,0,'#7fc4ee')}for(let j=-14;j<=14;j++)addBox(V,700,.01,.07,0,0,j*8,'#7fc4ee')});S.grid.position.y=3.47;sea.add(S.grid);
 // helice (sous l'eau, a la poupe)
 S.prop=new THREE.Group();sea.add(S.prop);
 S.prop.add(mk(V=>{addBox(V,.3,.3,.3,0,0,0,'#C9CED8');addBox(V,.14,1.5,.2,0,0,0,'#FFC24B');addBox(V,.14,.2,1.5,0,0,0,'#FFC24B');addBox(V,.14,1.0,.2,0,0,0,'#FFE08A')}));
 // traine de bulles : NB grappes (3 cubes) nees a des instants ts_k le long du trajet
 S.NB=300;S.tr=[];const bm=()=>new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.9,depthWrite:false});
 for(let k=0;k<S.NB;k++){const g=new THREE.Group();g.renderOrder=3;const a=[];for(let j=0;j<3;j++){const m=new THREE.Mesh(new THREE.BoxGeometry(1,.3,1),bm());m.renderOrder=3;g.add(m);a.push(m)}sea.add(g);S.tr.push({g,a,ts:-3+k*0.065})}
 // mousse d'etrave (2 lignes de cubes blancs le long de la coque)
 S.bow=new THREE.Group();sea.add(S.bow);for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.7,.3,.7),bm());m.userData.i=i;S.bow.add(m)}
 // grosse bulle-loupe (zoom pedagogique) : cubes translucides qui montent
 S.rise=new THREE.Group();sea.add(S.rise);for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.28,.28,.28),new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.85,depthWrite:false}));m.userData.i=i;m.renderOrder=3;S.rise.add(m)}
 S.stars=new THREE.Group();
}
const sn=Math.sin,cs=Math.cos;
const S=window.__S;sea.background=new THREE.Color('#9AD7F7');if(sea.fog){sea.fog.color.set('#9AD7F7');sea.fog.near=160;sea.fog.far=1100}try{VMAT.transparent=false;VMAT.opacity=1;VMAT.depthWrite=true}catch(e){}
camera.far=3000;
S.old.forEach(c=>c.visible=false);(S.hid||[]).forEach(c=>{if(c!==S.sea2&&c!==S.grid&&c!==S.pier&&c!==S.deep)c.visible=false});
S.stg.position.set(0,0,0);S.stg.children[0].visible=false;
// ---- trajet du navire : X(T) (vitesse v puis il file au loin apres T=9.2)
const V1=6.5,T1=9.2,V2=17;
const XF=t=>t<T1?-6+V1*t:(-6+V1*T1)+V2*(t-T1)*(1+0*t);
const ZS=-4, shipX=XF(T), spd=T<T1?V1:V2;
S.tank.position.set(shipX,1.16,ZS-1.0);
S.ship.rotation.z=.01*sn(T*1.6);S.ship.position.y=-.55+.03*sn(T*1.9);
const sternX=shipX-3.1, bowX=shipX+5.0;
// helice
S.prop.position.set(sternX-.2,2.75,ZS);S.prop.rotation.x=T*18;S.prop.scale.setScalar(1.5);
// traine : grappes nees au point de la poupe a l'instant ts
S.tr.forEach((o,k)=>{const age=T-o.ts;if(age<0){o.g.visible=false;return}o.g.visible=true;
 const px=XF(o.ts)-3.1;const sp=.5+age*.16;
 o.g.position.set(px-age*.05,3.5,ZS);
 const op=Math.max(0,.95-age*.03);
 o.a.forEach((m,j)=>{const h=S.hs(k*3+j+1);m.position.set((h-.5)*1.4,.02*j,(S.hs(k*7+j+9)-.5)*(1.6+Math.min(age,12)*.22));const s=1.1+h*1.2+Math.min(age,12)*.14;m.scale.set(s,1,s*(.9+.3*S.hs(k+j)));m.material.opacity=op})});
// bulles sous la poupe : remontent depuis l'helice (la loupe)
S.rise.children.forEach(m=>{const i=m.userData.i;const ph=((T*1.1+i*.173)%1);m.position.set(sternX-.6-ph*4.2+(S.hs(i)-.5)*1.2,2.3+ph*1.1+(S.hs(i+3)-.5)*.7,ZS+(S.hs(i+5)-.5)*1.6);m.material.opacity=Math.max(0,.95*(1-ph*ph));const s=.6+S.hs(i+8)*.9;m.scale.set(s,s,s)});
// mousse d'etrave
S.bow.children.forEach(m=>{const i=m.userData.i;const side=(i%2?1:-1);const k=Math.floor(i/2);const ph=((T*.9+k*.21)%1);m.position.set(bowX-.3-k*.9-ph*.4,3.52,ZS+side*(1.05+k*.05+ph*.5));m.material.opacity=.85*(1-ph*.6);const s=.6+ph*.5;m.scale.set(s,1,s)});
S.bow.visible=T<9.6;
// ---- capitaine (apparait au debut et a la fin)
const A_=A, c=S.cap;
c.visible=(T<2.0||T>13.6);
c.rotation.y=(T<2.0?-.1:-.85)+Math.sin(T*1.1)*.05;S.head.rotation.x=-A_*.06+Math.sin(T*2)*.01;S.head.rotation.z=Math.sin(T*1.7)*.03;S.head.rotation.y=Math.sin(T*.8)*.1;
S.mouth.scale.set(1,.35+A_*2.6,1);S.mouth.position.y=-.27-A_*.07;S.eyes.scale.y=((T%2.6)>2.5)?.15:1;
let xR=0,zR=0,rL=.3+A_*.3;
if(T<2.0){xR=-2.9+Math.sin(T*7)*.12;zR=-.2}else if(T>13.6){xR=-1.2;zR=-1.6+Math.sin(T*8)*.35}
S.armR.rotation.set(xR,0,zR);S.armL.rotation.set(0,0,rL);
// ---- camera
const EE=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},M=(a,b,k)=>a+(b-a)*k,P=(a,b,k)=>[M(a[0],b[0],k),M(a[1],b[1],k),M(a[2],b[2],k)];
let cp,ct;
const LA=[-30,36,14],LT=[70,3.4,-4];
if(T<2.0){const a=T/2.0;cp=[M(-1.5,4.8,a),6.2,12.5-a*1.8];ct=[M(7,4,a),4.6,-2]}
else if(T<5.2){const k=(T-2.0)/3.2;cp=[sternX+M(4.5,-2,k),M(5.8,7.6,k),ZS+M(9.5,8.8,k)];ct=[sternX+M(1.2,-1.2,k),3.0,ZS];if(T<2.25){const w=EE((T-2.0)/.25);const c0=[4.8,6.2,10.7],t0=[4,4.6,-2];cp=P(c0,cp,w);ct=P(t0,ct,w)}}
else if(T<9.2){const k=(T-5.2)/4.0,kk=EE(k);cp=[sternX+M(-2,-24,kk),M(7.6,22,kk),ZS+M(8.8,3,kk)];ct=[sternX+M(-1.2,6,kk),3.2,ZS]}
else if(T<13.6){const k=EE((T-9.2)/4.4);cp=P([26.7,22,-1],LA,k);ct=P([56.7,3.2,ZS],LT,k)}
else{const k=EE((T-13.6)/2.4);cp=P(LA,[-3.5,6.4,8.2],k);ct=P(LT,[6,4.3,-.5],k);cp[0]+=.35*sn(T*1.3)*k;cp[2]+=.3*sn(T*1.1)*k;cp[1]+=.12*sn(T*.9)*k}
camera.position.set(cp[0],cp[1],cp[2]);camera.lookAt(ct[0],ct[1],ct[2]);controls.target.set(ct[0],ct[1],ct[2]);
window.__i={t:T,shipX:shipX};
