(function () {
  var main = document.getElementById('main'), $ = function (id) { return document.getElementById(id); };
  var PER = 6, MAXF = 5;
  var G, timer, clockOn = true, hard = false; // hard = no binder in any quarter

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ordinal(n) { return ['1st', '2nd', '3rd', '4th'][n]; }
  function bestKey(h) { return h ? 'offbrand-desk-hard' : 'offbrand-desk'; }
  function getBest(h) { try { return +localStorage.getItem(bestKey(h)) || 0; } catch (e) { return 0; } }

  // The two bonus rounds as their own games. each = points per round.
  var SOLO = {
    paint: { name: 'The Paint Shop', unit: 'Color', n: 5, each: 5, key: 'offbrand-paint', go: function () { paint(0); }, ranks: ['Master mixer', 'Steady roller', 'Apprentice painter', 'Paint by guessing'] },
    line: { name: 'The Lineup', unit: 'Logo', n: 10, each: 2, key: 'offbrand-lineup', go: function () { lineup(0); }, ranks: ['Star witness', 'Sharp eye', 'Shaky witness', 'You let them all walk'] }
  };
  function soloBest(k) { try { return +localStorage.getItem(SOLO[k].key) || 0; } catch (e) { return 0; } }

  /* ---------- scoreboard ---------- */
  function board() {
    $('board').hidden = false;
    $('board').classList.toggle('solo', !!G.solo); $('bl').textContent = G.solo ? SOLO[G.solo].unit : 'Quarter';
    $('bq').textContent = G.solo ? G.at + 1 + '/' + G.n : G.q + 1; $('bs').textContent = G.score;
    var s = Math.max(0, Math.ceil(G.time)); $('bt').textContent = clockOn ? Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) : '-:--';
    $('bt').parentNode.classList.toggle('low', clockOn && G.run && s <= 20);
    $('bf').innerHTML = [0, 1, 2, 3, 4].map(function (i) { return '<i class="' + (i < G.fouls ? 'on' : '') + '"></i>'; }).join('');
    $('bf').setAttribute('aria-label', G.fouls + ' of 5 fouls');
  }
  function tick() {
    if (!G || !G.run || $('hold').open || !clockOn || document.hidden) return;
    G.time -= .2; board();
    if (G.time <= 0) { G.run = false; endQuarter(true); }
  }

  /* ---------- pictures ---------- */
  function art(c, cls) { return c.img ? '<img class="art ' + (cls || '') + (c.fx ? ' f-' + c.fx : '') + (c.crop ? ' cropped' : '') + '" src="img/' + c.img + '.webp" alt="Submitted artwork">' : ''; }
  function light(hex) { var n = parseInt(hex.slice(1).replace(/^(.)(.)(.)$/, '$1$1$2$2$3$3'), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 140; }
  var DRAW = {
    sign: function (c) { return '<div class="paper sign" style="background:' + c.bg + '">' + (c.typed ? '<div class="typed" style="font-family:' + c.typeFont.replace(/"/g, '') + ';color:' + (c.ink || '#002147') + '">' + esc(c.typed) + '</div>' : art(c)) + '<p class="line" style="color:' + (light(c.bg) ? '#1d1a17' : '#fff') + '">' + esc(c.line) + '</p></div>'; },
    banner: function (c) { return '<div class="paper banner' + (c.full ? ' full' : '') + '" style="background:' + c.bg + '">' + art(c) + '<p class="line" style="color:' + (light(c.bg) ? '#1d1a17' : '#fff') + '">' + esc(c.line) + '</p></div>'; },
    jersey: function (c) {
      return '<div class="jersey"><svg viewBox="0 0 400 420" aria-hidden="true"><path d="M128 14 34 62 4 168l62 20 14-34v252h240V154l14 34 62-20-30-106-94-48c-14 38-130 38-144 0z" fill="' + c.fill + '" stroke="#0003" stroke-width="2"/><path d="M128 14c14 38 130 38 144 0M4 168l62 20M396 168l-62 20M80 394h240" fill="none" stroke="' + c.trim + '" stroke-width="13"/></svg>' +
        '<div class="in' + (c.num ? '' : ' solo') + '">' + art(c) + (c.num ? '<b style="color:' + (c.numc || c.trim) + '">' + c.num + '</b>' : '') + '</div>' + (c.note ? '<div class="pin">' + esc(c.note) + '</div>' : '') + '</div>';
    },
    mug: function (c) { return '<div class="mug"><svg viewBox="0 0 235 400" aria-hidden="true"><rect x="8" y="10" width="219" height="34" rx="9" fill="#777c82"/><path d="M18 44h199l-24 336q-2 12-14 12H56q-12 0-14-12z" fill="' + c.fill + '"/><path d="M34 60l20 300" stroke="#fff3" stroke-width="9"/></svg>' + art(c) + '</div>'; },
    letter: function (c) { return '<div class="paper letter">' + art(c, /sb_(dist|alter)/.test(c.img) ? 'wide' : '') + '<h3' + (c.headFont ? ' style="font-family:' + c.headFont.replace(/"/g, '') + ';font-weight:400"' : '') + '>' + esc(c.head) + '</h3><p>' + esc(c.body) + '</p><i></i></div>'; },
    clip: function (c) { return '<div class="clip"><h3>' + esc(c.hed) + '</h3><p>' + esc(c.body) + '</p></div>'; },
    mic: function (c) { return '<div class="paper mic">' + esc(c.body) + '</div>'; },
    order: function (c) { return '<div class="order"><h3><span>Print order</span><span>No. ' + c.no + '</span></h3><p class="it">' + esc(c.item) + '</p>' + art(c) + '<table>' + c.rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td><b>' + esc(r[1]) + '</b></td></tr>'; }).join('') + '</table></div>'; }
  };

  /* ---------- game flow ---------- */
  // Every game deals the schools into new quarters. A quarter keeps its size; the 4th is always everyone.
  function shuffleSchools() { var all = shuffle(Object.keys(BINDER)); return SHIFTS.map(function (s) { return s.schools && all.splice(0, s.schools.length); }); }
  function start() { G = { schools: shuffleSchools(), q: 0, score: 0, fouls: 0, used: {}, paints: shuffle(PAINTS), log: [], stats: { calls: 0, right: 0, cites: 0, paint: 0, line: 0 } }; preQuarter(); }
  function deal() {
    var sc = G.schools[G.q], per = {}, yes = Math.random() < .5 ? 2 : 3, want = [yes, PER - yes], out = [];
    function take(list) { shuffle(list).forEach(function (c) { var bad = c.r ? 1 : 0; if (want[bad] > 0 && (per[c.s] || 0) < 2 && out.indexOf(c) < 0) { want[bad]--; per[c.s] = (per[c.s] || 0) + 1; out.push(c); } }); }
    var pool = CASES.filter(function (c) { return !sc || sc.indexOf(c.s) > -1; });
    take(pool.filter(function (c) { return !G.used[CASES.indexOf(c)]; })); take(pool);
    out.forEach(function (c) { G.used[CASES.indexOf(c)] = 1; c.no = 1000 + CASES.indexOf(c) * 37; });
    return shuffle(out);
  }
  function preQuarter() {
    var s = SHIFTS[G.q], sc = G.schools[G.q]; G.run = false; G.time = s.time; G.at = 0; G.save = { score: G.score, fouls: G.fouls, log: G.log.slice(), stats: Object.assign({}, G.stats) }; board();
    main.innerHTML = '<div class="card"><h2>' + ordinal(G.q) + ' quarter</h2>' + (sc ?
      '<p>Six submissions from these schools. ' + (hard ? 'No binder, so you\'ll see a school\'s rules only after you stamp.' : 'The binder has their rules, so use it. Or don\'t, if you already know.') + '</p><ul class="roll">' + sc.map(function (k) { return '<li style="--c:' + BINDER[k].c + '">' + BINDER[k].name + '</li>'; }).join('') + '</ul>' :
      (hard ? '<p>Every school is in play. Still no binder.</p>' : '<p>Every school is in play, and somebody borrowed the binder.</p><p>You\'ll see a school\'s rules only after you stamp. Trust yourself.</p>')) +
      '<div class="row"><button class="btn" id="go">Start the clock</button></div></div>';
    $('go').onclick = function () { G.deck = deal(); G.deck.forEach(function (c) { if (c.img) new Image().src = 'img/' + c.img + '.webp'; }); G.tab = sc ? sc[0] : null; nextCase(); };
    $('go').focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  function nextCase() {
    if (!G) return;
    if (G.at >= G.deck.length) return endQuarter(false);
    var c = G.c = G.deck[G.at]; G.phase = 'judge'; G.run = true;
    main.innerHTML = '<div class="desk"><section class="work"><div class="case" id="case"><div class="tag"><b>' + BINDER[c.s].name + '</b>From: ' + esc(c.from) + '</div>' + DRAW[c.k](c) + '</div><div id="slot"><div class="tools"><button class="stamp y" id="yes"><b>Approve</b></button><button class="bindbtn" id="bb">Binder</button><button class="stamp n" id="no"><b>Reject</b></button></div></div></section><aside class="binder" id="binder" aria-label="Rule binder"></aside></div>';
    $('yes').onclick = function () { judge(false); }; $('no').onclick = function () { judge(true); };
    $('bb').onclick = function () { $('binder').classList.add('open'); };
    binder(); board(); window.scrollTo(0, 0);
  }
  function binder(mode, pick) {
    var b = $('binder'), sc = G.schools[G.q], c = G.c, k = mode ? c.s : G.tab, h = '<button class="closeb" id="cb">Close</button>';
    if ((hard || !sc) && !mode) { b.innerHTML = h + '<div class="shut"><p>Borrowed the binder. Back Monday.<br>You know this stuff anyway!</p></div>'; }
    else {
      var B = BINDER[k];
      h += '<div class="tabs" role="tablist">' + (sc || [k]).map(function (s) { return '<button role="tab" style="--c:' + BINDER[s].c + '" data-s="' + s + '" aria-selected="' + (s === k) + '"' + (mode ? ' disabled' : '') + '>' + BINDER[s].name.replace('Omaha ', '').replace(' Catholic', '') + '</button>'; }).join('') + '</div><div class="sheet">' +
        (mode === 'cite' ? '<p class="cite">\u2713 Right! Now, which rule did it break?</p>' : '') + '<h2>' + B.name + '</h2><ol>' +
        Object.keys(B.rules).map(function (r) { return mode === 'cite' ? '<li><button data-r="' + r + '">' + esc(B.rules[r]) + '</button></li>' : '<li class="' + (mode === 'done' ? (r === c.r ? 'hit' : r === pick ? 'miss' : '') : '') + '"><span>' + esc(B.rules[r]) + '</span></li>'; }).join('') + '</ol>' +
        (mode === 'cite' ? '' : '<div class="oks"><b>Allowed</b>' + B.ok.map(function (o) { return '<p>' + esc(o) + '</p>'; }).join('') + '</div>') + '</div>';
      b.innerHTML = h;
      b.querySelectorAll('[data-s]').forEach(function (t) { t.onclick = function () { G.tab = t.dataset.s; binder(); }; });
      b.querySelectorAll('[data-r]').forEach(function (t) { t.onclick = function () { cite(t.dataset.r); }; });
    }
    $('cb').onclick = function () { b.classList.remove('open'); };
    if (mode === 'cite') $('cb').hidden = true;
  }
  /* One look for every result: green check is right, red X is wrong, amber is half right. */
  function verdict(kind, head, body, btn) {
    return '<div class="ruling ' + kind + '" role="status"><i class="ico" aria-hidden="true">' + (kind === 'foul' ? '\u2717' : '\u2713') + '</i><div><strong>' + head + '</strong>' + body + '</div><button class="btn alt" id="nx">' + btn + '</button></div>';
  }
  function pop(id, txt, kind) {
    var p = $(id).parentNode, e = document.createElement('em'); p.querySelectorAll('em').forEach(function (x) { x.remove(); });
    e.className = kind; e.textContent = txt; e.setAttribute('aria-hidden', 'true'); p.appendChild(e); setTimeout(function () { e.remove(); }, 1400);
  }
  function judge(reject) {
    if (G.phase !== 'judge') return; G.run = false;
    var c = G.c, ok = reject === !!c.r, m = document.createElement('div');
    m.className = 'mark ' + (reject ? 'n' : 'y'); m.textContent = reject ? 'Rejected' : 'Approved'; $('case').appendChild(m);
    G.stats.calls++;
    if (ok) { G.score += reject ? 2 : 3; G.stats.right++; } else G.fouls++;
    board(); pop(ok ? 'bs' : 'bf', ok ? (reject ? '+2' : '+3') : 'Foul', ok ? 'good' : 'bad');
    if (ok && reject) {
      G.phase = 'cite'; $('slot').innerHTML = '<div class="ruling good" role="status"><i class="ico" aria-hidden="true">\u2713</i><div><strong>Right! +2</strong>It does break a rule. Pick which one in the binder for 1 more.</div></div>'; binder('cite'); $('binder').classList.add('open');
      $('binder').querySelector('[data-r]').focus({ preventScroll: true }); return;
    }
    if (!ok) { var g = document.createElement('div'); g.className = 'gripe'; g.textContent = reject ? shuffle(['You rejected WHAT? We followed the guide to the letter.', 'This was fine. We checked it twice. We\'re telling everyone.', 'Approved by the school, rejected by you. Bold.'])[0] : shuffle(['Who let this go out?? It\'s on 400 shirts now.', 'The art teacher is crying. Please look closer.', 'It\'s already on the gym wall. In permanent paint.', 'My grandson is 9 and he noticed.'])[0]; $('case').appendChild(g); }
    ruled(ok ? 'good' : 'foul', ok ? 'Right! +3' : reject ? 'Wrong. That one was allowed' : 'Wrong. That one broke a rule', reject);
  }
  function cite(r) {
    if (G.phase !== 'cite') return;
    var ok = r === G.c.r; if (ok) { G.score++; G.stats.cites++; } board(); if (ok) pop('bs', '+1', 'good');
    G.pick = r; ruled(ok ? 'good' : 'half', ok ? 'Right rule! +1' : 'Right call, wrong rule', true);
  }
  function ruled(kind, head, rejected) {
    G.phase = 'done'; G.log.push(kind !== 'foul'); binder('done', G.pick); G.pick = null; $('binder').classList.remove('open');
    $('slot').innerHTML = verdict(kind, head, esc(G.c.why), 'Next');
    $('nx').onclick = function () {
      if (G.phase !== 'done') return; G.phase = 'leaving'; G.at++;
      if (G.fouls >= MAXF) return fouledOut();
      $('case').className = 'case ' + (rejected ? 'out-n' : 'out-y'); setTimeout(nextCase, 260);
    };
    $('nx').focus({ preventScroll: true }); $('slot').scrollIntoView({ block: 'nearest' });
  }
  function fouledOut() {
    G.run = false;
    main.innerHTML = '<div class="card"><h2>You fouled out</h2><p>Five bad calls. The boosters are in the parking lot, and they brought signs. Unapproved ones.</p><p>You can run the ' + ordinal(G.q) + ' quarter back with new paperwork and two fouls.</p><div class="row"><button class="btn" id="re">Replay the quarter</button><button class="btn alt" id="hm">Go home</button></div></div>';
    $('re').onclick = function () { G.score = G.save.score; G.fouls = Math.min(2, G.save.fouls); G.log = G.save.log; G.stats = G.save.stats; preQuarter(); };
    $('hm').onclick = title; $('re').focus({ preventScroll: true });
  }
  function endQuarter(buzzer) {
    G.run = false; G.phase = 'over'; var left = G.deck.length - G.at;
    if (G.q === 3) return finish(buzzer && left);
    var half = G.q === 1;
    main.innerHTML = '<div class="card"><h2>' + (buzzer ? 'Buzzer!' : half ? 'Halftime' : 'End of the ' + ordinal(G.q)) + '</h2><p>' + (buzzer ? (left === 1 ? 'One submission was' : left + ' submissions were') + ' still on the desk. No fouls for those, but no points either.' : 'The desk is clear, and you have ' + G.score + (G.score === 1 ? ' point.' : ' points.')) + '</p><p>' +
      (half ? '<b>Bonus: The Lineup.</b> Four logos walk in. Three have been tampered with. Pick the real one. Four rounds, 2 points each.' : '<b>Bonus: Repaint center court.</b> The paint shop lost its formulas. Mix two school colors from memory, for up to 5 points each. You start in the neighborhood, and you get three tries with hints.') +
      '</p><div class="row"><button class="btn" id="bo">' + (half ? 'Bring them in' : 'Grab a roller') + '</button><button class="btn alt" id="sk">Skip it</button></div></div>';
    $('bo').onclick = function () { if (half) { G.lu = shuffle(LINEUP).slice(0, 4); lineup(0); } else paint(0); };
    $('sk').onclick = after; $('bo').focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  function after() { if (G.solo) return soloEnd(); G.q++; preQuarter(); }
  function solo(k) {
    G = { solo: k, n: SOLO[k].n, at: 0, score: 0, fouls: 0, time: 0, run: false, log: [], stats: { paint: 0, line: 0 }, paints: shuffle(PAINTS), lu: shuffle(LINEUP).slice(0, SOLO[k].n) };
    SOLO[k].go();
  }
  function soloEnd() {
    var k = G.solo, S = SOLO[k], s = G.score, max = S.n * S.each, f = s / max, old = soloBest(k), other = k === 'paint' ? 'line' : 'paint';
    var rank = S.ranks[f >= .9 ? 0 : f >= .7 ? 1 : f >= .4 ? 2 : 3];
    if (s > old) try { localStorage.setItem(S.key, s); } catch (e) {}
    main.innerHTML = '<div class="card"><div class="final">' + s + '</div><h2>' + rank + '</h2><p>' + s + ' of ' + max + ' points in ' + S.name + '.' + (s > old && old ? ' New personal best.' : '') + '</p><ul class="tally">' + G.log.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><b>' + x[1] + '</b></li>'; }).join('') + '</ul><div class="row"><button class="btn" id="ag">Play again</button><button class="btn alt" id="ot">Try ' + SOLO[other].name + '</button><button class="btn alt" id="sh">Copy my score</button><button class="btn alt" id="hm">Go home</button></div></div>';
    $('ag').onclick = function () { solo(k); }; $('ot').onclick = function () { solo(other); }; $('hm').onclick = title;
    share('Off Brand: ' + S.name + '\n' + rank + ', ' + s + '/' + max + '\n' + G.log.map(function (x) { return x[2]; }).join(''));
    $('ag').focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  function share(text) {
    $('sh').onclick = function () {
      var t = text + '\n' + location.href.split('#')[0], d = function () { $('sh').textContent = 'Copied'; }, f = function () { window.prompt('Copy your score:', t); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(d, f); else f();
    };
  }

  /* ---------- bonus: paint ---------- */
  function hsb(hex) { var n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, M = Math.max(r, g, b), d = M - Math.min(r, g, b), h = !d ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, M ? d / M * 100 : 0, M * 100]; }
  function rgb(c) { var h = c[0] / 60, s = c[1] / 100, v = c[2] / 100; return [5, 3, 1].map(function (n) { var k = (n + h) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255); }); }
  function hex(c) { return '#' + rgb(c).map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('').toUpperCase(); }
  function lab(c) { var l = rgb(c).map(function (x) { x /= 255; return x > .04045 ? Math.pow((x + .055) / 1.055, 2.4) : x / 12.92; }), f = [[.4124, .3576, .1805, .95047], [.2126, .7152, .0722, 1], [.0193, .1192, .9505, 1.08883]].map(function (m) { var t = (m[0] * l[0] + m[1] * l[1] + m[2] * l[2]) / m[3]; return t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; }); return [116 * f[1] - 16, 500 * (f[0] - f[1]), 200 * (f[1] - f[2])]; }
  function match(a, b) { a = lab(a); b = lab(b); return Math.max(0, Math.round(100 - Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 1.1)); }
  function pts(p) { return p >= 92 ? 5 : p >= 84 ? 4 : p >= 74 ? 3 : p >= 60 ? 2 : 1; }
  function hueName(h) { h = (h + 360) % 360; return h < 12 || h >= 345 ? 'red' : h < 42 ? 'orange' : h < 68 ? 'yellow' : h < 160 ? 'green' : h < 195 ? 'teal' : h < 250 ? 'blue' : h < 295 ? 'purple' : 'pink'; }
  function hint(m, t) {
    var dh = (t[0] - m[0] + 540) % 360 - 180, o = [];
    if (Math.abs(dh) > 4 && t[1] > 8) { var to = hueName(m[0]); for (var a = 5; a <= 100 && to === hueName(m[0]); a += 5) to = hueName(m[0] + (dh > 0 ? a : -a)); o.push([Math.abs(dh) * 2, 'Nudge the color toward ' + to + '.']); }
    if (Math.abs(t[2] - m[2]) > 3) o.push([Math.abs(t[2] - m[2]) * 1.5, t[2] > m[2] ? 'It needs to be brighter.' : 'It needs to be darker.']);
    if (Math.abs(t[1] - m[1]) > 4) o.push([Math.abs(t[1] - m[1]), t[1] > m[1] ? 'Make it richer.' : 'Tone down the richness.']);
    o.sort(function (a, b) { return b[0] - a[0]; });
    return o.slice(0, 2).map(function (x) { return x[1]; }).join(' ') || 'You\'d need a lab to tell them apart.';
  }
  function paint(i) {
    var N = G.solo ? G.n : 2; if (G.solo) G.at = i;
    var p = G.paints.shift() || shuffle(PAINTS)[0], t = hsb(p[2]), sg = function () { return Math.random() < .5 ? -1 : 1; }, cl = function (v) { return Math.round(Math.max(0, Math.min(100, v))); };
    var mix = [Math.round((t[0] + sg() * (8 + Math.random() * 8) + 360) % 360), cl(t[1] > 75 ? t[1] - 11 - Math.random() * 9 : t[1] + sg() * (9 + Math.random() * 8)), cl(t[2] > 75 ? t[2] - 9 - Math.random() * 8 : t[2] + sg() * (7 + Math.random() * 7))], tries = 3, best = 0, bestMix = mix.slice();
    main.innerHTML = '<div class="paint"><div class="circle" id="ci"></div><div class="mixer"><h2>' + esc(p[0]) + ' ' + esc(p[1]) + '</h2><p>Color ' + (i + 1) + ' of ' + N + '. Mix it from memory.</p><label>Color<input type="range" id="m0" min="0" max="359"></label><label>Richness<input type="range" id="m1" min="0" max="100"></label><label>Brightness<input type="range" id="m2" min="0" max="100"></label><div class="code"><span id="cl">Your mix</span><output id="cx" for="m0 m1 m2"></output></div><div class="hint" id="hi" role="status">Three tries. Your best one counts.</div><div class="row" id="pr"><button class="btn" id="tr">Try it</button></div></div></div>';
    function draw() {
      $('ci').style.setProperty('--mine', hex(mix)); $('cx').textContent = hex(mix);
      $('m0').style.setProperty('--t', 'linear-gradient(90deg,' + [0, 60, 120, 180, 240, 300, 359].map(function (h) { return hex([h, Math.max(mix[1], 35), Math.max(mix[2], 45)]); }).join() + ')');
      $('m1').style.setProperty('--t', 'linear-gradient(90deg,' + hex([mix[0], 0, mix[2]]) + ',' + hex([mix[0], 100, mix[2]]) + ')');
      $('m2').style.setProperty('--t', 'linear-gradient(90deg,#000,' + hex([mix[0], mix[1], 100]) + ')');
    }
    [0, 1, 2].forEach(function (j) { $('m' + j).value = mix[j]; $('m' + j).oninput = function () { mix[j] = +this.value; draw(); }; });
    function done() {
      var n = pts(best); G.score += n; G.stats.paint += n; board(); pop('bs', '+' + n, 'good');
      if (G.solo) G.log.push([p[0] + ' ' + p[1], best + '%, +' + n, n >= 4 ? '🟩' : n === 3 ? '🟨' : '🟥']);
      mix = bestMix; draw(); $('cl').textContent = 'Your best mix'; $('ci').innerHTML = '<div class="real" style="--real:' + p[2] + '"></div><span class="a">Yours</span><span class="b">' + p[2] + '</span>';
      [0, 1, 2].forEach(function (j) { $('m' + j).value = mix[j]; $('m' + j).disabled = true; });
      $('hi').className = 'hint logo'; $('hi').innerHTML = '<img src="img/' + p[4] + '.webp" alt="' + esc(p[0]) + ' logo"><div><strong>' + best + '% match, ' + n + (n === 1 ? ' point' : ' points') + '</strong>' + esc(p[3]) + '</div>';
      $('pr').innerHTML = '<button class="btn" id="pn">' + (i < N - 1 ? 'Next color' : G.solo ? 'See your score' : 'Back to the desk') + '</button>';
      $('pn').onclick = function () { i < N - 1 ? paint(i + 1) : after(); }; $('pn').focus({ preventScroll: true });
    }
    $('tr').onclick = function () {
      var m = match(mix, t); tries--; if (m > best) { best = m; bestMix = mix.slice(); }
      if (!tries || m >= 97) return done();
      $('hi').innerHTML = '<strong>' + m + '% match</strong>' + hint(mix, t) + ' ' + (tries === 1 ? 'One try left.' : 'Two tries left.');
      if (!$('kp')) { $('pr').insertAdjacentHTML('beforeend', '<button class="btn alt" id="kp">Good enough</button>'); $('kp').onclick = done; }
    };
    new Image().src = 'img/' + p[4] + '.webp';   // ready before the reveal
    draw(); board(); window.scrollTo(0, 0);
  }

  /* ---------- bonus: lineup ---------- */
  var FX = { flip: 'Mirrored', hue: 'Recolored', thin: 'Squeezed', wide: 'Stretched', lean: 'Tilted' };
  function lineup(i) {
    var N = G.lu.length; if (G.solo) G.at = i;
    var l = G.lu[i], four = shuffle([''].concat(l[2])), open = true;
    main.innerHTML = '<div class="lineup"><div class="head"><h2>' + esc(l[1]) + ': which one is real?</h2></div><div class="four">' + four.map(function (f, n) { return '<button data-f="' + f + '" aria-label="Suspect ' + (n + 1) + '"><img class="art' + (f ? ' f-' + f : '') + '" src="img/' + l[0] + '.webp" alt=""><b>' + (n + 1) + '</b><small></small></button>'; }).join('') + '</div><div id="slot"></div></div>';
    main.querySelectorAll('.four button').forEach(function (b) {
      b.onclick = function () {
        if (!open) return; open = false; var ok = !b.dataset.f; if (ok) { G.score += 2; G.stats.line += 2; } if (G.solo) G.log.push([l[1], ok ? 'Right' : 'Wrong', ok ? '🟩' : '🟥']); board(); b.className = ok ? 'y' : 'n';
        main.querySelectorAll('.four button').forEach(function (x) { x.disabled = true; if (!x.dataset.f) x.className = 'y'; x.querySelector('small').textContent = FX[x.dataset.f] || 'The real one'; });
        pop('bs', ok ? '+2' : '+0', ok ? 'good' : 'bad');
        $('slot').innerHTML = verdict(ok ? 'good' : 'foul', ok ? 'Right! +2' : 'Wrong. That one was ' + FX[b.dataset.f].toLowerCase(), 'Lineup ' + (i + 1) + ' of ' + N + '.', i < N - 1 ? 'Next lineup' : G.solo ? 'See your score' : 'Back to the desk');
        $('nx').onclick = function () { i < N - 1 ? lineup(i + 1) : after(); }; $('nx').focus({ preventScroll: true }); $('slot').scrollIntoView({ block: 'nearest' });
      };
    });
    board(); window.scrollTo(0, 0);
  }

  /* ---------- the end and the beginning ---------- */
  function finish(left) {
    var s = G.score, old = getBest(hard), st = G.stats;
    var r = s >= 90 ? ['Commissioner of Logos', 'Schools call you before they call the printer.'] : s >= 75 ? ['Director of Compliance', 'You notice the red line under CRETE at 60 mph.'] : s >= 58 ? ['Certified inspector', 'Solid work. A few tilted bears got past you.'] : s >= 40 ? ['Junior inspector', 'You have the stamp. You\'re still learning the binder.'] : ['Font free-for-all', 'Adams Central warned everyone about this.'];
    if (s > old) try { localStorage.setItem(bestKey(hard), s); } catch (e) {}
    main.innerHTML = '<div class="card"><div class="final">' + s + '</div><h2>' + r[0] + '</h2><p>' + r[1] + (left ? ' The final buzzer beat ' + (left === 1 ? 'your last submission.' : left + ' submissions.') : '') + (s > old && old ? ' New personal best.' : '') + '</p><ul class="tally">' +
      [['Out of', '100 possible'], ['Mode', hard ? 'Hard, no binder' : 'Regular'], ['Right calls', st.right + ' of 24'], ['Rules cited', st.cites], ['Paint points', st.paint + ' of 20'], ['Lineup points', st.line + ' of 8'], ['Fouls', G.fouls]].map(function (x) { return '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join('') +
      '</ul><div class="row"><button class="btn" id="ag">Work another shift</button><button class="btn alt" id="sh">Copy my score</button><button class="btn alt" id="hm">Go home</button></div></div>';
    $('ag').onclick = start; $('hm').onclick = title;
    share('Off Brand: The Compliance Desk\n' + r[0] + ', ' + s + '/100' + (hard ? ' (hard mode)' : '') + '\n' + G.log.map(function (x) { return x ? '🟩' : '🟥'; }).join('').replace(/((?:🟩|🟥){6})/gu, '$1\n').trim());
    window.scrollTo(0, 0);
  }
  function side(k, pic, line) { var b = soloBest(k); return '<button data-solo="' + k + '">' + pic + '<b>' + SOLO[k].name + '</b>' + line + (b ? '<small>Best: ' + b + ' of ' + SOLO[k].n * SOLO[k].each + '</small>' : '') + '</button>'; }
  function title() {
    G = null; $('board').hidden = true; var b = getBest(false), bh = getBest(true);
    main.innerHTML = '<div class="title"><h1>Off <span>Brand</span></h1><div class="memo"><h2>To: the new logo inspector</h2><p>Every yard sign, jersey and press release from Nebraska\'s high schools crosses this desk. Most of them look fine. Plenty of them aren\'t.</p><p>Stamp each one. If you reject it, cite the rule it broke. Five bad calls and you foul out.</p><p>Right calls are worth up to 3 points. There are four quarters, with a bonus round after each of the first three.</p><p>Every rule is real.</p><div class="row"><button class="btn" id="st">Clock in</button><label><input type="checkbox" id="nc"' + (clockOn ? '' : ' checked') + '> Play without a clock</label><label><input type="checkbox" id="hd"' + (hard ? ' checked' : '') + '> Hard mode: no binder</label></div>' + (b || bh ? '<p style="margin-top:18px">' + (b ? 'Your best shift: ' + b + ' of 100' : '') + (b && bh ? '<br>' : '') + (bh ? 'Your best hard shift: ' + bh + ' of 100' : '') + '</p>' : '') + '</div>' +
      '<div class="sides">' + side('paint', '<span class="pot" style="--real:#A6192E"></span>', 'Mix 5 school colors from memory.') + side('line', '<span class="mugs"><img src="img/gi_main.webp" alt=""><img class="f-flip" src="img/gi_main.webp" alt=""></span>', 'Spot the real logo, 10 times.') + '</div>' +
      '<div class="feet"><a class="big" href="guides.html">See every brand guide we found, and who\'s missing</a><p>An unofficial game by <a href="/">Fisher Madsen</a>. The inspector\'s office is made up, the submissions are invented, and some logos were altered to show a broken rule. Logos belong to their schools, and no school endorses this. Want plain trivia? <a href="quiz.html">Take the quiz</a>.</p></div></div>';
    main.querySelectorAll('[data-solo]').forEach(function (x) { x.onclick = function () { solo(x.dataset.solo); }; });
    $('st').onclick = function () { clockOn = !$('nc').checked; hard = $('hd').checked; start(); }; window.scrollTo(0, 0);
  }
  // The dialog covers the desk, so pausing can't buy extra time to study a logo. tick() stops while it's open.
  function hold(quitting) {
    $('ht').textContent = quitting ? (G.solo ? 'Quit this game?' : 'Quit this shift?') : 'Timeout';
    $('hp').textContent = quitting ? 'Your score from this game won\'t be saved.' : G.solo ? 'Come back when you\'re ready.' : 'The clock is stopped and the paperwork is covered.';
    $('hold').showModal();
  }
  $('pause').onclick = function () { hold(false); }; $('quit').onclick = function () { hold(true); };
  $('resume').onclick = function () { $('hold').close(); };
  $('leave').onclick = function () { $('hold').close(); title(); };
  document.addEventListener('keydown', function (e) {
    if (!G || $('hold').open || e.metaKey || e.ctrlKey || e.altKey) return; var k = e.key.toLowerCase();
    if (k === 'p') { e.preventDefault(); return hold(false); }
    if (G.phase === 'judge' && $('yes')) { if (k === 'a') judge(false); if (k === 'r') judge(true); }
    else if (G.phase === 'cite') { var b = document.querySelectorAll('[data-r]')[+k - 1]; if (b) b.click(); }
    else if ($('slot') && document.querySelector('.four')) { var f = document.querySelectorAll('.four button:not(:disabled)')[+k - 1]; if (f) f.click(); }
  });
  timer = setInterval(tick, 200);
  title();
  window.DESK = { state: function () { return G; }, draw: DRAW, hsb: hsb, match: match, jump: function (q) { G.q = q; preQuarter(); } }; // for testing
})();
