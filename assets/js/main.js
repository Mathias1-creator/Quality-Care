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

  // Keep the mobile call/text bar clear of any host-injected badge fixed to the bottom of the screen
  var bar=document.querySelector('.sticky-cta');
  function liftBar(){
    if(!bar) return;
    var h=0;
    document.querySelectorAll('body > iframe, body > div').forEach(function(el){
      if(el===bar||bar.contains(el)) return;
      var cs=getComputedStyle(el); if(cs.position!=='fixed'||cs.display==='none') return;
      var r=el.getBoundingClientRect();
      if(r.height>0&&r.height<120&&Math.abs(r.bottom-window.innerHeight)<4) h=Math.max(h,r.height);
    });
    document.documentElement.style.setProperty('--badge-h',h+'px');
  }
  if(bar){
    new MutationObserver(liftBar).observe(document.body,{childList:true});
    window.addEventListener('resize',liftBar);
    window.addEventListener('load',function(){liftBar();setTimeout(liftBar,1500);});
  }
})();
