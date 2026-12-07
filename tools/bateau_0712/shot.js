// « הקפטן מספר » 07.12 : למה ספינה ענקית לא יכולה לפנות מהר (cercle de giration <= 5 longueurs).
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

 // gouvernail (sous la poupe), jaune
 S.rud=new THREE.Group();S.rud.position.set(1.8,-.15,0);SH.add(S.rud);
 S.rud.add(new THREE.Mesh(new THREE.BoxGeometry(.7,.9,.1),new THREE.MeshBasicMaterial({color:'#FFC24B'})));S.rud.children[0].position.x=.3;
 // trace jaune + table de trajectoire (integration deterministe)
 const OM=.5134,V=10,T0=4.3,RP=3.5,dt=.01;S.OM=OM;
 S.P=[];let x=-22,z=-4,ps=0;
 for(let i=0;i<=2000;i++){const t=i*dt;S.P.push([x,z,ps]);const k=Math.max(0,Math.min(1,(t-T0)/RP));const r=OM*k*k*(3-2*k);ps+=r*dt;x+=V*Math.cos(ps)*dt;z+=V*Math.sin(ps)*dt}
 S.pp=t=>{const i=Math.max(0,Math.min(2000,Math.round(t/dt)));return S.P[i]};
 S.trk=new THREE.Group();sea.add(S.trk);S.NT=170;
 for(let k=0;k<S.NT;k++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.0,.12,1.0),new THREE.MeshBasicMaterial({color:'#FFC24B',transparent:true,opacity:.95,depthWrite:false}));m.renderOrder=4;m.userData.ts=3.0+k*.085;S.trk.add(m)}
 // 5 longueurs : 5 blocs poses en travers (de la trace initiale jusqu'au point a 180 deg)
 S.blk=new THREE.Group();sea.add(S.blk);
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(2.6,.5,8.1-.5),new THREE.MeshBasicMaterial({color:i%2?'#FFFFFF':'#FFC24B',transparent:true,opacity:.92,depthWrite:false}));m.renderOrder=5;m.position.set(38.25+0,3.7,-4+(i+.5)*8.1);m.userData.i=i;S.blk.add(m)}
 S.ex=new THREE.Group();sea.add(S.ex);
 S.stars=new THREE.Group();
}
const sn=Math.sin,cs=Math.cos;
const S=window.__S;sea.background=new THREE.Color('#9AD7F7');if(sea.fog){sea.fog.color.set('#9AD7F7');sea.fog.near=160;sea.fog.far=1100}try{VMAT.transparent=false;VMAT.opacity=1;VMAT.depthWrite=true}catch(e){}
camera.far=3000;
S.old.forEach(c=>c.visible=false);(S.hid||[]).forEach(c=>{if(c!==S.sea2&&c!==S.grid&&c!==S.pier&&c!==S.deep)c.visible=false});
S.stg.position.set(0,0,0);S.stg.children[0].visible=false;
const PP=S.pp(T), sx=PP[0], sz=PP[1], psi=PP[2];
S.tank.position.set(sx,1.16,sz);S.tank.rotation.y=-psi;
S.ship.rotation.z=.01*sn(T*1.6)+.0;S.ship.position.y=-.55+.03*sn(T*1.9);
// gouvernail : 0 -> 35 deg entre 3.2 s et 4.3 s
const dl=E((T-3.2)/1.1)*0.61;S.rud.rotation.y=dl;
// trace
S.trk.children.forEach(m=>{const ts=m.userData.ts;if(ts>T-0.05||T<6.9){m.visible=false;return}const q=S.pp(ts);m.visible=true;m.position.set(q[0],3.5,q[1]);m.rotation.y=-q[2]});
// blocs 5 longueurs : 10.6,10.9,11.2,11.5,11.8
S.blk.children.forEach(m=>{const i=m.userData.i,ta=10.55+i*.3;const k=E((T-ta)/.25);m.visible=T>=ta&&T<14.9;const sc=Math.max(.01,k)*(1+.15*sn(Math.max(0,T-ta)*9)*Math.exp(-(T-ta)*3));m.scale.set(1,1,sc)});
// capitaine
const A_=A, c=S.cap;
c.visible=(T<2.0||T>14.9);
c.rotation.y=(T<2.0?-.1:-.85)+Math.sin(T*1.1)*.05;S.head.rotation.x=-A_*.06+Math.sin(T*2)*.01;S.head.rotation.z=Math.sin(T*1.7)*.03;S.head.rotation.y=Math.sin(T*.8)*.1;
S.mouth.scale.set(1,.35+A_*2.6,1);S.mouth.position.y=-.27-A_*.07;S.eyes.scale.y=((T%2.6)>2.5)?.15:1;
let xR=0,zR=0,rL=.3+A_*.3;
if(T<2.0){xR=-2.9+Math.sin(T*7)*.12;zR=-.2}else if(T>14.9){xR=-1.2;zR=-1.6+Math.sin(T*8)*.35}
S.armR.rotation.set(xR,0,zR);S.armL.rotation.set(0,0,rL);
// ---- camera
const EE=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},M=(a,b,k)=>a+(b-a)*k,P3=(a,b,k)=>[M(a[0],b[0],k),M(a[1],b[1],k),M(a[2],b[2],k)];
const chase=(tt)=>{const q=S.pp(tt),h=[cs(q[2]),sn(q[2])],s=[-sn(q[2]),cs(q[2])];const wob=sn(tt*.9)*.6;
 return [[q[0]-h[0]*12.5-s[0]*(5+wob)+0,7.2,q[1]-h[1]*12.5-s[1]*(5+wob)],[q[0]-h[0]*3.2,3.1,q[1]-h[1]*3.2]]};
const AER=(tt)=>{const a=EE((tt-9)/6);return [[40+M(-3,3,a),M(92,80,a),18+M(30,34,a)],[40,3.4,M(17,18,a)]]};
let cp,ct;
if(T<2.0){const a=T/2.0;cp=[M(-1.5,4.8,a),6.2,12.5-a*1.8];ct=[M(7,4,a),4.6,-2]}
else if(T<7.0){const k=chase(T);cp=k[0];ct=k[1];if(T<2.35){const w=EE((T-2.0)/.35);const c0=[4.8,6.2,10.7],t0=[4,4.6,-2];cp=P3(c0,cp,w);ct=P3(t0,ct,w)}}
else if(T<15.0){const k0=chase(7.0),k1=AER(T);const w=EE((T-7.0)/2.6);cp=P3(k0[0],k1[0],w);ct=P3(k0[1],k1[1],w)}
else{const k=EE((T-15.0)/1.6);const a0=AER(15.0);cp=P3(a0[0],[-1,7.2,14],k);ct=P3(a0[1],[5,4.0,-1],k);cp[0]+=.35*sn(T*1.3)*k;cp[2]+=.3*sn(T*1.1)*k;cp[1]+=.12*sn(T*.9)*k}
camera.position.set(cp[0],cp[1],cp[2]);camera.lookAt(ct[0],ct[1],ct[2]);controls.target.set(ct[0],ct[1],ct[2]);
window.__i={t:T,shipX:sx};
