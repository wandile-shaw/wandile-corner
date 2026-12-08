/* Eclipse reader tools: search, listen (phone voice or real audio), resume. Nothing is uploaded anywhere. */
(function () {
  var main = document.querySelector('main');
  if (!main) return;
  var sc = document.querySelector('script[data-page]');
  var pageId = (sc && sc.getAttribute('data-page')) || 'ep';
  var num = (pageId.match(/\d+/) || ['1'])[0];
  function $(i) { return document.getElementById(i); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.rd{background:rgba(127,176,255,.15);box-shadow:-10px 0 0 rgba(127,176,255,.15),10px 0 0 rgba(127,176,255,.15);border-radius:4px}' +
    'mark.sr{background:rgba(255,198,92,.35);color:inherit;border-radius:3px;padding:0 1px}mark.sr.cur{background:#ffc65c;color:#02040a}' +
    '#vf,#sf{position:fixed;z-index:40;width:44px;height:44px;border-radius:50%;border:1px solid rgba(88,178,255,.5);background:rgba(8,13,32,.78);color:#e6eeff;font:20px system-ui,sans-serif;display:grid;place-items:center;padding:0;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);-webkit-tap-highlight-color:transparent;box-shadow:0 4px 14px rgba(0,0,0,.5)}' +
    '#vf{right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);opacity:.82}' +
    '#vf.on{opacity:1;animation:vpulse 1.8s ease-in-out infinite}@keyframes vpulse{50%{box-shadow:0 0 0 6px rgba(88,178,255,.25),0 4px 14px rgba(0,0,0,.5)}}' +
    '#sf{right:12px;top:calc(env(safe-area-inset-top,0px) + 10px);width:38px;height:38px;font-size:17px;opacity:.78}' +
    '#vr{position:fixed;z-index:41;right:64px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);display:none;align-items:center;gap:2px;height:44px;padding:0 6px;border-radius:999px;background:rgba(8,13,32,.94);border:1px solid rgba(88,178,255,.5);box-shadow:0 6px 18px rgba(0,0,0,.6);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +
    '#vr.open{display:flex}' +
    '#vr button{font:600 14px system-ui,sans-serif;color:#e6eeff;background:transparent;border:0;border-radius:999px;height:36px;min-width:36px;padding:0 6px;-webkit-tap-highlight-color:transparent}' +
    '#vr button:active{background:rgba(88,178,255,.25)}#vr #vp{background:#1b3a7a;min-width:40px}' +
    '#vt{position:fixed;z-index:42;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 66px);max-width:70vw;padding:6px 12px;border-radius:12px;background:rgba(8,13,32,.95);border:1px solid rgba(88,178,255,.4);font:12px system-ui,sans-serif;color:#cfe0ff;opacity:0;pointer-events:none;transition:opacity .25s}' +
    '#vt.show{opacity:1}' +
    '#sr{position:fixed;z-index:46;left:0;right:0;top:0;display:none;align-items:center;gap:6px;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px;background:rgba(5,8,22,.97);border-bottom:1px solid #1f2c5c}' +
    '#sr.open{display:flex}#sq{flex:1;min-width:0;font:16px system-ui,sans-serif;color:#e6eeff;background:#0d1430;border:1px solid rgba(88,178,255,.4);border-radius:10px;padding:9px 12px}' +
    '#sc{font:12px system-ui,sans-serif;color:#8d9bc4;min-width:38px;text-align:center}' +
    '#sr button{font:600 15px system-ui,sans-serif;color:#e6eeff;background:#0d1430;border:1px solid rgba(88,178,255,.4);border-radius:10px;width:38px;height:38px;padding:0}' +
    '#vc{position:fixed;z-index:43;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 56px);padding:9px 16px;border-radius:999px;background:#1b3a7a;border:1px solid rgba(88,178,255,.6);color:#fff;font:600 13px system-ui,sans-serif;display:none;box-shadow:0 6px 18px rgba(0,0,0,.6)}' +
    '#vc.show{display:block}' +
    '#vj{position:fixed;z-index:43;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 74px);padding:9px 16px;border-radius:999px;background:#1b3a7a;border:1px solid rgba(88,178,255,.6);color:#fff;font:600 13px system-ui,sans-serif;display:none;box-shadow:0 6px 18px rgba(0,0,0,.6)}#vj.show{display:block}' +
    '.eb-prev{display:block;text-align:center;margin-top:14px;color:#8d9bc4;font:14px system-ui,sans-serif;text-decoration:none}.endbox.nostars h4,.endbox.nostars .eb-stars,.endbox.nostars .eb-m,.endbox.nostars .eb-share{display:none}.endbox{margin:48px 0 14px;padding:22px 16px;border:1px solid #1f2c5c;border-radius:16px;background:linear-gradient(145deg,#13224f,#0d1430);text-align:center;font-family:system-ui,sans-serif;color:#dbe3f5}' +
    '.endbox h4{margin:0 0 10px;font-size:16px;letter-spacing:.04em;color:#fff}' +
    '.eb-stars{display:flex;justify-content:center;gap:4px}.eb-stars button{background:none;border:0;font-size:36px;line-height:1;color:#2a3a6e;padding:4px;-webkit-tap-highlight-color:transparent;transition:transform .15s,color .15s}.eb-stars button.on{color:#ffc65c;text-shadow:0 0 12px rgba(255,190,70,.7)}.eb-stars button:active{transform:scale(1.2)}' +
    '.eb-m{margin:6px 0 14px;font-size:13px;color:#8d9bc4}' +
    '.eb-share{font:600 14px system-ui,sans-serif;color:#fff;background:#1b3a7a;border:1px solid rgba(88,178,255,.5);border-radius:12px;padding:11px 18px;margin-bottom:16px}' +
    '.eb-n{margin:6px 0;font-size:14px;color:#cfe0ff}.eb-go,.eb-cal{display:inline-block;margin-top:6px;font:600 14px system-ui,sans-serif;color:#7fb0ff;text-decoration:none}';
  document.head.appendChild(css);
  var css2 = document.createElement('style');
  css2.textContent = '.prev{margin:30px 0 0;padding:16px 18px;border-left:3px solid #7fb0ff;background:rgba(127,176,255,.07);border-radius:0 12px 12px 0;font:15px/1.65 Georgia,serif;color:#c3d0ee}.prev b{display:block;margin-bottom:6px;font:600 11px system-ui,sans-serif;letter-spacing:.25em;text-transform:uppercase;color:#7fb0ff}.prev p{margin:0}';
  document.head.appendChild(css2);

  /* ---------- DOM ---------- */
  var ui = document.createElement('div');
  ui.innerHTML =
    '<button id="sf" type="button" aria-label="Search this chapter">&#128269;</button>' +
    '<div id="sr"><input id="sq" type="search" placeholder="Search this chapter" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false"><span id="sc"></span><button id="sp" type="button" aria-label="Previous">&#9650;</button><button id="sn" type="button" aria-label="Next">&#9660;</button><button id="sx" type="button" aria-label="Close">&#10005;</button></div>' +
    '<button id="vc" type="button">&#8617; Continue where you left off</button>' +
    '<button id="vj" type="button">&#8615; Back to where it\'s reading</button>' +
    '<div id="vt"></div>' +
    '<div id="vr"><button id="vb" type="button" aria-label="Back">&#9198;</button><button id="vp" type="button" aria-label="Play or pause">&#9654;</button><button id="vn" type="button" aria-label="Forward">&#9197;</button><button id="vs" type="button" aria-label="Speed">1&times;</button><button id="vv" type="button" aria-label="Change voice">&#128483;</button><button id="vz" type="button" aria-label="Stop" style="display:none">&#9209;</button></div>' +
    '<button id="vf" type="button" aria-label="Listen">&#127911;</button>';
  while (ui.firstChild) document.body.appendChild(ui.firstChild);

  /* ---------- toast ---------- */
  var tt = null;
  function toast(t) { var e = $('vt'); e.textContent = t; e.className = 'show'; clearTimeout(tt); tt = setTimeout(function () { e.className = ''; }, 2200); }

  /* ================= SEARCH ================= */
  var hits = [], cur = -1;
  function clearMarks() {
    var ms = main.querySelectorAll('mark.sr');
    for (var i = 0; i < ms.length; i++) { var p = ms[i].parentNode; p.replaceChild(document.createTextNode(ms[i].textContent), ms[i]); p.normalize(); }
    hits = []; cur = -1;
  }
  function find(q) {
    clearMarks(); $('sc').textContent = '';
    if (!q || q.length < 2) return;
    var esc = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['\u2019]/g, "['\u2019]");
    var re = new RegExp(esc, 'gi');
    var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { var p = n.parentNode; return (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var nodes = [], n; while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      var txt = t.nodeValue, m, last = 0, frag = null; re.lastIndex = 0;
      while ((m = re.exec(txt))) {
        if (!frag) frag = document.createDocumentFragment();
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var mk = document.createElement('mark'); mk.className = 'sr'; mk.textContent = m[0]; frag.appendChild(mk); hits.push(mk);
        last = m.index + m[0].length; if (!m[0].length) re.lastIndex++;
      }
      if (frag) { if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last))); t.parentNode.replaceChild(frag, t); }
    });
    if (hits.length) go(0); else $('sc').textContent = '0';
  }
  function go(i) {
    if (!hits.length) return;
    if (cur >= 0 && hits[cur]) hits[cur].classList.remove('cur');
    cur = (i + hits.length) % hits.length;
    hits[cur].classList.add('cur');
    $('sc').textContent = (cur + 1) + '/' + hits.length;
    try { hits[cur].scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
  }
  function openSearch() { $('sr').className = 'open'; setTimeout(function () { $('sq').focus(); }, 60); }
  function closeSearch() { $('sr').className = ''; $('sq').blur(); clearMarks(); $('sq').value = ''; $('sc').textContent = ''; }
  $('sf').addEventListener('click', function () { if ($('sr').className === 'open') closeSearch(); else openSearch(); });
  $('sx').addEventListener('click', closeSearch);
  $('sn').addEventListener('click', function () { go(cur + 1); });
  $('sp').addEventListener('click', function () { go(cur - 1); });
  $('sq').addEventListener('input', function () { find(this.value.trim()); });
  $('sq').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(e.shiftKey ? cur - 1 : cur + 1); this.blur(); } });

  /* ================= RESUME ================= */
  var posKey = 'ecl-pos-' + pageId, saveT = null;
  window.addEventListener('scroll', function () { clearTimeout(saveT); saveT = setTimeout(function () { ls(posKey, String(Math.round(window.pageYOffset))); }, 500); }, { passive: true });
  var saved = parseInt(ls(posKey) || '0', 10);
  if (saved > 700) {
    setTimeout(function () {
      if (window.pageYOffset > 200) return;
      var c = $('vc'); c.className = 'show';
      c.addEventListener('click', function () { c.className = ''; window.scrollTo({ top: saved, behavior: 'smooth' }); });
      setTimeout(function () { c.className = ''; }, 9000);
    }, 700);
  }

  /* ================= LISTEN ================= */
  var pill = $('vr'), fab = $('vf'), bp = $('vp'), bs = $('vs'), bv = $('vv'), bz = $('vz');
  var SPEEDS = [1, 1.15, 1.3, 0.9], si = Math.max(0, SPEEDS.indexOf(parseFloat(ls('vrate'))));
  function rate() { return SPEEDS[si]; }
  function showRate() { bs.textContent = SPEEDS[si] + '\u00d7'; }
  showRate();
  var pt = null;
  function openPill() { pill.className = 'open'; keepPill(); }
  function closePill() { pill.className = ''; }
  function keepPill() { clearTimeout(pt); pt = setTimeout(closePill, 6500); }
  fab.addEventListener('click', function () { if (pill.className === 'open') closePill(); else openPill(); });
  pill.addEventListener('click', keepPill);

  var mode = 'voice';            // 'voice' (phone voice) or 'audio' (real recording, plays in the background)
  var playing = false;

  /* ---- real audio (optional): put eclipse/audio/episode-N.mp3 on the site ---- */
  var audio = null, AURL = 'audio/episode-' + num + '.mp3', audKey = 'ecl-aud-' + num;
  try {
    fetch(AURL, { method: 'HEAD' }).then(function (r) {
      var ct = r.headers.get('content-type') || '';
      if (r.ok && /audio|octet-stream|mpeg/i.test(ct)) { mode = 'audio'; bv.style.display = 'none'; bz.style.display = ''; }
    }).catch(function () {});
  } catch (e) {}
  function msSet() {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'Eclipse \u00b7 Chapter ' + num, artist: 'Wandile Shaw', album: 'Eclipse', artwork: [{ src: '/eclipse/p0.jpg', sizes: '1536x1024', type: 'image/jpeg' }] });
    var h = function (a, f) { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) {} };
    h('play', function () { audPlay(); });
    h('pause', function () { audPause(); });
    h('seekbackward', function () { audio.currentTime = Math.max(0, audio.currentTime - 15); });
    h('seekforward', function () { audio.currentTime = Math.min(audio.duration || 1e9, audio.currentTime + 30); });
    h('stop', function () { audStop(); });
  }
  function audPlay() {
    if (!audio) {
      audio = new Audio(); audio.preload = 'metadata'; audio.src = AURL;
      var t0 = parseFloat(ls(audKey) || '0'); if (t0 > 3) audio.addEventListener('loadedmetadata', function () { try { audio.currentTime = t0 - 2; } catch (e) {} }, { once: true });
      audio.addEventListener('timeupdate', function () { if (Math.round(audio.currentTime) % 5 === 0) ls(audKey, String(audio.currentTime)); });
      audio.addEventListener('ended', function () { ls(audKey, '0'); audStop(); });
      audio.addEventListener('pause', function () { if (playing) { playing = false; paint(); } });
      audio.addEventListener('play', function () { playing = true; paint(); });
    }
    audio.playbackRate = rate(); msSet();
    audio.play().catch(function () { toast('Tap play again'); });
    playing = true; paint();
  }
  function audPause() { if (audio) audio.pause(); playing = false; paint(); }
  function audStop() {
    if (audio) { ls(audKey, String(audio.currentTime || 0)); audio.pause(); audio.removeAttribute('src'); audio.load(); audio = null; }
    playing = false; paint();
    try { if ('mediaSession' in navigator) { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; } } catch (e) {}
  }

  /* ---- phone voice ---- */
  var ss = ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') ? window.speechSynthesis : null;
  if (!ss) { bv.style.display = 'none'; }
  var follow = true, jumped = false, list = [], bi = 0, si2 = 0, tok = 0, flip = false, narr = null, chr = null, cands = [], vIdx = 0, lock = null, wt = null;
  var MALE = ['Daniel', 'Oliver', 'Arthur', 'Aaron', 'Evan', 'Nathan', 'Tom', 'Guy', 'Ryan', 'Alex', 'Rishi', 'Google UK English Male'];
  var FEM = ['Samantha', 'Ava', 'Zoe', 'Allison', 'Susan', 'Karen', 'Moira', 'Tessa', 'Serena', 'Fiona', 'Aria', 'Jenny', 'Zira', 'Nicky', 'Google UK English Female'];
  function quality(v) { var s = 0, n = v.name; if (/premium/i.test(n)) s += 60; if (/enhanced/i.test(n)) s += 40; if (/siri/i.test(n)) s += 50; if (/neural|natural|online/i.test(n)) s += 60; if (v.localService) s += 5; return s; }
  function has(v, names) { for (var i = 0; i < names.length; i++) if (v.name.indexOf(names[i]) > -1) return true; return false; }
  function pick() {
    if (!ss) return;
    var vs = ss.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
    if (!vs.length) return;
    cands = vs.slice().sort(function (a, b) { return (quality(b) + (has(b, MALE) ? 15 : 0)) - (quality(a) + (has(a, MALE) ? 15 : 0)); });
    var saved = ls('vrvoice'), k = -1;
    for (var i = 0; i < cands.length; i++) if (cands[i].name === saved) k = i;
    vIdx = k >= 0 ? k : 0; narr = cands[vIdx];
    var rest = vs.filter(function (v) { return v !== narr; }).sort(function (a, b) { return (quality(b) + (has(b, FEM) ? 15 : 0)) - (quality(a) + (has(a, FEM) ? 15 : 0)); });
    chr = rest[0] || narr;
  }
  pick(); if (ss && ss.addEventListener) ss.addEventListener('voiceschanged', pick);
  bv.addEventListener('click', function () {
    if (!cands.length) { toast('No voices found on this phone'); return; }
    vIdx = (vIdx + 1) % Math.min(cands.length, 8); narr = cands[vIdx]; ls('vrvoice', narr.name);
    var rest = cands.filter(function (v) { return v !== narr; }); chr = rest[0] || narr;
    toast('Voice: ' + narr.name);
    if (playing) { tok++; ss.cancel(); setTimeout(speak, 60); }
  });

  function splitSentences(t) {
    var parts = t.match(/[^.!?\u2026]+(?:[.!?\u2026]+["\u201d\u2019')]*|$)/g) || [t];
    var out = [], buf = '';
    parts.forEach(function (p) { buf += p; if (buf.replace(/\s/g, '').length > 24) { out.push(buf.trim()); buf = ''; } });
    if (buf.trim()) { if (out.length) out[out.length - 1] += ' ' + buf.trim(); else out.push(buf.trim()); }
    return out;
  }
  function build() {
    list = [];
    var els = main.querySelectorAll('h2,h3,p,.msg,.doc,li');
    for (var k = 0; k < els.length; k++) {
      var el = els[k];
      if (el.closest('nav') || el.closest('.endbox') || el.classList.contains('back')) continue;
      var tx, type = 'narr';
      if (el.classList.contains('msg')) {
        var sm = el.querySelector('small'), who = sm ? sm.textContent.trim() : '';
        tx = (who ? who + ' says. ' : '') + el.textContent.replace(who, '').trim(); type = 'dlg';
      } else {
        tx = el.textContent.replace(/\s+/g, ' ').trim();
        if (el.tagName === 'H2' || el.tagName === 'H3') type = 'head';
        else if (/^[\u201c"]/.test(tx)) type = 'dlg';
      }
      tx = tx.replace(/\u00b7/g, ',').replace(/\s*\u2014\s*/g, ', ').replace(/[\u2605\u2606]/g, '');
      if (tx.length > 1) list.push({ el: el, text: tx, type: type, s: type === 'head' ? [tx] : splitSentences(tx) });
    }
  }
  function mark(on) { var b = list[bi]; if (!b) return; if (on) { b.el.classList.add('rd'); if (follow) { try { b.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} } } else b.el.classList.remove('rd'); }
  function speak() {
    if (!playing || mode !== 'voice') return;
    if (bi >= list.length) { stopVoice(true); return; }
    var my = ++tok, b = list[bi], text = b.s[si2];
    if (si2 === 0 || jumped) { mark(true); jumped = false; }
    var u = new SpeechSynthesisUtterance(text), r = rate();
    if (b.type === 'dlg') { u.voice = chr; u.pitch = flip ? 1.07 : 0.95; u.rate = r * 1.0; if (si2 === b.s.length - 1) flip = !flip; }
    else if (b.type === 'head') { u.voice = narr; u.pitch = 0.92; u.rate = r * 0.88; flip = false; }
    else { u.voice = narr; u.pitch = 1; u.rate = r * 0.97; flip = false; }
    var q = text.slice(-1); if (q === '?') u.pitch += 0.04; if (q === '!') u.rate *= 1.03;
    if (u.voice) u.lang = u.voice.lang;
    function next() {
      if (!(playing && my === tok)) return;
      var gap;
      if (si2 < b.s.length - 1) { si2++; gap = 140; }
      else { mark(false); bi++; si2 = 0; gap = b.type === 'head' ? 650 : (b.type === 'dlg' ? 260 : 420); }
      clearTimeout(wt); wt = setTimeout(speak, gap / r);
    }
    u.onend = next;
    u.onerror = function (e) { if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; next(); };
    ss.speak(u);
  }
  function wake(on) {
    try {
      if (on && navigator.wakeLock && !lock) navigator.wakeLock.request('screen').then(function (l) { lock = l; }).catch(function () {});
      if (!on && lock) { lock.release(); lock = null; }
    } catch (e) {}
  }
  function playVoice() {
    if (!ss) { toast('Voice is not available here'); return; }
    if (!list.length) build(); if (!list.length) return;
    if (bi === 0 && si2 === 0 || bi >= list.length) { bi = 0; for (var k = 0; k < list.length; k++) { if (list[k].el.getBoundingClientRect().bottom > 90) { bi = k; break; } } si2 = 0; }
    follow = true; playing = true; tok++; ss.cancel(); wake(true); paint(); setTimeout(speak, 80);
    if (ls('vrtip') !== '1') { ls('vrtip', '1'); setTimeout(function () { toast('Tip: tap any line to read from there'); }, 600); }
  }
  function pauseVoice() { playing = false; tok++; clearTimeout(wt); if (ss) ss.cancel(); wake(false); mark(false); paint(); }
  function stopVoice(done) { pauseVoice(); if (done) { bi = 0; si2 = 0; } }

  function syncChip() { var j = $('vj'); if (j) j.className = (playing && !follow && mode === 'voice') ? 'show' : ''; }
  function paint() { bp.innerHTML = playing ? '&#9208;' : '&#9654;'; fab.className = playing ? 'on' : ''; fab.setAttribute('aria-label', playing ? 'Listening' : 'Listen'); syncChip(); }
  bp.addEventListener('click', function () {
    if (mode === 'audio') { if (playing) audPause(); else audPlay(); }
    else { if (playing) pauseVoice(); else playVoice(); }
  });
  function step(d) {
    if (mode === 'audio') { if (!audio) audPlay(); if (audio) audio.currentTime = Math.max(0, audio.currentTime + (d > 0 ? 30 : -15)); return; }
    if (!list.length) build(); mark(false); follow = true; bi = Math.min(list.length - 1, Math.max(0, bi + d)); si2 = 0;
    if (playing) { tok++; ss.cancel(); clearTimeout(wt); setTimeout(speak, 60); } else playVoice();
  }
  $('vn').addEventListener('click', function () { step(1); });
  $('vb').addEventListener('click', function () { step(-1); });
  bz.addEventListener('click', function () { if (mode === 'audio') audStop(); else stopVoice(false); closePill(); });
  bs.addEventListener('click', function () {
    si = (si + 1) % SPEEDS.length; showRate(); ls('vrate', String(SPEEDS[si]));
    if (mode === 'audio' && audio) audio.playbackRate = rate();
    else if (playing && ss) { tok++; ss.cancel(); clearTimeout(wt); setTimeout(speak, 60); }
  });
  window.addEventListener('message', function (e) { if (e.origin === location.origin && e.data === 'stop') { if (mode === 'audio') audStop(); else stopVoice(false); } });
  window.addEventListener('pagehide', function () { if (ss) ss.cancel(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && playing && mode === 'voice') pauseVoice(); });
  /* while listening, tap any line to start reading from there */
  main.addEventListener('click', function (e) {
    if (!(playing && mode === 'voice' && ss)) return;
    var t = e.target; if (!t || !t.closest) return;
    if (t.closest('a,button,input,nav,.back,.endbox')) return;
    var sel = window.getSelection && window.getSelection(); if (sel && String(sel).length > 0) return;
    var el = t.closest('h2,h3,p,.msg,.doc,li'); if (!el) return;
    var k = -1, i;
    for (i = 0; i < list.length; i++) { if (list[i].el === el || list[i].el.contains(t)) { k = i; break; } }
    if (k < 0) return;
    var b = list[k], sIdx = 0;
    try {
      var pos = null;
      if (document.caretRangeFromPoint) pos = document.caretRangeFromPoint(e.clientX, e.clientY);
      else if (document.caretPositionFromPoint) { var cp = document.caretPositionFromPoint(e.clientX, e.clientY); if (cp) { pos = document.createRange(); pos.setStart(cp.offsetNode, cp.offset); } }
      if (pos) {
        var r = document.createRange(); r.selectNodeContents(el); r.setEnd(pos.startContainer, pos.startOffset);
        var frac = Math.min(1, r.toString().length / Math.max(1, el.textContent.length)), acc = 0, total = b.s.join(' ').length;
        for (i = 0; i < b.s.length; i++) { acc += b.s[i].length + 1; sIdx = i; if (acc / total > frac) break; }
      }
    } catch (x) {}
    mark(false); follow = true; bi = k; si2 = sIdx; jumped = true; tok++; clearTimeout(wt); ss.cancel(); toast('Reading from here'); setTimeout(speak, 60);
  });

  /* ---- you can scroll while it reads: auto-follow turns off when you scroll ---- */
  function onUserScroll() { if (playing && mode === 'voice' && follow) { follow = false; syncChip(); } }
  window.addEventListener('touchmove', onUserScroll, { passive: true });
  window.addEventListener('wheel', onUserScroll, { passive: true });
  $('vj').addEventListener('click', function () {
    follow = true; syncChip();
    var b = list[bi]; if (b) { try { b.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
  });

  /* ---- end of episode: rating, share, next episode + anonymous completion tracking ---- */
  (function () {
    var n0 = parseInt(num, 10), LAST = 17;
    var box = document.createElement('section'), nextHtml;
    box.className = 'endbox' + (n0 === 0 ? ' nostars' : '');
    var prevHtml = n0 > 0 ? '<a class="eb-prev" href="episode-' + (n0 - 1) + '.html">&larr; Previous</a>' : '';
    if (n0 >= LAST) nextHtml = '<p class="eb-n">Thank you for reading <b>Eclipse</b>.<br>The story continues in <b>Eclipse: Loose Ends</b>.</p>';
    else if (n0 === 0) nextHtml = '<a class="eb-go" href="episode-1.html">Begin Chapter 1 &rarr;</a>';
    else if (n0 === 16) nextHtml = '<a class="eb-go" href="episode-17.html">Continue &rarr;</a>';
    else nextHtml = '<a class="eb-go" href="episode-' + (n0 + 1) + '.html">Continue to Chapter ' + (n0 + 1) + ' &rarr;</a>';
    var head = n0 === 17 ? 'Rate the novel' : 'How was Chapter ' + n0 + '?';
    box.innerHTML = '<h4>' + head + '</h4><div class="eb-stars">' +
      [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" data-s="' + i + '" aria-label="' + i + ' stars">&#9733;</button>'; }).join('') +
      '</div><p class="eb-m">Tap a star to rate</p><button type="button" class="eb-share">&#128228; Share Eclipse</button>' + nextHtml + prevHtml;
    var tail = main.querySelector('p.back[style]'); if (tail) main.insertBefore(box, tail); else main.appendChild(box);

    function send(o) { try { if (window.__eclSend) window.__eclSend(o); } catch (e) {} }
    var sts = box.querySelectorAll('.eb-stars button'), msg = box.querySelector('.eb-m'), key = 'ecl-rate-' + num, mine = parseInt(ls(key) || '0', 10);
    function paintStars(n) { for (var i = 0; i < sts.length; i++) sts[i].className = i < n ? 'on' : ''; }
    if (mine) { paintStars(mine); msg.textContent = 'Thanks! You rated this ' + mine + ' \u2605'; }
    for (var i = 0; i < sts.length; i++) sts[i].addEventListener('click', function () {
      if (mine) return;
      mine = parseInt(this.getAttribute('data-s'), 10); ls(key, String(mine)); paintStars(mine);
      msg.textContent = 'Thanks! You rated this ' + mine + ' \u2605'; send({ ev: 'r' + num + 's' + mine });
    });
    box.querySelector('.eb-share').addEventListener('click', function () {
      var url = location.origin + '/eclipse/', data = { title: 'Eclipse', text: 'I am reading Eclipse, an illustrated superhero novel by Wandile Shaw.', url: url };
      if (navigator.share) { navigator.share(data).catch(function () {}); }
      else if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(function () { toast('Link copied'); }).catch(function () { toast(url); }); }
      else toast(url);
      send({ ev: 'sh' + num });
    });

    var seen = {};
    function track(ev) { if (seen[ev]) return; seen[ev] = 1; send({ ev: ev }); }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          var t = en.target, id = t.id, m = id && id.match(/^c(\d+)$/);
          if (m) track(pageId + 'c' + m[1]); else if (id === 'cold') track(pageId + 'c0'); else if (id === 'post') track(pageId + 'cp'); else if (t === box) track(pageId + 'done');
        });
      }, { threshold: 0.35 });
      var hs = main.querySelectorAll('h2[id]'); for (var j = 0; j < hs.length; j++) io.observe(hs[j]);
      io.observe(box);
    }
  })();
  window.__eclSplit = splitSentences;
})();

