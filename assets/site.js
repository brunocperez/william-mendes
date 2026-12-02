{
  const d = document, root = d.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hasG = typeof gsap !== 'undefined';
  const WA = '5513997123084';

  d.getElementById('yr').textContent = new Date().getFullYear();

  /* FAQ */
  const faqs = [
    ['O atendimento pode ser online?', 'Sim. O escritório fica em Santos-SP, mas a conversa, o envio de documentos e o acompanhamento podem ser feitos online, por videochamada e WhatsApp, para clientes de qualquer cidade.'],
    ['Como é a primeira conversa?', 'Você explica a situação e envia o que tiver de documentos. A partir disso, avaliamos se há caminho jurídico, quais os riscos e quais os próximos passos, antes de qualquer contratação.'],
    ['Quanto custa contratar o escritório?', 'Os honorários dependem do tipo de caso e do trabalho envolvido, seguindo a tabela da OAB SP. Depois da análise, você recebe uma proposta por escrito, sem surpresas.'],
    ['Atende empresas de forma contínua?', 'Sim. Além de casos pontuais, o escritório oferece assessoria jurídica preventiva para empresas: revisão de contratos, orientação em decisões e acompanhamento do dia a dia jurídico.'],
    ['Tive um problema com uma empresa. Vale a pena procurar um advogado?', 'Em muitos casos, sim. Negativação indevida, cobranças abusivas, voos cancelados e produtos com defeito costumam ter solução. Guarde notas, prints, protocolos e conversas, e traga para a análise.'],
    ['Recebi mensagem de outro número dizendo ser do escritório. E agora?', 'Desconfie. O único número do escritório é (13) 99712-3084. Não faça pagamentos sem confirmar diretamente por esse contato.']
  ];
  const fl = d.getElementById('faq');
  fl.innerHTML = faqs.map((f, i) => `<div class="faq-item reveal"><button class="faq-q" aria-expanded="false" aria-controls="fa${i}" id="fq${i}"><span></span><i class="faq-ic" aria-hidden="true"></i></button><div class="faq-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><p></p></div></div>`).join('');
  fl.querySelectorAll('.faq-item').forEach((it, i) => {
    it.querySelector('.faq-q span').textContent = faqs[i][0];
    it.querySelector('.faq-a p').textContent = faqs[i][1];
  });
  fl.addEventListener('click', e => {
    const b = e.target.closest('.faq-q'); if (!b) return;
    const it = b.parentElement, open = it.classList.contains('open');
    fl.querySelectorAll('.faq-item.open').forEach(o => { o.classList.remove('open'); o.querySelector('.faq-a').style.height = 0; o.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
    if (!open) { it.classList.add('open'); const a = it.querySelector('.faq-a'); a.style.height = a.scrollHeight + 'px'; b.setAttribute('aria-expanded', 'true'); }
  });

  /* Menu */
  const burger = d.getElementById('burger'), mnav = d.getElementById('mnav');
  const setMenu = o => { mnav.hidden = !o; burger.setAttribute('aria-expanded', o); d.body.style.overflow = o ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(mnav.hidden));
  mnav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
  d.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* Nav state */
  const nav = d.getElementById('nav'); let lastY = 0;
  const onScroll = y => {
    nav.classList.toggle('scrolled', y > 60);
    nav.classList.toggle('hide', y > 400 && y > lastY && mnav.hidden);
    lastY = y;
  };

  /* Form -> WhatsApp */
  const form = d.getElementById('cform'), note = d.getElementById('fNote');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = d.getElementById('fNome'), t = d.getElementById('fTel');
    let ok = true;
    [n, t].forEach(f => { const bad = !f.value.trim(); f.classList.toggle('err', bad); if (bad) ok = false; });
    if (!ok) { note.textContent = 'Preencha nome e telefone para continuarmos.'; return; }
    const msg = `Olá, Dr. William! Meu nome é ${n.value.trim()}.\nÁrea: ${d.getElementById('fArea').value}\nTelefone: ${t.value.trim()}\n\n${d.getElementById('fMsg').value.trim()}`;
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    const a = Object.assign(d.createElement('a'), { href: url, target: '_blank', rel: 'noopener' });
    d.body.appendChild(a); a.click(); a.remove();
    note.innerHTML = '';
    note.append('Mensagem pronta no WhatsApp. Se não abriu, ');
    const l = Object.assign(d.createElement('a'), { href: url, target: '_blank', rel: 'noopener', textContent: 'toque aqui' });
    l.style.textDecoration = 'underline'; note.append(l, '.');
  });

  /* Split titles into words */
  d.querySelectorAll('.reveal-words').forEach(el => {
    const walk = node => [...node.childNodes].map(c => {
      if (c.nodeType === 3) return c.textContent.split(/(\s+)/).map(w => w.trim() ? `<span class="w"><span>${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span></span>` : w).join('');
      if (c.nodeType === 1) { const tag = c.tagName.toLowerCase(); return `<${tag}>${walk(c)}</${tag}>`; }
      return '';
    }).join('');
    el.innerHTML = walk(el);
  });

  /* Loader */
  const loader = d.getElementById('loader');
  const finishLoad = () => { loader.classList.add('done'); intro(); };
  if (reduce) { loader.classList.add('done'); } else if (d.readyState === 'complete') setTimeout(finishLoad, 900); else addEventListener('load', () => setTimeout(finishLoad, 900));
  setTimeout(() => { if (!loader.classList.contains('done')) finishLoad(); }, 3500);

  let introDone = false;
  function intro() {
    if (introDone) return; introDone = true;
    if (!hasG || reduce) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero-title .line>span', { yPercent: 110, duration: 1.4, stagger: .12 })
      .from('.split-up', { y: 30, opacity: 0, duration: 1.1, stagger: .1 }, '-=1.0')
      .from('.portrait', { clipPath: 'inset(100% 0 0 0 round 240px 240px 18px 18px)', duration: 1.6, ease: 'expo.inOut' }, 0)
      .from('.portrait img', { scale: 1.4, duration: 2 }, 0)
      .from('.ring', { scale: .6, opacity: 0, duration: 1.6, stagger: .15 }, .3)
      .from('.float-card', { y: 40, opacity: 0, duration: 1.2, stagger: .15 }, .9)
      .from('.nav', { opacity: 0, duration: 1 }, .4);
  }

  if (hasG && !reduce) {
    gsap.registerPlugin(ScrollTrigger);

    /* Smooth scroll */
    if (typeof Lenis !== 'undefined') {
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on('scroll', e => { ScrollTrigger.update(); onScroll(e.scroll); });
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      d.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        const t = d.querySelector(a.getAttribute('href')); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: -70 });
      }));
    } else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

    /* Word reveals */
    d.querySelectorAll('.reveal-words').forEach(el => {
      gsap.from(el.querySelectorAll('.w>span'), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: el, start: 'top 85%' } });
    });
    /* Generic reveals */
    ScrollTrigger.batch('.reveal', { start: 'top 88%', onEnter: els => els.forEach((el, i) => setTimeout(() => el.classList.add('in'), i * 90)) });
    /* Image curtain reveals */
    d.querySelectorAll('.reveal-img').forEach(el => {
      gsap.from(el, { clipPath: 'inset(0 0 100% 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%' } });
      const img = el.querySelector('img'); if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    /* Depth on scroll */
    d.querySelectorAll('[data-speed]').forEach(el => gsap.to(el, { yPercent: parseFloat(el.dataset.speed) * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.to('.hero-inner', { yPercent: 12, opacity: .35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-word', { xPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    /* Area cards cascade */
    gsap.from('.area', { y: 80, opacity: 0, rotateX: 12, duration: 1.3, ease: 'expo.out', stagger: .14, scrollTrigger: { trigger: '.areas', start: 'top 80%' } });
    gsap.from('.recog-card', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.recog-grid', start: 'top 80%' } });
    /* Steps progress */
    const fill = d.getElementById('stepsFill'), steps = d.querySelectorAll('.step');
    ScrollTrigger.create({ trigger: '#steps', start: 'top 65%', end: 'bottom 65%', scrub: true, onUpdate: s => {
      fill.style.height = s.progress * 100 + '%';
      steps.forEach((st, i) => st.classList.toggle('on', s.progress >= i / steps.length + .02));
    } });
    gsap.from('.step', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '#steps', start: 'top 80%' } });

    /* Mouse depth in hero */
    if (fine) {
      const layers = d.querySelectorAll('.hero [data-depth]');
      const setters = [...layers].map(l => ({ x: gsap.quickTo(l, 'x', { duration: 1.2, ease: 'power3' }), y: gsap.quickTo(l, 'y', { duration: 1.2, ease: 'power3' }), k: parseFloat(l.dataset.depth) }));
      d.querySelector('.hero').addEventListener('mousemove', e => {
        const cx = e.clientX / innerWidth - .5, cy = e.clientY / innerHeight - .5;
        setters.forEach(s => { s.x(cx * 40 * s.k); s.y(cy * 40 * s.k); });
      });
      /* Card tilt + spotlight */
      d.querySelectorAll('.tilt').forEach(c => {
        const rx = gsap.quickTo(c, 'rotationX', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: .6, ease: 'power3' });
        c.addEventListener('mousemove', e => {
          const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          rx((.5 - py) * 10); ry((px - .5) * 12);
          c.style.setProperty('--mx', px * 100 + '%'); c.style.setProperty('--my', py * 100 + '%');
        });
        c.addEventListener('mouseleave', () => { rx(0); ry(0); });
      });
      /* Magnetic buttons */
      d.querySelectorAll('.magnetic').forEach(b => {
        const mx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
        b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .25); my((e.clientY - r.top - r.height / 2) * .35); });
        b.addEventListener('mouseleave', () => { mx(0); my(0); });
      });
      /* Cursor */
      const cur = d.getElementById('cursor');
      const cx = gsap.quickTo(cur, 'left', { duration: .35, ease: 'power3' }), cy = gsap.quickTo(cur, 'top', { duration: .35, ease: 'power3' });
      addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); });
      d.querySelectorAll('a,button,.tilt').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
    }
  } else {
    addEventListener('scroll', () => onScroll(scrollY), { passive: true });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
    d.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }
}
