/* VISUAL MARKETING & GRÁFICA — renderização, status, efeitos e animações */
(function () {
  'use strict';
  var C = window.SITE_CONFIG;
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var ext = ' target="_blank" rel="noopener"';
  var A = C.address, K = C.contact;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !root.classList.contains('force-motion');
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  var motion = hasGSAP && root.classList.contains('motion-ok') && !reduce;

  /* Links */
  var wa = function (msg) { return 'https://wa.me/' + K.whatsapp.number + '?text=' + encodeURIComponent(msg); };
  var embed = 'https://maps.google.com/maps?q=' + encodeURIComponent(A.mapsQuery) + '&z=17&hl=pt-BR&output=embed';

  /* Horários com intervalo */
  var DAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var toMin = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; };
  var fmt = function (m) { var h = Math.floor(m / 60), mm = m % 60; return h + 'h' + (mm ? pad(mm) : ''); };
  function now() {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var v = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
    var h = +v('hour'); if (h === 24) h = 0;
    return { day: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[v('weekday')], min: h * 60 + +v('minute') };
  }
  function ranges(d) { var r = C.hours.find(function (h) { return h.days.indexOf(d) >= 0; }); return r ? r.ranges.map(function (x) { return [toMin(x[0]), toMin(x[1])]; }) : []; }
  function status() {
    var n = now(), today = ranges(n.day);
    for (var i = 0; i < today.length; i++) {
      if (n.min >= today[i][0] && n.min < today[i][1]) return { open: true, text: 'Aberto agora · até ' + fmt(today[i][1]) };
      if (n.min < today[i][0]) return { open: false, text: (i > 0 ? 'Intervalo · volta às ' : 'Fechado · abre hoje às ') + fmt(today[i][0]) };
    }
    for (var k = 1; k <= 7; k++) { var d = (n.day + k) % 7, r = ranges(d); if (r.length) return { open: false, text: 'Fechado · abre ' + (k === 1 ? 'amanhã' : DAYS[d]) + ' às ' + fmt(r[0][0]) }; }
    return null;
  }
  function updateStatus() {
    var s = status();
    $$('[data-status]').forEach(function (el) {
      if (!s) { el.hidden = true; return; }
      el.classList.toggle('is-open', s.open); el.classList.toggle('is-closed', !s.open);
      $('[data-status-text]', el).textContent = s.text;
    });
  }
  function hoursText(day) {
    return C.hours.map(function (h) {
      var t = h.ranges.length ? h.ranges.map(function (r) { return fmt(toMin(r[0])) + '–' + fmt(toMin(r[1])); }).join(' e ') : 'Fechado';
      return day == null ? h.label + ': ' + t : '<div class="hours__row' + (h.days.indexOf(day) >= 0 ? ' is-today' : '') + '"><span>' + esc(h.label) + '</span><span>' + t + '</span></div>';
    }).join(day == null ? '; ' : '');
  }

  /* Render */
  var since = new Date().getFullYear() - C.business.years;
  $$('[data-since]').forEach(function (el) { el.textContent = since; });

  var mq = $('[data-marquee]');
  if (mq) {
    var words = ['Adesivos', 'Envelopamento', 'Placas', 'Banners', 'Faixas', 'Lonas', 'Perfurados', 'Cartões de visita', 'Flyers', 'Folders', 'Plotagens', 'Windbanners'];
    var chunk = '<span>' + words.map(function (w) { return esc(w) + ' <b></b>'; }).join(' ') + '</span>';
    mq.innerHTML = chunk + chunk;
  }
  var cats = $('[data-render="categories"]');
  if (cats) cats.innerHTML = C.categories.map(function (c, i) {
    return '<article class="cat" data-anim><span class="mono cat__num">' + pad(i + 1) + ' /</span><h3>' + esc(c.name) + '</h3><p>' + esc(c.text) + '</p>' +
      '<ul>' + c.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<a class="link" href="' + wa(C.messages.service.replace('{servico}', c.topic)) + '"' + ext + '>Orçar ' + esc(c.name.toLowerCase()) + ' ↗</a></article>';
  }).join('');
  var works = $('[data-render="works"]');
  if (works) works.innerHTML = C.works.map(function (w) {
    return '<li class="work" data-anim><picture><source srcset="' + esc(w.src) + '.webp" type="image/webp"><img src="' + esc(w.src) + '.jpg" alt="' + esc(w.alt) + '" loading="lazy" decoding="async"></picture><span class="work__tag">' + esc(w.tag) + '</span></li>';
  }).join('');
  var steps = $('[data-render="steps"]');
  if (steps) steps.innerHTML = C.steps.map(function (s, i) { return '<li class="step" data-anim><span class="mono">' + pad(i + 1) + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('');
  var rv = $('[data-render="reviews"]');
  if (rv) rv.innerHTML = C.reviews.items.map(function (r) { return '<li class="review" data-anim><blockquote><p>“' + esc(r.text) + '”</p><footer>★★★★★ · ' + esc(r.author) + ' · Google</footer></blockquote></li>'; }).join('');

  var street = A.street + ' – ' + A.district + ', ' + A.city + ' – ' + A.state;
  $$('[data-render="address"]').forEach(function (el) { el.innerHTML = esc(A.street) + '<br>' + esc(A.district + ', ' + A.city + ' – ' + A.state) + '<br>CEP ' + esc(A.zip); });
  $$('[data-render="footer-address"]').forEach(function (el) { el.textContent = street; });
  $$('[data-render="hours"]').forEach(function (el) { el.innerHTML = hoursText(now().day); });
  $$('[data-render="channels"]').forEach(function (el) {
    el.innerHTML = '<li><a href="' + wa(C.messages.general) + '"' + ext + '>WhatsApp ' + esc(K.whatsapp.display) + '</a></li>' +
      '<li><a href="' + esc(K.instagram.url) + '"' + ext + '>Instagram ' + esc(K.instagram.handle) + '</a></li>' +
      '<li><a href="' + esc(K.facebook.url) + '"' + ext + '>Facebook ' + esc(K.facebook.label) + '</a></li>';
  });
  var faq = $('[data-render="faq"]');
  if (faq) {
    var answer = function (t) {
      return esc(t).replace('{whatsapp}', '<a href="' + wa(C.messages.general) + '"' + ext + '>' + esc(K.whatsapp.display) + '</a>')
        .replace('{horarios}', esc(hoursText()) + '.').replace('{endereco}', esc(street));
    };
    faq.innerHTML = C.faq.map(function (f, i) {
      return '<div class="faq-item"><h3><button type="button" aria-expanded="false" aria-controls="fp' + i + '" id="fb' + i + '">' + esc(f.q) + '</button></h3><div class="faq-item__panel" id="fp' + i + '" role="region" aria-labelledby="fb' + i + '"><div><p>' + answer(f.a) + '</p></div></div></div>';
    }).join('');
    $$('.faq-item', faq).forEach(function (it) {
      var b = it.querySelector('button');
      b.addEventListener('click', function () { var o = !it.classList.contains('is-open'); it.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); setTimeout(function () { if (hasGSAP) ScrollTrigger.refresh(); }, 450); });
    });
    var tmp = document.createElement('div'), ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: C.faq.map(function (f) { tmp.innerHTML = answer(f.a); return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: tmp.textContent } }; }) });
    document.head.appendChild(ld);
  }
  $$('[data-wa]').forEach(function (a) { a.href = wa(C.messages.general); });
  $$('[data-route], [data-place]').forEach(function (a) { a.href = A.mapsLink; });
  $$('[data-rating-value]').forEach(function (el) { el.textContent = C.rating.value; });
  $$('[data-rating-count]').forEach(function (el) { el.textContent = C.rating.count; });
  $$('[data-rating-checked]').forEach(function (el) { el.textContent = 'consultado em ' + C.rating.checkedAt; });
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  updateStatus(); setInterval(updateStatus, 60000);

  /* Navbar, barra CMYK e botão flutuante */
  var nav = $('[data-nav]'), bar = $('[data-progress]'), fab = $('[data-fab]');
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('is-scrolled', y > 20);
    bar.style.setProperty('--p', (max > 0 ? y / max : 0).toFixed(4));
    var contact = $('#contato').getBoundingClientRect().top < innerHeight * 0.8;
    fab.classList.toggle('is-visible', y > innerHeight * 0.7 && !contact);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Mapa sob demanda */
  var map = $('[data-map]');
  var mio = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return; mio.disconnect();
    var f = document.createElement('iframe'); f.src = embed; f.title = 'Mapa da Visual Marketing & Gráfica'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    map.innerHTML = ''; map.appendChild(f);
  }, { rootMargin: '600px 0px' });
  mio.observe(map);

  /* Título "impresso" em 4 passadas de cor (C, M, Y, K) */
  var print = $('[data-print]');
  if (print) {
    var base = print.innerHTML;
    ['c', 'm', 'y'].forEach(function (k) {
      var g = document.createElement('span');
      g.className = 'ghost ghost--' + k; g.innerHTML = base; g.setAttribute('aria-hidden', 'true');
      g.style.color = 'var(--' + k + ')';
      $$('em', g).forEach(function (e) { e.style.color = 'inherit'; });
      print.appendChild(g);
    });
  }

  /* Retícula (halftone) que reage ao mouse */
  var cv = $('[data-halftone]');
  if (cv) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, mx = -999, my = -999, tk = 0, k = 0, raf = 0, t0 = performance.now();
    var size = function () { var r = cv.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    var draw = function (now) {
      var t = (now - t0) / 1000, S = 18;
      ctx.clearRect(0, 0, W, H);
      k += (tk - k) * 0.1;
      for (var y = S / 2; y < H; y += S) {
        for (var x = S / 2; x < W; x += S) {
          var base = Math.max(0, (x / W - 0.45)) * 0.55 * (0.6 + 0.4 * Math.sin(x * 0.012 + y * 0.01 + t * 0.6));
          var dx = x - mx, dy = y - my, d = Math.sqrt(dx * dx + dy * dy);
          var hover = d < 180 ? (1 - d / 180) * k : 0;
          var r = (base + hover * 0.9) * S * 0.42;
          if (r < 0.4) continue;
          ctx.fillStyle = hover > 0.15 ? 'rgba(236,0,140,' + (0.35 + hover * 0.4) + ')' : 'rgba(200,52,55,.22)';
          ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
        }
      }
      if (motion) raf = requestAnimationFrame(draw);
    };
    size(); new ResizeObserver(function () { size(); if (!motion) draw(performance.now()); }).observe(cv);
    if (motion) {
      cv.parentElement.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; tk = 1; });
      cv.parentElement.addEventListener('pointerleave', function () { tk = 0; });
      new IntersectionObserver(function (e) { cancelAnimationFrame(raf); if (e[0].isIntersecting) raf = requestAnimationFrame(draw); }).observe(cv);
    } else draw(performance.now());
  }

  if (!motion) { root.classList.remove('motion-ok'); return; }
  root.classList.add('motion-ready');

  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  if (window.Lenis) {
    var lenis = new window.Lenis({ lerp: 0.1 });
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
      var t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, { offset: -60, duration: 1.3 });
    });
  }

  // Impressão: as cores chegam desalinhadas e entram em registro
  var tl = gsap.timeline({ delay: 0.15 });
  tl.from('.ghost--c', { x: -26, y: -10, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0)
    .from('.ghost--m', { x: 22, y: 12, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0.12)
    .from('.ghost--y', { x: -14, y: 18, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0.24)
    .from('.print > .print__line', { opacity: 0, duration: 0.8, stagger: 0.1 }, 0.45)
    .to('.ghost', { opacity: 0, duration: 0.8, ease: 'power2.out' }, 1.3)
    .to('[data-hero]', { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.6)
    .fromTo('[data-sheet]', { opacity: 0, y: 120, rotate: 0 }, { opacity: 1, y: 0, rotate: function (i) { return [-8, 2, 9][i]; }, duration: 1.4, ease: 'expo.out', stagger: 0.12 }, 0.4);
  print.addEventListener('pointerenter', function () {
    gsap.fromTo('.ghost', { opacity: 0.9, x: function (i) { return [-8, 7, -5][i]; }, y: function (i) { return [-3, 4, 6][i]; } }, { opacity: 0, x: 0, y: 0, duration: 0.9, ease: 'expo.out' });
  });

  gsap.to('.sheet--1', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.sheet--3', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  ST.batch('[data-anim]', { start: 'top 90%', once: true, onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.07, overwrite: true }); } });

  var num = $('[data-count]');
  if (num) { var o = { v: 0 }; gsap.to(o, { v: +num.getAttribute('data-count'), duration: 2, ease: 'power2.out', scrollTrigger: { trigger: num, start: 'top 85%', once: true }, onUpdate: function () { num.textContent = Math.round(o.v); } }); }

  var track = $('[data-marquee]');
  if (track) {
    var tw = gsap.to(track, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
    ST.create({ onUpdate: function (s) { var v = 1 + Math.min(Math.abs(s.getVelocity()) / 400, 5); tw.timeScale(s.direction < 0 ? -v : v); gsap.to(tw, { timeScale: s.direction < 0 ? -1 : 1, duration: 1, delay: 0.2, overwrite: true }); } });
  }
  window.addEventListener('load', function () { ST.refresh(); });
})();
