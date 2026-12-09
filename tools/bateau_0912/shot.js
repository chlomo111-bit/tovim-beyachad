// « הקפטן מספר » 09.12 : למה הים כחול ? (l'eau absorbe le rouge ; ce n'est pas le ciel).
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
 S.cap.position.set(3.7,3.52,2.2);
 const hs=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};S.hs=hs;
 sea.children.forEach(c=>{if(c.isMesh&&c!==S.stg){(S.hid=S.hid||[]).push(c)}});S.hid=S.hid||[];
 const MB=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:(o!==undefined&&o<1),opacity:(o===undefined?1:o),depthWrite:!(o<1)});
 const AD=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});
 S.sea2=new THREE.Mesh(new THREE.PlaneGeometry(1200,354),MB('#2a8fd0'));S.sea2.rotation.x=-Math.PI/2;S.sea2.position.set(60,3.45,-172.8);sea.add(S.sea2);
 const BC=['#2c97da','#2183c8','#186cb0','#10568f','#0a4074','#072d55','#041c38'];
 for(let k=0;k<7;k++){const h=k<6?4:30;const m=new THREE.Mesh(new THREE.BoxGeometry(1200,h,60),MB(BC[k]));m.position.set(60,3.45-4*k-h/2,-25.8);sea.add(m)}
 S.pier=mk(V=>{addBox(V,14.8,.5,3.4,0,3.2,0,'#6B4426');addBox(V,14.9,.1,3.5,0,3.47,0,'#8E6A3F');for(let i=-6;i<=6;i++)addBox(V,.06,.02,3.3,i*1.1,3.54,0,'#5B3A20')});S.pier.position.set(-1.8,0,2.2);sea.add(S.pier);
 S.fl=[];for(let i=0;i<90;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.6+hs(i)*1.6,.06,.35),MB('#cfe9fb',.8));m.position.set(-40+hs(i+9)*100,3.5,-6-hs(i+3)*70);m.userData.x0=m.position.x;sea.add(m);S.fl.push(m)}
 S.sun=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.6,.3),MB('#FFE27A'));S.sun.position.set(-3.8,15.5,4.0);sea.add(S.sun);
 S.sunh=new THREE.Mesh(new THREE.BoxGeometry(4.6,4.6,.2),AD('#FFD25A',.35));S.sunh.position.set(-3.8,15.5,3.9);sea.add(S.sunh);
 S.cl=new THREE.Group();[[-9,13,-2],[7,15.5,-6],[-1,19,-12],[12,12,2],[-14,17,-8]].forEach(([x,y,z])=>{[[4,1.1,1.6,0,0],[2.6,1,1.4,.9,.9],[2.4,.9,1.3,-1,.6]].forEach(([w,h,d,dx,dy])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),MB('#FFFFFF'));m.position.set(x+dx,y+dy,z);S.cl.add(m)})});sea.add(S.cl);
 S.beam=new THREE.Mesh(new THREE.BoxGeometry(4.8,11.5,.15),AD('#FFF3C4',.2));S.beam.position.set(-3.8,9.2,4.3);sea.add(S.beam);
 S.bars=[];const BCOL=['#FF3B30','#FF9F0A','#FFE01B','#34D95F','#5CB8FF'],LM=[3.5,6,8.5,11,17.2],T0=[5.1,6.2,6.3,6.4,6.5];
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.95,1,.2),MB(BCOL[i]));m.renderOrder=3;sea.add(m);const g=new THREE.Mesh(new THREE.BoxGeometry(1.5,1,.1),AD(BCOL[i],.28));sea.add(g);const p=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),AD('#FFFFFF',0));sea.add(p);S.bars.push({m,g,p,x:-6.2+i*1.2,L:LM[i],t0:T0[i]})}
 S.jars=[];const JC=['#1d78d6','#33a35c','#7b542e'];
 for(let i=0;i<3;i++){const g=new THREE.Group();g.position.set(-6.2+i*2.6,3.5,2.2);
  const gl=new THREE.Mesh(new THREE.BoxGeometry(1.7,2.4,1.7),MB(JC[i]));gl.position.y=1.2;g.add(gl);
  const lid=new THREE.Mesh(new THREE.BoxGeometry(1.9,.18,1.9),MB('#e8e8e8'));lid.position.y=2.5;g.add(lid);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(1.8,2.5,1.8),MB('#FFFFFF',.18));fr.position.y=1.25;g.add(fr);
  sea.add(g);S.jars.push({g,t:[11.17,11.75,12.28][i]})}
 S.X=new THREE.Group();for(const r of [.785,-.785]){const m=new THREE.Mesh(new THREE.BoxGeometry(5.6,.7,.2),MB('#FF3030'));m.rotation.z=r;S.X.add(m)}sea.add(S.X);
 S.boat=new THREE.Group();S.boat.add(mk(V=>{addBox(V,3.4,.55,1.2,0,.28,0,'#F2F2F2');addBox(V,3.6,.12,1.3,0,.58,0,'#C8362B');addBox(V,.8,.4,.9,-1.9,.5,0,'#F2F2F2');addBox(V,.14,4.4,.14,0,2.7,0,'#6B4426');
  [[1.9,1.3,-.95],[1.5,2.0,-.75],[1.1,2.7,-.55],[.7,3.4,-.35],[.35,4.0,-.17]].forEach(([w,y,x])=>addBox(V,w,.7,.06,x,y,0,'#FFFFFF'));addBox(V,1.1,.5,.06,.9,1.1,0,'#FFC24B')}));sea.add(S.boat);
 S.wind=[];for(let i=0;i<8;i++){const g=mk(V=>{addBox(V,1.8,.14,.3,0,0,0,'#FFC24B');addBox(V,.5,.14,.3,.7,0,.28,'#FFC24B');addBox(V,.5,.14,.3,.7,0,-.28,'#FFC24B')});g.rotation.y=0;g.userData.i=i;sea.add(g);S.wind.push(g)}
}
const sn=Math.sin,cs=Math.cos;
const S=window.__S;sea.background=new THREE.Color('#9AD7F7');if(sea.fog){sea.fog.color.set('#9AD7F7');sea.fog.near=200;sea.fog.far=1200}try{VMAT.transparent=false;VMAT.opacity=1;VMAT.depthWrite=true}catch(e){}
camera.far=3000;
S.old.forEach(c=>c.visible=false);(S.hid||[]).forEach(c=>c.visible=false);S.stg.children[0].visible=false;
const EE=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},M=(a,b,k)=>a+(b-a)*k,P3=(a,b,k)=>[M(a[0],b[0],k),M(a[1],b[1],k),M(a[2],b[2],k)];
// mer : ecume qui defile
S.fl.forEach((m,i)=>{m.position.x=m.userData.x0+((T*(1.2+S.hs(i)*.8))%6);m.position.y=3.5+.03*sn(T*2+i)});
// barres de lumiere
S.bars.forEach(b=>{const sp=4.5,len=Math.max(.001,Math.min(b.L,sp*(T-b.t0)));b.m.visible=b.g.visible=(T>b.t0&&T<10.6);b.m.scale.y=len;b.m.position.set(b.x,3.5-len/2,4.35);b.g.scale.y=len;b.g.position.set(b.x,3.5-len/2,4.3);
 const tt=T-(b.t0+b.L/sp);b.p.visible=(tt>=0&&tt<.45&&T<10.6);b.p.position.set(b.x,3.5-b.L,4.4);const s=1+Math.max(0,tt)*5;b.p.scale.set(s,s,s);b.p.material.opacity=Math.max(0,.9-Math.max(0,tt)*2.2)});
