(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  var cur=document.createElement('div');cur.id='cur';cur.setAttribute('aria-hidden','true');
  cur.innerHTML='<div class="pt"><div class="halo"></div><div class="ball"></div></div>';
  document.body.appendChild(cur);document.documentElement.classList.add('cc');
  var x=0,y=0,cx=0,cy=0,SEL='a,button,label,summary,select,[role="button"]';
  addEventListener('pointermove',function(e){
    if(e.pointerType==='touch')return;
    x=e.clientX;y=e.clientY;
    if(!cur.classList.contains('on')){cx=x;cy=y;cur.classList.add('on')}
    var el=e.target,t=el.closest&&el.closest('input,textarea'),h=el.closest&&el.closest(SEL);
    cur.classList.toggle('hov',!!h&&!t);cur.classList.toggle('txt',!!t);cur.classList.toggle('onbtn',!!(el.closest&&el.closest('.btn')))},{passive:true});
  addEventListener('pointerdown',function(){cur.classList.add('dn')});
  addEventListener('pointerup',function(){cur.classList.remove('dn')});
  document.documentElement.addEventListener('mouseleave',function(){cur.classList.remove('on')});
  (function loop(){
    cx+=(x-cx)*.35;cy+=(y-cy)*.35;
    cur.style.transform='translate3d('+cx+'px,'+cy+'px,0)';
    requestAnimationFrame(loop)
  })();
})();
