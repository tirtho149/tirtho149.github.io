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
    umod: ['U-Mod', 'https://tirtho149.github.io/umod/'],
    dental: ['Federated prompt selection for 3D dental imaging', 'https://tirtho149.github.io/feddental3d-icl/'],
    reversal: ['Reversal-stratified trial agreement', 'https://tirtho149.github.io/reversal-trials/'],
    handoffs: ['Structured Handoffs', 'https://tirtho149.github.io/clinician-handoffs/'],
    witness: ['Show the Reader a Witness', 'https://tirtho149.github.io/show-a-witness/'],
    silence: ['Electoral Silence', 'https://tirtho149.github.io/electoral-silence/'],
    gsb: ['GenomeSafeBench', 'https://genomesafebench.github.io/'],
    lbnf: ['LBN-F', 'https://lbn-f.github.io/'],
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

  /* Colour icons drawn in a 100 x 100 box, each set on a white badge. */
  var K = 'stroke="#263238" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
  var spotC = ['#3949ab', '#8e24aa', '#e53935', '#fb8c00', '#fdd835', '#43a047'];
  var I = {
    leaf: '<path ' + K + ' fill="#5cb85c" d="M14 86C12 44 42 14 88 12C88 56 60 86 14 86Z"/><path ' + K + ' fill="#86d17f" d="M14 86C30 60 52 40 88 12C86 40 70 70 14 86Z" opacity=".9"/><path stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round" d="M14 86L72 28M38 62L36 44M52 48L68 50"/>' +
      '<circle cx="60" cy="62" r="8" fill="#fdd835"/><circle cx="60" cy="62" r="5" fill="#8d4f1c"/><circle cx="73" cy="40" r="6" fill="#fdd835"/><circle cx="73" cy="40" r="3.6" fill="#8d4f1c"/><circle cx="46" cy="32" r="5" fill="#fdd835"/><circle cx="46" cy="32" r="3" fill="#8d4f1c"/>',
    bug: '<path fill="#9ccc65" ' + K + ' d="M8 92C30 70 40 40 34 6C52 30 54 64 30 92Z"/>' +
      '<path ' + K + ' fill="none" d="M44 50L28 40M44 62L26 62M46 74L30 86M76 50L92 40M76 62L94 62M74 74L90 86M54 22L46 8M66 22L74 8"/>' +
      '<ellipse ' + K + ' fill="#7cb342" cx="60" cy="60" rx="17" ry="26"/><path stroke="#33691e" stroke-width="3" d="M45 52H75M44 62H76M46 72H74"/><circle ' + K + ' fill="#6d4c41" cx="60" cy="28" r="10"/><circle cx="56" cy="26" r="2.6" fill="#fff"/><circle cx="64" cy="26" r="2.6" fill="#fff"/>',
    spots: (function () { var o = '<circle cx="50" cy="50" r="46" fill="#fce4ec" ' + K + '/>'; var k = 0; for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) { var x = 18 + c * 15 + (r % 2) * 7.5, y = 20 + r * 15; if ((x - 50) * (x - 50) + (y - 50) * (y - 50) < 1500) { o += '<circle cx="' + x + '" cy="' + y + '" r="6.2" fill="' + spotC[(r * 7 + c * 3) % 6] + '" stroke="#fff" stroke-width="1.5"/>'; k++; } } return o; })(),
    dna: '<path fill="none" stroke="#e53935" stroke-width="7" stroke-linecap="round" d="M30 8C30 30 70 34 70 50S30 70 30 92"/><path fill="none" stroke="#1e88e5" stroke-width="7" stroke-linecap="round" d="M70 8C70 30 30 34 30 50S70 70 70 92"/>' +
      '<path stroke="#fdd835" stroke-width="5" stroke-linecap="round" d="M36 18H50M44 32H50M44 68H50M36 82H50"/><path stroke="#43a047" stroke-width="5" stroke-linecap="round" d="M50 18H64M50 32H56M50 68H56M50 82H64"/>',
    microscope: '<rect ' + K + ' fill="#455a64" x="18" y="82" width="64" height="10" rx="3"/><path ' + K + ' fill="#78909c" d="M66 82C86 72 86 44 70 34L64 42C74 50 72 66 58 74Z"/>' +
      '<rect ' + K + ' fill="#4fc3f7" x="30" y="66" width="34" height="7" rx="2"/><path ' + K + ' fill="#90a4ae" d="M40 10L54 6L66 46L52 50Z"/><rect ' + K + ' fill="#263238" x="36" y="4" width="20" height="8" rx="2" transform="rotate(-16 46 8)"/><circle cx="58" cy="54" r="5" fill="#e53935"/>',
    steth: '<path fill="#ef5350" ' + K + ' d="M50 88C30 74 12 60 12 42C12 30 22 22 32 22C40 22 46 26 50 32C54 26 60 22 68 22C78 22 88 30 88 42C88 60 70 74 50 88Z"/>' +
      '<path fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="M18 50H36L42 38L50 64L56 46H82"/>',
    tooth: '<path ' + K + ' fill="#f48fb1" d="M14 40C14 26 30 20 50 20S86 26 86 40Z"/><path ' + K + ' fill="#ffffff" d="M24 22C34 10 44 18 50 18S66 10 76 22C86 34 80 50 76 60C72 72 72 92 64 92C56 92 58 68 50 68S44 92 36 92C28 92 28 72 24 60C20 50 14 34 24 22Z"/>' +
      '<path fill="#e3f2fd" d="M34 30C40 26 46 30 42 42C38 50 30 44 34 30Z"/><path fill="#29b6f6" d="M82 6L85 14L93 17L85 20L82 28L79 20L71 17L79 14Z"/><path fill="#29b6f6" d="M12 66L14 71L19 73L14 75L12 80L10 75L5 73L10 71Z"/>',
    candles: '<rect x="6" y="6" width="88" height="88" rx="10" fill="#263238"/><path stroke="#90a4ae" stroke-width="2.5" d="M24 20V80M44 14V64M64 30V84M82 18V58"/>' +
      '<rect x="17" y="36" width="14" height="30" rx="2" fill="#26a69a"/><rect x="37" y="24" width="14" height="28" rx="2" fill="#ef5350"/><rect x="57" y="44" width="14" height="30" rx="2" fill="#26a69a"/><rect x="75" y="24" width="14" height="22" rx="2" fill="#26a69a"/>' +
      '<path fill="none" stroke="#fdd835" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M14 74L38 58L58 66L84 34"/><path fill="#fdd835" d="M90 26L88 42L76 32Z"/>',
    agent: '<rect ' + K + ' fill="#81d4fa" x="6" y="14" width="66" height="52" rx="6"/><circle cx="56" cy="28" r="7" fill="#ffca28"/><path fill="#66bb6a" d="M7 64L28 38L42 52L52 44L71 64Z"/>' +
      '<circle ' + K + ' fill="rgba(255,255,255,.55)" cx="62" cy="62" r="18" stroke-width="5" stroke="#5e35b1"/><path stroke="#5e35b1" stroke-width="9" stroke-linecap="round" d="M76 76L90 90"/><path stroke="#5e35b1" stroke-width="3.5" stroke-linecap="round" d="M55 62H69M62 55V69"/>',
    memory: '<path ' + K + ' fill="#7e57c2" d="M18 22V78C18 86 32 92 50 92S82 86 82 78V22Z"/><path fill="#9575cd" d="M18 42C18 48 32 52 50 52S82 48 82 42V58C82 64 68 68 50 68S18 64 18 58Z"/>' +
      '<ellipse ' + K + ' fill="#b39ddb" cx="50" cy="22" rx="32" ry="12"/><circle cx="68" cy="40" r="3.4" fill="#69f0ae"/><circle cx="68" cy="60" r="3.4" fill="#69f0ae"/><circle cx="68" cy="80" r="3.4" fill="#ffd740"/>',
    loop: '<path fill="none" stroke="#ff7043" stroke-width="9" stroke-linecap="round" d="M80 46A31 31 0 0 0 26 28"/><path fill="#ff7043" d="M14 22L34 16L30 38Z"/>' +
      '<path fill="none" stroke="#26a69a" stroke-width="9" stroke-linecap="round" d="M20 54A31 31 0 0 0 74 72"/><path fill="#26a69a" d="M86 78L66 84L70 62Z"/>' +
      '<path ' + K + ' fill="#e53935" d="M43 36H57L64 43V57L57 64H43L36 57V43Z"/><path stroke="#fff" stroke-width="3" d="M44 50H56"/>',
    fed: '<path stroke="#90a4ae" stroke-width="3.5" stroke-dasharray="5 4" d="M50 34L20 72M50 34V76M50 34L80 72"/>' +
      '<rect ' + K + ' fill="#1e88e5" x="34" y="8" width="32" height="28" rx="5"/><path stroke="#bbdefb" stroke-width="3" d="M40 17H60M40 25H54"/>' +
      '<circle ' + K + ' fill="#43a047" cx="18" cy="78" r="12"/><circle ' + K + ' fill="#fb8c00" cx="50" cy="84" r="12"/><circle ' + K + ' fill="#8e24aa" cx="82" cy="78" r="12"/>',
    gauge: '<path fill="#e53935" d="M8 70A42 42 0 0 1 22 40L35 52A24 24 0 0 0 26 70Z"/><path fill="#fdd835" d="M22 40A42 42 0 0 1 78 40L65 52A24 24 0 0 0 35 52Z"/><path fill="#43a047" d="M78 40A42 42 0 0 1 92 70H74A24 24 0 0 0 65 52Z"/>' +
      '<path stroke="#263238" stroke-width="5" stroke-linecap="round" d="M50 70L72 36"/><circle cx="50" cy="70" r="7" fill="#263238"/><rect x="24" y="80" width="52" height="10" rx="5" fill="#90a4ae"/>',
    audit: '<rect ' + K + ' fill="#ffcc80" x="12" y="10" width="56" height="80" rx="6"/><rect fill="#fff" x="19" y="20" width="42" height="64" rx="3"/><rect ' + K + ' fill="#8d6e63" x="28" y="4" width="24" height="12" rx="3"/>' +
      '<path fill="none" stroke="#43a047" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M24 36L29 41L38 30M24 56L29 61L38 50"/><path stroke="#b0bec5" stroke-width="3.5" stroke-linecap="round" d="M43 36H56M43 56H56M24 74H48"/>' +
      '<path ' + K + ' fill="#1e88e5" d="M70 52L92 58V72C92 84 82 92 76 94C70 92 56 84 56 72V58Z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M64 72L70 78L82 64"/>',
    hub: '<path ' + K + ' fill="#fff" d="M4 50C20 22 80 22 96 50C80 78 20 78 4 50Z"/><circle cx="50" cy="50" r="20" fill="#26a69a"/><circle cx="50" cy="50" r="10" fill="#263238"/><circle cx="56" cy="44" r="4" fill="#fff"/>' +
      '<path stroke="#7e57c2" stroke-width="2.5" d="M14 18L30 30M86 18L70 30M50 4V18"/><circle cx="14" cy="18" r="5" fill="#7e57c2"/><circle cx="86" cy="18" r="5" fill="#ff7043"/><circle cx="50" cy="4" r="5" fill="#fdd835"/>'
  };
  function badge(icon, cx, cy, sz, ring) {
    var r = sz * 0.6;
    return '<circle class="rw-badge" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#fff" stroke="' + ring + '" stroke-width="2.5" filter="url(#rw-badge)"/>' +
      '<g transform="translate(' + (cx - sz * 0.42).toFixed(1) + ',' + (cy - sz * 0.42).toFixed(1) + ') scale(' + (sz * 0.84 / 100).toFixed(3) + ')">' + I[icon] + '</g>';
  }

  /* Outer ring: application areas. Inner ring: methods. Order is clockwise from the top. */
  var outer = [
    { name: 'Crop Disease\nDiagnosis', icon: 'leaf', d: 'Agents and frozen VLMs that diagnose crop disease from field photos, and what a season of drift costs them.', papers: ['sage', 'mace', 'vibes', 'ageval', 'rice'] },
    { name: 'Plant\nPhenotyping', icon: 'bug', d: 'Scoring fall armyworm leaf injury on the 1 to 9 scale breeders use, from one whorl photo.', papers: ['scar', 'ageval'] },
    { name: 'Spatial\nTranscriptomics', icon: 'spots', d: 'Predicting gene expression for each tissue spot from a histology image.', papers: ['adept', 'mist', 'mint'] },
    { name: 'Genomics\nand Omics', icon: 'dna', d: 'Gene- and pathway-level learning, and privacy audits of synthetic single-cell data.', papers: ['biomor', 'gsb', 'traps'] },
    { name: 'Computational\nPathology', icon: 'microscope', d: 'Which molecular signal pathology foundation models really carry, tested with controls.', papers: ['decod', 'adept', 'mint'] },
    { name: 'Medical\nReasoning', icon: 'steth', d: 'Calibrated medical VLM reasoning, multi-agent review loops and world models scored on reversed trials.', papers: ['clear', 'loops', 'reversal', 'handoffs'] },
    { name: 'Dental and\n3D Imaging', icon: 'tooth', d: 'Privacy-preserving federated learning across 2D and 3D dental scans.', papers: ['dental'] },
    { name: 'Finance and\nMarkets', icon: 'candles', d: 'World models for markets, walk-forward tests and LLM reads of business pitches.', papers: ['axiom', 'wm', 'jbim'] }
  ];
  var inner = [
    { name: 'Agentic\nTool Use', icon: 'agent', d: 'Models that choose which record to search, which to open and which region to zoom, under a call budget.', papers: ['vibes', 'sage', 'loops'] },
    { name: 'Retrieval\nand Memory', icon: 'memory', d: 'Grounding answers in retrieved sources and labeled memories instead of model weights alone.', papers: ['sage', 'mace', 'dental'] },
    { name: 'Adaptive\nCompute', icon: 'loop', d: 'Mixture-of-recursions and learned early stopping: spend compute where the input needs it.', papers: ['biomor', 'adept'] },
    { name: 'Federated\nLearning', icon: 'fed', d: 'One-round federated learning across heterogeneous encoders without alignment.', papers: ['fedq', 'dental'] },
    { name: 'Calibration and\nUncertainty', icon: 'gauge', d: 'Knowing when a model should abstain, under corruption and distribution shift.', papers: ['clear', 'rice', 'scar'] },
    { name: 'Evaluation\nand Auditing', icon: 'audit', d: 'Benchmarks and controls that say what a score can and cannot claim.', papers: ['gsb', 'lbnf', 'umod', 'decod', 'chrono', 'reversal', 'witness', 'silence', 'ageval', 'wm'] }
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
    '<filter id="rw-badge" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-opacity=".3"/></filter><filter id="rw-shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="3" dy="5" stdDeviation="5" flood-opacity=".28"/></filter></defs>' +
    '<circle r="402" fill="url(#rw-metal)" filter="url(#rw-shadow)"/><circle r="402" fill="none" stroke="#6f6f6f" stroke-width="2"/>';

  var segs = [];
  function ring(list, r0, r1, kind) {
    var n = list.length, step = 2 * Math.PI / n, out = '';
    list.forEach(function (s, i) {
      var a0 = -Math.PI / 2 + i * step, a1 = a0 + step, am = (a0 + a1) / 2, fromTop = (i + 0.5) * 360 / n;
      var id = kind + i, w = r1 - r0;
      var sz = kind === 'o' ? 70 : 46, lines = s.name.split('\n'), fs = kind === 'o' ? 15 : 12;
      var c = pt(r0 + w * 0.52, am), th = lines.length * fs * 1.1, gapY = kind === 'o' ? 14 : 9, top = c[1] - (sz + gapY + th) / 2;
      var ic = [c[0], top + sz / 2], lb = [c[0], top + sz + gapY + fs * 0.55];
      var dx = Math.cos(am) * 7, dy = Math.sin(am) * 7;
      out += '<g class="rw-seg" id="rw-' + id + '" data-id="' + id + '" tabindex="0" role="button" aria-label="' + s.name.replace('\n', ' ') + '" style="--dx:' + dx.toFixed(1) + 'px;--dy:' + dy.toFixed(1) + 'px;--deep:' + deep(fromTop) + '">' +
        '<path class="rw-shape" d="' + sector(r0, r1, a0, a1) + '" fill="' + color(fromTop) + '" stroke="#1d1d1d" stroke-width="2"/>' +
        badge(s.icon, ic[0], ic[1], sz, deep(fromTop)) +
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
    '<g transform="translate(-26,-60) scale(.52)">' + I.hub + '</g>' +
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
      panel.innerHTML = '<p class="rw-kicker">Research map</p><h3>Methods inside, applications outside</h3><p>Hover a segment to see where a method is used. Click it to list its papers here and filter the paper list below.</p>' +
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

  /* The wheel filters the paper list below, the role the theme boxes used to play. */
  function cardFor(url) {
    var a = document.querySelector('#publications .pub-title a[href="' + url + '"]');
    return a ? a.closest('.pub-card') : null;
  }
  var countEl = document.getElementById('pub-count'), savedCount = null;
  function filterList(seg) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('#publications .pub-card'));
    var keep = seg ? seg.s.papers.map(function (k) { return cardFor(P[k][1]); }).filter(Boolean) : null;
    cards.forEach(function (c) { c.classList.toggle('rw-hidden', !!keep && keep.indexOf(c) < 0); });
    document.querySelectorAll('#publications .pub-theme-head').forEach(function (h) {
      var n = h.nextElementSibling, any = false;
      while (n && !n.classList.contains('pub-theme-head')) { if (n.classList.contains('pub-card') && !n.classList.contains('rw-hidden') && !n.classList.contains('is-hidden')) any = true; n = n.nextElementSibling; }
      h.classList.toggle('rw-hidden', !!keep && !any);
    });
    if (countEl) {
      if (keep) { if (savedCount === null) savedCount = countEl.textContent; countEl.textContent = keep.length + ' papers on ' + seg.s.name.replace('\n', ' '); }
      else if (savedCount !== null) { countEl.textContent = savedCount; savedCount = null; }
    }
    return keep ? keep.length : 0;
  }
  function jump() {
    var first = document.querySelector('#publications .pub-card:not(.rw-hidden):not(.is-hidden)');
    if (first) window.scrollTo({ top: first.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
  }
  function pick(id) {
    current = id ? find(id) : null; light(current); show(current);
    var n = filterList(current);
    if (current) {
      var bar = document.createElement('div'); bar.className = 'rw-actions';
      bar.innerHTML = '<button type="button" class="rw-btn rw-go">Jump to the ' + n + ' papers <i class="fas fa-arrow-down"></i></button><button type="button" class="rw-btn rw-all">Show all papers</button>';
      panel.appendChild(bar);
      bar.querySelector('.rw-go').addEventListener('click', jump);
      bar.querySelector('.rw-all').addEventListener('click', function () { pick(null); });
    }
  }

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
