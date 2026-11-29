/* Gallery and image archive, built from gallery/gallery.json.
   Each entry is one LinkedIn or Facebook post: date (YYYY-MM), title, desc, sources, images[{file,w,h,source}].
   Originals live in gallery/raw/, 640 px previews in gallery/thumb/. */
(function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var PAGE = 12;
  var data = [];
  var lb = { list: [], i: 0 };

  function fmt(d) { var p = d.split('-'); return MONTHS[+p[1] - 1] + ' ' + p[0]; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  // Tall photos are mostly people: keep the top (faces) in the crop instead of the middle.
  function focus(im) { return im.h > im.w * 1.05 ? '50% 12%' : '50% 45%'; }
  function srcName(s) { return s === 'linkedin' ? 'LinkedIn' : 'Facebook'; }

  function chips(box, years, onPick) {
    box.innerHTML = '';
    ['All'].concat(years).forEach(function (y, k) {
      var b = el('button', 'pub-filter' + (k === 0 ? ' active' : ''), y);
      b.type = 'button';
      b.addEventListener('click', function () {
        [].forEach.call(box.children, function (c) { c.classList.remove('active'); });
        b.classList.add('active');
        onPick(y === 'All' ? null : y);
      });
      box.appendChild(b);
    });
  }

  function openLb(list, i) {
    lb.list = list; lb.i = i; showLb();
    document.getElementById('gal-lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function showLb() {
    var it = lb.list[lb.i];
    var img = document.getElementById('gal-lb-img');
    img.src = 'gallery/raw/' + it.file;
    img.alt = it.title;
    var cap = document.getElementById('gal-lb-cap');
    cap.innerHTML = '';
    cap.appendChild(document.createTextNode(it.title + ' (' + fmt(it.date) + ', ' + srcName(it.source) + ') · ' + (lb.i + 1) + ' of ' + lb.list.length + ' · '));
    var a = el('a', null, 'original ' + it.w + '×' + it.h);
    a.href = 'gallery/raw/' + it.file; a.target = '_blank'; a.rel = 'noopener';
    cap.appendChild(a);
  }
  function closeLb() { document.getElementById('gal-lightbox').hidden = true; document.body.style.overflow = ''; }
  function step(d) { lb.i = (lb.i + d + lb.list.length) % lb.list.length; showLb(); }

  function flatten(ev) {
    return ev.images.map(function (im) { return { file: im.file, w: im.w, h: im.h, source: im.source, title: ev.title, date: ev.date }; });
  }

  function renderGallery(year) {
    var grid = document.getElementById('gal-grid');
    grid.innerHTML = '';
    var rows = data.filter(function (e) { return !year || e.date.slice(0, 4) === year; });
    var shown = 0;
    function more() {
      rows.slice(shown, shown + PAGE).forEach(function (ev) {
        var card = el('button', 'gal-card'); card.type = 'button';
        var cover = el('div', 'gal-cover');
        var img = el('img'); img.loading = 'lazy'; img.src = 'gallery/thumb/' + ev.images[0].file; img.alt = ev.title;
        img.style.objectPosition = focus(ev.images[0]);
        cover.appendChild(img);
        if (ev.images.length > 1) cover.appendChild(el('span', 'gal-count', ev.images.length + ' photos'));
        var body = el('div', 'gal-body');
        body.appendChild(el('div', 'gal-date', fmt(ev.date)));
        body.appendChild(el('div', 'gal-title', ev.title));
        body.appendChild(el('p', 'gal-desc', ev.desc));
        body.appendChild(el('div', 'gal-src', 'From ' + ev.sources.map(srcName).join(' and ')));
        card.appendChild(cover); card.appendChild(body);
        card.addEventListener('click', function () { openLb(flatten(ev), 0); });
        grid.appendChild(card);
      });
      shown += PAGE;
      btn.hidden = shown >= rows.length;
    }
    var btn = document.getElementById('gal-more-btn');
    if (!btn) {
      btn = el('button', 'btn btn-outline-primary gal-more', 'Show more');
      btn.id = 'gal-more-btn'; btn.type = 'button';
      grid.parentNode.appendChild(btn);
    }
    btn.onclick = more;
    more();
  }

  function renderRaw(year) {
    var grid = document.getElementById('raw-grid');
    grid.innerHTML = '';
    var all = [];
    data.forEach(function (ev) { if (!year || ev.date.slice(0, 4) === year) all = all.concat(flatten(ev)); });
    all.forEach(function (it, i) {
      var box = el('div', 'raw-item');
      var a = el('a'); a.href = 'gallery/raw/' + it.file; a.title = it.title + ', ' + it.w + '×' + it.h;
      a.addEventListener('click', function (e) { e.preventDefault(); openLb(all, i); });
      var img = el('img'); img.loading = 'lazy'; img.src = 'gallery/thumb/' + it.file; img.alt = it.title;
      img.style.objectPosition = focus(it);
      a.appendChild(img); box.appendChild(a);
      box.appendChild(el('span', 'raw-meta', fmt(it.date)));
      var dl = el('a', 'raw-dl', '↓ ' + it.w + '×' + it.h);
      dl.href = 'gallery/raw/' + it.file; dl.setAttribute('download', it.file);
      box.appendChild(dl);
      grid.appendChild(box);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var hasGal = !!document.getElementById('gal-grid'), hasRaw = !!document.getElementById('raw-grid');
    if (!hasGal && !hasRaw) return;
    var lbEl = document.getElementById('gal-lightbox');
    lbEl.querySelector('.gal-lb-close').addEventListener('click', closeLb);
    lbEl.querySelector('.gal-lb-prev').addEventListener('click', function () { step(-1); });
    lbEl.querySelector('.gal-lb-next').addEventListener('click', function () { step(1); });
    lbEl.addEventListener('click', function (e) { if (e.target === lbEl) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (lbEl.hidden) return;
      if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
    });
    fetch('gallery/gallery.json').then(function (r) { return r.json(); }).then(function (d) {
      data = d;
      var years = [];
      d.forEach(function (e) { var y = e.date.slice(0, 4); if (years.indexOf(y) < 0) years.push(y); });
      if (hasGal) { chips(document.getElementById('gal-years'), years, renderGallery); renderGallery(null); }
      if (hasRaw) { chips(document.getElementById('raw-years'), years, renderRaw); renderRaw(null); }
    });
  });
})();
