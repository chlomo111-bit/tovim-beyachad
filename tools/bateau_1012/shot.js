// « הקפטן מספר » 10.12 : איך ספינה שטה נגד הרוח ? (voile = aile, quille, zigzag).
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

 // ---- fleches
 S.arrow=(c)=>{const g=new THREE.Group();const sh=new THREE.Mesh(new THREE.BoxGeometry(1,.42,.42),MB(c));const hd=new THREE.Mesh(new THREE.BoxGeometry(.8,.8,.5),MB(c));hd.rotation.z=Math.PI/4;g.add(sh,hd);g.sh=sh;g.hd=hd;g.setL=l=>{l=Math.max(.001,l);sh.scale.x=l;sh.position.x=l/2;hd.position.x=l;g.visible=l>.05};g.renderOrder=5;return g};
 S.arR=S.arrow('#FF3B30');S.arB=S.arrow('#4DA3FF');S.arG=S.arrow('#34D95F');S.arP=S.arrow('#4DA3FF');S.arK=S.arrow('#FFC24B');
 [S.arR,S.arB,S.arG,S.arP].forEach(a=>sea.add(a));
 // ---- profil de voile (coupe vue de dessus mise de face) + avion
 S.foil=new THREE.Group();const NS=10;for(let i=0;i<NS;i++){const k=(i+.5)/NS;const y=1.3*Math.sin(Math.PI*k);const sl=Math.atan(1.3*Math.PI*Math.cos(Math.PI*k)/8);const m=new THREE.Mesh(new THREE.BoxGeometry(8/NS+.12,.3,.7),MB('#FFFFFF'));m.position.set(-4+k*8,y,0);m.rotation.z=sl;S.foil.add(m)}
 const lead=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.8),MB('#FFC24B'));lead.position.set(-4,0,0);S.foil.add(lead);
 S.foil.position.set(-4,9,3.4);sea.add(S.foil);
 S.plane=mk(V=>{addBox(V,3.6,.7,.7,0,0,0,'#F2F2F2');addBox(V,.9,.5,.5,-2.1,0,0,'#F2F2F2');addBox(V,1.1,.16,4.4,.2,-.05,0,'#E8E8E8');addBox(V,.6,.14,1.7,1.7,.05,0,'#E8E8E8');addBox(V,.5,1,.14,1.8,.6,0,'#C8362B');addBox(V,1.1,.34,.6,-.9,.2,.0,'#8FD3FF')});S.plane.position.set(30,13,2.5);sea.add(S.plane);
 // ---- aquarium (eau en coupe) + bateau voilier
 S.aq=new THREE.Mesh(new THREE.BoxGeometry(60,8.2,5),new THREE.MeshBasicMaterial({color:'#2a8fd0',transparent:true,opacity:.42,depthWrite:false}));S.aq.position.set(0,-.62,6.7);sea.add(S.aq);
 S.boat=new THREE.Group();S.boat.add(mk(V=>{addBox(V,3.6,.55,1.3,0,.28,0,'#F2F2F2');addBox(V,3.8,.12,1.4,0,.58,0,'#C8362B');addBox(V,.8,.4,.9,1.9,.5,0,'#F2F2F2');addBox(V,.14,4.8,.14,0,3.0,0,'#6B4426');
  [[1.9,1.4,-.95],[1.5,2.2,-.75],[1.1,3.0,-.55],[.7,3.8,-.35],[.35,4.5,-.17]].forEach(([w,y,x])=>addBox(V,w,.78,.06,x,y,0,'#FFFFFF'));addBox(V,1.1,.5,.06,-.4,1.2,0,'#FFC24B')}));
 S.keel=mk(V=>{addBox(V,.2,2.2,1.4,0,-1.1,0,'#3a3a46');addBox(V,.6,.46,1.0,0,-2.3,0,'#222');});S.boat.add(S.keel);sea.add(S.boat);
 S.boat.scale.setScalar(1.25);
 // ---- vent
 S.wind=[];for(let i=0;i<8;i++){const g=S.arrow('#FFC24B');g.userData.i=i;g.sh.scale.y=.7;g.sh.scale.z=.7;sea.add(g);S.wind.push(g)}
 // ---- D : zone interdite, croix, trace
 const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(-9,9);sh.lineTo(9,9);sh.lineTo(0,0);
 S.wedge=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:'#FF3030',transparent:true,opacity:.38,depthWrite:false,side:THREE.DoubleSide}));S.wedge.rotation.x=-Math.PI/2;sea.add(S.wedge);
 S.X=new THREE.Group();for(const r of [.785,-.785]){const m=new THREE.Mesh(new THREE.BoxGeometry(4.2,.7,.2),MB('#FF3030'));m.rotation.z=r;S.X.add(m)}S.X.rotation.x=-Math.PI/2;sea.add(S.X);
 S.trail=[];for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.7,.08,.7),MB('#FFFFFF'));m.visible=false;sea.add(m);S.trail.push(m)}
 S.sea2.material.color.set('#2a8fd0');
}

