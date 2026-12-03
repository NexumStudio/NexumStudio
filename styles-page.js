(function(){
  var P=[
    ['Barber','Barbers and grooming','Classic, confident, a little retro','#f4efe6','#14213d','#b8322f','#2d4a8a','#ffffff','Oswald','Source Sans 3'],
    ['Café','Cafés and restaurants','Warm, inviting, relaxed','#f6efe4','#3b2a20','#b8532c','#8a9a5b','#ffffff','Fraunces','Manrope'],
    ['Trades','Plumbers, electricians, builders','Solid, trustworthy, easy to read','#f4f4f2','#1f2430','#f5a623','#5b6b7c','#1f2430','Barlow Condensed','Barlow'],
    ['Cleaning','Cleaners and home services','Fresh, clean, friendly','#e8f5f3','#1d2b36','#0e7c86','#7fc8d0','#ffffff','Poppins','Nunito'],
    ['Beauty','Salons, nails and wellness','Soft, calm, premium','#f7ede8','#3a2f2f','#9a6a4f','#a9b8a1','#ffffff','Cormorant Garamond','Jost'],
    ['Modern','Anything else','Sleek, techy, bold','#0b1325','#e9f2ee','#f2b53a','#A9CDBE','#1a1405','Syne','Manrope']
  ];
  var ff=function(n){return "font-family:'"+n+"',system-ui,sans-serif"};
  document.getElementById('pgrid').innerHTML=P.map(function(p){
    var cols=[p[3],p[4],p[5],p[6]];
    return '<div class="card"><div class="m3d" tabindex="0" role="img" aria-label="Interactive 3D model for the '+p[0]+' style. Hover, focus or tap to make it move." style="background:radial-gradient(circle at 50% 35%,'+p[3]+' 35%,'+p[6]+'66 100%)"><canvas width="480" height="360"></canvas></div>'
      +'<h3 style="margin-top:1.1rem">'+p[0]+'</h3><p>'+p[1]+'. '+p[2]+'.</p>'
      +'<div class="pv" style="background:'+p[3]+';color:'+p[4]+'"><b style="'+ff(p[8])+';font-weight:600">Your Business</b><span style="'+ff(p[9])+'">A short line about what you do</span><i style="background:'+p[5]+';color:'+p[7]+';'+ff(p[9])+'">Book now</i></div>'
      +'<div class="sw">'+cols.map(function(c){return '<span style="background:'+c+'"></span>'}).join('')+'</div>'
      +'<div class="hx">'+cols.join(' ')+'</div>'
      +'<p class="fn"><b>Fonts:</b> '+p[8]+' for headings, '+p[9]+' for text.</p>'
      +'<p class="fb">Like this one? Message 07944 888125 and say you like the '+p[0]+' style.</p></div>';
  }).join('');

  /* ---- little 3D models: static until hovered, focused or tapped ---- */
  function mk(p){
    var sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(40,4/3,.1,50),g=new THREE.Group(),k=p[0],anim=function(){};
    var M=function(c,o){o=o||{};o.color=c;if(o.roughness===undefined)o.roughness=.5;return new THREE.MeshStandardMaterial(o)};
    var add=function(geo,mat,x,y,z){var o=new THREE.Mesh(geo,mat);o.position.set(x||0,y||0,z||0);g.add(o);return o};
    cm.position.set(0,.2,5.2);
    sc.add(new THREE.AmbientLight(0xffffff,.8));var dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(2,3,4);sc.add(dl);
    if(k==='Barber'){
      var c=document.createElement('canvas');c.width=64;c.height=128;var x=c.getContext('2d'),col=['#f4efe6','#b8322f','#f4efe6','#2d4a8a'];
      for(var i=-1;i<5;i++){x.fillStyle=col[(i+4)%4];x.beginPath();x.moveTo(0,i*32);x.lineTo(64,i*32-24);x.lineTo(64,i*32+8);x.lineTo(0,i*32+32);x.fill()}
      var tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(1,2);
      add(new THREE.CylinderGeometry(.45,.45,2.2,32),M(0xffffff,{map:tex,roughness:.35}));
      add(new THREE.CylinderGeometry(.52,.52,.2,32),M(0x9aa3ad,{metalness:.8,roughness:.3}),0,1.2,0);
      add(new THREE.CylinderGeometry(.52,.52,.2,32),M(0x9aa3ad,{metalness:.8,roughness:.3}),0,-1.2,0);
      add(new THREE.SphereGeometry(.3,24,16),M(0xe9e4da),0,1.45,0);
      g.rotation.z=-.12;
      anim=function(t){g.rotation.y=.6+t*1.2;tex.offset.y=-t*.5};
    }else if(k==='Café'){
      add(new THREE.CylinderGeometry(.62,.46,.9,40,1,true),M(0xf4efe6,{side:THREE.DoubleSide}));
      add(new THREE.CylinderGeometry(.46,.46,.04,32),M(0xf4efe6),0,-.45,0);
      var cf=add(new THREE.CircleGeometry(.58,40),M(0x3b2a20,{roughness:.3}),0,.38,0);cf.rotation.x=-Math.PI/2;
      var hd=add(new THREE.TorusGeometry(.3,.07,12,24,Math.PI),M(0xf4efe6),.66,0,0);hd.rotation.z=-Math.PI/2;
      add(new THREE.CylinderGeometry(1,.8,.07,40),M(p[5]),0,-.52,0);
      var st=[0,1,2].map(function(i){return add(new THREE.SphereGeometry(.08,12,12),M(0xffffff,{transparent:true,opacity:.6}),(i-1)*.22,.7,0)});
      g.rotation.x=.3;g.rotation.y=-.5;g.position.y=-.1;
      anim=function(t){g.rotation.y=-.5+Math.sin(t*1.2)*.5;st.forEach(function(s,i){var f=(t*.45+i*.33)%1;s.position.y=.55+f*.9;s.material.opacity=.6*(1-f)})};
    }else if(k==='Trades'){
      add(new THREE.SphereGeometry(.9,32,16,0,Math.PI*2,0,Math.PI/2),M(p[5],{roughness:.35}));
      add(new THREE.CylinderGeometry(1.1,1.1,.08,40),M(p[5],{roughness:.35}),0,-.02,0);
      add(new THREE.BoxGeometry(.2,.12,1.6),M(0xd48a0c),0,.88,0);
      add(new THREE.CylinderGeometry(.91,.91,.12,40),M(0x1f2430),0,.12,0);
      g.rotation.x=.25;g.position.y=-.4;
      anim=function(t){g.rotation.y=.7+t*1.4;g.position.y=-.4+Math.abs(Math.sin(t*3))*.2};
    }else if(k==='Cleaning'){
      var bm=M(p[5],{transparent:true,opacity:.5,roughness:.1});
      var B=[[.7,-.5,-.2,0],[.45,.65,.15,1.3],[.3,-.15,.75,2.1],[.22,.95,-.55,3.2],[.15,-.85,.6,4.1]];
      var bs=B.map(function(b){return add(new THREE.SphereGeometry(b[0],32,24),bm,b[1],b[2],0)});
      var sp=add(new THREE.OctahedronGeometry(.2),M(p[6],{roughness:.2}),.2,.1,1);
      anim=function(t){bs.forEach(function(o,i){o.position.y=B[i][2]+Math.sin(t*1.1+B[i][3])*.25;o.position.x=B[i][1]+Math.cos(t*.8+B[i][3])*.08});var s=1+.2*Math.sin(t*3);sp.rotation.y=t*2;sp.scale.set(s,1.8*s,s)};
    }else if(k==='Beauty'){
      add(new THREE.CylinderGeometry(.55,.6,1,32),M(p[5],{roughness:.15,metalness:.1}),0,-.2,0);
      add(new THREE.CylinderGeometry(.24,.28,.2,24),M(0x9aa3ad,{metalness:.8,roughness:.3}),0,.4,0);
      add(new THREE.CylinderGeometry(.2,.2,.75,24),M(0x2b2222,{roughness:.4}),0,.88,0);
      g.position.y=-.1;
      anim=function(t){g.rotation.y=.5+t*1.3;g.rotation.z=Math.sin(t*2.5)*.1};
    }else{
      g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.2,1)),new THREE.LineBasicMaterial({color:p[6]})));
      var core=add(new THREE.SphereGeometry(.25,24,24),new THREE.MeshBasicMaterial({color:0xf2b53a}));
      var d1=add(new THREE.SphereGeometry(.07,12,12),new THREE.MeshBasicMaterial({color:0xffffff})),d2=add(new THREE.SphereGeometry(.07,12,12),new THREE.MeshBasicMaterial({color:0xffffff}));
      anim=function(t){g.rotation.y=t*.8;g.rotation.x=.4+Math.sin(t*.6)*.2;core.scale.setScalar(1+.15*Math.sin(t*4));
        d1.position.set(Math.cos(t*2)*1.7,Math.sin(t*2)*.5,Math.sin(t*2)*1.7);d2.position.set(-Math.cos(t*1.5)*1.6,Math.cos(t*1.5)*.6,Math.sin(t*1.5)*1.5)};
    }
    sc.add(g);anim(0);
    return {sc:sc,cm:cm,anim:anim};
  }
  var boxes=[],R2=null,ready=false,running=false,last=0;
  function draw(b){b.m.anim(b.t);R2.render(b.m.sc,b.m.cm);b.ctx.clearRect(0,0,480,360);b.ctx.drawImage(R2.domElement,0,0)}
  function tick(){
    var now=performance.now(),dt=Math.min((now-last)/1000,.05),any=false;last=now;
    boxes.forEach(function(b){if(b.hover||b.focus||now<b.until){any=true;b.t+=dt;draw(b)}});
    if(any)requestAnimationFrame(tick);else running=false;
  }
  function kick(){if(!running){running=true;last=performance.now();requestAnimationFrame(tick)}}
  function initStyles(){
    if(ready)return;ready=true;
    var l=document.createElement('link');l.rel='stylesheet';
    l.href='https://fonts.googleapis.com/css2?family=Oswald:wght@600&family=Source+Sans+3:wght@400&family=Fraunces:wght@600&family=Barlow+Condensed:wght@700&family=Barlow:wght@400&family=Poppins:wght@600&family=Nunito:wght@400&family=Cormorant+Garamond:wght@600&family=Jost:wght@400&display=swap';
    document.head.appendChild(l);
    var els=document.querySelectorAll('.m3d');
    try{
      if(!window.THREE)throw 0;
      R2=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R2.setPixelRatio(1);R2.setSize(480,360,false);
      els.forEach(function(el,i){setTimeout(function(){
        var cv=el.querySelector('canvas'),b={cv:cv,ctx:cv.getContext('2d'),m:mk(P[i]),t:0,hover:false,focus:false,until:0};
        boxes.push(b);draw(b);
        el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){b.hover=true;kick()}});
        el.addEventListener('pointerleave',function(){b.hover=false});
        el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'){b.until=performance.now()+3000;kick()}});
        el.addEventListener('focus',function(){b.focus=true;kick()});
        el.addEventListener('blur',function(){b.focus=false});
      },i*70)});
    }catch(e){els.forEach(function(el){el.style.display='none'})}
  }

  var pv=document.getElementById('styles'),hero=document.getElementById('top'),mn=document.getElementById('main'),title=document.title;
  function route(first){
    var h=location.hash,onP=h==='#styles';
    pv.classList.toggle('off',!onP);hero.classList.toggle('off',onP);mn.classList.toggle('off',onP);document.documentElement.classList.toggle('nx-styles',onP);window.NX_PAUSE=onP;
    if(onP){initStyles();scrollTo(0,0);document.title='Styles | Nexum Studio'}
    else{document.title=title;var t=h.length>1?document.getElementById(h.slice(1)):null;if(t)t.scrollIntoView();else if(!first)scrollTo(0,0)}
  }
  addEventListener('hashchange',function(){route(false)});route(true);
})();
