// FACT: labels "print" in. Each charcoal tab wipes on from the inline-start edge (scaleX, hard stop)
// as its section enters; the name FACT sets letter by letter with no bounce.
(function(){
  if(reduce||!gsap||!ScrollTrigger)return;
  var root=document.querySelector('[data-site="fact-specialty-coffee"]')||document.documentElement;
  var rtl=getComputedStyle(document.documentElement).direction==='rtl';
  var origin=rtl?'100% 50%':'0% 50%';
  var q=function(s){return Array.prototype.slice.call(root.querySelectorAll(s));};

  // name: letter by letter, hard stop
  var title=root.querySelector('.hero__title');
  if(title&&/^[A-Za-z]{2,8}$/.test(title.textContent.trim())){
    var txt=title.textContent.trim();
    title.setAttribute('aria-label',txt);
    title.textContent='';
    title.style.direction='ltr';
    title.style.unicodeBidi='isolate';
    var letters=txt.split('').map(function(c){
      var s=document.createElement('span');
      s.textContent=c;s.setAttribute('aria-hidden','true');
      s.style.display='inline-block';
      title.appendChild(s);return s;
    });
    // clearProps: end state is the untouched CSS (no leftover transform/opacity/visibility), so the name never sits offset or clipped at 390px
    gsap.from(letters,{yPercent:40,autoAlpha:0,duration:.45,ease:'power4.out',stagger:.12,delay:.15,clearProps:'transform,opacity,visibility'});
  }

  // tabs: wipe in from inline-start, then the text beside them follows
  function tab(el){
    var next=el.nextElementSibling;
    var tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 88%',once:true}});
    tl.fromTo(el,{scaleX:0,transformOrigin:origin},{scaleX:1,duration:.5,ease:'power3.inOut'});
    var kids=Array.prototype.slice.call(el.children);
    if(kids.length)tl.from(kids,{autoAlpha:0,duration:.2,ease:'none'},'-=.15');
    if(next)tl.from(next,{autoAlpha:0,y:14,duration:.45,ease:'power2.out'},'-=.1');
  }
  q('.panel__time, .panel-m__name').forEach(tab);
})();
