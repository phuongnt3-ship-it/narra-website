(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');

  function setup(){
    const story=document.querySelector('.about-story');
    if(!story||story.dataset.ready)return;
    story.dataset.ready='true';story.classList.add('scroll-motion-ready');
    story.querySelectorAll('.story-flip-card').forEach(card=>{
      card.addEventListener('click',()=>{
        const open=card.getAttribute('aria-expanded')!=='true';
        card.setAttribute('aria-expanded',String(open));
      });
      let pointer=null,frame=0,lastFrame=0,angle=0,velocity=0,lastPush=0;
      const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
      function animate(now){
        if(!card.isConnected){frame=0;return;}
        const dt=lastFrame?Math.min((now-lastFrame)/1000,.032):0;
        lastFrame=now;
        if(reduced.matches){angle=0;velocity=0;card.style.removeProperty('transform')}
        else{
          velocity+=(-18*angle-4.5*velocity)*dt;
          angle=clamp(angle+velocity*dt,-12,12);
          card.style.transform=`rotate(${angle.toFixed(3)}deg)`;
        }
        if(pointer){
          const rect=card.getBoundingClientRect();
          const x=clamp((pointer.x-rect.left)/rect.width*100,0,100);
          const y=clamp((pointer.y-rect.top)/rect.height*100,0,100);
          card.style.setProperty('--shine-x',`${x}%`);
          card.style.setProperty('--shine-y',`${y}%`);
        }
        if(pointer||Math.abs(angle)>.02||Math.abs(velocity)>.05)frame=requestAnimationFrame(animate);
        else{card.style.removeProperty('transform');lastFrame=0;frame=0}
      }
      function start(){if(!frame){lastFrame=0;frame=requestAnimationFrame(animate)}}
      card.addEventListener('pointerenter',event=>{
        if(event.pointerType!=='mouse' && event.pointerType!=='pen')return;
        const rect=card.getBoundingClientRect();
        const direction=event.movementX?Math.sign(event.movementX):(event.clientX<rect.left+rect.width/2?1:-1);
        pointer={x:event.clientX,y:event.clientY};
        if(!reduced.matches)velocity=clamp(velocity+direction*55,-90,90);
        lastPush=performance.now();start();
      });
      card.addEventListener('pointermove',event=>{
        if(event.pointerType!=='mouse' && event.pointerType!=='pen')return;
        const now=performance.now();
        if(pointer&&!reduced.matches&&now-lastPush>90){
          const dx=event.clientX-pointer.x;
          if(Math.abs(dx)>4){velocity=clamp(velocity+clamp(dx*.65,-16,16),-90,90);lastPush=now}
        }
        pointer={x:event.clientX,y:event.clientY};start();
      });
      card.addEventListener('pointerleave',()=>{pointer=null;start()});
    });
    const philosophy=document.querySelector('.about-philosophy');
    const cards=[...document.querySelectorAll('.about-philosophy-card')];
    const clamp=n=>Math.min(1,Math.max(0,n));
    let queued=false;
    function update(){
      queued=false;
      if(!story.isConnected){window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);return;}
      if(reduced.matches){cards.forEach(c=>{c.style.opacity='1';c.style.transform='none'});return;}
      const wide=innerWidth>800 && innerHeight>=700;
      if(!philosophy)return;
      if(wide){
        const wrap=philosophy.querySelector('.wrap');
        const stickyTop=parseFloat(getComputedStyle(wrap).top)||110;
        const bottomSpace=parseFloat(getComputedStyle(philosophy).paddingBottom)||0;
        const travel=Math.max(1,philosophy.offsetHeight-bottomSpace-wrap.offsetHeight-stickyTop);
        const p=clamp((stickyTop-philosophy.getBoundingClientRect().top)/(travel*.88));
        cards.forEach((card,i)=>{
          const q=i===0?1:clamp((p-(i-1)*.48)/.40);
          card.style.opacity=String(q);
          card.style.transform=`translateY(${(1-q)*90}px)`;
        });
      }else{
        cards.forEach(card=>{
          const q=clamp((innerHeight*.9-card.getBoundingClientRect().top)/(innerHeight*.3));
          card.style.opacity=String(q);card.style.transform=`translateY(${(1-q)*35}px)`;
        });
      }
    }
    function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);update();
  }
  new MutationObserver(setup).observe(document.querySelector('#app'),{childList:true});setup();
})();
