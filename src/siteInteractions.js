/* Xporategrowth recreation: original local interactions, no analytics or dependencies. */
export function initSiteInteractions() {
  'use strict';
  const controller = new AbortController();
  const signal = controller.signal;
  const listen = (target, type, fn, opts = {}) => target.addEventListener(type, fn, {...opts, signal});
  const observers = [];
  const observe = (fn, opts) => { const o = new IntersectionObserver(fn, opts); observers.push(o); return o; }; 
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-aspect-ratio: 1/1)');
  const header = $('.topbar');
  const menu = $('#menu');
  const menuBtn = $('.tb-menu');
  const vp = $('.mm-vp');
  const scrim = $('.mm-scrim');
  const hero = $('#film');
  const story = $('.story');
  const dialog = $('#audit-dialog');
  const buttons = $$('.pz');
  const held = new WeakSet();
  const visibleVideos = new WeakSet();
  let framePending = false, activePanel = null, returnFocus = null;
  const play = v => {
    if (reduce.matches || held.has(v) || document.hidden) return;
    v.muted = true;
    const promise = v.play();
    if (promise) promise.catch(() => {});
  };
  const updateVideoButton = (v, paused) => {
    const b = buttons.find(b => b.dataset.for === v.id);
    if (b) {
      b.setAttribute('aria-pressed', String(paused));
      b.setAttribute('aria-label', paused ? 'Play the film' : 'Pause the film');
    }
  };
  const loadHero = () => {
    const url = mobile.matches ? hero.dataset.mobile : hero.dataset.desktop;
    if (hero.getAttribute('src') !== url) {
      hero.src = url;
      hero.load();
    }
    if (visibleVideos.has(hero)) play(hero);
  };
  const filmSize = v => {
    const width = v.clientWidth * Math.min(devicePixelRatio || 1, 2);
    return (width <= 500 && v.dataset.filmXs) || (width <= 800 && v.dataset.filmS) || v.dataset.film;
  };
  function loadFilm(v) {
    if (!v.getAttribute('src') && v.dataset.film) {
      v.src = filmSize(v);
      v.load();
    }
  }
  // Keep local poster visible if remote video is unavailable.
  $$('video').forEach(v => {
    v.muted = true;
    listen(v, 'playing', () => { v.classList.remove('unavailable'); v.style.visibility = ''; updateVideoButton(v, false); });
    listen(v, 'error', () => {
      v.classList.add('unavailable');
      // Try the full-resolution original if a responsive source fails.
      if (v.dataset.film && v.src !== v.dataset.film && !v.dataset.retried) {
        v.dataset.retried = '1'; v.src = v.dataset.film; if (visibleVideos.has(v)) play(v); return;
      }
      if (v.hasAttribute('src')) { v.removeAttribute('src'); v.load(); }
      if (v === hero) v.style.visibility = 'hidden';
      updateVideoButton(v, true);
    });
    listen(v, 'pause', () => updateVideoButton(v, true));
  });
  const videoObserver = observe(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      visibleVideos.add(v);
      if (v === hero) { if (!v.classList.contains('unavailable')) loadHero(); }
      else if (!v.classList.contains('unavailable')) loadFilm(v);
      if (v.getAttribute('src')) play(v);
    } else { visibleVideos.delete(v); v.pause(); }
  }), {threshold: .18});
  [hero, ...$$('.film video')].forEach(v => videoObserver.observe(v));
  listen(mobile, 'change', () => { hero.classList.remove('unavailable'); hero.style.visibility = ''; loadHero(); });
  buttons.forEach(b => {
    b.setAttribute('aria-pressed', 'false');
    listen(b, 'click', () => {
      const v = document.getElementById(b.dataset.for);
      if (!v) return;
      if (v.paused || held.has(v)) {
        held.delete(v); v.classList.remove('unavailable'); v.style.visibility = '';
        if (v === hero) loadHero(); else loadFilm(v);
        v.muted = true; v.play().catch(() => updateVideoButton(v, true));
      } else { held.add(v); v.pause(); }
    });
  });
  listen(document, 'visibilitychange', () => {
    [hero, ...$$('.film video')].forEach(v => document.hidden ? v.pause() : visibleVideos.has(v) && v.getAttribute('src') && play(v));
  });
  $$('.case .im video').forEach(v => {
    const parent = v.closest('.im');
    const start = () => { if (reduce.matches || v.classList.contains('unavailable')) return; loadFilm(v); v.play().then(() => parent.classList.add('playing')).catch(() => {}); };
    const stop = () => { v.pause(); parent.classList.remove('playing'); };
    listen(parent, 'mouseenter', start); listen(parent, 'mouseleave', stop);
    listen(parent, 'focusin', start); listen(parent, 'focusout', stop);
  });
  // Image fallbacks are local crops or readable labels, not invisible broken assets.
  $$('img').forEach(img => {
    function fallback() {
      if (img.dataset.usedFallback) return;
      img.dataset.usedFallback = '1';
      img.removeAttribute('srcset'); img.removeAttribute('sizes');
      if (img.parentElement.tagName === 'PICTURE') $$('source',img.parentElement).forEach(el => el.remove());
      if (img.dataset.fallback) img.src = img.dataset.fallback;
      else if (img.dataset.logo) {
        const label = document.createElement('span'); label.className = 'logo-text'; label.textContent = img.dataset.logo;
        img.replaceWith(label);
      }
    }
    listen(img, 'error', fallback);
    if (img.complete && !img.naturalWidth) fallback();
  });
  // Desktop mega menus and mobile accordion navigation.
  const desktop = matchMedia('(min-width: 951px)');
  const hoverable = matchMedia('(hover: hover) and (pointer: fine)');
  let closeTimer, openTimer, currentTrigger = null, openedByHover = false;
  function cancelMenuTimers() { clearTimeout(closeTimer); clearTimeout(openTimer); }
  function closeMega(restoreFocus = false) {
    cancelMenuTimers();
    if (!activePanel) return;
    const trigger = currentTrigger;
    $$('.mm-pn').forEach(p => p.hidden = true);
    $$('.mm-t').forEach(b => b.setAttribute('aria-expanded', 'false'));
    vp.hidden = true; vp.dataset.state = 'closed'; scrim.hidden = true; activePanel = null;
    currentTrigger = null; openedByHover = false;
    header.classList.remove('open'); schedule();
    if (restoreFocus && trigger) trigger.focus();
  }
  function openMega(b, byHover = false) {
    if (!desktop.matches) return;
    cancelMenuTimers();
    const id = b.getAttribute('aria-controls');
    if (activePanel === id) {
      if (!byHover && !openedByHover) closeMega();
      else if (!byHover) openedByHover = false;
      return;
    }
    $$('.mm-pn').forEach(p => p.hidden = p.id !== id);
    $$('.mm-t').forEach(t => t.setAttribute('aria-expanded', String(t === b)));
    activePanel = id; currentTrigger = b; openedByHover = byHover;
    vp.hidden = false; scrim.hidden = false; vp.dataset.state = 'open';
    header.classList.add('open'); vp.scrollTop = 0;
  }
  $$('.mm-t').forEach(b => {
    listen(b, 'click', () => openMega(b));
    listen(b, 'pointerenter', () => {
      if (!hoverable.matches || !desktop.matches) return;
      cancelMenuTimers(); openTimer = setTimeout(() => openMega(b, true), activePanel ? 60 : 120);
    });
    listen(b, 'pointerleave', () => clearTimeout(openTimer));
    listen(b, 'keydown', e => {
      if (e.key === 'ArrowDown') {
        e.preventDefault(); if (activePanel !== b.getAttribute('aria-controls')) openMega(b);
        document.getElementById(b.getAttribute('aria-controls')).querySelector('a')?.focus();
      }
    });
  });
  $$('.mm-list .mm-l').forEach(a => listen(a, 'pointerenter', () => { if (hoverable.matches) closeMega(); }));
  listen(header, 'pointerenter', () => clearTimeout(closeTimer));
  listen(header, 'pointerleave', () => {
    if (hoverable.matches && activePanel && openedByHover) closeTimer = setTimeout(() => closeMega(), 220);
  });
  listen(scrim, 'click', () => closeMega());
  listen(document, 'focusin', e => { if (activePanel && !header.contains(e.target)) closeMega(); });
  function toggleMenu(force) {
    const open = typeof force === 'boolean' ? force : menu.hidden;
    closeMega(); menu.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu'; document.body.classList.toggle('menu-open', open); header.classList.toggle('open', open);
    schedule();
  }
  listen(menuBtn, 'click', () => toggleMenu());
  $$('.mn-t').forEach(b => listen(b, 'click', () => {
    const target = document.getElementById(b.getAttribute('aria-controls'));
    const open = target.hidden;
    b.setAttribute('aria-expanded', String(open)); target.hidden = !open; b.closest('.mn-s').dataset.state = open ? 'open' : 'closed';
  }));
  $$('.topbar a, #menu a').forEach(a => listen(a, 'click', () => { closeMega(); if (!menu.hidden) toggleMenu(false); }));
  listen(document, 'keydown', e => { if (e.key === 'Escape') { closeMega(true); if (!menu.hidden) { toggleMenu(false); menuBtn.focus(); } } });
  listen(matchMedia('(min-width: 951px)'), 'change', e => { if (e.matches) toggleMenu(false); else closeMega(); });
  // Scroll-driven journey and adaptive navigation background.
  const sections = $$('.hero,.sec');
  function update() {
    framePending = false;
    if (!menu.hidden || activePanel) return;
    const active = sections.find(s => { const b = s.getBoundingClientRect(); return b.top <= header.offsetHeight / 2 && b.bottom > header.offsetHeight / 2; });
    if (!active) return;
    const isHero = active.classList.contains('hero');
    const isDark = active.classList.contains('t-ink');
    const isOrange = active.classList.contains('t-orange');
    header.classList.toggle('dark', !isHero && !isDark);
    header.style.setProperty('--bar-bg', isHero ? 'transparent' : isDark ? 'var(--ink)' : isOrange ? 'var(--olive-soft)' : active === story ? 'var(--journey-header, var(--paper))' : 'var(--paper)');
  }
  function schedule() { if (!framePending) { framePending = true; requestAnimationFrame(update); } }
  listen(window, 'scroll', schedule, {passive:true}); listen(window, 'resize',schedule); schedule();
  // Reveal individual content blocks once; never hide content without JS.
  if (!reduce.matches) {
    const obs = observe(entries => entries.forEach(e => { if (e.isIntersecting) {e.target.classList.add('visible');obs.unobserve(e.target);} }), {rootMargin:'0px 0px 45px 0px',threshold:.06});
    $$('.statement .sh,.offer .sh,.do .sh,.case,.more,.test .board,.fixit,.steps,.faq .sh,.closer').forEach(el => { el.classList.add('reveal'); obs.observe(el); });
  }
  $$('.qs details').forEach(d => listen(d, 'toggle', () => { if (d.open) $$('.qs details').filter(x => x !== d && x.open).forEach(x => x.open=false); }));
  // The buyer test is a front-end demonstration, not the original service.
  $$('[data-audit]').forEach(a => listen(a, 'click', e => { e.preventDefault(); returnFocus = a; if (dialog.showModal) dialog.showModal(); else location.hash='buyer-test'; }));
  listen($('.dialog-close',dialog), 'click', () => dialog.close());
  listen(dialog, 'click', e => {if (e.target === dialog) dialog.close();});
  listen(dialog, 'close', () => returnFocus && returnFocus.focus());
  listen($('#audit-form'), 'submit', e => { e.preventDefault(); $('.form-note',dialog).textContent = 'Preview complete. Nothing was sent or stored. Connect your own backend to accept real enquiries.'; });
  return () => { controller.abort(); observers.forEach(o => o.disconnect()); cancelMenuTimers(); document.body.classList.remove('menu-open'); };
}
