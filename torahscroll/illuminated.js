/* Purely visual scroll mechanism. No user data, networking, or storage. */
(() => {
 'use strict';
 const root=document.documentElement;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0;
 const sync=()=>{
   frame=0;
   root.style.setProperty('--roll-grain',(reduced.matches?0:(window.scrollY*.5)%52).toFixed(2)+'px');
 };
 const queue=()=>{if(!frame)frame=requestAnimationFrame(sync);};
 const motion=()=>reduced.matches?'instant':'smooth';
 const advance=()=>{
   const header=document.querySelector('#weekly-top'),dock=document.querySelector('.dock');
   const viewport=Math.max(200,(window.visualViewport?.height||window.innerHeight)-(header?.offsetHeight||0)-(dock?.offsetHeight||0)-90);
   window.scrollBy({top:viewport*.92,behavior:motion()});
 };
 document.getElementById('unroll-start')?.addEventListener('click',()=>{
   document.getElementById('feed')?.scrollIntoView({block:'start',behavior:motion()});
 });
 document.getElementById('roll-next')?.addEventListener('click',advance);
 document.getElementById('roll-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:motion()}));
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue,{passive:true});
 reduced.addEventListener?.('change',queue);
 queue();
})();
