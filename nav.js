/* =============================================
   STEP IN — Shared Navigation & Page Behavior
   ============================================= */

(function(){
  // ── Inject navigation ──
  const nav = document.querySelector('.site-nav');
  if(nav){
    const page = location.pathname.split('/').pop() || 'index.html';
    const link = (href,label) => {
      const active = page === href || (href === 'index.html' && (page === '' || page === '/'));
      return `<a href="${href}" class="nav-link${active ? ' active' : ''}">${label}</a>`;
    };
    nav.innerHTML = `
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">
        <div class="nav-logo-icon">
          <svg viewBox="0 0 100 120">
            <defs>
              <radialGradient id="npg" cx="50%" cy="40%" r="50%"><stop offset="0%" stop-color="#FFB6C1"/><stop offset="100%" stop-color="#E8879A"/></radialGradient>
              <radialGradient id="nhg" cx="50%" cy="40%" r="50%"><stop offset="0%" stop-color="#fff"/><stop offset="100%" stop-color="#FFD6E0"/></radialGradient>
            </defs>
            <path d="M50 10C25 10 10 28 10 48c0 24 40 57 40 57s40-33 40-57C90 28 75 10 50 10z" fill="url(#npg)"/>
            <path d="M50 45c0-7-8-13-14-9s-6 12 14 24c20-12 20-20 14-24s-14 2-14 9z" fill="url(#nhg)"/>
          </svg>
        </div>
        <span class="nav-logo-text">Step In</span>
      </a>
      <nav class="nav-links">
        ${link('index.html','Home')}
        ${link('compassion.html','Self-Compassion')}
        ${link('emergency.html','Emergency')}
        ${link('about.html','About')}
      </nav>
      <a href="app.html" class="nav-cta">Open App</a>
      <button class="nav-hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
      <div class="nav-menu-mobile">
        ${link('index.html','Home')}
        ${link('compassion.html','Self-Compassion')}
        ${link('emergency.html','Emergency')}
        ${link('about.html','About')}
        <a href="app.html" class="nav-cta">Open App</a>
      </div>
    </div>`;

    // Hamburger toggle
    const burger = nav.querySelector('.nav-hamburger');
    const mobile = nav.querySelector('.nav-menu-mobile');
    if(burger && mobile){
      burger.addEventListener('click',()=>{
        burger.classList.toggle('open');
        mobile.classList.toggle('open');
      });
      // Close on link click
      mobile.querySelectorAll('a').forEach(a=>{
        a.addEventListener('click',()=>{
          burger.classList.remove('open');
          mobile.classList.remove('open');
        });
      });
    }

    // Scroll shadow
    window.addEventListener('scroll',()=>{
      nav.classList.toggle('scrolled',window.scrollY>10);
    },{passive:true});
  }

  // ── Inject footer ──
  const footer = document.querySelector('.site-footer');
  if(footer){
    footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="app.html">Open App</a></li>
          <li><a href="compassion.html">Self-Compassion</a></li>
          <li><a href="about.html">About</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Crisis Lines</h4>
        <ul>
          <li><a href="tel:919820466726">AASRA: 91-9820466726</a></li>
          <li><a href="tel:9152987821">iCALL: 9152987821</a></li>
          <li><a href="tel:18005990019">Kiran: 1800-599-0019</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Made with Care</h4>
        <p>Step In is a gentle companion for social anxiety, built as a final year college project.</p>
        <p style="margin-top:8px">Not a replacement for professional therapy.</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>Step In &mdash; Your gentle companion for social anxiety</p>
    </div>`;
  }

  // ── Scroll-triggered reveal animations ──
  const reveals = document.querySelectorAll('.reveal');
  if(reveals.length){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    },{threshold:0.15,rootMargin:'0px 0px -40px 0px'});
    reveals.forEach(el=>io.observe(el));
  }

  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // ── Hero ambient shapes (landing page) ──
  const heroAmbient = document.querySelector('.hero-ambient');
  if(heroAmbient){
    for(let i=0;i<6;i++){
      const s = document.createElement('div');
      s.className = 'hero-shape';
      const size = 100+Math.random()*200;
      s.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-duration:${18+Math.random()*12}s;opacity:${.3+Math.random()*.4}`;
      heroAmbient.appendChild(s);
    }
  }
  const heroParticles = document.querySelector('.hero-particles');
  if(heroParticles){
    for(let i=0;i<8;i++){
      const p = document.createElement('div');
      p.className = 'hero-lumi';
      const size = 4+Math.random()*8;
      p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;bottom:${Math.random()*30}%;animation-duration:${8+Math.random()*10}s;animation-delay:${Math.random()*8}s`;
      heroParticles.appendChild(p);
    }
  }

  // ── Tabs (compassion page) ──
  document.querySelectorAll('.tabs').forEach(tabGroup=>{
    const btns = tabGroup.querySelectorAll('.tab-btn');
    const panels = tabGroup.parentElement.querySelectorAll('.tab-panel');
    btns.forEach(btn=>{
      btn.addEventListener('click',()=>{
        btns.forEach(b=>b.classList.remove('active'));
        panels.forEach(p=>p.classList.remove('active'));
        btn.classList.add('active');
        const panel = document.getElementById(btn.dataset.tab);
        if(panel) panel.classList.add('active');
      });
    });
  });
})();