S.beam.visible=(T>4.7&&T<9.7);S.sun.visible=S.sunh.visible=(T<9.7);S.sunh.scale.setScalar(1+.06*sn(T*3));
// bocaux : apparition en rebond
S.jars.forEach(j=>{const k=Math.max(0,Math.min(1,(T-j.t+.0)/.28));const sc=T<j.t?.001:(E(k)*(1+.12*sn(k*3.14)));j.g.scale.setScalar(Math.max(.001,sc));j.g.visible=(T>=j.t-.01&&T<15.0)||(T>=9.9&&T<j.t)&&false});
// bateau + vent (teaser)
const bt=T-15.2;S.boat.visible=(T>15.1);S.boat.position.set(4.5-bt*1.3,3.55+.05*sn(T*2.2),-9);S.boat.rotation.z=.04*sn(T*1.7)-.05;S.boat.rotation.y=0;
S.wind.forEach(g=>{const i=g.userData.i;g.visible=(T>15.2);g.position.x=((i*5+(T-15)*8)%40)-20;g.position.y=4.8+(i%3)*.9;g.position.z=-7.5-(i%4)*1.6});
// capitaine
const c=S.cap,A_=A;c.visible=true;c.position.x=(T>=15.2?1.6:3.7);
c.rotation.y=(T<4.4?-.15:(T<9.5?-.5:-.2))+Math.sin(T*1.1)*.05;S.head.rotation.x=-A_*.06+Math.sin(T*2)*.01;S.head.rotation.z=Math.sin(T*1.7)*.03;S.head.rotation.y=Math.sin(T*.8)*.1;
S.mouth.scale.set(1,.35+A_*2.6,1);S.mouth.position.y=-.27-A_*.07;S.eyes.scale.y=((T%2.6)>2.5)?.15:1;
let xR=0,zR=0,rL=.3+A_*.3;
if(T<2.9){xR=-2.9+Math.sin(T*6)*.12;zR=-.25}else if(T<4.4){xR=-.6;zR=-.9+Math.sin(T*9)*.25;rL=-.9;}else if(T>12.6&&T<15.1){xR=-1.2;zR=-1.6+Math.sin(T*8)*.35}else if(T>=15.1){xR=-2.0;zR=-.4+Math.sin(T*5)*.15}
S.armR.rotation.set(xR,0,zR);S.armL.rotation.set(0,0,rL);
// ---- camera
const cA=(tt)=>{const k=EE(tt/3.4);return [[M(-3,3,k),M(5.2,5.8,k),12.5],[2.4,M(9.2,10.4,EE(tt/3.0)),2.2]]};
const cB=(tt)=>{const y=M(4.2,-6.5,EE((tt-5.4)/4.4));return [[-3.8+.6*sn(tt*.6),y+.4,22],[-3.8,y,4.3]]};
const cC=(tt)=>{const k=EE((tt-10.8)/1.9);return [[-3.6+.4*sn(tt),M(6.4,6.8,k),M(18.5,15.5,k)],[-3.6,5.2,2.2]]};
const cD=(tt)=>{const k=EE((tt-12.6)/2.5);return [[M(3.0,3.9,k),M(6.8,6.6,k),M(12.4,11.4,k)],[3.7,5.4,2.2]]};
const cE=(tt)=>{const k=EE((tt-15.2)/2.6);return [[M(1,4.8,k),M(8,7.6,k),M(14,12.5,k)],[M(3.5,2.5,k),5,-8]]};
let cp,ct;
if(T<3.6){const k=cA(T);cp=k[0];ct=k[1]}
else if(T<5.1){const k0=cA(3.6),k1=cB(5.1),w=EE((T-3.6)/1.5);cp=P3(k0[0],k1[0],w);ct=P3(k0[1],k1[1],w)}
else if(T<9.6){const k=cB(T);cp=k[0];ct=k[1]}
else if(T<10.8){const k0=cB(9.6),k1=cC(10.8),w=EE((T-9.6)/1.2);cp=P3(k0[0],k1[0],w);ct=P3(k0[1],k1[1],w)}
else if(T<12.6){const k=cC(T);cp=k[0];ct=k[1]}
else if(T<13.6){const k0=cC(12.6),k1=cD(13.6),w=EE((T-12.6)/1.0);cp=P3(k0[0],k1[0],w);ct=P3(k0[1],k1[1],w)}
else if(T<15.2){const k=cD(T);cp=k[0];ct=k[1]}
else if(T<16.0){const k0=cD(15.2),k1=cE(16.0),w=EE((T-15.2)/.8);cp=P3(k0[0],k1[0],w);ct=P3(k0[1],k1[1],w)}
else{const k=cE(T);cp=k[0];ct=k[1]}
camera.position.set(cp[0],cp[1],cp[2]);camera.lookAt(ct[0],ct[1],ct[2]);controls.target.set(ct[0],ct[1],ct[2]);
// grande croix rouge devant la camera (« זה לא נכון »)
{const d=[ct[0]-cp[0],ct[1]-cp[1],ct[2]-cp[2]],n=Math.hypot(d[0],d[1],d[2]);S.X.position.set(cp[0]+d[0]/n*9,cp[1]+d[1]/n*9-1.7,cp[2]+d[2]/n*9);S.X.lookAt(cp[0],cp[1],cp[2]);
 const k=Math.max(0,Math.min(1,(T-3.55)/.25));S.X.visible=(T>=3.55&&T<4.5);S.X.scale.setScalar(Math.max(.01,E(k))*(1+.1*sn((T-3.55)*10)*Math.exp(-(T-3.55)*2))*.42)}
window.__i={t:T};
