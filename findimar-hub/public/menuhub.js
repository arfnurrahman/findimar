/* menuhub.js — fitur Kelola Menu Hub (khusus Super Admin). Versi file JS dari menuhub.html */
(function () {
  'use strict';

  // ---------- Daftar bagian yang bisa diedit (dicari otomatis di halaman) ----------
  function q(sel, i) { var a = document.querySelectorAll(sel); return a[i || 0] || null; }
  function heroBox() { return q('#page-hub-home > div'); }

  var PAGES = [
    { id: 'page-hub-home', name: 'Halaman Muka', fields: [
      { k: 'home-badge', label: 'Label kecil di atas judul', get: function () { var h = heroBox(); return h && h.querySelector('span'); } },
      { k: 'home-title', label: 'Judul besar', get: function () { return q('#page-hub-home h1'); } },
      { k: 'home-sub', label: 'Kalimat di bawah judul', area: true, get: function () { var h = heroBox(); return h && h.querySelector('p'); } },
      { k: 'home-btn1', label: 'Teks tombol kuning', get: function () { var h = heroBox(); return h && h.querySelectorAll('button')[0]; } },
      { k: 'home-btn2', label: 'Teks tombol kedua', get: function () { var h = heroBox(); return h && h.querySelectorAll('button')[1]; } },
      { k: 'home-about', label: 'Paragraf 1 (Tentang Findimar)', area: true, get: function () { return document.getElementById('hub-about-text'); } },
      { k: 'home-focus', label: 'Paragraf 2 (Fokus Findimar)', area: true, get: function () { return document.getElementById('hub-focus-text'); } },
      { k: 'home-mitra-title', label: 'Judul bagian Mitra', get: function () { return q('#page-hub-home h2:not(.fdm-own)', 0); } },
      { k: 'home-tim-title', label: 'Judul bagian Tim', get: function () { return q('#page-hub-home h2:not(.fdm-own)', 1); } }
    ]},
    { id: 'page-materi', name: 'Materi', fields: [
      { k: 'materi-title', label: 'Judul halaman', get: function () { return q('#page-materi h1'); } },
      { k: 'materi-intro', label: 'Kalimat pengantar', area: true, get: function () { return q('#page-materi .card p'); } },
      { k: 'materi-mod1', label: 'Tombol modul 1', link: true, get: function () { return q('#page-materi .card a', 0); } },
      { k: 'materi-mod2', label: 'Tombol modul 2', link: true, get: function () { return q('#page-materi .card a', 1); } },
      { k: 'materi-mod3', label: 'Tombol modul 3', link: true, get: function () { return q('#page-materi .card a', 2); } }
    ]},
    { id: 'page-mitra-list', name: 'Mitra Kami', fields: [
      { k: 'mitra-title', label: 'Judul halaman', get: function () { return q('#page-mitra-list h1'); } },
      { k: 'mitra-desc', label: 'Keterangan', area: true, get: function () { return q('#page-mitra-list h1 + p'); } }
    ]},
    { id: 'page-kolaborasi', name: 'Ruang Kolaborasi', fields: [
      { k: 'kolab-title', label: 'Judul halaman', get: function () { return q('#page-kolaborasi h1'); } },
      { k: 'kolab-heading', label: 'Judul isi', get: function () { return q('#page-kolaborasi .card h2'); } },
      { k: 'kolab-intro', label: 'Paragraf pembuka', area: true, get: function () { return q('#page-kolaborasi .card > p'); } },
      { k: 'kolab-cta', label: 'Judul kotak ajakan', get: function () { return q('#page-kolaborasi .card div p', 0); } },
      { k: 'kolab-contact', label: 'Teks kontak (WA & email)', get: function () { return q('#page-kolaborasi .card div p', 1); } },
      { k: 'kolab-wa', label: 'Tombol WhatsApp', link: true, get: function () { return q('#page-kolaborasi a[href^="https://wa.me"]'); } },
      { k: 'kolab-mail', label: 'Tombol Email', link: true, get: function () { return q('#page-kolaborasi a[href^="mailto:"]'); } }
    ]},
    { id: 'page-track-order', name: 'Lacak Pesanan', fields: [
      { k: 'track-title', label: 'Judul halaman', get: function () { return q('#page-track-order h1'); } },
      { k: 'track-desc', label: 'Petunjuk', area: true, get: function () { return q('#page-track-order h1 + p'); } }
    ]},
    { id: 'page-ar', name: 'Augmented Reality', fields: [
      { k: 'ar-title', label: 'Judul halaman', get: function () { return q('#page-ar h1'); } }
    ]}
  ];

  // ---------- Tim Findimar (5 kartu di Halaman Muka) ----------
  function teamCards() {
    var h = q('#page-hub-home h2:not(.fdm-own)', 1);
    var g = h && h.nextElementSibling;
    var out = [];
    if (g) for (var i = 0; i < g.children.length; i++) if (g.children[i].querySelector('p')) out.push(g.children[i]);
    return out;
  }
  function teamPart(n, part) {
    return function () {
      var c = teamCards()[n - 1];
      if (!c) return null;
      if (part === 'init') return c.children[0];
      return c.querySelectorAll('p')[part === 'name' ? 0 : 1] || null;
    };
  }
  var TEAM = { id: 'team', name: 'Tim Findimar (foto, nama, bidang)', nonav: true, fields: [] };
  for (var tn = 1; tn <= 12; tn++) {
    TEAM.fields.push({ k: 'team' + tn + '-name', label: 'Anggota ' + tn + ': Nama', get: teamPart(tn, 'name') });
    TEAM.fields.push({ k: 'team' + tn + '-role', label: 'Anggota ' + tn + ': Bidang', get: teamPart(tn, 'role') });
    TEAM.fields.push({ k: 'team' + tn + '-init', label: 'Anggota ' + tn + ': Inisial (tampil jika tanpa foto)', get: teamPart(tn, 'init'), photo: tn });
  }
  PAGES.push(TEAM);

  // ---------- Produk-Produk Unggulan (di antara Mitra dan Tim) ----------
  function buildProductSection() {
    if (document.getElementById('fdm-prod-sec')) return;
    var mp = document.getElementById('home-mitra-preview');
    var mitraBlock = mp && mp.parentNode;
    if (!mitraBlock || !mitraBlock.parentNode) return;
    var sec = document.createElement('div');
    sec.id = 'fdm-prod-sec';
    sec.style.display = 'none';
    sec.innerHTML =
      '<div class="flex flex-wrap items-end justify-between gap-3 mb-6">' +
        '<div><h2 id="fdm-prod-title" class="fdm-own font-oswald text-3xl font-bold text-forest dark:text-green-300 uppercase">Produk-Produk Unggulan</h2>' +
        '<p id="fdm-prod-sub" class="text-sm text-gray-600 dark:text-gray-300">Produk UMKM pilihan dari desa-desa mitra Findimar.</p></div>' +
        '<div style="position:relative;min-width:240px;flex:0 1 320px">' +
          '<input id="fdm-prod-q" type="search" placeholder="Cari produk atau desa..." autocomplete="off" ' +
          'style="width:100%;box-sizing:border-box;padding:10px 14px 10px 38px;border-radius:9999px" class="border border-green-200 dark:border-green-800 bg-white dark:bg-[#16291e] text-sm">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" style="position:absolute;left:13px;top:50%;transform:translateY(-50%);opacity:.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
        '</div>' +
      '</div>' +
      '<div style="position:relative">' +
        '<button type="button" id="fdm-prod-prev" aria-label="Sebelumnya" class="bg-white dark:bg-[#16291e] border border-green-200 dark:border-green-800 text-forest dark:text-green-300 shadow" style="position:absolute;left:-14px;top:40%;z-index:2;width:40px;height:40px;border-radius:9999px;font-size:20px;line-height:1">&#8249;</button>' +
        '<div id="fdm-prod-track" style="display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding:4px 2px 14px;scrollbar-width:thin"></div>' +
        '<button type="button" id="fdm-prod-next" aria-label="Berikutnya" class="bg-white dark:bg-[#16291e] border border-green-200 dark:border-green-800 text-forest dark:text-green-300 shadow" style="position:absolute;right:-14px;top:40%;z-index:2;width:40px;height:40px;border-radius:9999px;font-size:20px;line-height:1">&#8250;</button>' +
      '</div>' +
      '<p id="fdm-prod-empty" class="text-sm text-gray-500" style="display:none">Produk tidak ditemukan.</p>';
    mitraBlock.parentNode.insertBefore(sec, mitraBlock.nextSibling);
    var track = sec.querySelector('#fdm-prod-track');
    function step() { var c = track.querySelector('.fdm-prod-card'); return c ? c.offsetWidth + 20 : 260; }
    function next() {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) track.scrollLeft = 0;
      else track.scrollLeft += step();
    }
    sec.querySelector('#fdm-prod-next').addEventListener('click', function () { next(); prodPause = Date.now(); });
    sec.querySelector('#fdm-prod-prev').addEventListener('click', function () { track.scrollLeft -= step(); prodPause = Date.now(); });
    sec.querySelector('#fdm-prod-q').addEventListener('input', function () { renderProducts(); });
    track.addEventListener('mouseenter', function () { prodHover = true; });
    track.addEventListener('mouseleave', function () { prodHover = false; });
    track.addEventListener('touchstart', function () { prodPause = Date.now(); }, { passive: true });
    prodNext = next;
  }
  var prodTimer = null, prodHover = false, prodPause = 0, prodNext = null, prodSecNow = 0;

  function rupiah(n) {
    try { if (typeof rp === 'function') return rp(n); } catch (e) {}
    return 'Rp' + Number(n || 0).toLocaleString('id-ID');
  }
  function prodImg(p) {
    try { if (typeof imgUrl === 'function') return imgUrl(p.img, false); } catch (e) {}
    return p.img || '';
  }
  function allProducts() {
    try { return (typeof hubData !== 'undefined' && hubData && hubData.products) ? hubData.products : []; } catch (e) { return []; }
  }
  function mitraName(id) {
    try { var m = (hubData.mitraList || []).filter(function (x) { return x.id === id; })[0]; return m ? m.nama : ''; } catch (e) { return ''; }
  }

  function renderProducts() {
    var sec = document.getElementById('fdm-prod-sec');
    if (!sec) return;
    var ed = getEdits();
    var list = allProducts();
    var hide = ed.texts['prod-hide'] === '1';
    sec.style.display = (hide || !list.length) ? 'none' : '';
    if (hide || !list.length) return;
    var pick = String(ed.texts['prod-pick'] || '').split(',').filter(Boolean);
    if (pick.length) {
      var byId = {};
      list.forEach(function (p) { byId[p.id] = p; });
      list = pick.map(function (id) { return byId[id]; }).filter(Boolean);
    }
    var qv = clean((document.getElementById('fdm-prod-q') || {}).value || '').toLowerCase();
    if (qv) list = list.filter(function (p) { return (p.name + ' ' + (p.variants || '') + ' ' + mitraName(p.mitraId)).toLowerCase().indexOf(qv) !== -1; });
    var track = document.getElementById('fdm-prod-track');
    track.innerHTML = list.map(function (p) {
      var id = escH(p.id).replace(/'/g, '&#39;');
      return '<div class="fdm-prod-card rounded-2xl bg-white dark:bg-[#16291e] border border-green-100 dark:border-green-800 shadow-sm hover:shadow-md transition overflow-hidden" ' +
        'style="flex:0 0 230px;scroll-snap-align:start;display:flex;flex-direction:column;cursor:pointer" data-id="' + escH(p.id) + '">' +
        '<div class="bg-white dark:bg-[#102017] border-b border-gray-100 dark:border-green-900" style="height:170px;display:flex;align-items:center;justify-content:center;padding:10px">' +
          '<img src="' + escH(prodImg(p)) + '" alt="" loading="lazy" style="max-width:100%;max-height:100%;object-fit:contain" onerror="try{handleImgError(this,false)}catch(e){}">' +
        '</div>' +
        '<div style="padding:14px 16px;display:flex;flex-direction:column;flex:1">' +
          '<p class="text-[11px] font-bold text-leaf dark:text-green-400" style="margin:0">' + escH(mitraName(p.mitraId)) + '</p>' +
          '<h3 class="font-oswald text-lg font-bold uppercase text-pine dark:text-green-300" style="margin:4px 0 0;line-height:1.25">' + escH(p.name) + '</h3>' +
          '<div style="margin-top:auto;padding-top:10px;display:flex;align-items:flex-end;justify-content:space-between;gap:8px">' +
            '<strong class="text-gray-900 dark:text-white">' + escH(rupiah(p.price)) + '</strong>' +
            '<span class="text-[11px] font-bold text-leaf dark:text-green-400">Detail &rarr;</span>' +
          '</div>' +
        '</div></div>';
    }).join('');
    var cards = track.querySelectorAll('.fdm-prod-card');
    for (var i = 0; i < cards.length; i++) cards[i].addEventListener('click', function () {
      var pid = this.getAttribute('data-id');
      try { openProduct(pid); } catch (e) {}
    });
    document.getElementById('fdm-prod-empty').style.display = list.length ? 'none' : '';
    var arrows = list.length > 1 ? '' : 'none';
    document.getElementById('fdm-prod-prev').style.display = arrows;
    document.getElementById('fdm-prod-next').style.display = arrows;

    var secs = Math.max(2, Math.min(30, parseInt(ed.texts['prod-sec'], 10) || 4));
    if (!prodTimer || secs !== prodSecNow) {
      if (prodTimer) clearInterval(prodTimer);
      prodSecNow = secs;
      prodTimer = setInterval(function () {
        var t = document.getElementById('fdm-prod-track');
        var q2 = document.getElementById('fdm-prod-q');
        if (!t || !t.offsetParent || prodHover || (q2 && q2.value) || Date.now() - prodPause < 8000) return;
        if (t.scrollWidth <= t.clientWidth + 5) return;
        if (prodNext) prodNext();
      }, secs * 1000);
    }
  }
  buildProductSection();

  PAGES.push({ id: 'produk', name: 'Produk-Produk Unggulan (Halaman Muka)', nonav: true, fields: [
    { k: 'prod-hide', label: 'Sembunyikan bagian Produk Unggulan', cfg: true, kind: 'check', def: '', get: function () { return document.getElementById('fdm-prod-sec'); } },
    { k: 'prod-title', label: 'Judul bagian', get: function () { return document.getElementById('fdm-prod-title'); } },
    { k: 'prod-sub', label: 'Keterangan', get: function () { return document.getElementById('fdm-prod-sub'); } },
    { k: 'prod-sec', label: 'Geser otomatis setiap ... detik (2-30)', cfg: true, def: '4', get: function () { return document.getElementById('fdm-prod-sec'); } },
    { k: 'prod-pick', label: 'Produk yang ditampilkan', cfg: true, kind: 'pick', def: '', get: function () { return document.getElementById('fdm-prod-sec'); } }
  ]});
  // Slideshow latar Halaman Muka: gambar disimpan di slot foto 81-88
  var SLIDE_FIRST = 81, SLIDE_MAX = 8;
  var SLIDES = { id: 'slides', name: 'Slideshow gambar di Halaman Muka (kotak hijau atas)', nonav: true, fields: [
    { k: 'hero-slide-sec', label: 'Ganti gambar setiap ... detik (2-30)', cfg: true, def: '5', get: function () { return heroBox(); } }
  ]};
  for (var sn = 0; sn < SLIDE_MAX; sn++) SLIDES.fields.push({ k: 'hero-slide-' + (sn + 1), label: 'Gambar ' + (sn + 1), slide: true, photo: SLIDE_FIRST + sn, get: function () { return heroBox(); } });
  PAGES.push(SLIDES);
  function isSlideSlot(n) { n = Number(n); return n >= SLIDE_FIRST && n < SLIDE_FIRST + SLIDE_MAX; }
  // Logo header: gambarnya disimpan di slot foto 99 (memakai fungsi upload yang sama, tanpa ubah Kode.gs)
  PAGES.push({ id: 'logo', name: 'Logo di header (pojok kiri atas)', nonav: true, fields: [
    { k: 'header-logo-text', label: 'Teks logo (tampil jika belum ada gambar)', photo: 99, logo: true,
      get: function () { return q('button.font-oswald[onclick="navigateTo(\'page-hub-home\')"]'); } }
  ]});
  PAGES.push({ id: 'footer', name: 'Footer (bagian paling bawah)', nonav: true, fields: [
    { k: 'footer-title', label: 'Judul footer', get: function () { return q('#footer-hub p', 0); } },
    { k: 'footer-text', label: 'Teks footer', area: true, get: function () { return q('#footer-hub p', 1); } }
  ]});

  function escH(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function navButtons(pageId) {
    var out = [];
    if (pageId === 'team' || pageId === 'footer' || pageId === 'logo' || pageId === 'slides' || pageId === 'produk') return out;
    var a = document.querySelectorAll('[data-nav="' + pageId + '"]');
    for (var i = 0; i < a.length; i++) out.push(a[i]);
    var b = document.querySelectorAll('#drawer-hub-menu button');
    for (var j = 0; j < b.length; j++) {
      if ((b[j].getAttribute('onclick') || '').indexOf("'" + pageId + "'") !== -1) out.push(b[j]);
    }
    return out;
  }

  // ---------- Rekam teks asli ----------
  var ORIG = {};      // k -> teks asli
  var ORIG_HREF = {}; // k -> link asli
  function capture() {
    PAGES.forEach(function (pg) {
      navButtons(pg.id).forEach(function (b) { if (b.getAttribute('data-fdm-orig') === null) b.setAttribute('data-fdm-orig', clean(b.textContent)); });
      pg.fields.forEach(function (f) {
        var el = f.get();
        if (!el) return;
        if (ORIG[f.k] === undefined) ORIG[f.k] = f.cfg ? f.def : (f.slide ? '' : clean(el.textContent));
        if (f.link && ORIG_HREF[f.k] === undefined) ORIG_HREF[f.k] = el.getAttribute('href') || '';
      });
    });
  }

  function getEdits() {
    var o = {};
    try {
      var hd = (typeof hubData !== 'undefined' && hubData) ? hubData : {};
      o = JSON.parse((hd.settings && hd.settings.HubMenuEditJSON) || '{}') || {};
    } catch (e) { o = {}; }
    return { labels: o.labels || {}, hidden: o.hidden || [], texts: o.texts || {}, links: o.links || {}, photos: o.photos || {} };
  }

  // ---------- Terapkan ke halaman (tidak pernah menghapus teks asli) ----------
  function apply() {
    try {
      capture();
      // teks Tentang/Fokus dari sheet dianggap teks dasar
      ['home-about', 'home-focus'].forEach(function (k) {
        var f = findField(k), el = f && f.get();
        if (el && !el.getAttribute('data-fdm-edited')) ORIG[k] = clean(el.textContent);
      });
      var ed = getEdits();
      PAGES.forEach(function (pg) {
        var hide = ed.hidden.indexOf(pg.id) !== -1;
        navButtons(pg.id).forEach(function (b) {
          b.textContent = ed.labels[pg.id] || b.getAttribute('data-fdm-orig');
          var target = (b.closest && b.closest('li')) || b;
          target.style.display = hide ? 'none' : '';
        });
        pg.fields.forEach(function (f) {
          if (f.cfg || f.slide) return;
          var el = f.get();
          if (!el) return;
          var t = ed.texts[f.k];
          if (t) { el.innerText = t; el.setAttribute('data-fdm-edited', '1'); }
          else if (el.getAttribute('data-fdm-edited')) { el.innerText = ORIG[f.k] || ''; el.removeAttribute('data-fdm-edited'); }
          if (f.link) el.setAttribute('href', ed.links[f.k] || ORIG_HREF[f.k] || '#');
          if (f.photo) {
            var url = ed.photos['team' + f.photo];
            if (url) {
              el.innerHTML = f.logo
                ? '<img src="' + escH(url) + '" alt="' + escH(t || ORIG[f.k] || 'Logo') + '" referrerpolicy="no-referrer" style="height:44px;max-width:200px;width:auto;object-fit:contain;display:block">'
                : '<img src="' + escH(url) + '" alt="" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;border-radius:9999px">';
              el.style.overflow = 'hidden';
              el.setAttribute('data-fdm-photo', '1');
            } else if (el.getAttribute('data-fdm-photo')) {
              el.innerText = t || ORIG[f.k] || '';
              el.removeAttribute('data-fdm-photo');
            }
          }
        });
      });
      applySlides(ed);
      renderProducts();
    } catch (e) { if (window.console) console.warn('menuhub apply', e); }
  }

  // ---------- Slideshow latar Halaman Muka ----------
  var slideTimer = null, slideKey = '';
  function applySlides(ed) {
    var hero = heroBox();
    if (!hero) return;
    var urls = [];
    for (var i = 0; i < SLIDE_MAX; i++) { var u = ed.photos['team' + (SLIDE_FIRST + i)]; if (u) urls.push(u); }
    var sec = Math.max(2, Math.min(30, parseInt(ed.texts['hero-slide-sec'], 10) || 5));
    var key = urls.join('|') + '#' + sec;
    var layer = hero.querySelector('.fdm-slides');
    if (layer && key === slideKey) return; // tidak berubah
    if (slideTimer) { clearInterval(slideTimer); slideTimer = null; }
    if (layer) layer.parentNode.removeChild(layer);
    var dotsOld = hero.querySelector('.fdm-slide-dots');
    if (dotsOld) dotsOld.parentNode.removeChild(dotsOld);
    slideKey = key;
    if (!urls.length) return;

    hero.style.position = 'relative';
    hero.style.overflow = 'hidden';
    var content = hero.querySelector('.max-w-4xl');
    if (content) { content.style.position = 'relative'; content.style.zIndex = '2'; }

    layer = document.createElement('div');
    layer.className = 'fdm-slides';
    layer.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none';
    var imgs = [];
    urls.forEach(function (u, idx) {
      var im = document.createElement('img');
      im.src = u; im.alt = ''; im.setAttribute('referrerpolicy', 'no-referrer');
      im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity 1.2s ease;opacity:' + (idx === 0 ? '1' : '0');
      layer.appendChild(im); imgs.push(im);
    });
    var shade = document.createElement('div');
    shade.style.cssText = 'position:absolute;inset:0;background:linear-gradient(135deg,rgba(20,55,32,.70),rgba(13,100,60,.30))';
    layer.appendChild(shade);
    hero.insertBefore(layer, hero.firstChild);

    var cur = 0, dots = [];
    function show(n) {
      imgs[cur].style.opacity = '0'; if (dots[cur]) dots[cur].style.background = 'rgba(255,255,255,.45)';
      cur = (n + imgs.length) % imgs.length;
      imgs[cur].style.opacity = '1'; if (dots[cur]) dots[cur].style.background = '#EFE842';
    }
    if (imgs.length > 1) {
      var dw = document.createElement('div');
      dw.className = 'fdm-slide-dots';
      dw.style.cssText = 'position:absolute;left:0;right:0;bottom:16px;z-index:3;display:flex;justify-content:center;gap:8px';
      imgs.forEach(function (im, idx) {
        var d = document.createElement('button');
        d.type = 'button'; d.setAttribute('aria-label', 'Gambar ' + (idx + 1));
        d.style.cssText = 'width:10px;height:10px;border-radius:9999px;border:0;padding:0;cursor:pointer;background:' + (idx === 0 ? '#EFE842' : 'rgba(255,255,255,.45)');
        d.addEventListener('click', function () { show(idx); restart(); });
        dw.appendChild(d); dots.push(d);
      });
      hero.appendChild(dw);
      var restart = function () { if (slideTimer) clearInterval(slideTimer); slideTimer = setInterval(function () { show(cur + 1); }, sec * 1000); };
      restart();
    }
  }

  function findField(k) {
    for (var i = 0; i < PAGES.length; i++) for (var j = 0; j < PAGES[i].fields.length; j++) if (PAGES[i].fields[j].k === k) return PAGES[i].fields[j];
    return null;
  }

  function isSuper() { try { return !!(session && session.isSuper); } catch (e) { return false; } }

  // ---------- Tab & panel di dashboard ----------
  var BTN_CLS = 'w-full text-left px-4 py-3 rounded-xl font-bold border ';
  function ensureUi() {
    if (document.getElementById('atab-fdm-menu')) return;
    var cmsBtn = document.getElementById('atab-cms');
    var cmsPanel = document.getElementById('apanel-cms');
    if (!cmsBtn || !cmsPanel) return;
    var btn = document.createElement('button');
    btn.id = 'atab-fdm-menu';
    btn.className = 'hidden ' + BTN_CLS + 'bg-white dark:bg-[#16291e]';
    btn.textContent = 'Kelola Menu Hub (Super)';
    btn.addEventListener('click', function () { switchAdmTab('fdm-menu'); });
    cmsBtn.parentNode.insertBefore(btn, cmsBtn);

    var panel = document.createElement('div');
    panel.id = 'apanel-fdm-menu';
    panel.className = 'hidden card p-6 space-y-5';
    panel.innerHTML =
      '<div><h2 class="font-oswald text-2xl font-bold">Kelola Menu Hub</h2>' +
      '<p class="text-xs text-gray-500">Ubah nama menu atas, tampilkan/sembunyikan menu, dan edit teks di setiap halaman. Kolom yang dikosongkan kembali ke teks asli.</p></div>' +
      '<div id="fdm-editor" class="space-y-4 text-sm"></div>' +
      '<div class="flex flex-wrap gap-2">' +
      '<button type="button" id="fdm-save" class="btn-primary px-6 py-2.5 text-sm">Simpan Pengaturan Menu</button>' +
      '<button type="button" id="fdm-cancel" class="btn-outline px-5 py-2.5 text-sm">Batalkan Perubahan</button></div>';
    cmsPanel.parentNode.insertBefore(panel, cmsPanel);
    document.getElementById('fdm-save').addEventListener('click', save);
    document.getElementById('fdm-cancel').addEventListener('click', renderEditor);
  }

  function renderEditor() {
    var wrap = document.getElementById('fdm-editor');
    if (!wrap) return;
    capture();
    var ed = getEdits();
    var inp = 'w-full border rounded-xl p-2.5 bg-white';
    var html = '';
    PAGES.forEach(function (pg, pi) {
      var nb = navButtons(pg.id)[0];
      var origLabel = nb ? nb.getAttribute('data-fdm-orig') : pg.name;
      html += '<details class="rounded-2xl border border-green-200 p-4"' + (pi === 0 ? ' open' : '') + '>' +
        '<summary class="cursor-pointer font-bold text-pine">' + escH(pg.name) + '</summary>' +
        (pg.nonav ? '<div class="mt-3 text-xs text-gray-500">' + (pg.id === 'produk' ? 'Daftar produk diambil otomatis dari data produk semua desa mitra. Pengunjung bisa mencari produk dan menggeser daftar; daftar juga bergeser otomatis.' : pg.id === 'team' ? 'Foto otomatis dipotong bulat. Gunakan foto wajah dengan posisi di tengah.' : pg.id === 'slides' ? 'Upload 1-8 gambar (landscape, misalnya foto kegiatan). Gambar akan berganti otomatis di belakang judul, diberi lapisan hijau supaya tulisan tetap terbaca. Jika semua gambar dihapus, kembali ke latar hijau biasa.' : pg.id === 'logo' ? 'Upload gambar logo untuk menggantikan tulisan FINDIMAR di kiri atas. Hapus gambar untuk kembali ke tulisan.' : 'Tampil di bagian paling bawah website hub.') + '</div><div>' : '<div class="mt-3 grid sm:grid-cols-2 gap-3">' +
        '<div><label class="block text-xs font-bold mb-1 text-gray-600">Nama menu di header</label>' +
        '<input data-fdm-label="' + pg.id + '" data-orig="' + escH(origLabel) + '" value="' + escH(ed.labels[pg.id] || origLabel) + '" maxlength="40" class="' + inp + '"></div>' +
        '<div class="flex items-end gap-4 pb-2"><label class="flex items-center gap-2 text-xs font-bold"><input type="checkbox" data-fdm-visible="' + pg.id + '"' + (ed.hidden.indexOf(pg.id) === -1 ? ' checked' : '') + '> Tampilkan di menu</label>' +
        '<button type="button" data-fdm-go="' + pg.id + '" class="text-xs font-bold text-leaf hover:underline">Lihat halaman &rarr;</button></div>') +
        '</div><div class="mt-3 pt-3 border-t border-green-100 grid sm:grid-cols-2 gap-3">';
      pg.fields.forEach(function (f) {
        if (!f.get()) return;
        if (f.slide) {
          var surl = ed.photos['team' + f.photo] || '';
          html += '<div class="flex items-center gap-3 pb-3 mb-1 border-b border-green-100">' +
            '<div style="width:120px;height:64px;flex:0 0 120px;border-radius:10px" class="bg-green-100 overflow-hidden flex items-center justify-center text-xs text-gray-500" id="fdm-prev-' + f.photo + '">' +
            (surl ? '<img src="' + escH(surl) + '" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover">' : 'kosong') + '</div>' +
            '<div class="text-xs space-y-1"><label class="block font-bold text-gray-600">' + escH(f.label) + '</label>' +
            '<input type="file" accept="image/*" data-fdm-photo="' + f.photo + '" class="text-xs">' +
            (surl ? '<label class="flex items-center gap-1 text-red-600 font-bold"><input type="checkbox" data-fdm-photo-del="' + f.photo + '"> Hapus gambar</label>' : '') +
            '</div></div>';
          return;
        }
        if (f.kind === 'check') {
          html += '<div class="sm:col-span-2"><label class="flex items-center gap-2 text-xs font-bold"><input type="checkbox" data-fdm-chk="' + f.k + '"' + (ed.texts[f.k] === '1' ? ' checked' : '') + '> ' + escH(f.label) + '</label></div>';
          return;
        }
        if (f.kind === 'pick') {
          var picked = String(ed.texts[f.k] || '').split(',').filter(Boolean);
          var prods = allProducts();
          html += '<div class="sm:col-span-2"><label class="block text-xs font-bold mb-1 text-gray-600">' + escH(f.label) + '</label>' +
            '<p class="text-xs text-gray-500 mb-2">Jika tidak ada yang dicentang, <b>semua produk</b> ditampilkan. Centang untuk memilih produk unggulan saja.</p>' +
            '<div style="max-height:260px;overflow:auto" class="border border-green-100 rounded-xl p-2 grid sm:grid-cols-2 gap-1">' +
            (prods.length ? prods.map(function (p) {
              return '<label class="flex items-center gap-2 text-xs p-1"><input type="checkbox" data-fdm-pick="' + escH(p.id) + '"' + (picked.indexOf(p.id) !== -1 ? ' checked' : '') + '> ' +
                escH(p.name) + ' <span class="text-gray-400">(' + escH(mitraName(p.mitraId)) + ')</span></label>';
            }).join('') : '<p class="text-xs text-gray-500 p-1">Belum ada produk.</p>') +
            '</div></div>';
          return;
        }
        var orig = ORIG[f.k] || '';
        var val = ed.texts[f.k] || orig;
        html += '<div' + (f.area ? ' class="sm:col-span-2"' : '') + '><label class="block text-xs font-bold mb-1 text-gray-600">' + escH(f.label) + '</label>';
        html += f.area
          ? '<textarea data-fdm-text="' + f.k + '" data-orig="' + escH(orig) + '" rows="3" class="' + inp + '">' + escH(val) + '</textarea>'
          : '<input data-fdm-text="' + f.k + '" data-orig="' + escH(orig) + '" value="' + escH(val) + '" class="' + inp + '">';
        if (f.link) {
          var oh = ORIG_HREF[f.k] || '';
          html += '<label class="block text-xs font-bold mb-1 mt-2 text-gray-600">Link ' + escH(f.label.toLowerCase()) + '</label>' +
            '<input data-fdm-link="' + f.k + '" data-orig="' + escH(oh) + '" value="' + escH(ed.links[f.k] || oh) + '" placeholder="https://..." class="' + inp + '">';
        }
        if (f.photo) {
          var purl = ed.photos['team' + f.photo] || '';
          html += '</div><div class="flex items-center gap-3 pb-3 mb-1 border-b border-green-100">' +
            '<div style="' + (f.logo ? 'width:160px;height:56px;flex:0 0 160px;border-radius:10px' : 'width:56px;height:56px;flex:0 0 56px') + '" class="' + (f.logo ? '' : 'rounded-full ') + ' bg-green-100 overflow-hidden flex items-center justify-center text-xs font-bold text-forest" id="fdm-prev-' + f.photo + '">' +
            (purl ? '<img src="' + escH(purl) + '" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:' + (f.logo ? 'contain' : 'cover') + '">' : escH(ORIG[f.k] || '')) + '</div>' +
            '<div class="text-xs space-y-1"><label class="block font-bold text-gray-600">' + (f.logo ? 'Gambar logo (PNG transparan disarankan)' : 'Foto anggota ' + f.photo) + '</label>' +
            '<input type="file" accept="image/*" data-fdm-photo="' + f.photo + '" class="text-xs">' +
            (purl ? '<label class="flex items-center gap-1 text-red-600 font-bold"><input type="checkbox" data-fdm-photo-del="' + f.photo + '"> Hapus foto</label>' : '') +
            '</div>';
        }
        html += '</div>';
      });
      html += '</div></details>';
    });
    wrap.innerHTML = html;
    var go = wrap.querySelectorAll('[data-fdm-go]');
    for (var i = 0; i < go.length; i++) go[i].addEventListener('click', function () { navigateTo(this.getAttribute('data-fdm-go')); });
    var fi = wrap.querySelectorAll('[data-fdm-photo]');
    for (var j = 0; j < fi.length; j++) fi[j].addEventListener('change', function () {
      var n = this.getAttribute('data-fdm-photo'), f = this.files && this.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { document.getElementById('fdm-prev-' + n).innerHTML = '<img src="' + rd.result + '" style="width:100%;height:100%;object-fit:' + (n === '99' ? 'contain' : 'cover') + '">'; };
      rd.readAsDataURL(f);
    });
  }

  function save() {
    if (!isSuper()) { notify('Fitur ini khusus Super Admin.'); return; }
    var data = { labels: {}, hidden: [], texts: {}, links: {}, photos: {} };
    var curPhotos = getEdits().photos;
    for (var pk in curPhotos) if (curPhotos.hasOwnProperty(pk)) data.photos[pk] = curPhotos[pk];
    var i, el, v, bad = '';
    var L = document.querySelectorAll('[data-fdm-label]');
    for (i = 0; i < L.length; i++) { v = L[i].value.trim(); if (v && clean(v) !== clean(L[i].getAttribute('data-orig'))) data.labels[L[i].getAttribute('data-fdm-label')] = v; }
    var V = document.querySelectorAll('[data-fdm-visible]');
    for (i = 0; i < V.length; i++) if (!V[i].checked) data.hidden.push(V[i].getAttribute('data-fdm-visible'));
    var T = document.querySelectorAll('[data-fdm-text]');
    for (i = 0; i < T.length; i++) { v = T[i].value.trim(); if (v && clean(v) !== clean(T[i].getAttribute('data-orig'))) data.texts[T[i].getAttribute('data-fdm-text')] = v; }
    var K = document.querySelectorAll('[data-fdm-link]');
    for (i = 0; i < K.length; i++) {
      v = K[i].value.trim();
      if (!v || v === K[i].getAttribute('data-orig')) continue;
      if (!/^(https?:\/\/|mailto:)/i.test(v)) { bad = v; continue; }
      data.links[K[i].getAttribute('data-fdm-link')] = v;
    }
    var CK = document.querySelectorAll('[data-fdm-chk]');
    for (i = 0; i < CK.length; i++) if (CK[i].checked) data.texts[CK[i].getAttribute('data-fdm-chk')] = '1';
    var PK = document.querySelectorAll('[data-fdm-pick]'), picks = [];
    for (i = 0; i < PK.length; i++) if (PK[i].checked) picks.push(PK[i].getAttribute('data-fdm-pick'));
    if (picks.length) data.texts['prod-pick'] = picks.join(',');
    var D = document.querySelectorAll('[data-fdm-photo-del]');
    for (i = 0; i < D.length; i++) if (D[i].checked) delete data.photos['team' + D[i].getAttribute('data-fdm-photo-del')];
    var uploads = [];
    var F = document.querySelectorAll('[data-fdm-photo]');
    for (i = 0; i < F.length; i++) if (F[i].files && F[i].files[0]) uploads.push({ n: F[i].getAttribute('data-fdm-photo'), file: F[i].files[0] });
    var navCount = 0; PAGES.forEach(function (p) { if (!p.nonav) navCount++; });
    if (data.hidden.length >= navCount) { notify('Minimal satu menu harus ditampilkan.'); return; }
    if (bad) { notify('Link harus diawali https:// atau mailto: - periksa: ' + bad); return; }

    var btn = document.getElementById('fdm-save');
    btn.disabled = true; btn.textContent = 'Menyimpan...';
    uploadNext(uploads, 0, data, btn);
  }

  // perkecil foto ke maks 500px agar upload cepat
  function shrink(file, cb, keepPng, maxSize) {
    var rd = new FileReader();
    rd.onerror = function () { cb(null); };
    rd.onload = function () {
      var img = new Image();
      img.onerror = function () { cb(null); };
      img.onload = function () {
        var max = maxSize || 500, w = img.width, h = img.height, r = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas');
        c.width = Math.round(w * r); c.height = Math.round(h * r);
        var ctx = c.getContext('2d');
        if (!keepPng) { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height); }
        ctx.drawImage(img, 0, 0, c.width, c.height);
        cb(keepPng ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.85));
      };
      img.src = rd.result;
    };
    rd.readAsDataURL(file);
  }

  function uploadNext(list, idx, data, btn) {
    if (idx >= list.length) { sendSave(data, btn); return; }
    var it = list[idx];
    btn.textContent = 'Upload gambar ' + (idx + 1) + '/' + list.length + '...';
    shrink(it.file, function (dataUrl) {
      if (!dataUrl) { btn.disabled = false; btn.textContent = 'Simpan Pengaturan Menu'; notify((it.n === '99' ? 'File logo' : 'File foto anggota ' + it.n) + ' tidak bisa dibaca. Pilih file JPG/PNG.'); return; }
      google.script.run
        .withSuccessHandler(function (r) {
          if (!r || !r.success) { btn.disabled = false; btn.textContent = 'Simpan Pengaturan Menu'; notify('Upload foto gagal: ' + ((r && r.pesan) || '-')); return; }
          data.photos['team' + it.n] = isSlideSlot(it.n) ? String(r.url).replace(/sz=w\d+/, 'sz=w1600') : r.url;
          uploadNext(list, idx + 1, data, btn);
        })
        .withFailureHandler(function (e) {
          btn.disabled = false; btn.textContent = 'Simpan Pengaturan Menu';
          notify('Upload foto gagal: ' + ((e && e.message) || e) + '. Pastikan Kode.gs sudah versi terbaru dan sudah Deploy versi baru.');
        })
        .uploadHubTeamPhoto(session.token, { slot: it.n, dataUrl: dataUrl });
    }, it.n === '99', isSlideSlot(it.n) ? 1600 : 500);
  }

  function sendSave(data, btn) {
    btn.textContent = 'Menyimpan...';
    google.script.run
      .withSuccessHandler(function (r) {
        btn.disabled = false; btn.textContent = 'Simpan Pengaturan Menu';
        notify((r && r.pesan) || 'Selesai.');
        if (r && r.success) {
          hubData.settings = hubData.settings || {};
          hubData.settings.HubMenuEditJSON = r.value;
          apply();
          renderEditor();
        }
      })
      .withFailureHandler(function (e) {
        btn.disabled = false; btn.textContent = 'Simpan Pengaturan Menu';
        notify('Gagal menyimpan: ' + ((e && e.message) || e) + '. Pastikan fungsi saveHubMenuSettings sudah ditempel di Kode.gs dan sudah Deploy versi baru.');
      })
      .saveHubMenuSettings(session.token, data);
  }

  // ---------- Sambungkan ke fungsi bawaan index (tanpa mengubah index) ----------
  try {
    var origSwitch = window.switchAdmTab;
    window.switchAdmTab = function (tab) {
      var myBtn = document.getElementById('atab-fdm-menu');
      var myPanel = document.getElementById('apanel-fdm-menu');
      if (tab === 'fdm-menu' && isSuper()) {
        origSwitch('cms');
        document.getElementById('apanel-cms').classList.add('hidden');
        document.getElementById('atab-cms').className = BTN_CLS + 'bg-white dark:bg-[#16291e]';
        if (myPanel) myPanel.classList.remove('hidden');
        if (myBtn) myBtn.className = BTN_CLS + 'bg-forest text-white';
        renderEditor();
        return;
      }
      origSwitch(tab);
      if (myPanel) myPanel.classList.add('hidden');
      if (myBtn) myBtn.className = (isSuper() ? '' : 'hidden ') + BTN_CLS + 'bg-white dark:bg-[#16291e]';
    };

    var origInit = window.initAdminView;
    window.initAdminView = function () {
      origInit.apply(this, arguments);
      ensureUi();
      var b = document.getElementById('atab-fdm-menu');
      if (b) b.classList.toggle('hidden', !isSuper());
      if (!isSuper()) { var p = document.getElementById('apanel-fdm-menu'); if (p) p.classList.add('hidden'); }
    };

    // dipanggil di loadHub setelah teks dari sheet dipasang
    var origPreview = window.renderHomeMitraPreview;
    window.renderHomeMitraPreview = function () {
      origPreview.apply(this, arguments);
      apply();
    };

    document.addEventListener('DOMContentLoaded', function () { capture(); ensureUi(); });
  } catch (e) { if (window.console) console.warn('menuhub init', e); }
})();
