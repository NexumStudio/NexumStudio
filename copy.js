document.querySelectorAll('.cp').forEach(function(b){b.addEventListener('click',function(){
  var c=b.parentNode.querySelector('code');
  function done(m){b.textContent=m;setTimeout(function(){b.textContent='Copy'},1800)}
  function sel(){var r=document.createRange();r.selectNodeContents(c);var s=getSelection();s.removeAllRanges();s.addRange(r);done('Selected, now copy')}
  try{navigator.clipboard.writeText(c.textContent).then(function(){done('Copied')},sel)}catch(e){sel()}
})});
