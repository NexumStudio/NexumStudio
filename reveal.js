(function(){
  document.documentElement.classList.add('js');
  if(!('IntersectionObserver' in window))return;
  var items=document.querySelectorAll('#main h2,#main .lead,#main .card,#main .frame,#main .steps li,#main details,#main .two,#main .fine,#main .promo');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay=''},1100)}})},{threshold:.12});
  items.forEach(function(el){var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.transitionDelay=(i%4)*70+'ms';el.classList.add('rv');io.observe(el)});
  var links={};document.querySelectorAll('nav ul a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.remove('on')});var a=links[e.target.id];if(a)a.classList.add('on')}})},{rootMargin:'-40% 0px -55% 0px'});
  ['top','pricing','process','work','domain'].forEach(function(id){var el=document.getElementById(id);if(el)so.observe(el)});
})();
