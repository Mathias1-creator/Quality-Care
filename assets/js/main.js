// Quality Care Landscape — minimal site JS
(function(){
  document.documentElement.classList.remove('no-js');
  var header=document.querySelector('.site-header');
  var btn=document.querySelector('.menu-btn');
  if(btn&&header){
    btn.addEventListener('click',function(){
      var open=header.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded',open);
    });
  }
  var yr=document.getElementById('yr');
  if(yr) yr.textContent=new Date().getFullYear();
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('in');});
})();
