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
