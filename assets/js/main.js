(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.querySelector('.bar'), pbar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(pbar) pbar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
    if(bar) bar.classList.toggle('on',scrollY>8);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var h1=document.querySelector('.hero__h');
  if(h1) requestAnimationFrame(function(){h1.classList.add('in')});

  var rev=$$('.reveal');
  if(!('IntersectionObserver' in window)||reduce){rev.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -6% 0px',threshold:.1});
    rev.forEach(function(e){io.observe(e)});
  }

  var clinics=[
    {h:'المهندسين',a:'٩٠ (أ) شارع أحمد عرابي — أعلى عمر أفندي، المهندسين، الجيزة',d:'السبت · الأحد · الثلاثاء',t:'14:00 — 16:00',tel:'010 0551 7140',href:'tel:+201005517140',tel2:'',href2:''},
    {h:'التجمع الخامس',a:'عيادة C253، مركز أوزون الطبي — النرجس عمارات، بجوار جامع فاطمة الشربتلي، القاهرة الجديدة',d:'يوميًا عدا الخميس والجمعة',t:'19:00 — 21:00',tel:'011 4377 4730',href:'tel:+201143774730',tel2:'010 0101 0339',href2:'tel:+201001010339'},
    {h:'المعادي',a:'١٢ شارع ١٥٣، ميدان الحرية — بجوار بنزايون الشوا، المعادي، القاهرة',d:'السبت · الاثنين · الأربعاء',t:'18:00 — 20:00 / 14:00 — 16:00',tel:'012 2812 4907',href:'tel:+201228124907',tel2:'02 2526 0123',href2:'tel:+20225260123'}
  ];
  var nodes=$$('.node'), panel=document.querySelector('.panel');
  if(nodes.length&&panel){
    var pN=document.getElementById('pN'),pH=document.getElementById('pH'),pA=document.getElementById('pA'),
        pD=document.getElementById('pD'),pT=document.getElementById('pT'),pTel=document.getElementById('pTel'),
        pTel2=document.getElementById('pTel2');
    function pick(i){
      var c=clinics[i]; if(!c) return;
      nodes.forEach(function(n){n.classList.toggle('active',parseInt(n.getAttribute('data-i'),10)===i)});
      panel.classList.add('swap');
      setTimeout(function(){
        pN.textContent=('0'+(i+1))+' / 03';
        pH.textContent=c.h; pA.textContent=c.a; pD.textContent=c.d; pT.textContent=c.t;
        pTel.textContent=c.tel; pTel.setAttribute('href',c.href);
        if(c.tel2){pTel2.textContent=c.tel2;pTel2.setAttribute('href',c.href2);pTel2.hidden=false}else{pTel2.hidden=true}
        panel.classList.remove('swap');
      }, reduce?0:150);
    }
    nodes.forEach(function(n){
      var i=parseInt(n.getAttribute('data-i'),10);
      n.addEventListener('click',function(){pick(i)});
      n.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)} });
    });
    pick(0);
  }

  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2)return;
      var t=document.querySelector(id); if(!t)return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-70,behavior:reduce?'auto':'smooth'});
    });
  });
})();