const sn=Math.sin,cs=Math.cos;
const S=window.__S;sea.background=new THREE.Color('#9AD7F7');if(sea.fog){sea.fog.color.set('#9AD7F7');sea.fog.near=300;sea.fog.far=1500}try{VMAT.transparent=false;VMAT.opacity=1;VMAT.depthWrite=true}catch(e){}
camera.far=3000;
S.sea2.position.y=3.47;S.old.forEach(c=>c.visible=false);(S.hid||[]).forEach(c=>c.visible=false);S.stg.children[0].visible=false;
const EE=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},M=(a,b,k)=>a+(b-a)*k,P3=(a,b,k)=>[M(a[0],b[0],k),M(a[1],b[1],k),M(a[2],b[2],k)];
const inD=(T>=9.1&&T<12.3), inB=(T>=2.0&&T<5.5), inC=(T>=5.4&&T<9.2);
// mer
S.fl.forEach((m,i)=>{m.position.x=m.userData.x0+((T*(1.2+S.hs(i)*.8))%6);m.position.y=3.5+.03*sn(T*2+i)});
S.pier.visible=!inD;S.aq.visible=!inD;S.sun.visible=S.sunh.visible=S.beam.visible=!inD;S.cl.visible=!inD;S.beam.visible=false;
// vent (fleches)
const sideWind=!inD&&!inB;
S.wind.forEach(g=>{const i=g.userData.i;g.visible=true;g.setL(2.2);
 if(inD){g.rotation.y=-Math.PI/2;g.position.set(-4+(i-3.5)*2.3,4.6,((i*7+(T-9)*9)%34)-30)}
 else if(inB){g.rotation.y=0;const row=i<4;const xx=(((i%4)*5.5+T*7)%22)-15;const rel=(xx+4+4)/8;const bump=(rel>0&&rel<1)?sn(Math.PI*rel):0;g.position.set(xx,row?(9+2.2+bump*1.3):(9-1.5),3.4)}
 else{g.rotation.y=0;g.position.set(((i*6+T*6.5)%30)-18,7+(i%3)*1.0,-4-(i%4)*1.5)}});
