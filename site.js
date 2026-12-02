(function(){
  /* ---- header ---- */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const header = document.getElementById('top');
  for (const link of document.querySelectorAll('a[hreflang]')) {
    link.addEventListener('click', () => { link.hash = location.hash; });
  }
  function setMenu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', () => {
    setMenu(!nav.classList.contains('open'));
    if (nav.classList.contains('open')) nav.querySelector('a').focus();
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('click', event => { if (!header.contains(event.target)) setMenu(false); });
  header.addEventListener('focusout', event => { if (!header.contains(event.relatedTarget)) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      burger.focus();
    }
  });

  /* ---- slideshow ---- */
  const hero = document.querySelector('.hero');
  const slides = [...hero.querySelectorAll('.slide')];
  const dots = document.getElementById('dots');
  const rotation = document.getElementById('rotation');
  const english = document.documentElement.lang.startsWith('en');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let playing = !motion.matches;
  let onScreen = true;
  let timer;
  function schedule() {
    clearTimeout(timer);
    if (playing && onScreen && !document.hidden && !hero.matches(':hover, :focus-within')) {
      timer = setTimeout(() => selectSlide(index + 1), 6000);
    }
  }
  function selectSlide(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, k) => {
      slide.classList.toggle('on', k === index);
      slide.setAttribute('aria-hidden', String(k !== index));
      dots.children[k].setAttribute('aria-current', String(k === index));
    });
    schedule();
  }
  function setPlaying(value) {
    playing = value;
    rotation.textContent = playing ? (english ? 'Pause' : 'Pausar') : (english ? 'Play' : 'Reproducir');
    schedule();
  }
  slides.forEach((_, k) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', `${english ? 'Photo' : 'Foto'} ${k + 1}`);
    button.addEventListener('click', () => selectSlide(k));
    dots.appendChild(button);
  });
  selectSlide(0);
  setPlaying(playing);
  rotation.addEventListener('click', () => setPlaying(!playing));
  motion.addEventListener('change', () => setPlaying(!motion.matches));
  document.getElementById('next').addEventListener('click', () => selectSlide(index + 1));
  document.getElementById('prev').addEventListener('click', () => selectSlide(index - 1));
  hero.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') selectSlide(index + 1);
    if (event.key === 'ArrowLeft') selectSlide(index - 1);
  });
  let touchX;
  hero.addEventListener('touchstart', event => { touchX = event.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - touchX;
    if (Math.abs(distance) > 45) selectSlide(index + (distance < 0 ? 1 : -1));
  });
  for (const event of ['mouseenter', 'mouseleave', 'focusin', 'focusout']) {
    hero.addEventListener(event, () => requestAnimationFrame(schedule));
  }
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; schedule(); }).observe(hero);
  }

  /* ---- ticker duplicate ---- */
  var tr=document.getElementById('track');tr.innerHTML+=tr.innerHTML;

  /* ---- menu tabs ---- */
  document.getElementById('menu').classList.add('menu-ready');
  var tabs=document.querySelectorAll('[role="tab"]');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});
    document.querySelectorAll('.panel').forEach(function(p){p.classList.toggle('on',p.id===t.dataset.tab)});
  })});

  /* ---- lightbox ---- */
  var lb=document.getElementById('lb'),lbi=lb.querySelector('img'),imgs=[].slice.call(document.querySelectorAll('#masonry img')),li=0;
  function show(n){li=(n+imgs.length)%imgs.length;lbi.src=imgs[li].src;lbi.alt=imgs[li].alt}
  imgs.forEach(function(im,k){im.parentNode.addEventListener('click',function(){show(k);lb.showModal()})});
  lb.querySelector('.x').addEventListener('click',function(){lb.close()});
  lb.querySelector('.pv').addEventListener('click',function(e){e.stopPropagation();show(li-1)});
  lb.querySelector('.nx').addEventListener('click',function(e){e.stopPropagation();show(li+1)});
  lb.addEventListener('click',function(e){if(e.target===lb || e.target===lbi)lb.close()});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(li+1);if(e.key==='ArrowLeft')show(li-1)});

  document.getElementById('yr').textContent=new Date().getFullYear();
})();
