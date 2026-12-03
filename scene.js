(function(){
  var root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();
    var f=e.target.querySelectorAll('input,textarea'),m='Hi Nexum Studio, I\u2019d like a free mock-up.\nName: '+f[0].value+'\nBusiness: '+f[1].value+'\nContact: '+f[2].value+(f[3].value?'\nNotes: '+f[3].value:'');
    window.open('https://wa.me/447944888125?text='+encodeURIComponent(m),'_blank','noopener');
    document.getElementById('ok').style.display='block'});
  var steps=document.getElementById('steps');
  function stepsP(){var r=steps.getBoundingClientRect(),p=(innerHeight*.7-r.top)/r.height;steps.style.setProperty('--p',Math.max(0,Math.min(1,p)).toFixed(3))}
  addEventListener('scroll',stepsP,{passive:true});stepsP();

  if(!window.THREE){root.classList.add('nogl');return}
  var cv=document.getElementById('gl'),R;
  try{R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'low-power'})}catch(e){root.classList.add('nogl');return}
  var coarse=matchMedia('(pointer:coarse)').matches;
  R.setPixelRatio(Math.min(devicePixelRatio||1,coarse?1.5:2));
  var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,100);C.position.z=9;
  var SAGE=0xA9CDBE,AMB=0xf2b53a,G=new THREE.Group(),F=new THREE.Group();S.add(G);S.add(F);

  var ico=new THREE.IcosahedronGeometry(2.2,1),edges=new THREE.EdgesGeometry(ico);
  var eP=edges.attributes.position.array,eN=eP.length/6,VI={},V=[],EA=[],D=1.6;
  function vid(o){var k=eP[o].toFixed(3)+','+eP[o+1].toFixed(3)+','+eP[o+2].toFixed(3);if(VI[k]===undefined){VI[k]=V.length;V.push([eP[o],eP[o+1],eP[o+2]])}return VI[k]}
  for(var e=0;e<eN;e++)EA.push([vid(e*6),vid(e*6+3)]);
  var NV=V.length,SB=[],SS=[],SA=[],Amax=0;
  for(var v=0;v<NV;v++){var rr0=3.5+Math.random()*6,u0=Math.random()*6.283,w0=Math.acos(2*Math.random()-1);
    SB.push([rr0*Math.sin(w0)*Math.cos(u0),rr0*Math.sin(w0)*Math.sin(u0),rr0*Math.cos(w0)]);
    SS.push(Math.random()*1.4);SA.push(SS[v]+D);Amax=Math.max(Amax,SA[v])}
  EA.forEach(function(q){q.push(Math.max(SA[q[0]],SA[q[1]]))});
  EA.sort(function(p,q){return p[2]-q[2]});
  var egp=new Float32Array(eN*6),egc=new Float32Array(eN*6),eg=new THREE.BufferGeometry();
  EA.forEach(function(q,j){egp.set(V[q[0]],j*6);egp.set(V[q[1]],j*6+3)});
  eg.setAttribute('position',new THREE.BufferAttribute(egp,3));eg.setAttribute('color',new THREE.BufferAttribute(egc,3));eg.setDrawRange(0,0);
  var lm=new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.45});
  var ls=new THREE.LineSegments(eg,lm);ls.frustumCulled=false;G.add(ls);
  var np=new Float32Array(NV*3),nc=new Float32Array(NV*3),ng=new THREE.BufferGeometry(),nm=new THREE.PointsMaterial({size:.05,vertexColors:true,transparent:true,opacity:.95});
  ng.setAttribute('position',new THREE.BufferAttribute(np,3));ng.setAttribute('color',new THREE.BufferAttribute(nc,3));
  var nodes=new THREE.Points(ng,nm);nodes.frustumCulled=false;G.add(nodes);
  function flashC(u,a,o){if(u<.18){a[o]=.949;a[o+1]=.71;a[o+2]=.227}else{var k=Math.min(1,(u-.18)/.82);a[o]=.949-.049*k;a[o+1]=.71+.24*k;a[o+2]=.227+.698*k}}
  var im=new THREE.LineBasicMaterial({color:SAGE,transparent:true,opacity:0}),inner=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.1,0)),im);inner.visible=false;
  G.add(inner);
  var core=new THREE.Mesh(new THREE.SphereGeometry(.2,24,24),new THREE.MeshBasicMaterial({color:AMB})),halo=new THREE.Mesh(new THREE.SphereGeometry(.2,24,24),new THREE.MeshBasicMaterial({color:AMB,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
  core.visible=halo.visible=false;G.add(core);G.add(halo);
  var rm=new THREE.MeshBasicMaterial({color:SAGE,transparent:true,opacity:0}),ring=new THREE.Mesh(new THREE.TorusGeometry(3.4,.01,8,140),rm);ring.visible=false;
  ring.rotation.x=1.2;G.add(ring);

  S.add(new THREE.AmbientLight(0xffffff,.8));
  var dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(2,3,5);S.add(dl);
  var AL=new THREE.Group(),AH=new THREE.Group(),skin=new THREE.MeshLambertMaterial({color:SAGE}),dark=new THREE.MeshBasicMaterial({color:0x05080f}),
      white=new THREE.MeshBasicMaterial({color:0xffffff}),amb=new THREE.MeshBasicMaterial({color:AMB}),eyes=[],ants=[],hands=[];
  function sph(r,m,sx,sy,sz,x,y,z,par){var o=new THREE.Mesh(new THREE.SphereGeometry(r,24,18),m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);par.add(o);return o}
  sph(.5,skin,1,1.15,.95,0,.62,0,AH);
  sph(.27,skin,1,1.3,.9,0,-.12,0,AL);
  [-1,1].forEach(function(sd){
    var ey=sph(.17,dark,1,1.6,.5,sd*.21,.6,.43,AH);ey.rotation.z=-sd*.5;eyes.push(ey);
    sph(.035,white,1,1,1,sd*.24,.68,.55,AH);
    var an=new THREE.Group();an.position.set(sd*.18,1.12,0);
    var st=new THREE.Mesh(new THREE.CylinderGeometry(.012,.018,.42,8),skin);st.position.y=.21;an.add(st);
    sph(.065,amb,1,1,1,0,.44,0,an);an.rotation.z=-sd*.35;AH.add(an);ants.push({g:an,s:sd});
    hands.push({m:sph(.085,skin,1,1,1,sd*.33,-.08,.12,AL),s:sd});
  });
  AH.position.y=.05;AL.add(AH);AL.visible=false;S.add(AL);
  var blink=0,nextBlink=3,ex=0,boopB=0,aSt='hover',aT=0,aDur=1,aNext=8,aBoop=false,shk=1,lx=0,ly=0,lz=0,lean=0,tAcc=0,tOp=0,TN=18;
  var tp=new Float32Array(TN*3),tc=new Float32Array(TN*3),tg=new THREE.BufferGeometry();
  tg.setAttribute('position',new THREE.BufferAttribute(tp,3));tg.setAttribute('color',new THREE.BufferAttribute(tc,3));
  var tm=new THREE.PointsMaterial({size:.08,vertexColors:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
  var trail=new THREE.Points(tg,tm);trail.frustumCulled=false;trail.visible=false;S.add(trail);
  for(var q2=0;q2<TN;q2++){var fq=Math.pow(1-q2/TN,2);tc[q2*3]=.949*fq;tc[q2*3+1]=.71*fq;tc[q2*3+2]=.227*fq}
  var shock=new THREE.Mesh(new THREE.RingGeometry(.92,1,64),new THREE.MeshBasicMaterial({color:AMB,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));shock.visible=false;S.add(shock);
  var N=coarse?140:320,pp=new Float32Array(N*3);
  for(var i=0;i<N;i++){var r=4.5+Math.random()*5,a=Math.random()*6.283,b=Math.acos(2*Math.random()-1);
    pp[i*3]=r*Math.sin(b)*Math.cos(a);pp[i*3+1]=r*Math.sin(b)*Math.sin(a);pp[i*3+2]=r*Math.cos(b)}
  var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
  var dm=new THREE.PointsMaterial({color:SAGE,size:.04,transparent:true,opacity:.6});
  F.add(new THREE.Points(pg,dm));
  var p0=pp.slice(),r0=new Float32Array(N),sg=new THREE.BufferGeometry(),sa=new Float32Array(N*6);
  for(i=0;i<N;i++)r0[i]=Math.sqrt(p0[i*3]*p0[i*3]+p0[i*3+1]*p0[i*3+1]+p0[i*3+2]*p0[i*3+2]);
  sg.setAttribute('position',new THREE.BufferAttribute(sa,3));
  var sm=new THREE.LineBasicMaterial({color:SAGE,transparent:true,opacity:0}),streak=new THREE.LineSegments(sg,sm);
  streak.visible=false;streak.frustumCulled=false;F.add(streak);
  function warpDust(w,dt){
    var c=Math.cos(F.rotation.y),s=Math.sin(F.rotation.y),dx=wdir*w*dt*14,len=w*2.8;
    if(wdir===0){for(var j=0;j<N;j++){var b=j*3,u=j*6,x=pp[b],y=pp[b+1],z=pp[b+2],r=Math.sqrt(x*x+y*y+z*z)||1,n=r+w*dt*10;
        if(n>14)n=4.5+Math.random()*3;
        var k=n/r;x*=k;y*=k;z*=k;pp[b]=x;pp[b+1]=y;pp[b+2]=z;
        var kt=Math.max(n-w*2.8,0)/n;sa[u]=x*kt;sa[u+1]=y*kt;sa[u+2]=z*kt;sa[u+3]=x;sa[u+4]=y;sa[u+5]=z}}
    else for(var i=0;i<N;i++){var o=i*3,q=i*6,X;
      pp[o]+=dx*c;pp[o+2]+=dx*s;X=pp[o]*c+pp[o+2]*s;
      if(X>14){pp[o]-=28*c;pp[o+2]-=28*s}else if(X<-14){pp[o]+=28*c;pp[o+2]+=28*s}
      sa[q+3]=pp[o];sa[q+4]=pp[o+1];sa[q+5]=pp[o+2];
      sa[q]=pp[o]-wdir*len*c;sa[q+1]=pp[o+1];sa[q+2]=pp[o+2]-wdir*len*s}
    pg.attributes.position.needsUpdate=true;sg.attributes.position.needsUpdate=true}

  var ep=edges.attributes.position.array,ec=ep.length/6,P=[],pa=new Float32Array(9);
  for(i=0;i<3;i++)P.push({i:Math.floor(Math.random()*ec),t:Math.random(),s:.5+Math.random()*.5});
  var pgeo=new THREE.BufferGeometry();pgeo.setAttribute('position',new THREE.BufferAttribute(pa,3));
  var pmt=new THREE.PointsMaterial({color:AMB,size:.18,transparent:true,opacity:0});G.add(new THREE.Points(pgeo,pmt));
  function pulses(dt){P.forEach(function(p,k){p.t+=dt*p.s;if(p.t>1){p.t=0;p.i=Math.floor(Math.random()*ec)}
    var o=p.i*6;for(var j=0;j<3;j++)pa[k*3+j]=ep[o+j]+(ep[o+3+j]-ep[o+j])*p.t});pgeo.attributes.position.needsUpdate=true}

  var wide=true,tx=0,ty=0,mx=0,my=0,sp=0,time=0,lp=0,kick=0,yaw=0,glow=0,warpLeft=0,WT=.9,wdir=-1,orbLeft=0,OT=1.9,intro=1,go=false,it=0,fin=0,clock=new THREE.Clock();
  function size(){var w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();wide=w>820}
  function prog(){var m=root.scrollHeight-innerHeight;return m>0?scrollY/m:0}
  function frame(dt){
    var cp=prog(),d=dt?cp-lp:0;lp=cp;
    sp+=(cp-sp)*(dt?.08:1);mx+=(tx-mx)*.05;my+=(ty-my)*.05;time+=dt;
    if(dt){var v=d/dt;kick+=(Math.max(-.7,Math.min(.7,v*1.5))-kick)*(1-Math.exp(-dt*3));yaw+=kick*dt;glow+=(Math.min(Math.abs(v)*3,1)-glow)*(1-Math.exp(-dt*3))}
    else yaw=sp*Math.PI*1.5;
    if(intro<1)intro=Math.min(1,intro+dt*.8);
    var e=1-Math.pow(1-intro,3),s=(wide?1:.78)*e;
    G.scale.setScalar(Math.max(s*(1+Math.sin(time*.8)*.015),.001));
    G.rotation.y=time*.1+yaw+mx*.5;G.rotation.x=Math.sin(time*.3)*.12+sp*.5+my*.35;
    var c=Math.cos(sp*Math.PI*3);
    G.position.x=wide?2.6*c:0;G.position.y=(wide?0:1.9*c)+Math.sin(time*.6)*.12;
    inner.rotation.y=-time*.3-yaw*.6;ring.rotation.z=time*.15+yaw*.4;F.rotation.y=time*.02+yaw*.05;
        var warp=warpLeft>0?Math.sin(Math.PI*(1-warpLeft/WT)):0;warpLeft=Math.max(0,warpLeft-dt);
    var q=orbLeft>0?1-orbLeft/OT:1,g=q<.22?Math.pow(q/.22,2):q<.5?1:Math.pow(1-(q-.5)/.5,3);orbLeft=Math.max(0,orbLeft-dt);
    G.position.x+=wdir*5*g;G.position.z=-6*g;G.scale.multiplyScalar(Math.max(1-g,.001));G.visible=g<.98;
    lm.opacity=.45+glow*.25+warp*.2+(go?(1-fin)*.3:0);
    if(warp>.001||streak.visible){warpDust(warp,dt);sm.opacity=Math.min(1,warp*1.5)*.5;dm.opacity=.6*(1-Math.min(1,warp*1.5)*.7);streak.visible=warp>.001}
    var fv=45+warp*5;if(Math.abs(fv-C.fov)>.01){C.fov=fv;C.updateProjectionMatrix()}
    if(dt)pulses(dt*(1+glow*.5+warp*3));
    if(go)it+=dt;
    for(var n=0;n<NV;n++){
      var tk=go?Math.max(0,Math.min(1,(it-SS[n])/D)):0,ee=tk<.5?4*tk*tk*tk:1-Math.pow(-2*tk+2,3)/2,w1=1-ee,
          px=(SB[n][0]+Math.sin(time*.4+n)*.35)*w1+V[n][0]*ee,
          py=(SB[n][1]+Math.cos(time*.33+n*1.7)*.35)*w1+V[n][1]*ee,
          pz=(SB[n][2]+Math.sin(time*.27+n*2.3)*.35)*w1+V[n][2]*ee,
          an=w1*1.1*(n%2?1:-1),ca=Math.cos(an),sn=Math.sin(an),ua=it-SA[n];
      np[n*3]=px*ca+pz*sn;np[n*3+1]=py;np[n*3+2]=-px*sn+pz*ca;
      if(go&&ua>=0)flashC(boopB>0?Math.min(ua,1-boopB):ua,nc,n*3);else{nc[n*3]=.663;nc[n*3+1]=.804;nc[n*3+2]=.745}
    }
    var vis=0;
    for(var j=0;j<eN;j++){var ue=it-EA[j][2];if(!go||ue<0)break;vis=j+1;flashC(boopB>0?Math.min(ue,1-boopB):ue,egc,j*6);egc[j*6+3]=egc[j*6];egc[j*6+4]=egc[j*6+1];egc[j*6+5]=egc[j*6+2]}
    eg.setDrawRange(0,vis*2);
    ng.attributes.position.needsUpdate=true;ng.attributes.color.needsUpdate=true;eg.attributes.color.needsUpdate=true;
    fin=go?Math.max(0,Math.min(1,(it-Amax)/1.2)):0;nm.size=.05+.05*fin;
    var cs=go?Math.max(0,Math.min(1,(it-Amax-.15)/1.6)):0,cb=1+2.70158*Math.pow(cs-1,3)+1.70158*Math.pow(cs-1,2),
        pul=1+.1*Math.sin(time*2.8)*cs+boopB*.6,cz=Math.max(.001,(.07+.93*cb)*pul);
    core.visible=halo.visible=go&&it>=Amax+.15;
    core.scale.setScalar(cz);halo.scale.setScalar(cz*2.6);
    halo.material.opacity=Math.min(1,.22*Math.min(1,cs*2)*(.75+.25*Math.sin(time*2.8))+boopB*.5);
    im.opacity=.4*cs;rm.opacity=.35*cs;inner.visible=ring.visible=cs>0;pmt.opacity=Math.max(0,(cs-.6)/.4);
    var ap=go?Math.max(0,Math.min(1,(cs-.6)/.4)):0,ab=1+2.70158*Math.pow(ap-1,3)+1.70158*Math.pow(ap-1,2);
    AL.visible=ap>0&&G.visible;
    var hv=document.getElementById('cur');ex+=((hv&&hv.classList.contains('hov')?1:0)-ex)*.12;
    var gs=G.scale.x,gx=G.position.x,gy=G.position.y,gz=G.position.z,
        hx=gx,hy=gy-.15+Math.sin(time*1.4)*(.08+ex*.06),hz=gz+3,ax=hx,ay=hy,az=hz,rollZ=0,flipX=0,dive=0,reach=0,
        ease=function(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
    if(g>.02&&aSt!=='hover'){aSt='hover';aNext=3;boopB=0;aBoop=false}
    if(aSt==='hover'){
      if(ap>=1&&dt){aNext-=dt;if(aNext<0){aSt=Math.random()<.5?'fly':'act';aT=0;aDur=aSt==='fly'?7:4.8;aBoop=false;
        for(var z2=0;z2<TN;z2++){tp[z2*3]=hx;tp[z2*3+1]=hy;tp[z2*3+2]=hz}}}
    }else{
      aT+=dt;var au=aT/aDur;
      if(aSt==='fly'){
        var env=Math.sin(Math.PI*Math.min(1,au)),wf=wide?1:.4;
        ax=hx+env*4*wf*Math.sin(aT*.9+1);ay=hy+env*2.1*Math.sin(aT*1.3+2);az=hz+env*1.4*Math.sin(aT*.7);
        var hw=(9-az)*.4142*C.aspect*.8,hh=(9-az)*.4142*.8;
        ax+=(hw*Math.tanh(ax/hw)-ax)*env;ay+=(hh*Math.tanh(ay/hh)-ay)*env;
        rollZ=ease((au-.35)/.3)*Math.PI*2;
      }else{
        var Rr=Math.min(2.9*gs,Math.max(1,(9-(gz+3.4))*.4142*C.aspect*.85)),zl=gz+3.4;
        if(au<.2){var e1=ease(au/.2);ax=hx+(gx-hx)*e1;ay=hy+(gy-Rr-hy)*e1;az=hz+(zl-hz)*e1}
        else if(au<.58){var an2=-Math.PI/2+Math.PI*2*ease((au-.2)/.38);ax=gx+Rr*Math.cos(an2);ay=gy+Rr*Math.sin(an2);az=zl}
        else if(au<.8){var e2=ease((au-.58)/.22);ax=gx;ay=gy-Rr+(Rr+.1)*e2;az=zl+(gz+1.6-zl)*e2;dive=e2;reach=e2}
        else{var e3=ease((au-.8)/.2);ax=gx+(hx-gx)*e3;ay=gy+.1+(hy-gy-.1)*e3;az=gz+1.6+(hz-gz-1.6)*e3;dive=1-e3;flipX=-Math.PI*2*e3;reach=1-e3}
        if(au>=.8&&!aBoop){aBoop=true;boopB=1;shk=0}
      }
      if(au>=1){aSt='hover';aNext=7+Math.random()*6}
    }
    if(lx===0&&ly===0&&lz===0){lx=ax;ly=ay;lz=az}
    var vx=dt?(ax-lx)/dt:0;lx=ax;ly=ay;lz=az;
    lean+=(Math.max(-.5,Math.min(.5,-vx*.06))-lean)*Math.min(1,dt*8);
    AL.position.set(ax,ay,az);
    AL.scale.setScalar(.55*gs*Math.max(ab,.001)*(1+ex*.08)*(1-.3*dive));
    AL.rotation.z=Math.sin(time*.9)*.05+lean+rollZ;AL.rotation.x=flipX;
    hands.forEach(function(h){if(h.s>0)h.m.position.set(.33-.13*reach,-.08+.55*reach,.12+.45*reach)});
    tAcc+=dt;if(tAcc>.035&&aSt!=='hover'){tAcc=0;tp.copyWithin(3,0,(TN-1)*3);tp[0]=ax;tp[1]=ay;tp[2]=az;tg.attributes.position.needsUpdate=true}
    tOp+=((aSt==='fly'?.9:aSt==='act'?.5:0)-tOp)*Math.min(1,dt*4);tm.opacity=tOp;trail.visible=tOp>.01;
    if(shk<1){shk+=dt/.9;shock.visible=true;shock.position.set(gx,gy,gz+.3);shock.scale.setScalar((.4+Math.min(shk,1)*4.2)*gs);shock.material.opacity=Math.max(0,1-shk)*.8}else{shock.visible=false}
    boopB=Math.max(0,boopB-dt*1.1);
    AH.rotation.y=mx*.6+Math.sin(time*.6)*.15;AH.rotation.x=my*.4;AH.rotation.z=Math.sin(time*.8)*.04;
    nextBlink-=dt;if(nextBlink<0){blink=.14;nextBlink=2.5+Math.random()*3}
    blink=Math.max(0,blink-dt);
    var by=blink>0?.12:1+ex*.15;eyes.forEach(function(o){o.scale.y=1.6*by});
    ants.forEach(function(a,i){a.g.rotation.z=-a.s*(.35+ex*.15)+Math.sin(time*(2.2+ex*3)+i*1.7)*(.1+ex*.12)});
    R.render(S,C);
  }
  var motion=true,dirty=true;
  size();
  addEventListener('resize',function(){size();dirty=true});
  addEventListener('pointermove',function(e){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
  addEventListener('scroll',function(){dirty=true},{passive:true});
  setTimeout(function(){go=true},900);
  var ids=['top','pricing','process','work','contact','domain'],els=ids.map(function(n){return document.getElementById(n)}),cur=0,tm;
  function nearest(){var b=0;els.forEach(function(e,i){if(e&&e.getBoundingClientRect().top<=innerHeight*.35)b=i});return b}
  cur=nearest();
  addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(function(){cur=nearest()},180)},{passive:true});
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){var ti=ids.indexOf(a.getAttribute('href').slice(1));if(ti<0)return;if(ti===cur)wdir=0;else{wdir=ti>cur?-1:1;cur=ti}if(motion&&go&&!reduce){warpLeft=WT;if(orbLeft<=0)orbLeft=OT}})});
  (function loop(){var dt=Math.min(clock.getDelta(),.05);if(window.NX_PAUSE){requestAnimationFrame(loop);return}if(motion){frame(dt)}else if(dirty){frame(0);dirty=false}requestAnimationFrame(loop)})();
})();