// capitaine
const c=S.cap;c.visible=(T<2.1||T>=12.25);c.position.set(T>=12.25?3.2:3.9,3.52,2.2);
c.rotation.y=-.35+sn(T*1.1)*.05;S.head.rotation.x=-A*.06+sn(T*2)*.01;S.head.rotation.z=sn(T*1.7)*.03;S.head.rotation.y=sn(T*.8)*.1;
S.mouth.scale.set(1,.35+A*2.6,1);S.mouth.position.y=-.27-A*.07;S.eyes.scale.y=((T%2.6)>2.5)?.15:1;
let xR=0,zR=0,rL=.3+A*.3;
if(T<2.1){xR=-2.9+sn(T*6)*.12;zR=-.25}else if(T>=12.25&&T<13.7){xR=-1.2;zR=-1.5+sn(T*8)*.3}else if(T>=13.7){xR=-2.0;zR=-.4+sn(T*5)*.15}
S.armR.rotation.set(xR,0,zR);S.armL.rotation.set(0,0,rL);
// bateau
const B=S.boat;let bx=0,by=3.62,bz=6.7,bry=0,brz=0;
S.keel.visible=true;B.visible=!inB;
if(T<2.1){bx=M(3.5,-3.5,T/2.1);bry=0;brz=.06+.03*sn(T*2.2)}
else if(T<5.5){bx=-3.5}
else if(T<9.1){bx=-3.8+(T-7.6>0?(T-7.6)*.5:0)*-0.9;bz=6.6;bry=.95;brz=.12;if(T>7.6){bx+=0;}}
else if(T>=12.3){bx=M(-3,-14,Math.min(1,(T-12.3)/5.5));bz=6.2;bry=0;brz=.05+.03*sn(T*2.2)}
B.position.set(bx,by+.04*sn(T*2.2),bz);B.rotation.set(0,bry,brz);
S.keel.scale.setScalar(1+(T>5.4&&T<6.3?.12*sn((T-5.4)*10):0));
// C : fleches de forces
const dirx=-cs(bry),dirz=sn(bry);
const g1=Math.max(0,Math.min(1,(T-6.0)/.5)),g2=Math.max(0,Math.min(1,(T-6.55)/.5)),g3=Math.max(0,Math.min(1,(T-7.7)/.7));
S.arR.visible=S.arB.visible=S.arG.visible=false;
if(inC){
 const fade=Math.max(0,1-Math.max(0,(T-8.3)/.5));
 S.arR.rotation.y=0;S.arR.position.set(bx-.2,6.9,bz+.2);S.arR.setL(3.2*EE(g1)*fade);
 S.arB.rotation.y=Math.PI;S.arB.position.set(bx+1.8,1.2,bz+.1);S.arB.setL(3.2*EE(g2)*fade);
 S.arG.rotation.y=Math.atan2(-dirz,dirx);S.arG.position.set(bx+dirx*1.5,3.85,bz+dirz*1.5);S.arG.setL(4.2*EE(g3));
}
// B : fleche de pression + avion + profil
S.foil.visible=inB;S.arP.visible=false;
if(inB){const k=Math.max(0,Math.min(1,(T-3.85)/.5));S.arP.rotation.set(0,0,Math.PI/2);S.arP.position.set(-4,10.6,3.5);S.arP.setL(3.6*EE(k)*(1+.06*sn(T*8)));S.arP.visible=k>0}
S.plane.visible=(T>2.5&&T<4.3);S.plane.position.set(14-(T-2.5)*17,12.6+.15*sn(T*3),3.4);S.plane.rotation.z=.05;
// D : vue du ciel, zone interdite, zigzag
S.wedge.visible=S.X.visible=false;S.trail.forEach(m=>m.visible=false);
const PTS=[[-4,-3],[-0.6,-6.4],[-4,-9.8],[-0.6,-13.2]];
let dpos=null;
if(inD){
 let px=-4,pz=-3,hx=0,hz=-1;
 if(T<10.0){const k=EE((T-9.1)/.9);pz=-3-.3*k}
 else if(T<10.9){const k=Math.max(0,(T-10.0)/.9);pz=-3.3+.55*Math.min(k*2,1)-.5*Math.max(0,k-.5)*2;}
 else{const q=(T-10.9)/.45;const li=Math.min(2,Math.floor(q));const f=Math.min(1,q-li);px=M(PTS[li][0],PTS[li+1][0],f);pz=M(PTS[li][1],PTS[li+1][1],f);const dx=PTS[li+1][0]-PTS[li][0],dz=PTS[li+1][1]-PTS[li][1];hx=dx;hz=dz;
  for(let j=0;j<=li;j++){const a=PTS[j],b=PTS[j+1],e=(j<li)?1:f;const n=Math.floor(e*12);for(let u=0;u<n;u++){const m=S.trail[j*12+u];if(m){m.visible=true;m.position.set(M(a[0],b[0],u/12),3.55,M(a[1],b[1],u/12))}}}}
 const hh=Math.hypot(hx,hz)||1;hx/=hh;hz/=hh;
 const th=Math.atan2(hz,-hx);
 B.position.set(px,3.62,pz);B.scale.setScalar(1.3);B.rotation.set(0,th,0);
 if(T>=10.0&&T<10.9){B.rotation.z=.04*sn(T*30);}
 S.wedge.position.set(-4,3.58,-3.4);S.wedge.visible=(T>9.5&&T<11.15);S.wedge.material.opacity=.3+.12*sn(T*7);
 if(T>=10.0&&T<11.2){const k=Math.max(0,Math.min(1,(T-10.0)/.2));S.X.visible=true;S.X.position.set(-4,3.7,-9.2);S.X.scale.setScalar(Math.max(.01,EE(k))*1.2)}
 dpos=[px,pz];
}else{B.scale.setScalar(1.25)}
// ---- camera
const cA=(tt)=>{const k=EE(tt/2.2);return [[M(-5,3,k),M(7,7.2,k),22],[M(-2,-.5,k),5,5]]};
const cB=(tt)=>{const k=EE((tt-2.0)/3.5);return [[M(-10,0,k),M(8.5,10.8,k),M(25,20,k)],[-4,M(9,9.6,k),3.4]]};
const cC=(tt)=>{const k=EE((tt-5.4)/3.7);return [[M(-9,2,k),M(1.2,3.2,k),M(21,19,k)],[M(-5.5,-3.5,k),M(2.2,3.8,k),6.5]]};
const cE1=(tt)=>{const k=EE((tt-12.25)/1.4);return [[M(.4,3.4,k),M(6.6,7.2,k),M(13,11.5,k)],[3.2,M(6.4,8.7,k),2.2]]};
const cE2=(tt)=>{const k=EE((tt-13.6)/4.3);return [[M(3.4,1.0,k),M(7.2,8.0,k),M(11.5,19,k)],[M(3.2,1.4,k),M(8.7,8.2,k),M(2.2,4,k)]]};
let cp,ct,up=[0,1,0];
if(T<2.0){const k=cA(T);cp=k[0];ct=k[1]}
else if(T<2.5){const k0=cA(2.0),k1=cB(2.5),w=EE((T-2.0)/.5);cp=P3(k0[0],k1[0],w);ct=P3(k0[1],k1[1],w)}
else if(T<5.4){const k=cB(T);cp=k[0];ct=k[1]}
else if(T<5.9){const k0=cB(5.4),k1=cC(5.9),w=EE((T-5.4)/.5);cp=P3(k0[0],k1[0],w);ct=P3(k0[1],k1[1],w)}
else if(T<9.1){const k=cC(T);cp=k[0];ct=k[1]}
else if(T<12.25){const e=T-9.1;const top=[-4+1.2*sn(e*.9),M(40,27,EE(e/3.1)),-14+1.5*e];const w=EE(e/.45);const k0=cC(9.1);cp=P3(k0[0],top,w);ct=P3(k0[1],[top[0],3.5,top[2]-.01],w);const ang=-.18+.12*e;up=[sn(ang)*w,1-w,-cs(ang)*w]}
else if(T<13.6){const k=cE1(T);cp=k[0];ct=k[1]}
else{const k=cE2(T);cp=k[0];ct=k[1]}
if(T>=12.25&&T<12.7){const e=EE((T-12.25)/.45);const k1=cE1(12.7);cp=P3([-4+1.2*sn(3.15*.9),27,-14+1.5*3.15],k1[0],e);ct=P3([-4,3.5,-9.5],k1[1],e);up=[0,e,-(1-e)]}
camera.up.set(up[0],up[1],up[2]);
camera.position.set(cp[0],cp[1],cp[2]);camera.lookAt(ct[0],ct[1],ct[2]);controls.target.set(ct[0],ct[1],ct[2]);
window.__i={t:T};
