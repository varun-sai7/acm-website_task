/* ACM Student Chapter - shared behaviour. Needs js/config.js loaded first. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement, body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const D = reduce ? 1 : 350;                 // each half of the page transition (350 + 350 = 0.7 s)
  const store = (o) => ({ get: (k) => { try { return o.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { o.setItem(k, v); } catch (e) {} } });
  const ss = store(sessionStorage), ls = store(localStorage);
  const here = location.pathname.split('/').pop() || 'index.html';

  /* ---------- icons ---------- */
  const IC = {
    in: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.82-2 3.75-2 4 0 4.75 2.6 4.75 6V21h-4v-5c0-1.2 0-2.75-1.7-2.75s-1.9 1.3-1.9 2.65V21h-4z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3"/>',
    gh: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.52 1.02 1.52 1.02.89 1.52 2.34 1.08 2.9.83.09-.64.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>',
    fb: '<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z"/>'
  };
  // one cursor icon per page (stroke icons); the contact page uses the normal cursor
  const CUR = {
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>',
    book: '<path d="M3 5.5C5 4.5 8 4.5 12 6.5 16 4.5 19 4.5 21 5.5V19c-2-1-5-1-9 1-4-2-7-2-9-1z"/><path d="M12 6.5V20"/>'
  };
  // icons for the mobile bottom bar and the full menu
  const MI = {
    house: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
    code: CUR.code, calendar: CUR.calendar, trophy: CUR.trophy, users: CUR.users, cap: CUR.cap, book: CUR.book,
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 8 9 6 9-6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'
  };
  const PAGE_ICON = { 'index.html': 'house', 'sigs.html': 'code', 'events.html': 'calendar', 'achievements.html': 'trophy', 'core.html': 'users', 'alumni.html': 'cap', 'faculty.html': 'book', 'contact.html': 'mail' };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${MI[k]}</svg>`;
  const icon = (k, label, url) => `<a ${url ? `href="${url}" target="_blank" rel="noopener"` : 'href="#" data-todo title="Add this link in js/config.js"'} aria-label="${label}"><svg class="i" viewBox="0 0 24 24">${IC[k]}</svg></a>`;
  const soc = () => `<div class="soc">${icon('in', 'LinkedIn', ACM.linkedin)}${icon('ig', 'Instagram', ACM.instagram)}${icon('gh', 'GitHub', ACM.github)}${icon('fb', 'Facebook', ACM.facebook)}</div>`;
  const navLogo = ACM.lockup ? `<img class="lk" src="${ACM.lockup}" alt="ACM Student Chapter, Amrita Vishwa Vidyapeetham, Department of Computer Science">` : null;
  const logo = ACM.logo ? `<img class="lg" src="${ACM.logo}" alt="ACM Student Chapter">` : 'ACM';

  /* ---------- nav + footer (built from config.js) ---------- */
  body.insertAdjacentHTML('afterbegin',
    `<nav id="nav"><a class="logo" href="index.html">${navLogo || logo}</a>
       <div class="links">${ACM.pages.map(p => `<a href="${p[0]}" class="${p[0] === here ? 'on' : ''}">${p[1]}</a>`).join('')}</div>
       <a class="join" href="contact.html">Join</a>
       <button class="tg" id="tg" aria-label="Switch theme"></button><button class="mb" id="mb" aria-label="Menu">☰</button></nav>`);
  $('main').insertAdjacentHTML('afterend',
    `<footer class="ft"><div class="ft2p glass sp">
       <div class="ft2g">
         <div class="f1">
           <div class="lgbox">${ACM.mark ? `<img class="mk2" src="${ACM.mark}" alt="ACM Student Chapter">` : logo}${ACM.college ? `<span class="vr"></span><img class="cf" src="${ACM.college.logo}" alt="${ACM.college.alt}">` : ''}</div>
           <ul class="fi">
             <li>${svg('pin')}<span>${ACM.address}</span></li>
             <li>${svg('mail')}<a href="mailto:${ACM.email}">${ACM.email}</a></li>
             ${ACM.phone ? `<li>${svg('phone')}<a href="tel:${ACM.phone.replace(/\s/g, '')}">${ACM.phone}</a></li>` : ''}
           </ul>
         </div>
         <div class="f2"><h4>Explore</h4><ul>${ACM.pages.map(p => `<li><a href="${p[0]}" class="${p[0] === here ? 'on' : ''}">${p[1]}</a></li>`).join('')}</ul></div>
         <div class="f3"><h4>Get involved</h4><ul>${(ACM.resources || []).map(r => `<li><a href="${r[2]}" target="_blank" rel="noopener"><b>${r[0]}</b><small>${r[1]}</small></a></li>`).join('')}</ul></div>
         <div class="f4"><h4>Connect</h4>${soc()}<a class="btn" href="contact.html">Contact us</a><p class="fq">${ACM.footerQuote}</p><p class="fn">Part of ACM, the world’s largest computing society.</p></div>
       </div>
       <div class="ftl"><span>© ACM Student Chapter, Amrita Vishwa Vidyapeetham, Amritapuri</span>
         <button class="up" id="up" aria-label="Back to top"><svg class="ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="none" stroke="var(--ln)" stroke-width="2"/><circle id="upr" cx="22" cy="22" r="20" fill="none" stroke="var(--ac)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="125.7" stroke-dashoffset="125.7" transform="rotate(-90 22 22)"/></svg><svg class="ar" viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></div>
     </div></footer>`);
  $$('[data-soc]').forEach(e => e.innerHTML = soc());
  const nx = $('[data-next]');                           // home banner text comes from config.js
  if (nx && ACM.next) { nx.href = ACM.next.href; $('[data-label]', nx).textContent = ACM.next.label; $('[data-text]', nx).textContent = ACM.next.text; $('[data-cta]', nx).textContent = ACM.next.cta; }
  $$('[data-email]').forEach(e => { e.textContent = ACM.email; e.href = 'mailto:' + ACM.email; });
  $$('[data-address]').forEach(e => e.textContent = ACM.address);
  /* ---------- mobile: bottom tab bar with captions + full-screen menu with every page ---------- */
  const TABS = [['index.html', 'Home', 'house'], ['sigs.html', 'SIGs', 'code'], ['events.html', 'Events', 'calendar'], ['achievements.html', 'Awards', 'trophy'], ['core.html', 'Team', 'users']];
  const TEAM = ['core.html', 'alumni.html', 'faculty.html'];
  const tabOn = (f) => f === here || (f === 'core.html' && TEAM.includes(here));
  const inTabs = TABS.some(t => tabOn(t[0]));
  body.insertAdjacentHTML('beforeend',
    `<div id="tabbar" role="navigation" aria-label="Pages">${TABS.map(t => `<a href="${t[0]}" class="${tabOn(t[0]) ? 'on' : ''}">${svg(t[2])}<span>${t[1]}</span></a>`).join('')}<button id="more" class="${inTabs ? '' : 'on'}" aria-label="Open menu">${svg('grid')}<span>More</span></button></div>
     <div id="sheet" aria-hidden="true"><div class="sh glass"><div class="shh"><b>Menu</b><button id="shx" aria-label="Close menu">${svg('close')}</button></div>
       <div class="shg">${ACM.pages.map(p => `<a href="${p[0]}" class="${p[0] === here ? 'on' : ''}">${svg(PAGE_ICON[p[0]] || 'house')}<span>${p[1]}</span></a>`).join('')}</div>
       <a class="btn p shj" href="contact.html">Join ACM</a></div></div>`);
  const sheet = $('#sheet');
  const setSheet = (open) => { sheet.classList.toggle('open', open); sheet.setAttribute('aria-hidden', !open); body.style.overflow = open ? 'hidden' : ''; };
  $('#mb').onclick = () => setSheet(true); $('#more').onclick = () => setSheet(true); $('#shx').onclick = () => setSheet(false);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) setSheet(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setSheet(false); });

  /* ---------- background grid: a faint grid that fades out, plus a brighter grid that lights up near the pointer ---------- */
  body.insertAdjacentHTML('afterbegin', '<div class="gridbg" aria-hidden="true"></div><div class="gridlit" aria-hidden="true"></div>');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) addEventListener('pointermove', (e) => { html.style.setProperty('--gx', e.clientX + 'px'); html.style.setProperty('--gy', e.clientY + 'px'); }, { passive: true });

  /* ---------- theme (light by default, remembered across pages) ---------- */
  const setTheme = (t) => { html.dataset.theme = t; $('#tg').textContent = t === 'dark' ? '☀' : '☾'; $('#tg').setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); ls.set('acm-theme', t); };
  setTheme(ls.get('acm-theme') === 'dark' ? 'dark' : 'light');
  $('#tg').onclick = () => setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');

  /* ---------- page transition (0.7 s) + intro (about 1.35 s, click to skip) ---------- */
  const ready = () => body.classList.add('go');
  const curtain = document.createElement('div'); curtain.id = 'curtain'; body.append(curtain);
  const slide = (a, b) => curtain.animate([{ transform: `translateY(${a}%)` }, { transform: `translateY(${b}%)` }], { duration: D, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished;
  if (ss.get('acm-nav')) {
    ss.set('acm-nav', ''); curtain.style.transform = 'translateY(0)'; html.classList.remove('cover'); slide(0, -100); setTimeout(ready, reduce ? 0 : 200);
  } else if (!ss.get('acm-seen')) {
    ss.set('acm-seen', '1');
    const intro = document.createElement('div'); intro.id = 'intro';
    intro.innerHTML = (ACM.mark ? `<img class="il" src="${ACM.mark}" alt="ACM Student Chapter">` : ACM.logo ? `<img class="lg il" src="${ACM.logo}" alt="ACM Student Chapter">` : '<b style="font-size:4rem">ACM</b>') + '<p>Amritapuri</p><div class="bar"><i></i></div>';
    body.append(intro); html.classList.remove('cover');
    let gone = false; const end = () => { if (gone) return; gone = true; ready(); intro.classList.add('hide'); setTimeout(() => intro.remove(), 300); };
    intro.onclick = end; setTimeout(end, reduce ? 100 : 1050);
  } else { html.classList.remove('cover'); ready(); }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const h = a.getAttribute('href');
    if (h === '#' && a.hasAttribute('data-todo')) { e.preventDefault(); return; }
    if (!/^[\w-]+\.html(#.*)?$/.test(h) || h.split('#')[0] === here) return;
    e.preventDefault(); ss.set('acm-nav', '1'); slide(100, 0).then(() => { location.href = h; });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) { curtain.getAnimations().forEach(x => x.cancel()); curtain.style.transform = 'translateY(100%)'; } });

  /* ---------- cursor: dot + lagging glass bubble with this page's icon (none on the contact page) ---------- */
  const cname = body.dataset.cursor;
  if (cname && cname !== 'none' && matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    body.insertAdjacentHTML('beforeend', `<div id="cur"><svg viewBox="0 0 24 24">${CUR[cname]}</svg>${ACM.badge && $('.hx') ? `<img src="${ACM.badge}" alt="">` : ''}</div>`);
    const cur = $('#cur');                                   // the normal arrow stays visible; only the glass icon trails it
    const FOLLOW = 0.07;                                     // 0.08 = slower, 0.30 = faster (same feel on any screen refresh rate)
    let x = -99, y = -99, rx = -99, ry = -99, last = performance.now();
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; });
    (function t(now) { const k = 1 - Math.pow(1 - FOLLOW, (now - last) / 16.67); last = now; rx += (x - rx) * k; ry += (y - ry) * k; cur.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(t); })(last);
    const hasBadge = !!(ACM.badge && $('.hx'));              // round badge only while the pointer is over the home hero
    document.addEventListener('mouseover', (e) => {
      const inHero = hasBadge && !!e.target.closest('.hx');
      cur.classList.toggle('badge', inHero);
      cur.classList.toggle('big', !!e.target.closest('a,button,summary,.pc,.sc'));
    });
    document.addEventListener('mouseleave', () => { cur.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { cur.style.opacity = 1; });
  }

  /* ---------- glass spotlight that follows the pointer ---------- */
  document.addEventListener('pointermove', (e) => {
    const t = e.target.closest('.sp'); if (!t) return;
    const r = t.getBoundingClientRect(); t.style.setProperty('--sx', (e.clientX - r.left) + 'px'); t.style.setProperty('--sy', (e.clientY - r.top) + 'px');
  });

  /* ---------- events page: card stack + side line (short scroll distance) ---------- */
  const deck = $('.deck');
  if (deck) {
    const cards = $$('.card', deck), n = cards.length, PER = 42;
    deck.style.height = (n * PER + 58) + 'vh';
    const rail = document.createElement('div'); rail.className = 'rail';
    rail.innerHTML = '<i></i>' + cards.map((_, k) => `<a class="dt" style="top:${k / (n - 1) * 100}%" data-k="${k}" aria-label="Card ${k + 1}"></a>`).join('');
    body.append(rail);
    const fill = $('i', rail), dots = $$('.dt', rail);
    const upd = () => {
      const r = deck.getBoundingClientRect(), h = deck.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / h)), i = Math.min(n - 1, Math.floor(p * n));
      cards.forEach((c, k) => { c.classList.toggle('on', k === i); c.classList.toggle('past', k < i); });
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
      fill.style.height = (i / (n - 1) * 100) + '%';
      rail.classList.toggle('show', r.top < innerHeight * .3 && r.bottom > innerHeight * .75);
    };
    let tick = false;
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { upd(); tick = false; }); } }, { passive: true });
    addEventListener('resize', upd);
    rail.addEventListener('click', (e) => {
      const d = e.target.closest('.dt'); if (!d) return;
      const h = deck.offsetHeight - innerHeight, top = deck.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + (+d.dataset.k + .5) / n * h, behavior: reduce ? 'auto' : 'smooth' });
    });
    upd();
  }

  /* ---------- tabs (alumni cohorts) ---------- */
  $$('.tabs').forEach((t) => t.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', t).forEach((x) => x.classList.toggle('on', x === b));
    $$('.pane', t.parentElement).forEach((p) => p.classList.toggle('on', p.id === b.dataset.t));
  }));

  /* ---------- contact form: opens Gmail compose with "To" prefilled ---------- */
  const form = $('#f');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form), msg = `Name: ${f.get('n')}\nDetails: ${f.get('d')}\n\nProblem:\n${f.get('m')}`;
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(ACM.email)}&su=${encodeURIComponent('ACM Student Chapter: message from ' + f.get('n'))}&body=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  /* ---------- home page extras ---------- */
  const hx = $('.hx');                                   // side cards drift gently with the cursor
  if (hx && matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) document.addEventListener('mousemove', (e) => {
    hx.style.setProperty('--mx', ((e.clientX / innerWidth - .5) * 2).toFixed(3));
    hx.style.setProperty('--my', ((e.clientY / innerHeight - .5) * 2).toFixed(3));
  });
  $$('[data-n]').forEach((el) => {                         // count-up numbers
    const n = +el.dataset.n, sfx = el.dataset.s || '';
    if (reduce) { el.textContent = n + sfx; return; }
    el.textContent = '0' + sfx;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      (function f(t) { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + sfx; if (p < 1) requestAnimationFrame(f); })(t0);
    }, { threshold: .6 });
    io.observe(el);
  });
  $$('.strip').forEach((s) => {                            // drag-to-scroll highlights
    let down = false, moved = false, x0 = 0, l0 = 0;
    s.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; l0 = s.scrollLeft; s.style.scrollSnapType = 'none'; });
    addEventListener('pointermove', (e) => { if (!down) return; const d = e.clientX - x0; if (Math.abs(d) > 4) moved = true; s.scrollLeft = l0 - d; });
    addEventListener('pointerup', () => { if (down) { down = false; s.style.scrollSnapType = ''; } });
    s.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });
  /* ---------- footer: dock magnifies near the pointer; back-to-top ring shows scroll progress ---------- */
  const dock = $('.dock');
  if (dock && matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    const items = [...dock.children];
    dock.addEventListener('mousemove', (e) => items.forEach((a) => { const r = a.getBoundingClientRect(); a.style.setProperty('--s', Math.max(1, 1.65 - Math.abs(e.clientX - (r.left + r.width / 2)) / 105).toFixed(2)); }));
    dock.addEventListener('mouseleave', () => items.forEach((a) => a.style.setProperty('--s', 1)));
  }
  const upr = $('#upr');
  if (upr) {
    const setUp = () => { const m = document.documentElement.scrollHeight - innerHeight; upr.style.strokeDashoffset = 125.7 * (1 - (m > 0 ? Math.min(1, scrollY / m) : 0)); };
    addEventListener('scroll', setUp, { passive: true }); setUp();
    $('#up').onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
})();
