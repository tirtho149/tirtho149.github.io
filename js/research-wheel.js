/* Research wheel: two rings (methods inside, application areas outside) around one hub.
   Hover a segment to see what it connects to; click it to list its papers. */
(function () {
  var host = document.getElementById('research-wheel');
  if (!host) return;

  var P = {
    sage: ['SAGE', 'https://sage-dataset.github.io/'],
    scar: ['SCAR', 'https://huggingface.co/spaces/tirtho149/FAW'],
    vibes: ['ViBES', 'https://vibes-lens.github.io/'],
    mace: ['MACE', 'https://mace-bench.github.io/'],
    ageval: ['AgEval', 'https://agllms.github.io/AgEval/'],
    rice: ['Rice disease under temporal shift', 'https://bd-ag.github.io/'],
    fedq: ['FedQ-Vision', 'https://fedqvision.github.io/'],
    biomor: ['bioMoR', 'https://efficient-biomor.github.io/'],
    adept: ['ADePT', 'https://adept-bio.github.io/'],
    dental: ['Federated prompt selection for 3D dental imaging', 'https://tirtho149.github.io/feddental3d-icl/'],
    reversal: ['Reversal-stratified trial agreement', 'https://tirtho149.github.io/reversal-trials/'],
    gsb: ['GenomeSafeBench', 'https://genomesafebench.github.io/'],
    clear: ['CLEAR', 'https://medreason-clear.github.io/'],
    decod: ['Decodability Under Control', 'https://histopathology-eval.github.io/'],
    traps: ['TRAPS', 'https://arxiv.org/abs/2606.09898'],
    mist: ['MIST', 'https://arxiv.org/abs/2610.18769'],
    mint: ['MINT', 'https://mint-oncology.github.io/'],
    loops: ['Multi-agent evaluation loops for medical AI', 'https://arxiv.org/abs/2601.13268'],
    chrono: ['Mental Chronometry', 'https://mental-chronometry.github.io/'],
    axiom: ['Financial world modeling', 'https://axiom-fin.github.io/'],
    wm: ['Engineered features vs raw prices', 'https://wm-booth.org/'],
    jbim: ['Shark Tank pitch analysis', 'https://doi.org/10.1108/JBIM-10-2024-0811']
  };

  /* Line icons drawn in a 100 x 100 box. */
  var S = 'fill="none" stroke="#1d1d1d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';
  var W = 'fill="#fff" stroke="#1d1d1d" stroke-width="3.2" stroke-linejoin="round"';
  var I = {
    leaf: '<path ' + W + ' d="M18 84C16 46 44 18 86 16C86 56 60 84 18 84Z"/><path ' + S + ' d="M18 84L70 32M40 62L40 44M52 50L66 50"/><circle cx="62" cy="62" r="4.5" fill="#1d1d1d"/><circle cx="72" cy="44" r="3.5" fill="#1d1d1d"/><circle cx="50" cy="34" r="3" fill="#1d1d1d"/>',
    bug: '<ellipse ' + W + ' cx="50" cy="58" rx="17" ry="25"/><circle ' + W + ' cx="50" cy="26" r="9"/><path ' + S + ' d="M50 36V82M33 48L16 40M33 60L14 60M35 72L18 82M67 48L84 40M67 60L86 60M65 72L82 82M45 19L36 8M55 19L64 8"/>',
    spots: [0, 1, 2, 3, 4].map(function (r) { return [0, 1, 2, 3].map(function (c) { var x = 22 + c * 19 + (r % 2) * 9, y = 16 + r * 17; return x < 92 ? '<circle ' + ((r * 4 + c) % 5 === 1 ? 'fill="#1d1d1d" stroke="#1d1d1d" stroke-width="3"' : W) + ' cx="' + x + '" cy="' + y + '" r="6.5"/>' : ''; }).join(''); }).join(''),
    dna: '<path ' + S + ' d="M30 8C30 30 70 34 70 50S30 70 30 92M70 8C70 30 30 34 30 50S70 70 70 92"/><path ' + S + ' d="M36 18H64M42 32H58M42 68H58M36 82H64"/>',
    microscope: '<path ' + S + ' d="M22 88H82M40 88V78H70M36 78H74"/><path ' + W + ' d="M44 14L56 10L66 44L54 48Z"/><path ' + S + ' d="M60 46L64 60M70 58C82 52 84 34 72 26M40 64L64 58"/>',
    steth: '<path ' + S + ' d="M28 12V36C28 52 52 52 52 36V12M40 50V64C40 80 70 82 72 64V56"/><circle ' + W + ' cx="72" cy="48" r="9"/><path ' + S + ' d="M10 90H30L36 78L44 96L52 84H90"/>',
    tooth: '<path ' + W + ' d="M24 20C34 10 44 18 50 18S66 10 76 20C86 32 80 48 76 58C72 70 72 90 64 90C56 90 58 66 50 66S44 90 36 90C28 90 28 70 24 58C20 48 14 32 24 20Z"/><path ' + S + ' d="M36 30C42 34 58 34 64 30"/>',
    candles: '<path ' + S + ' d="M12 88H88M12 88V12"/><path ' + S + ' d="M28 28V74M50 20V60M72 36V80"/><rect ' + W + ' x="21" y="38" width="14" height="24"/><rect x="43" y="28" width="14" height="22" fill="#1d1d1d"/><rect ' + W + ' x="65" y="46" width="14" height="22"/><path ' + S + ' d="M18 70L40 50L58 58L86 26M76 26H86V36"/>',
    agent: '<rect ' + W + ' x="10" y="16" width="58" height="46" rx="4"/><path ' + S + ' d="M14 56L32 36L46 50L54 42L66 54"/><circle ' + W + ' cx="64" cy="62" r="17"/><path ' + S + ' d="M76 74L90 88"/><path ' + S + ' d="M56 62H72M64 54V70"/>',
    memory: '<ellipse ' + W + ' cx="50" cy="20" rx="30" ry="10"/><path ' + W + ' d="M20 20V78C20 84 34 88 50 88S80 84 80 78V20"/><path ' + S + ' d="M20 40C20 46 34 50 50 50S80 46 80 40M20 60C20 66 34 70 50 70S80 66 80 60"/>',
    loop: '<path ' + S + ' d="M78 40A30 30 0 1 0 80 58"/><path ' + S + ' d="M82 22L78 40L62 34"/><circle cx="50" cy="50" r="7" fill="#1d1d1d"/><path ' + S + ' d="M50 50L50 30M50 50L64 50"/>',
    fed: '<circle ' + W + ' cx="50" cy="22" r="12"/><circle ' + W + ' cx="18" cy="78" r="10"/><circle ' + W + ' cx="50" cy="84" r="10"/><circle ' + W + ' cx="82" cy="78" r="10"/><path ' + S + ' d="M44 33L22 68M50 34V74M56 33L78 68"/><path ' + S + ' d="M44 22H56M50 16V28"/>',
    gauge: '<path ' + W + ' d="M10 70A40 40 0 0 1 90 70Z"/><path ' + S + ' d="M22 70A28 28 0 0 1 30 50M50 70L68 40"/><circle cx="50" cy="70" r="5" fill="#1d1d1d"/><path ' + S + ' d="M20 86H80M34 86V80M50 86V78M66 86V80"/>',
    audit: '<rect ' + W + ' x="18" y="14" width="52" height="72" rx="4"/><path ' + S + ' d="M32 10H56V20H32ZM28 36L34 42L44 30M50 38H62M28 56L34 62L44 50M50 58H62"/><path ' + W + ' d="M64 56L84 62V74C84 84 76 90 70 92C64 90 56 84 56 74V62Z"/><path ' + S + ' d="M64 74L69 79L77 69"/>',
    hub: '<circle ' + W + ' cx="30" cy="70" r="9"/><circle ' + W + ' cx="56" cy="44" r="9"/><circle ' + W + ' cx="80" cy="62" r="9"/><path ' + S + ' d="M37 64L49 51M64 50L73 57"/><path ' + S + ' d="M50 22A22 22 0 0 1 72 30M50 10A34 34 0 0 1 82 22"/>'
  };

  /* Outer ring: application areas. Inner ring: methods. Order is clockwise from the top. */
  var outer = [
    { name: 'Crop Disease\nDiagnosis', icon: 'leaf', d: 'Agents and frozen VLMs that diagnose crop disease from field photos, and what a season of drift costs them.', papers: ['sage', 'mace', 'vibes', 'ageval', 'rice'] },
    { name: 'Plant\nPhenotyping', icon: 'bug', d: 'Scoring fall armyworm leaf injury on the 1 to 9 scale breeders use, from one whorl photo.', papers: ['scar', 'ageval'] },
    { name: 'Spatial\nTranscriptomics', icon: 'spots', d: 'Predicting gene expression for each tissue spot from a histology image.', papers: ['adept', 'mist', 'mint'] },
    { name: 'Genomics\nand Omics', icon: 'dna', d: 'Gene- and pathway-level learning, and privacy audits of synthetic single-cell data.', papers: ['biomor', 'gsb', 'traps'] },
    { name: 'Computational\nPathology', icon: 'microscope', d: 'Which molecular signal pathology foundation models really carry, tested with controls.', papers: ['decod', 'adept', 'mint'] },
    { name: 'Medical\nReasoning', icon: 'steth', d: 'Calibrated medical VLM reasoning, multi-agent review loops and world models scored on reversed trials.', papers: ['clear', 'loops', 'reversal'] },
    { name: 'Dental and\n3D Imaging', icon: 'tooth', d: 'Privacy-preserving federated learning across 2D and 3D dental scans.', papers: ['dental'] },
    { name: 'Finance and\nMarkets', icon: 'candles', d: 'World models for markets, walk-forward tests and LLM reads of business pitches.', papers: ['axiom', 'wm', 'jbim'] }
  ];
  var inner = [
    { name: 'Agentic\nTool Use', icon: 'agent', d: 'Models that choose which record to search, which to open and which region to zoom, under a call budget.', papers: ['vibes', 'sage', 'loops'] },
    { name: 'Retrieval\nand Memory', icon: 'memory', d: 'Grounding answers in retrieved sources and labeled memories instead of model weights alone.', papers: ['sage', 'mace', 'dental'] },
    { name: 'Adaptive\nCompute', icon: 'loop', d: 'Mixture-of-recursions and learned early stopping: spend compute where the input needs it.', papers: ['biomor', 'adept'] },
    { name: 'Federated\nLearning', icon: 'fed', d: 'One-round federated learning across heterogeneous encoders without alignment.', papers: ['fedq', 'dental'] },
    { name: 'Calibration and\nUncertainty', icon: 'gauge', d: 'Knowing when a model should abstain, under corruption and distribution shift.', papers: ['clear', 'rice', 'scar'] },
    { name: 'Evaluation\nand Auditing', icon: 'audit', d: 'Benchmarks and controls that say what a score can and cannot claim.', papers: ['gsb', 'decod', 'chrono', 'reversal', 'ageval', 'wm'] }
  ];

  var NS = 'http://www.w3.org/2000/svg';
  var R = { hub: 74, i0: 92, i1: 206, o0: 224, o1: 392 };
  var GAP = 7;
  function pt(r, a) { return [r * Math.cos(a), r * Math.sin(a)]; }
  function sector(r0, r1, a0, a1) {
    var g0 = GAP / r0, g1 = GAP / r1;
    var p1 = pt(r0, a0 + g0), p2 = pt(r1, a0 + g1), p3 = pt(r1, a1 - g1), p4 = pt(r0, a1 - g0);
    return 'M' + p1 + 'L' + p2 + 'A' + r1 + ' ' + r1 + ' 0 0 1 ' + p3 + 'L' + p4 + 'A' + r0 + ' ' + r0 + ' 0 0 0 ' + p1 + 'Z';
  }
  /* Pastel hue running clockwise from pink at the top, as in the lab figure. */
  function color(midFromTop) { var h = (330 + midFromTop / 360 * 300) % 360; return 'hsl(' + h.toFixed(0) + ',52%,80%)'; }
  function deep(midFromTop) { var h = (330 + midFromTop / 360 * 300) % 360; return 'hsl(' + h.toFixed(0) + ',45%,38%)'; }

  var svg = '<svg viewBox="-410 -410 820 820" role="img" aria-label="Research map: methods in the inner ring, application areas in the outer ring">' +
    '<defs><radialGradient id="rw-metal" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#d9d9d9"/><stop offset=".7" stop-color="#b9b9b9"/><stop offset="1" stop-color="#8e8e8e"/></radialGradient>' +
    '<filter id="rw-shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="3" dy="5" stdDeviation="5" flood-opacity=".28"/></filter></defs>' +
    '<circle r="402" fill="url(#rw-metal)" filter="url(#rw-shadow)"/><circle r="402" fill="none" stroke="#6f6f6f" stroke-width="2"/>';

  var segs = [];
  function ring(list, r0, r1, kind) {
    var n = list.length, step = 2 * Math.PI / n, out = '';
    list.forEach(function (s, i) {
      var a0 = -Math.PI / 2 + i * step, a1 = a0 + step, am = (a0 + a1) / 2, fromTop = (i + 0.5) * 360 / n;
      var id = kind + i, w = r1 - r0;
      var sz = kind === 'o' ? 64 : 42, lines = s.name.split('\n'), fs = kind === 'o' ? 15 : 12;
      var c = pt(r0 + w * 0.52, am), th = lines.length * fs * 1.1, gapY = kind === 'o' ? 8 : 5, top = c[1] - (sz + gapY + th) / 2;
      var ic = [c[0], top + sz / 2], lb = [c[0], top + sz + gapY + fs * 0.55];
      var dx = Math.cos(am) * 7, dy = Math.sin(am) * 7;
      out += '<g class="rw-seg" id="rw-' + id + '" data-id="' + id + '" tabindex="0" role="button" aria-label="' + s.name.replace('\n', ' ') + '" style="--dx:' + dx.toFixed(1) + 'px;--dy:' + dy.toFixed(1) + 'px;--deep:' + deep(fromTop) + '">' +
        '<path class="rw-shape" d="' + sector(r0, r1, a0, a1) + '" fill="' + color(fromTop) + '" stroke="#1d1d1d" stroke-width="2"/>' +
        '<g transform="translate(' + (ic[0] - sz / 2).toFixed(1) + ',' + (ic[1] - sz / 2).toFixed(1) + ') scale(' + (sz / 100) + ')">' + I[s.icon] + '</g>' +
        '<text x="' + lb[0].toFixed(1) + '" y="' + lb[1].toFixed(1) + '" font-size="' + fs + '" text-anchor="middle" dominant-baseline="middle">' +
        lines.map(function (l, k) { return '<tspan x="' + lb[0].toFixed(1) + '" dy="' + (k ? fs * 1.1 : 0) + '">' + l + '</tspan>'; }).join('') + '</text></g>';
      segs.push({ id: id, s: s, kind: kind });
      /* black joint on the track at each boundary, as in the lab figure */
      var j0 = pt(kind === 'o' ? R.o0 - 9 : R.i0 - 9, a0);
      out += '<rect x="' + (j0[0] - 5).toFixed(1) + '" y="' + (j0[1] - 5).toFixed(1) + '" width="10" height="10" fill="#1d1d1d" transform="rotate(' + (a0 * 180 / Math.PI).toFixed(1) + ' ' + j0[0].toFixed(1) + ' ' + j0[1].toFixed(1) + ')"/>';
    });
    return out;
  }
  svg += ring(outer, R.o0, R.o1, 'o') + ring(inner, R.i0, R.i1, 'i');
  function banner(y, t, w) { return '<g class="rw-banner"><rect x="' + (-w / 2) + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="7" fill="#fff" stroke="#1d1d1d" stroke-width="2.5"/><text y="' + (y + 1) + '" text-anchor="middle" dominant-baseline="middle" font-size="17" font-weight="700" font-style="italic">' + t + '</text></g>'; }
  svg += banner(-398, 'Application Areas', 190) + banner(-215, 'Methods', 110);
  svg += '<g class="rw-hub" tabindex="0" role="button" aria-label="Show everything"><circle r="' + R.hub + '" fill="#fff" stroke="#1d1d1d" stroke-width="3" filter="url(#rw-shadow)"/>' +
    '<g transform="translate(-22,-62) scale(.44)">' + I.hub + '</g>' +
    '<text y="6" text-anchor="middle" font-size="12.5" font-weight="700"><tspan x="0">Agentic</tspan><tspan x="0" dy="14">Vision-Language</tspan><tspan x="0" dy="14">Systems</tspan></text></g></svg>';

  host.innerHTML = '<div class="rw-figure">' + svg + '</div><div class="rw-panel" aria-live="polite"></div>';
  var panel = host.querySelector('.rw-panel'), all = host.querySelectorAll('.rw-seg'), current = null;

  function papersOf(seg) { return seg.s.papers; }
  function related(seg) {
    var mine = papersOf(seg);
    return segs.filter(function (o) { return o.kind !== seg.kind && o.s.papers.some(function (p) { return mine.indexOf(p) > -1; }); }).map(function (o) { return o.id; });
  }
  function light(seg) {
    if (!seg) { host.classList.remove('rw-focus'); all.forEach(function (g) { g.classList.remove('on', 'rel'); }); return; }
    var rel = related(seg);
    host.classList.add('rw-focus');
    all.forEach(function (g) { g.classList.toggle('on', g.dataset.id === seg.id); g.classList.toggle('rel', rel.indexOf(g.dataset.id) > -1); });
  }
  function show(seg) {
    if (!seg) {
      panel.innerHTML = '<p class="rw-kicker">Research map</p><h3>Methods inside, applications outside</h3><p>Hover a segment to see where a method is used, or click it for its papers.</p>' +
        '<p class="rw-count">' + inner.length + ' methods &middot; ' + outer.length + ' application areas &middot; ' + Object.keys(P).length + ' papers</p>';
      panel.style.removeProperty('--deep'); return;
    }
    var rel = related(seg).map(function (id) { var o = segs.filter(function (x) { return x.id === id; })[0]; return '<button type="button" class="rw-chip" data-go="' + id + '">' + o.s.name.replace('\n', ' ') + '</button>'; }).join('');
    panel.style.setProperty('--deep', host.querySelector('#rw-' + seg.id).style.getPropertyValue('--deep'));
    panel.innerHTML = '<p class="rw-kicker">' + (seg.kind === 'o' ? 'Application area' : 'Method') + '</p><h3>' + seg.s.name.replace('\n', ' ') + '</h3><p>' + seg.s.d + '</p>' +
      '<ul class="rw-papers">' + seg.s.papers.map(function (k) { return '<li><a href="' + P[k][1] + '" target="_blank" rel="noopener">' + P[k][0] + '</a></li>'; }).join('') + '</ul>' +
      (rel ? '<p class="rw-sub">' + (seg.kind === 'o' ? 'Methods used here' : 'Used in') + '</p><div class="rw-chips">' + rel + '</div>' : '');
    panel.querySelectorAll('.rw-chip').forEach(function (b) { b.addEventListener('click', function () { pick(b.dataset.go); }); });
  }
  function find(id) { return segs.filter(function (x) { return x.id === id; })[0]; }
  function pick(id) { current = id ? find(id) : null; light(current); show(current); }

  all.forEach(function (g) {
    var seg = find(g.dataset.id);
    g.addEventListener('mouseenter', function () { light(seg); if (!current) show(seg); });
    g.addEventListener('mouseleave', function () { light(current); if (!current) show(null); });
    g.addEventListener('click', function () { pick(current && current.id === seg.id ? null : seg.id); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.dispatchEvent(new Event('click')); } });
  });
  var hub = host.querySelector('.rw-hub');
  hub.addEventListener('click', function () { pick(null); });
  hub.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(null); } });
  show(null);
})();
