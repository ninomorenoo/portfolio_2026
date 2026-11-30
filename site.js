  document.querySelectorAll('.dec button').forEach(b=>{
    b.addEventListener('click',()=>{
      const d=b.parentElement, open=d.dataset.open==='true';
      d.dataset.open=String(!open); b.setAttribute('aria-expanded',String(!open));
    });
  });
  const lb=document.querySelector('.lightbox');
  if(lb){ const lbImg=lb.querySelector('img');
  document.querySelectorAll('.shot').forEach(s=>s.addEventListener('click',()=>{
    const i=s.querySelector('img'); lbImg.src=i.src; lbImg.alt=i.alt; lb.classList.add('open');
  }));
  lb.addEventListener('click',()=>lb.classList.remove('open'));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') lb.classList.remove('open'); }); }
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{ if(!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('.fill').forEach(f=>f.style.width=f.dataset.w+'%');
      io.unobserve(e.target);
    });
  },{threshold:.05});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Case animations: GCash segmentation and Zalora complaint clouds
  (function(){
    const rnd=seed=>()=>((seed=(seed*16807)%2147483647)/2147483647);
    const CORR=['Saudi Arabia','USA','Canada','Kuwait'];
    const THEMES=[
      ['Refund speed',['refund still pending','2 weeks, no money','where’s my refund?','so slow to refund']],
      ['Pickup scheduling',['courier never came','pickup missed','rebooked twice','drop-off too far']],
      ['Size guessing',['wrong size again','runs small?','where’s the size chart?','had to return it']]
    ];
    function setup(a){
      const st=a.querySelector('.stage'), kind=a.dataset.anim, items=[];
      if(kind==='seg'){
        for(let i=0;i<48;i++){const d=document.createElement('span');d.className='dot';d.dataset.g=i%4;d.dataset.k=Math.floor(i/4);st.appendChild(d);items.push(d);}
        CORR.forEach((c,g)=>{const l=document.createElement('span');l.className='seg-label';l.textContent=c;l.dataset.g=g;l.dataset.lab=1;st.appendChild(l);items.push(l);});
      }else{
        THEMES.forEach(([t,fr],g)=>{
          const l=document.createElement('span');l.className='theme';l.textContent=t;l.dataset.g=g;l.dataset.lab=1;st.appendChild(l);items.push(l);
          fr.forEach((f,k)=>{const e=document.createElement('span');e.className='frag';e.textContent=f;e.dataset.g=g;e.dataset.k=k;st.appendChild(e);items.push(e);});
        });
      }
      a._items=items; a._played=false; layout(a);
    }
    function cells(w,n,narrow,h){
      // centres of n cells: a row when wide, a column (cloud) or 2x2 grid (seg) when narrow
      if(!narrow) return Array.from({length:n},(_,i)=>[w*(i+.5)/n,h/2]);
      if(n===4) return [[w*.27,h*.25],[w*.73,h*.25],[w*.27,h*.75],[w*.73,h*.75]];
      return Array.from({length:n},(_,i)=>[w/2,h*(i+.5)/n]);
    }
    function layout(a){
      const st=a.querySelector('.stage'), w=st.clientWidth||600, narrow=w<560, kind=a.dataset.anim;
      const h=kind==='seg'?(narrow?250:170):(narrow?400:190);
      st.style.height=h+'px';
      const r=rnd(kind==='seg'?7:11), C=cells(w,kind==='seg'?4:3,narrow,h);
      a._items.forEach((el,i)=>{
        const g=+el.dataset.g, k=+el.dataset.k, [cx,cy]=C[g];
        // scattered start
        const sx=w*(.06+.88*r()), sy=h*(.1+.8*r()), rot=(r()-.5)*(kind==='seg'?0:24);
        el._from=`translate(${sx}px,${sy}px) translate(-50%,-50%) rotate(${rot}deg)`;
        let tx,ty;
        if(el.dataset.lab){ tx=cx; ty=kind==='seg'?cy+38:cy; }
        else if(kind==='seg'){ tx=cx+((k%4)-1.5)*16; ty=cy+(Math.floor(k/4)-1.5)*16; }
        else { const o=[[-66,-40],[66,-40],[-66,40],[66,40]][k]; tx=cx+o[0]*(narrow?1.05:1); ty=cy+o[1]*(narrow?.95:1); }
        el._to=`translate(${tx}px,${ty}px) translate(-50%,-50%)`;
        el.style.transitionDelay=a._played?(i%12)*25+'ms':'0ms';
        el.style.transform=a._played?el._to:el._from;
        if(el.dataset.lab) el.style.transform=a._played?el._to:`translate(${cx}px,${kind==='seg'?cy+38:cy}px) translate(-50%,-50%) scale(.6)`;
      });
    }
    function setState(a,on){
      a._played=on; a.classList.toggle('played',on);
      const s=a.querySelector('.anim-state'); s.textContent=on?s.dataset.after:s.dataset.before;
      layout(a);
    }
    function play(a){
      setState(a,false);
      requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>setState(a,true),500)));
    }
    const anims=[...document.querySelectorAll('[data-anim]')];
    anims.forEach(a=>{ setup(a); a.querySelector('.replay').addEventListener('click',()=>play(a)); });
    const aio=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ play(e.target); aio.unobserve(e.target);} }),{threshold:.5});
    anims.forEach(a=>aio.observe(a));
    let t; addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>anims.forEach(layout),150);});
  })();

  // Contact: posts to a Google Form; booking buttons open Google Calendar booking pages.
  // Fill these in once the Google Form and the booking pages exist.
  const CONTACT={
    form:'https://docs.google.com/forms/d/e/1FAIpQLSeB5ZznpUZmQfr18AJMYdLtd_y5f8kqV_9KkFbn4OOo57qEwQ/formResponse',
    fields:{name:'entry.442394294',email:'entry.617294209',company:'entry.1274492327',reason:'entry.1988290374',message:'entry.1009529069'},
    bookCall:'https://calendar.app.google/j3LNXwZDibELkj6bA' // Google Calendar booking page
  };
  document.querySelectorAll('[data-book]').forEach(b=>{
    const u=CONTACT['book'+b.dataset.book]; if(u){b.href=u;} else {b.hidden=true;}
  });
  const book=document.querySelector('.book'); if(book && !CONTACT.bookCall) book.hidden=true;
  const cf=document.getElementById('contact-form');
  if(cf){ cf.addEventListener('submit',async e=>{
    e.preventDefault();
    const st=cf.querySelector('.form-status'), btn=cf.querySelector('button[type=submit]');
    if(cf.website.value){ cf.reset(); st.className='form-status ok'; st.textContent='Thanks, message sent.'; return; }
    if(!CONTACT.form){ st.className='form-status err'; st.textContent='The form isn’t connected yet. Please reach me on LinkedIn for now.'; return; }
    const fd=new URLSearchParams();
    for(const k in CONTACT.fields){ if(CONTACT.fields[k]) fd.append(CONTACT.fields[k], cf[k].value.trim()); }
    btn.disabled=true; st.className='form-status'; st.textContent='Sending…';
    try{ await fetch(CONTACT.form,{method:'POST',mode:'no-cors',body:fd});
      cf.reset(); st.className='form-status ok'; st.textContent='Thanks, message sent. I’ll reply within 48 hours.';
    }catch(err){ st.className='form-status err'; st.textContent='Something went wrong. Please try again, or reach me on LinkedIn.'; }
    btn.disabled=false;
  }); }
  // Slide direction: forward when going deeper (home → GCash → … → EEAAO), back when returning.
  addEventListener('pagereveal',e=>{
    if(!e.viewTransition || !window.navigation || !navigation.activation || !navigation.activation.from) return;
    const order=u=>{const p=new URL(u).pathname.replace(/\.html$/,'').replace(/\/$/,'').split('/').pop().replace(/^index$/,'');
      return ['','index','gcash','zalora','voy-tirando','eeaao'].indexOf(p)};
    const back=order(navigation.activation.entry.url)<order(navigation.activation.from.url)
      || navigation.activation.navigationType==='traverse' && order(navigation.activation.entry.url)===0;
    e.viewTransition.types.add(back?'back':'forward');
  });

  // Slide decks (GCash, Zalora): arrows, dots, swipe and keys. Each slide's
  // animation replays when it is shown; the first plays when the deck scrolls into view.
  (function(){
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function countUp(el){
      const from=parseFloat(el.dataset.from||0), to=parseFloat(el.dataset.count), dec=+(el.dataset.dec||0), pre=el.dataset.pre||'', suf=el.dataset.suf||'';
      const fmt=v=>pre+v.toFixed(dec)+suf, delay=+(el.dataset.delay||0), dur=+(el.dataset.dur||1400);
      if(reduce){el.textContent=fmt(to);return;}
      clearTimeout(el._t); cancelAnimationFrame(el._r); el.textContent=fmt(from);
      el._t=setTimeout(()=>{const t0=performance.now();
        const step=now=>{const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,3); const v=from+(to-from)*e; el.textContent=(p<1&&suf==='+')?pre+v.toFixed(dec):fmt(v); if(p<1) el._r=requestAnimationFrame(step);};
        el._r=requestAnimationFrame(step);},delay);
    }
    document.querySelectorAll('[data-deck]').forEach(deck=>{
      const track=deck.querySelector('.deck-track'), slides=[...deck.querySelectorAll('.slide')];
      const prev=deck.querySelector('.prev'), next=deck.querySelector('.next'), dots=[...deck.querySelectorAll('.deck-dots button')];
      const label=deck.querySelector('.deck-label'); let cur=0;
      function show(i){
        cur=Math.max(0,Math.min(slides.length-1,i));
        track.style.transform=`translateX(${-cur*100}%)`;
        slides.forEach((s,k)=>{ s.classList.remove('on'); s.setAttribute('aria-hidden',String(k!==cur)); s.inert=k!==cur; });
        void slides[cur].offsetWidth; slides[cur].classList.add('on');
        slides[cur].querySelectorAll('[data-count]').forEach(countUp);
        label.innerHTML=`<span>${cur+1} / ${slides.length}</span>${slides[cur].dataset.title}`;
        prev.disabled=cur===0; next.disabled=cur===slides.length-1;
        dots.forEach((d,k)=>d.setAttribute('aria-current',String(k===cur)));
        next.classList.remove('pulse');
      }
      prev.addEventListener('click',()=>show(cur-1));
      next.addEventListener('click',()=>show(cur+1));
      dots.forEach((d,k)=>d.addEventListener('click',()=>show(k)));
      deck.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){show(cur+1);} if(e.key==='ArrowLeft'){show(cur-1);} });
      let x0=null; const view=deck.querySelector('.deck-view');
      view.addEventListener('pointerdown',e=>{x0=e.clientX;});
      view.addEventListener('pointerup',e=>{ if(x0===null) return; const dx=e.clientX-x0; x0=null; if(Math.abs(dx)>40) show(cur+(dx<0?1:-1)); });
      slides.forEach((s,k)=>{ s.setAttribute('aria-hidden',String(k!==0)); s.inert=k!==0; });
      prev.disabled=true; dots[0].setAttribute('aria-current','true');
      const dio=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ show(0); next.classList.add('pulse'); dio.disconnect(); } }),{threshold:.45});
      dio.observe(deck);
    });
  })();

  // GCash deep dive: 219 dots (one per 10,000 OFWs) gather into my three market bubbles
  (function(){
    const box=document.querySelector('[data-market]'); if(!box) return;
    const stage=box.querySelector('.mkt-stage'), prev=box.querySelector('.prev'), next=box.querySelector('.next');
    const label=box.querySelector('.deck-label'), dotsNav=[...box.querySelectorAll('.deck-dots button')], caps=[...box.querySelectorAll('.mkt-cap')];
    const M=[{n:'Saudi Arabia',k:48,t:'≈ 480k workers'},{n:'USA + Canada',k:20,t:'≈ 200k workers'},{n:'Kuwait',k:14,t:'≈ 140k workers'}];
    const TOTAL=219, OTHER=TOTAL-M.reduce((a,m)=>a+m.k,0);
    const titles=['The whole market: Filipinos working abroad','Assigned to my markets, sized by workers there'];
    const dots=[]; let g=0;
    M.forEach((m,mi)=>{for(let i=0;i<m.k;i++) dots.push({grp:mi,idx:i});});
    for(let i=0;i<OTHER;i++) dots.push({grp:-1,idx:i});
    // mix them in the crowd: a fixed shuffle
    const order=dots.map((_,i)=>i); let seed=9; const r=()=>((seed=(seed*16807)%2147483647)/2147483647);
    for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1)); [order[i],order[j]]=[order[j],order[i]];}
    const els=dots.map((d,i)=>{const e=document.createElement('span'); e.className='md '+(d.grp<0?'o':'m'); e.style.transitionDelay=(i%40)*12+'ms'; stage.appendChild(e); return e;});
    const rings=M.map(()=>{const e=document.createElement('span'); e.className='ring'; stage.prepend(e); return e;});
    const labs=M.map(m=>{const e=document.createElement('span'); e.className='lab'; e.innerHTML=`${m.n}<small>${m.t}</small>`; stage.appendChild(e); return e;});
    const olab=document.createElement('span'); olab.className='lab'; olab.innerHTML=`Other countries<small>≈ 1.37M workers</small>`; stage.appendChild(olab);
    let step=0;
    function layout(){
      const w=stage.clientWidth, h=stage.clientHeight, narrow=w<560, ds=narrow?6:8, gap=narrow?4:6, cell=ds+gap;
      stage.style.setProperty('--ds',ds+'px');
      if(step===0){
        const cols=Math.min(30,Math.floor((w-10)/cell)), rows=Math.ceil(TOTAL/cols), x0=(w-cols*cell+gap)/2, y0=(h-rows*cell+gap)/2;
        order.forEach((di,pos)=>{ els[di].style.transform=`translate(${x0+(pos%cols)*cell}px,${y0+Math.floor(pos/cols)*cell}px)`; });
      } else {
        const c=ds*0.78, cx=narrow?[w*.27,w*.73,w*.5]:[w*.2,w*.5,w*.8], cy=narrow?[h*.2,h*.2,h*.53]:[h*.36,h*.36,h*.36];
        const Rmax=c*Math.sqrt(M[0].k)+ds+6;
        M.forEach((m,mi)=>{
          const R=c*Math.sqrt(m.k)+ds+6;
          rings[mi].style.cssText=`width:${2*R}px;height:${2*R}px;left:${cx[mi]-R}px;top:${cy[mi]-R}px`;
          labs[mi].style.cssText=`left:${cx[mi]}px;top:${cy[mi]+(narrow?R:Rmax)+6}px;transform:translateX(-50%)`;
        });
        let o=0; const ocols=Math.min(40,Math.floor((w-10)/(ds+3))), oy=h-(Math.ceil(OTHER/ocols))*(ds+3)-46, ox=(w-ocols*(ds+3))/2;
        dots.forEach((d,i)=>{
          if(d.grp>=0){ const a=d.idx*2.39996, rr=c*Math.sqrt(d.idx+.5);
            els[i].style.transform=`translate(${cx[d.grp]+rr*Math.cos(a)-ds/2}px,${cy[d.grp]+rr*Math.sin(a)-ds/2}px)`; }
          else { els[i].style.transform=`translate(${ox+(o%ocols)*(ds+3)}px,${oy+Math.floor(o/ocols)*(ds+3)}px)`; o++; }
        });
        olab.style.cssText=`left:${w/2}px;top:${h-40}px;transform:translateX(-50%)`;
      }
    }
    function go(i){
      step=Math.max(0,Math.min(1,i)); stage.classList.toggle('s2',step===1); layout();
      label.innerHTML=`<span>${step+1} / 2</span>${titles[step]}`; prev.disabled=step===0; next.disabled=step===1;
      dotsNav.forEach((d,k)=>d.setAttribute('aria-current',String(k===step))); caps.forEach((c,k)=>c.hidden=k!==step);
    }
    prev.addEventListener('click',()=>go(0)); next.addEventListener('click',()=>go(1));
    dotsNav.forEach((d,k)=>d.addEventListener('click',()=>go(k)));
    let t; addEventListener('resize',()=>{clearTimeout(t); t=setTimeout(layout,150);});
    go(0);
  })();
