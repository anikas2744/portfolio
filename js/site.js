(function () {
  'use strict';
  var P = window.PROJECTS, $ = function (s, r) { return (r || document).querySelector(s); };
  function nm(t) { return t.replace('Round1', 'Round<span class="one">1</span>'); } /* the serif 1 reads as an l */
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });

  /* ---------- work grid ---------- */
  var seen = {};
  $('#grid').innerHTML = P.map(function (p) {
    var anchor = seen[p.g] ? '' : ' id="' + p.g + '"'; seen[p.g] = 1;
    return '<article class="item ' + p.size + '"' + anchor + '><div class="shot"><img loading="lazy" decoding="async" width="1200" height="900" src="images/tiles/' + p.tile + '.webp" srcset="images/tiles/' + p.tile + '-s.webp 600w, images/tiles/' + p.tile + '.webp 1200w" sizes="(max-width:760px) 92vw, ' + (p.size === 'xl' ? '62vw' : p.size === 'm' ? '46vw' : '31vw') + '" alt=""></div>' +
      '<div><h3><button type="button" data-open="' + p.id + '">' + nm(p.title) + '</button></h3><p class="kind">' + p.kind + '</p><p class="links">' +
      (p.link ? '<a href="' + p.link[1] + '" target="_blank" rel="noopener" aria-label="View the ' + p.title + ' demo">' + p.link[0] + '</a>' : '') + '<a href="#/' + p.id + '" aria-label="My reasoning for ' + p.title + '">My reasoning</a></p></div></article>';
  }).join('');

  /* ---------- case studies ---------- */
  var box = $('#case'), body = $('#caseBody'), nextBtn = $('#caseNext'), back = null, pushed = false;
  function fig(im) {
    return '<figure>' + (im.svg ? '<div class="svg">' + im.svg + '</div>' : '<img loading="lazy" decoding="async" src="' + im.src + '" alt="' + (im.placeholder || '') + '">') +
      (im.caption ? '<figcaption>' + im.caption + '</figcaption>' : '') + '</figure>';
  }
  function slide(s) {
    var src = s.image || (s.img && /\./.test(s.img) ? s.img : '');
    return '<section class="slide"><p class="part">' + s.label.replace(/^(Slide )?\d+ · /, '') + '</p><h3>' + s.heading + '</h3>' +
      (s.quote ? '<blockquote>' + s.quote + '</blockquote>' : '') +
      (s.body ? '<div class="slide-body">' + s.body + '</div>' : '') +
      (s.table ? '<div class="tbl"><table><thead><tr>' + s.table.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
        s.table.rows.map(function (r) { return '<tr' + (r.chosen ? ' class="chosen"' : '') + '>' + r.cells.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' : '') +
      (s.bullets ? '<ul>' + s.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' : '') +
      (s.images ? s.images.map(fig).join('') : src ? fig({ src: src, placeholder: s.heading }) : '') + '</section>';
  }
  function show(id) {
    var p = byId[id], m = p.detail, n = P[(P.indexOf(p) + 1) % P.length];
    body.innerHTML = '<h2 id="caseTitle" tabindex="-1">' + nm(m.title) + '</h2><p class="eyebrow">' + m.eyebrow + '</p>' +
      (p.link ? '<a class="btn open" href="' + p.link[1] + '" target="_blank" rel="noopener">' + p.link[0] + '</a>' : '') +
      '<div class="cover"><img src="images/tiles/' + p.tile + '.webp" alt=""></div>' +
      '<p class="lede">' + p.headline + '</p><p class="sub">' + p.sub + '</p>' +
      (m.what ? '<div class="brief"><div><h4>What it is</h4><p>' + m.what + '</p></div><div><h4>The problem</h4><p>' + m.problem + '</p></div></div>' : '') +
      (m.tldr ? '<div class="tldr"><h4>In short</h4><p>' + m.tldr + '</p></div>' : '') +
      (m.stats && m.stats.length ? '<div class="stats">' + m.stats.map(function (s) { return '<div><b>' + s.num + '</b><span>' + s.label + '</span></div>'; }).join('') + '</div>' : '') +
      (m.meta ? '<dl class="meta">' + m.meta.map(function (r) { return '<div><dt>' + r.label + '</dt><dd>' + r.value + '</dd></div>'; }).join('') + '</dl>' : '') +
      m.slides.map(slide).join('');
    nextBtn.textContent = 'Next: ' + n.title; nextBtn.dataset.id = n.id;
    box.hidden = false; box.scrollTop = 0; document.body.classList.add('locked');
    document.title = m.title + ' · Anika Sinha';
    $('#caseTitle').focus({ preventScroll: true });
    if (!calm) { var cw = watcher(box); each('.slide', body, function (s) { s.classList.add('rv'); cw.observe(s); }); }
  }
  function hide() {
    if (box.hidden) return;
    box.hidden = true; body.innerHTML = ''; document.body.classList.remove('locked');
    document.title = 'Anika Sinha · Healthcare Product Designer';
    if (back) { back.focus({ preventScroll: true }); back = null; }
  }
  function route() {
    var m = /^#\/([\w-]+)$/.exec(location.hash);
    if (m && byId[m[1]]) show(m[1]); else hide();
  }
  function open(id, from) { if (from) back = from; pushed = true; location.hash = '#/' + id; }
  function close() {
    if (pushed) { pushed = false; history.back(); }
    else { history.replaceState(null, '', location.pathname + location.search); hide(); }
  }
  addEventListener('hashchange', route);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (b) return open(b.dataset.open, b);
    var a = e.target.closest('a[href^="#/"]'); if (a) { back = a; pushed = true; }
  });
  $('#caseClose').onclick = close;
  nextBtn.onclick = function () { history.replaceState(null, '', '#/' + nextBtn.dataset.id); show(nextBtn.dataset.id); };
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      var f = box.querySelectorAll('button,a[href]'), a = f[0], z = f[f.length - 1], at = document.activeElement;
      if (e.shiftKey && (at === a || at.id === 'caseTitle')) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && at === z) { e.preventDefault(); a.focus(); }
    }
  });

  /* ---------- process: switch between the three areas ---------- */
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { $('#steps').classList.add('seen'); o.disconnect(); } }, { threshold: .25 }).observe($('#steps'));
  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll('.tabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $('#steps').dataset.show = b.dataset.c;
    };
  });

  /* ---------- gentle motion on the rest of the page ---------- */
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function each(sel, root, f) { Array.prototype.forEach.call((root || document).querySelectorAll(sel), f); }
  function countUp(dt) {
    var full = dt.textContent, n = +full.replace(/\D/g, ''), tail = full.replace(/[\d,]/g, ''), t0 = 0;
    dt.style.minWidth = dt.offsetWidth + 'px';
    requestAnimationFrame(function step(now) {
      t0 = t0 || now; var t = Math.min(1, (now - t0) / 1100), v = Math.round(n * (1 - Math.pow(1 - t, 3)));
      dt.textContent = t < 1 ? v.toLocaleString('en-US') + tail : full;
      if (t < 1) requestAnimationFrame(step);
    });
  }
  function watcher(root) {
    return new IntersectionObserver(function (es, o) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        o.unobserve(e.target); e.target.classList.add('in');
        var dt = e.target.parentNode.classList.contains('facts') && e.target.querySelector('dt'); if (dt) countUp(dt);
      });
    }, { root: root || null, rootMargin: '0px 0px -8% 0px', threshold: .08 });
  }
  if (!calm) {
    var w = watcher();
    each('.process-top h2, .tabs, .step, .work > h2, .item > div:last-child, .about > h2, .about-body p, .facts > div, .contact h2, .contact p', 0, function (el) {
      var kin = el.classList.contains('step') || el.parentNode.classList.contains('facts') ? [].indexOf.call(el.parentNode.querySelectorAll(':scope > div'), el) : 0;
      el.classList.add('rv'); el.style.setProperty('--d', kin * .08 + 's'); w.observe(el);
    });
    each('.item .shot', 0, function (el) { el.classList.add('wipe'); w.observe(el); });
  }
  /* the menu marks the section on screen */
  var links = {}; each('.nav nav a[href^="#"]', 0, function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) { var a = links[e.target.id]; if (a) { if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); } });
  }, { rootMargin: '-45% 0px -54% 0px' });
  each('#process, #work, #about', 0, function (s) { spy.observe(s); });

  /* ---------- opening ribbon ----------
     16 flat cards, moved only with transform and opacity.
     They sweep in, orbit the headline, then sort into three piles on scroll. */
  var CARDS = [['ily1', 'ilytica'], ['ppg2', 'ppg'], ['ky1', 'kyron'], ['hip1', 'hip'], ['fit1', 'fitted'], ['ily2', 'ilytica'], ['heels', 'happyheels'],
    ['r1', 'round1'], ['ppg', 'ppg'], ['ily3', 'ilytica'], ['cam', 'digicam'], ['ky2', 'kyron'], ['safe', 'saferide'], ['hip2', 'hip'], ['fit2', 'fitted'], ['usa', 'usa-fencing']];
  var GROUPS = ['clinical', 'engineering', 'startups'];
  var pin = $('.pin'), stage = $('#stage'), ribbon = $('#ribbon'), lines = document.querySelectorAll('.ln'), intro = $('#intro'), sort = $('#sort'), piles = document.querySelectorAll('.pile');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, N = CARDS.length, TAU = Math.PI * 2;
  var count = [0, 0, 0];
  var cards = CARDS.map(function (c) {
    var el = document.createElement('div'), g = GROUPS.indexOf(byId[c[1]].g);
    el.className = 'card'; el.innerHTML = '<img alt="" width="600" height="450" src="images/tiles/' + c[0] + '-s.webp">';
    el.onclick = function () { open(c[1]); };
    ribbon.appendChild(el);
    return { el: el, g: g, k: count[g]++, img: el.firstChild };
  });
  var W, H, cw, R, phone, pitch, cy;
  function size() {
    W = pin.clientWidth; H = pin.clientHeight; phone = W <= 760; cy = H * (phone ? .43 : .445);
    cw = phone ? Math.min(W * .3, H * .155) : H > W * 1.1 ? W * .2 : Math.min(W * .15, H * .27, 250);
    R = cw * N * 1.07 / TAU; pitch = phone || H > W * 1.1 ? .64 : .53;
    ribbon.style.setProperty('--cw', cw.toFixed(1) + 'px');
    piles.forEach(function (p, g) {
      var d = deck(g);
      p.style.left = phone ? '' : (W / 2 + d.x) + 'px';
      p.style.top = phone ? (cy + d.y - 44) + 'px' : (cy + d.y + cw * .95) + 'px';
    });
  }
  function deck(g) {
    return phone ? { x: W * .19, y: H * [.295, .515, .735][g] - cy + H * .03 } : { x: W * [-.31, 0, .31][g], y: H * .56 - cy };
  }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function span(p, a, b) { return clamp((p - a) / (b - a)); }
  function inOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function out(t) { return 1 - Math.pow(1 - t, 4); }
  var DEG = 180 / Math.PI;

  function draw(p, idle, t, mx, my) {
    var spin = idle + inOut(span(p, 0, .4)) * 2.1 - .5, ph = pitch + my * .05, roll = (phone ? -.16 : -.075) + mx * .03;
    var sp = Math.sin(ph), cp = Math.cos(ph), sr = Math.sin(roll), cr = Math.cos(roll);
    for (var i = 0; i < N; i++) {
      var c = cards[i], a = still ? 1 : out(clamp((t - i * .05) / 1.7)), b = 1 - a;
      var th = -i * TAU / N + spin - b * 2.6, s = Math.sin(th), q = Math.cos(th);
      var x = R * s, z = R * q, y = z * sp; z = z * cp - R * .5;
      var X = x * cr - y * sr - b * W * .3, Y = x * sr + y * cr + b * H * .5, Z = z + b * 120;
      var ry = Math.atan2(s, q); if (q < 0) ry += ry > 0 ? -Math.PI : Math.PI;
      var rx = -ph * .25, rz = roll, o = a * (.5 + .5 * clamp((q + 1) / 1.1));
      var m = inOut(span(p, .36 + c.k * .022 + c.g * .02, .6 + c.k * .022 + c.g * .02));
      if (m > 0) {
        var d = deck(c.g), n = count[c.g], j = c.k - (n - 1) / 2, st = phone || H > W * 1.1 ? .62 : 1, n1 = 1 - m, lift = Math.sin(m * Math.PI);
        X = X * n1 + (d.x + j * cw * .17 * st) * m; Y = Y * n1 + (d.y - j * cw * .1 * st) * m - lift * H * .05;
        Z = Z * n1 + (-c.k * 26 + 130) * m + lift * 140;
        ry = ry * n1 + (-.62) * m; rx = rx * n1 + .12 * m; rz = rz * n1 + .04 * m; o = o * n1 + m;
      }
      var st2 = c.el.style;
      st2.transform = 'translate3d(' + X.toFixed(1) + 'px,' + Y.toFixed(1) + 'px,' + Z.toFixed(1) + 'px) rotateZ(' + (rz * DEG).toFixed(2) + 'deg) rotateX(' + (rx * DEG).toFixed(2) + 'deg) rotateY(' + (ry * DEG).toFixed(2) + 'deg)';
      st2.opacity = o.toFixed(2);
      var vis = a > .01 ? 'visible' : 'hidden'; if (c.vis !== vis) st2.visibility = c.vis = vis;
    }
    var h = span(p, .04, .4), e = h * h * W * .42, f = 1 - span(p, .22, .4);
    for (i = 0; i < 3; i++) { lines[i].style.transform = 'translate3d(' + (i % 2 ? -e : e).toFixed(1) + 'px,0,0)'; lines[i].style.opacity = f.toFixed(2); }
    intro.style.opacity = (1 - span(p, .01, .12)).toFixed(2); intro.style.visibility = p > .12 ? 'hidden' : 'visible';
    var k = span(p, .58, .74); sort.style.opacity = k.toFixed(2); sort.style.visibility = k > 0 ? 'visible' : 'hidden';
  }

  var p = 0, idle = 0, t = 0, last = 0, on = true, run = 0, mx = 0, my = 0, tx = 0, ty = 0, drawn = -1, dirty = true;
  function goal() { var r = stage.offsetHeight - H; return r > 0 ? clamp((scrollY - stage.offsetTop) / r) : 0; }
  function tick(now) {
    run = 0; if (!on || document.hidden || !box.hidden) return;
    var dt = Math.min(.05, (now - last) / 1000 || .016); last = now; t += dt;
    p += (goal() - p) * (1 - Math.exp(-dt * 10));
    if (p < .34) { idle += dt * .075; mx += (tx - mx) * .05; my += (ty - my) * .05; }
    if (p < .34 || t < 3 || dirty || Math.abs(p - drawn) > 1e-4) { draw(p, idle, t, mx, my); drawn = p; dirty = false; }
    run = requestAnimationFrame(tick);
  }
  function go() { if (!run && !still) { last = performance.now(); run = requestAnimationFrame(tick); } }

  size();
  var lw = innerWidth;
  addEventListener('resize', function () {
    /* phones resize when the address bar hides; only react to real changes */
    if (innerWidth === lw && phone) return; lw = innerWidth; size(); dirty = true; if (still) draw(0, 0, 9, 0, 0);
  });
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) pin.addEventListener('pointermove', function (e) { tx = e.clientX / W * 2 - 1; ty = e.clientY / H * 2 - 1; });
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; if (on && pin.classList.contains('ready')) go(); }).observe(stage);
  document.addEventListener('visibilitychange', go);
  addEventListener('hashchange', function () { if (pin.classList.contains('ready')) setTimeout(go, 0); });

  var loaded = cards.map(function (c) { return c.img.decode ? c.img.decode().catch(function () {}) : 0; });
  if (document.fonts) loaded.push(document.fonts.ready);
  Promise.race([Promise.all(loaded), new Promise(function (r) { setTimeout(r, 1800); })]).then(function () {
    pin.classList.add('ready'); p = goal(); if (p > .3) t = 9;
    if (still) draw(0, 0, 9, 0, 0); else go();
  });
  route();
})();
