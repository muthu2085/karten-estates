(function(){
  var t=document.getElementById('menuToggle'),n=document.getElementById('mainNav');
  function set(o){n.classList.toggle('open',o);t.setAttribute('aria-expanded',o)}
  t.addEventListener('click',function(){set(!n.classList.contains('open'))});
  n.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  window.addEventListener('resize',function(){if(innerWidth>820)set(false)});
})();