/* ---- Tap a picture to open it full screen. Swipe left/right for the other pictures, pinch or double-tap to zoom, swipe down or tap X to close. ---- */
(function () {
  var main = document.querySelector('main');
  if (!main) return;
  var css = document.createElement('style');
  css.textContent =
    'main img{cursor:zoom-in;-webkit-tap-highlight-color:transparent}' +
    '#lb{position:fixed;left:0;top:0;right:0;bottom:0;z-index:100;background:#02040a;display:none;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none}' +
    '#lb.on{display:block}' +
    '#lb img{position:absolute;left:0;top:0;max-width:none;margin:0;transform-origin:0 0;will-change:transform;-webkit-user-drag:none;cursor:default}' +
    '#lb button{position:absolute;z-index:2;border-radius:50%;border:1px solid rgba(88,178,255,.55);background:rgba(8,13,32,.88);color:#e6eeff;font:28px/1 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:0;-webkit-tap-highlight-color:transparent}' +
    '#lbx{top:calc(env(safe-area-inset-top,0px) + 12px);right:12px;width:46px;height:46px}' +
    '#lbc{position:absolute;z-index:2;top:calc(env(safe-area-inset-top,0px) + 24px);left:16px;font:600 14px system-ui,sans-serif;letter-spacing:.12em;color:#9fb4dd}';
  document.head.appendChild(css);

  var lb = document.createElement('div'); lb.id = 'lb';
  var im = document.createElement('img'); im.alt = '';
  function btn(id, label, html) { var b = document.createElement('button'); b.id = id; b.type = 'button'; b.setAttribute('aria-label', label); b.innerHTML = html; return b; }
  var bx = btn('lbx', 'Close', '&times;');
  var ct = document.createElement('div'); ct.id = 'lbc';
  lb.appendChild(im); lb.appendChild(ct); lb.appendChild(bx); document.body.appendChild(lb);

  var imgs = [], cur = 0, W = 0, H = 0, bw = 0, bh = 0, s = 1, x = 0, y = 0, dx0 = 0, MAX = 5;
  var g = null, lastTap = 0, busy = false;

  function clamp() {
    var w = bw * s, h = bh * s;
    x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, x));
    y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, y));
  }
  function draw() { clamp(); im.style.transform = 'translate(' + (x + dx0) + 'px,' + y + 'px) scale(' + s + ')'; }
  function fit() {
    W = lb.clientWidth; H = lb.clientHeight;
    var nw = im.naturalWidth || 1, nh = im.naturalHeight || 1, r = Math.min(W / nw, H / nh);
    bw = nw * r; bh = nh * r; im.style.width = bw + 'px'; im.style.height = bh + 'px';
    s = 1; x = 0; y = 0; dx0 = 0; draw();
  }
  function zoomAt(ns, cx, cy) {
    ns = Math.min(MAX, Math.max(1, ns));
    var px = (cx - x) / s, py = (cy - y) / s;
    s = ns; x = cx - px * s; y = cy - py * s; draw();
  }
  function ui() {
    ct.textContent = imgs.length > 1 ? (cur + 1) + ' / ' + imgs.length : '';
  }
  function src(p) { return p.currentSrc || p.src; }
  function load(i) {
    cur = i; ui();
    im.style.visibility = 'hidden';
    im.onload = function () { im.style.transition = 'none'; im.style.opacity = 1; fit(); im.style.visibility = 'visible'; };
    im.src = src(imgs[i]);
    if (im.complete && im.naturalWidth) im.onload();
    [i - 1, i + 1].forEach(function (k) { if (imgs[k]) { var pre = new Image(); pre.src = src(imgs[k]); } });
  }
  function open(p) {
    imgs = [].filter.call(main.querySelectorAll('img'), function (q) { return !q.closest('.endbox'); });
    var i = imgs.indexOf(p); if (i < 0) { imgs = [p]; i = 0; }
    lb.className = 'on'; busy = false; load(i);
  }
  function close() { lb.className = ''; im.removeAttribute('src'); g = null; }
  function go(d) {
    var n = cur + d; if (busy || n < 0 || n >= imgs.length) { snap(); return; }
    busy = true;
    im.style.transition = 'transform .14s ease-in, opacity .14s';
    dx0 = -d * W * 0.4; im.style.opacity = 0; draw();
    setTimeout(function () { busy = false; load(n); }, 150);
  }
  function snap() {
    im.style.transition = 'transform .16s ease'; dx0 = 0; draw();
    setTimeout(function () { im.style.transition = 'none'; }, 180);
  }

  main.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var p = t.closest('img'); if (!p || p.closest('.endbox')) return;
    open(p);
  });
  bx.addEventListener('click', function (e) { e.stopPropagation(); close(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.className !== 'on') return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
  });
  window.addEventListener('resize', function () { if (lb.className === 'on') fit(); });

  function isBtn(e) { return e.target.closest && e.target.closest('button'); }
  function pt(e) {
    var a = e.touches;
    if (a.length >= 2) return { n: 2, cx: (a[0].clientX + a[1].clientX) / 2, cy: (a[0].clientY + a[1].clientY) / 2, d: Math.hypot(a[0].clientX - a[1].clientX, a[0].clientY - a[1].clientY) };
    return { n: 1, cx: a[0].clientX, cy: a[0].clientY, d: 0 };
  }
  function start(p, moved, t) { return { n: p.n, cx: p.cx, cy: p.cy, d: p.d, s: s, x: x, y: y, sx: p.cx, sy: p.cy, moved: moved, t: t, axis: '', dy: 0 }; }

  lb.addEventListener('touchstart', function (e) {
    if (isBtn(e) || busy) return;
    im.style.transition = 'none';
    g = start(pt(e), false, Date.now());
  }, { passive: true });
  lb.addEventListener('touchmove', function (e) {
    if (!g || isBtn(e) || busy) return;
    e.preventDefault();
    var p = pt(e);
    if (p.n !== g.n) { g = start(p, true, g.t); return; }
    var mx = p.cx - g.sx, my = p.cy - g.sy;
    if (Math.abs(mx) + Math.abs(my) > 8) g.moved = true;
    if (p.n === 2) {
      var ns = Math.min(MAX, Math.max(1, g.s * p.d / g.d));
      var px = (g.cx - g.x) / g.s, py = (g.cy - g.y) / g.s;
      s = ns; x = p.cx - px * s; y = p.cy - py * s; draw();
    } else if (s > 1.02) {
      x = g.x + (p.cx - g.cx); y = g.y + (p.cy - g.cy); draw();
    } else {
      if (!g.axis && (Math.abs(mx) > 10 || Math.abs(my) > 10)) g.axis = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
      if (g.axis === 'x') {
        var edge = (cur === 0 && mx > 0) || (cur === imgs.length - 1 && mx < 0);
        dx0 = edge ? mx * 0.25 : mx; draw();
      } else if (g.axis === 'y') { g.dy = my; }
    }
  }, { passive: false });
  lb.addEventListener('touchend', function (e) {
    if (!g) return;
    if (e.touches.length) { g = start(pt(e), true, g.t); return; }
    var gg = g; g = null;
    if (isBtn(e) || busy) return;
    if (s > 1.02 || gg.n === 2) { return; }
    if (gg.axis === 'x') {
      if (dx0 < -60) go(1); else if (dx0 > 60) go(-1); else snap();
    } else if (gg.axis === 'y') {
      if (gg.dy > 110) close();
    } else if (!gg.moved) {
      var now = Date.now();
      if (now - lastTap < 320) { zoomAt(s > 1.05 ? 1 : 2.5, gg.sx, gg.sy); lastTap = 0; }
      else lastTap = now;
    }
  }, { passive: true });
  lb.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(s * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
})();

