(function(){
  var toggle=document.querySelector('[data-menu-toggle]');
  var menu=document.querySelector('[data-mobile-menu]');
  if(toggle&&menu){
    toggle.addEventListener('click',function(){
      var open=menu.hasAttribute('hidden');
      if(open){menu.removeAttribute('hidden');}else{menu.setAttribute('hidden','');}
      toggle.setAttribute('aria-expanded',open?'true':'false');
      toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){
        menu.setAttribute('hidden','');
        toggle.setAttribute('aria-expanded','false');
      });
    });
  }
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
    });
  },{threshold:0.12}):null;
  document.querySelectorAll('.reveal').forEach(function(el){
    if(io){io.observe(el);}else{el.classList.add('in');}
  });
  var lb=document.getElementById('lightbox');
  var lbImg=document.getElementById('lb-img');
  var lbClose=document.getElementById('lb-close');
  function closeLb(){lb.setAttribute('hidden','');lbImg.removeAttribute('src');document.body.style.overflow='';}
  document.querySelectorAll('[data-lightbox]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var img=btn.querySelector('img');
      lbImg.src=img.currentSrc||img.src;
      lbImg.alt=img.alt;
      lb.removeAttribute('hidden');
      document.body.style.overflow='hidden';
      lbClose.focus();
    });
  });
  if(lbClose){lbClose.addEventListener('click',closeLb);}
  if(lb){lb.addEventListener('click',function(e){if(e.target===lb){closeLb();}});}
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&lb&&!lb.hasAttribute('hidden')){closeLb();}
  });
})();