/* ---- Eclipse reader extras: themes, text size, highlights, bookmarks, reading progress ---- */
(function () {
  if (window.__eclX) return; window.__eclX = 1;
  function ready(f) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f(); }
  ready(function () {
    var main = document.querySelector('main'); if (!main) return;
    var sc = document.querySelector('script[data-page]'), num = sc ? ((sc.getAttribute('data-page').match(/\d+/) || ['1'])[0]) : '1', N = parseInt(num, 10);
    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
    function jget(k, d) { try { return JSON.parse(ls(k)) || d; } catch (e) { return d; } }
    var DEF = { theme: 'dark', size: 18, lh: 1.75, font: 'serif', bright: 100 };
    function settings() { var s = jget('ecl-set', {}); for (var k in DEF) if (s[k] === undefined) s[k] = DEF[k]; return s; }
    var st = document.createElement('style'); st.id = 'ecl-x'; document.head.appendChild(st);
    var dim = document.createElement('div'); dim.id = 'eclbr';
    dim.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;background:#000;pointer-events:none;z-index:2147483000;opacity:0'; document.body.appendChild(dim);
    function apply() {
      var s = settings(), h = document.documentElement;
      h.classList.remove('eclt-light', 'eclt-sepia'); if (s.theme !== 'dark') h.classList.add('eclt-' + s.theme);
      h.style.setProperty('--eclfs', s.size + 'px');
      dim.style.opacity = String(Math.max(0, Math.min(0.6, (100 - s.bright) / 100)));
      st.textContent =
        'body{font-size:' + s.size + 'px!important;line-height:' + s.lh + '!important;' + (s.font === 'sans' ? 'font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif!important;' : '') + '}' +
        '.msg,.doc,.copy p{font-size:calc(var(--eclfs)*.83)!important}' +
        'mark.hl{background:rgba(255,206,84,.38);color:inherit;border-radius:3px;padding:0 1px}' +
        '.eclt-light{--bg:#f7f4ec;--ink:#1c2033;--mute:#666d86;--acc:#2a5bd1;--card:#fff;--line:#dcd8cc}' +
        '.eclt-sepia{--bg:#f2e7cf;--ink:#3a2e1c;--mute:#7b6b50;--acc:#8c5a1c;--card:#f8efd9;--line:#dccaa3}' +
        '.eclt-light h1,.eclt-light h3,.eclt-light .big,.eclt-light .ctitle,.eclt-sepia h1,.eclt-sepia h3,.eclt-sepia .big,.eclt-sepia .ctitle{color:var(--ink)!important;text-shadow:none!important}' +
        '.eclt-light .msg.me{background:#dbe7ff;border-color:#a9c2f2;color:#14213d}.eclt-sepia .msg.me{background:#ecd9b0;border-color:#cdb27d;color:#3a2e1c}' +
        '.eclt-light .red,.eclt-sepia .red{color:#b83232}.eclt-light mark.hl,.eclt-sepia mark.hl{background:rgba(255,196,40,.55)}' +
        '#eclhb{position:fixed;z-index:44;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);display:none;padding:11px 16px;border-radius:999px;background:#1b3a7a;border:1px solid rgba(88,178,255,.6);color:#fff;font:600 14px system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.6)}#eclhb.show{display:block}' +
        '#eclt{position:fixed;z-index:45;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 70px);padding:8px 14px;border-radius:12px;background:rgba(8,13,32,.95);border:1px solid rgba(88,178,255,.4);font:13px system-ui,sans-serif;color:#cfe0ff;opacity:0;pointer-events:none;transition:opacity .25s;max-width:80vw;text-align:center}#eclt.show{opacity:1}';
    }
    apply();
    var tEl = document.createElement('div'); tEl.id = 'eclt'; document.body.appendChild(tEl); var tT;
    function say(t) { tEl.textContent = t; tEl.className = 'show'; clearTimeout(tT); tT = setTimeout(function () { tEl.className = ''; }, 2200); }
    var SEL = 'p,.msg,.doc div,li,h3';
    function blocks() { return [].slice.call(main.querySelectorAll(SEL)).filter(function (b) { return !b.closest('nav,.endbox,.back'); }); }
    function blockOf(n) { var el = n.nodeType === 1 ? n : n.parentElement; var b = el && el.closest ? el.closest(SEL) : null; return b && !b.closest('nav,.endbox,.back') ? b : null; }
    function wrap(block, s, e, id) {
      var tw = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null), pos = 0, n, todo = [];
      while ((n = tw.nextNode())) { var len = n.nodeValue.length, a = Math.max(s, pos), b = Math.min(e, pos + len); if (a < b) todo.push([n, a - pos, b - pos]); pos += len; if (pos >= e) break; }
      todo.forEach(function (t) { try { var r = document.createRange(); r.setStart(t[0], t[1]); r.setEnd(t[0], t[2]); var m = document.createElement('mark'); m.className = 'hl'; m.setAttribute('data-h', id); r.surroundContents(m); } catch (x) {} });
    }
    function paintAll() {
      [].slice.call(main.querySelectorAll('mark.hl')).forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); });
      var bl = blocks(); jget('ecl-hl', []).forEach(function (h) { if (h.n === N && bl[h.i]) wrap(bl[h.i], h.s, h.e, h.id); });
    }
    paintAll();
    var pill = document.createElement('button'); pill.id = 'eclhb'; pill.type = 'button'; document.body.appendChild(pill);
    var mode = '', curId = 0, hideT;
    function selInfo() {
      var sel = window.getSelection(); if (!sel || !sel.rangeCount || sel.isCollapsed) return null;
      var r = sel.getRangeAt(0), a = blockOf(r.startContainer), b = blockOf(r.endContainer); if (!a || a !== b) return null;
      var pre = document.createRange(); pre.selectNodeContents(a); pre.setEnd(r.startContainer, r.startOffset);
      var s = pre.toString().length, txt = r.toString(), e = s + txt.length; if (e <= s || !txt.trim()) return null;
      return { i: blocks().indexOf(a), s: s, e: e, txt: txt.replace(/\s+/g, ' ').trim() };
    }
    var selT; document.addEventListener('selectionchange', function () {
      clearTimeout(selT); selT = setTimeout(function () {
        if (mode === 'remove') return; var i = selInfo();
        if (i) { mode = 'add'; pill.textContent = '\u270E Highlight'; pill.className = 'show'; } else if (mode === 'add') { mode = ''; pill.className = ''; }
      }, 180);
    });
    main.addEventListener('click', function (e) {
      var m = e.target.closest && e.target.closest('mark.hl'); var sel = window.getSelection(); if (sel && !sel.isCollapsed) return;
      if (m) { mode = 'remove'; curId = m.getAttribute('data-h'); pill.textContent = '\u2715 Remove highlight'; pill.className = 'show'; clearTimeout(hideT); hideT = setTimeout(function () { if (mode === 'remove') { mode = ''; pill.className = ''; } }, 5000); }
    });
    pill.addEventListener('click', function () {
      if (mode === 'add') {
        var i = selInfo(); if (!i) return; var id = String(Date.now()), list = jget('ecl-hl', []);
        list.push({ id: id, n: N, i: i.i, s: i.s, e: i.e, txt: i.txt.slice(0, 160), t: Date.now() }); ls('ecl-hl', JSON.stringify(list));
        var sel = window.getSelection(); if (sel && sel.removeAllRanges) sel.removeAllRanges(); paintAll(); say('Highlight saved');
      } else if (mode === 'remove') {
        ls('ecl-hl', JSON.stringify(jget('ecl-hl', []).filter(function (h) { return String(h.id) !== String(curId); }))); paintAll(); say('Highlight removed');
      }
      mode = ''; pill.className = '';
    });
    function frac() { var h = document.documentElement, max = Math.max(1, h.scrollHeight - window.innerHeight); return Math.min(1, Math.max(0, (window.pageYOffset || h.scrollTop || 0) / max)); }
    function goto(p) { var h = document.documentElement; window.scrollTo(0, p * Math.max(0, h.scrollHeight - window.innerHeight)); }
    var sT; window.addEventListener('scroll', function () { clearTimeout(sT); sT = setTimeout(function () { ls('ecl-pos-' + num, frac().toFixed(4)); }, 350); }, { passive: true });
    window.__eclApply = apply; window.__eclRefreshHL = paintAll;
    window.__eclBookmark = function () {
      var bl = blocks(), txt = '', y; for (var i = 0; i < bl.length; i++) { y = bl[i].getBoundingClientRect(); if (y.bottom > 70) { txt = (bl[i].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 110); break; } }
      var list = jget('ecl-bm', []); list.unshift({ id: String(Date.now()), n: N, pos: +frac().toFixed(4), txt: txt, t: Date.now() }); ls('ecl-bm', JSON.stringify(list.slice(0, 200))); say('Bookmark saved');
    };
    window.__eclJump = function (j) {
      if (!j) return; if (j.hid) { var m = main.querySelector('mark.hl[data-h="' + j.hid + '"]'); if (m) { m.scrollIntoView({ block: 'center' }); return; } }
      if (typeof j.pos === 'number') goto(j.pos);
    };
    setTimeout(function () {
      var jmp = null; try { jmp = JSON.parse(sessionStorage.getItem('ecl-jump') || 'null'); sessionStorage.removeItem('ecl-jump'); } catch (e) {}
      if (jmp && jmp.n === N) { window.__eclJump(jmp); return; }
      if (location.hash) return;
      var p = parseFloat(ls('ecl-pos-' + num)); if (p > 0.02 && p < 0.97) { goto(p); say('Back where you left off'); }
    }, 350);
  });
})();
