/* Popup semua paket: animasi speed meter -> detail paket -> auto text WA. Data harga/judul diambil dari kartu, jadi selalu sinkron. */
(function () {
  'use strict';
  var WA = '6287747643339', MAX = 1000, ARC = Math.PI * 100;
  // Konfigurasi per paket. from = kecepatan standar sebelum Speed Booster (animasi 2 tahap)
  var C = {
    fwa: { dev: 7, img: 'images/fwa-perangkat-xl-satu.webp', badge: 'FWA 5G', sub: 'Paket Bulanan Reguler &middot; Tanpa kabel fiber', cap: 'Mengukur kecepatan WiFi 5G...', end: 'Hingga 100 Mbps. Ngebut!', tiles: ['5G + WiFi 6', 'Dual band 2.4 &amp; 5 GHz', 'Besok*', 'Bisa terpasang'],
      isi: ['Outdoor CPE / antena: menangkap sinyal dari menara XL', 'Router indoor: membagikan WiFi ke seluruh ruangan', 'Bracket, baut &amp; mur, karet perekat untuk pemasangan'] },
    250: { from: 100, dev: 10, end: 'Naik jadi 250 Mbps dengan Speed Booster!', who: 'Pas untuk keluarga kecil: browsing, sosmed, streaming & sekolah online' },
    300: { from: 200, dev: 12, end: 'Naik jadi 300 Mbps dengan Speed Booster!', who: 'Cocok untuk keluarga aktif: streaming 4K, video conference & game online' },
    400: { from: 300, dev: 14, end: 'Naik jadi 400 Mbps dengan Speed Booster!', who: 'Untuk rumah ramai & smart home: banyak perangkat online bersamaan' },
    500: { dev: 16, end: 'Hingga 500 Mbps. Lega untuk semua!', who: 'Untuk keluarga besar, WFH berat, game online HD & download besar' },
    1000: { dev: 20, big: 1, end: 'Hingga 1 Gbps. Kelas Gigabit!', who: 'Tanpa kompromi: semua aktivitas digital seisi rumah, kantor di rumah & content creator' }
  };
  var FIB = { badge: 'FIBER', sub: 'Internet fiber optik &middot; Koneksi stabil sampai ke rumah', cap: 'Mengukur kecepatan fiber...',
    isi: ['Modem + router dual band AC1200 (2.4 &amp; 5 GHz)', '4 port LAN Gigabit (10/100/1000 Mbps) untuk PC, TV box &amp; CCTV', 'Keamanan WPA/WPA2, pemasangan plug &amp; play'] };

  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function chips(k, c, P) {
    var a = [
      ['Bisa dipasang di area saya?', 'Halo, saya tertarik paket ' + P + '. Apakah bisa dipasang di area saya? Alamat saya: '],
      ['Kapan bisa dipasang?', 'Halo, kalau saya ambil paket ' + P + ', paling cepat kapan bisa dipasang?'],
      ['Total biaya awal?', 'Halo, untuk paket ' + P + ', berapa total biaya awal (instalasi + tagihan pertama)?'],
      ['Cukup buat berapa HP?', 'Halo, paket ' + P + ' ini cukup untuk berapa orang/perangkat di rumah? Kebutuhan saya: '],
      ['Ada promo?', 'Halo, untuk paket ' + P + ' ada promo atau diskon yang berlaku hari ini?']];
    a.push(c.from ? ['Apa itu Speed Booster?', 'Halo, untuk paket ' + P + ', Speed Booster itu apa dan berlaku sampai kapan?'] : ['Beda FWA & Fiber?', 'Halo, bedanya FWA 5G dengan Fiber apa ya? Mana yang lebih cocok untuk rumah saya?']);
    return a.map(function (x) { return '<a class="fwp-chip" target="_blank" rel="noopener noreferrer" href="' + wa(x[1]) + '">' + x[0] + '</a>'; }).join('');
  }

  var css = '.fwp{position:fixed;inset:0;z-index:2000;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(7,20,60,.72);backdrop-filter:blur(3px)}.fwp.on{display:flex;animation:fwpFade .2s both}@keyframes fwpFade{from{opacity:0}to{opacity:1}}' +
  '.fwp-speed{display:none;flex-direction:column;align-items:center;color:#fff;text-align:center}.fwp.is-speed .fwp-speed{display:flex}.fwp.is-speed .fwp-modal{display:none}.fwp-gauge{width:min(300px,78vw);height:auto}' +
  '.fwp-num{font-size:64px;font-weight:900;line-height:1;margin-top:-6px;font-variant-numeric:tabular-nums}.fwp-num small{font-size:20px;font-weight:700;margin-left:6px;color:#7FE3DA}' +
  '.fwp-speed.boost .fwp-num{animation:fwpPop .5s}.fwp-speed.big .fwp-num{text-shadow:0 0 24px #4DA3FF;animation:fwpGlow 1s infinite alternate}@keyframes fwpPop{0%{transform:scale(1)}40%{transform:scale(1.25);color:#FFD34D}100%{transform:scale(1)}}@keyframes fwpGlow{to{text-shadow:0 0 40px #7FE3DA}}' +
  '.fwp-cap{margin-top:10px;font-size:15px;font-weight:700;opacity:.95}.fwp-skip{margin-top:18px;background:none;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:999px;padding:6px 16px;font:600 12px inherit;cursor:pointer}' +
  '.fwp-modal{position:relative;background:#fff;border-radius:22px;max-width:520px;width:100%;max-height:92vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.4);animation:fwpUp .35s cubic-bezier(.2,.9,.3,1.1) both}@keyframes fwpUp{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}' +
  '.fwp-x{position:absolute;top:10px;right:10px;z-index:2;width:36px;height:36px;border:none;border-radius:50%;background:rgba(255,255,255,.95);color:#0B3D91;font-size:22px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)}' +
  '.fwp-hero{padding:22px 20px 0;color:#fff;text-align:center}.fwp-badge{display:inline-block;background:#fff;color:#0B3D91;font-size:11px;font-weight:800;letter-spacing:.04em;border-radius:999px;padding:4px 10px}.fwp-hero h3{font-size:22px;font-weight:800;margin:8px 0 2px}.fwp-hero p{font-size:13px;opacity:.92;margin-bottom:10px}.fwp-hero img{display:block;width:100%;height:auto;border-radius:14px 14px 0 0;background:#fff}' +
  '.fwp-body{padding:18px 20px 22px}.fwp-price{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.fwp-price s{font-size:13px;color:#8A97B0}.fwp-price b{font-size:28px;font-weight:900;color:#0033A0}.fwp-price span{font-size:12.5px;color:#6B7A99}' +
  '.fwp-who{background:#F0F6FF;border-radius:12px;padding:10px 12px;font-size:13.5px;color:#334266;margin-top:12px;line-height:1.45}.fwp-t{font-size:13px;font-weight:800;color:#1a2540;margin:16px 0 8px}' +
  '.fwp-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.fwp-it{background:#F0F6FF;border-radius:12px;padding:10px 12px;font-size:13px;color:#334266;line-height:1.35;opacity:0;animation:fwpUp .4s both}.fwp-it b{display:block;color:#0B3D91;font-size:14px}' +
  '.fwp-dots{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.fwp-dots i{width:18px;height:18px;border-radius:50%;background:#00A79D;opacity:0;animation:fwpDot .3s both}@keyframes fwpDot{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}' +
  '.fwp-list{list-style:none;padding:0;margin:0}.fwp-list li{position:relative;padding:5px 0 5px 24px;font-size:13.5px;color:#334266}.fwp-list li:before{content:"\\2713";position:absolute;left:0;top:5px;width:17px;height:17px;border-radius:50%;background:#00A79D;color:#fff;font-size:11px;font-weight:800;text-align:center;line-height:17px}' +
  '.fwp-chips{display:flex;flex-wrap:wrap;gap:8px}.fwp-chip{text-decoration:none;background:#fff;color:#0E7A3F;border:1.5px solid #25D366;border-radius:999px;padding:7px 13px;font-size:13.5px;font-weight:700}.fwp-chip:hover{background:#25D366;color:#073B1D}' +
  '.fwp-cta{display:flex;align-items:center;justify-content:center;margin-top:16px;background:#128C4A;color:#fff;text-decoration:none;border-radius:12px;padding:14px;font-size:15.5px;font-weight:800}.fwp-cta:hover{background:#0E7A3F}.fwp-note{font-size:11.5px;color:#6B7A99;text-align:center;margin-top:10px;line-height:1.5}' +
  '.xp-card{cursor:pointer}@media(max-width:520px){.fwp{padding:10px}.fwp-num{font-size:54px}}@media(prefers-reduced-motion:reduce){.fwp-modal,.fwp.on,.fwp-it,.fwp-dots i,.fwp-num{animation:none!important;opacity:1!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var root = document.createElement('div'); root.className = 'fwp'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true');
  root.innerHTML = '<div class="fwp-speed" id="fwpSpeed" aria-live="polite"><svg class="fwp-gauge" viewBox="0 0 320 170" aria-hidden="true"><defs><linearGradient id="fwpG" x1="0" x2="1"><stop offset="0" stop-color="#00A79D"/><stop offset="1" stop-color="#4DA3FF"/></linearGradient></defs><path d="M60 140 A100 100 0 0 1 260 140" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="16" stroke-linecap="round"/><path id="fwpArc" d="M60 140 A100 100 0 0 1 260 140" fill="none" stroke="url(#fwpG)" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + ARC.toFixed(1) + '" stroke-dashoffset="' + ARC.toFixed(1) + '"/><g id="fwpNeedle" style="transform-origin:160px 140px;transform:rotate(-90deg)"><line x1="160" y1="140" x2="160" y2="62" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="140" r="8" fill="#fff"/></g></svg><div class="fwp-num"><span id="fwpNum">0</span><small>Mbps</small></div><div class="fwp-cap" id="fwpCap"></div><button type="button" class="fwp-skip" id="fwpSkip">Lewati</button></div><div class="fwp-modal" id="fwpModal"><button type="button" class="fwp-x" id="fwpX" aria-label="Tutup">&times;</button><div id="fwpC"></div></div>';
  document.body.appendChild(root);
  var $ = function (i) { return root.querySelector('#' + i); };
  var arc = $('fwpArc'), needle = $('fwpNeedle'), num = $('fwpNum'), cap = $('fwpCap'), sp = $('fwpSpeed'), box = $('fwpC');
  var raf = 0, timer = 0, lastFocus = null, cur = null;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setV(v) { var f = Math.min(1, v / MAX); num.textContent = Math.round(v); arc.style.strokeDashoffset = (ARC * (1 - f)).toFixed(1); needle.style.transform = 'rotate(' + (-90 + 180 * f).toFixed(1) + 'deg)'; }
  function run(a, b, d, done) { var t0 = performance.now(); (function tick(n) { var p = Math.min(1, (n - t0) / d), e = 1 - Math.pow(1 - p, 3); setV(a + (b - a) * e); if (p < 1) raf = requestAnimationFrame(tick); else done(); })(t0); }

  function build(card) {
    var fwa = card.classList.contains('xp-fwa'), h = card.querySelector('h3').textContent.trim();
    var m = h.match(/(\d+)\s*(Mbps|Gbps)/i), spd = m ? (+m[1]) * (/g/i.test(m[2]) ? 1000 : 1) : 100;
    var c = fwa ? C.fwa : C[spd], base = fwa ? C.fwa : FIB, k = fwa ? 'fwa' : spd;
    var P = card.querySelector('[data-paket]').getAttribute('data-paket');
    var head = getComputedStyle(card.querySelector('.xp-head')).backgroundImage;
    var q = function (s) { var e = card.querySelector(s); return e ? e.innerHTML : ''; };
    var ideal = [].map.call(card.querySelectorAll('.xp-ideal li'), function (l) { return '<li>' + l.innerHTML + '</li>'; }).join('');
    var tiles = fwa ? [spd + ' Mbps', 'Hingga ' + c.dev, base.tiles[0], base.tiles[2]] : [spd >= 1000 ? '1 Gbps' : spd + ' Mbps', 'Hingga ' + c.dev, 'AC1200', 'Gratis'];
    var lbl = fwa ? ['Kecepatan hingga', 'Perangkat terhubung', base.tiles[1], base.tiles[3]] : [c.from ? 'Speed Booster (dari ' + c.from + ')' : 'Kecepatan hingga', 'Perangkat terhubung', 'Dual band &middot; 4x LAN Gigabit', 'Biaya instalasi'];
    var dots = ''; for (var i = 0; i < c.dev; i++) dots += '<i style="animation-delay:' + (0.25 + i * 0.06).toFixed(2) + 's"></i>';
    cur = { c: c, spd: spd, P: P, fwa: fwa };
    box.innerHTML = '<div class="fwp-hero" style="background:' + head + '"><span class="fwp-badge">' + base.badge + '</span><h3>' + h.replace(/ 1 Bulan$/i, '') + '</h3><p>' + base.sub + '</p><img src="' + (c.img || 'images/paket-' + spd + '.webp') + '" alt="Perangkat paket ' + h + '" width="1000" height="667" loading="lazy"></div>' +
      '<div class="fwp-body"><div class="fwp-price">' + (q('.xp-from') ? '<s>' + q('.xp-from') + '</s>' : '') + '<b>' + q('.xp-now') + '</b></div><div class="fwp-price"><span>' + q('.xp-ppn') + '</span></div>' +
      (c.who ? '<div class="fwp-who">' + c.who + '</div>' : '') +
      '<p class="fwp-t">Spesifikasi singkat</p><div class="fwp-grid">' + tiles.map(function (t, j) { return '<div class="fwp-it" style="animation-delay:' + (j * 0.08) + 's"><b>' + t + '</b>' + lbl[j] + '</div>'; }).join('') + '</div>' +
      '<p class="fwp-t">Online bareng sampai ' + c.dev + ' perangkat</p><div class="fwp-dots">' + dots + '</div>' +
      '<p class="fwp-t">Isi paket</p><ul class="fwp-list">' + (c.isi || base.isi).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<p class="fwp-t">Cocok untuk</p><ul class="fwp-list">' + ideal + '</ul>' +
      '<p class="fwp-t">Bingung mau tanya apa? Tap salah satu, otomatis terkirim ke WA</p><div class="fwp-chips">' + chips(k, c, P) + '</div>' +
      '<a class="fwp-cta" target="_blank" rel="noopener noreferrer" href="' + wa('Halo, saya tertarik paket ' + P + '. Apakah bisa terpasang secepatnya di area saya?') + '">Pilih Paket &amp; Chat WA Sales</a>' +
      '<p class="fwp-note">*Harga belum termasuk PPN. Ketersediaan & jadwal pasang mengikuti alamat (bisa secepat 1 hari setelah daftar, tergantung coverage, survei & teknisi). Kecepatan bersifat &quot;hingga&quot;. Promo terbatas. Gratis cek area.</p></div>';
    root.setAttribute('aria-label', 'Detail paket ' + h);
  }

  function showModal() { cancelAnimationFrame(raf); clearTimeout(timer); root.classList.remove('is-speed'); $('fwpModal').scrollTop = 0; $('fwpX').focus(); }
  function open(card) {
    lastFocus = document.activeElement; build(card);
    var c = cur.c, spd = cur.spd;
    root.classList.add('on', 'is-speed'); document.body.style.overflow = 'hidden';
    sp.classList.remove('boost'); sp.classList.toggle('big', !!c.big);
    try { if (typeof trackEvt === 'function') trackEvt('paket_popup_open', { paket: cur.P }); } catch (e) {}
    if (reduce) { setV(spd); cap.textContent = c.end; return showModal(); }
    var fin = function () { cap.textContent = c.end; timer = setTimeout(showModal, 600); };
    if (c.from) { // Speed Booster: naik ke kecepatan standar dulu, lalu "boost"
      cap.textContent = 'Kecepatan standar ' + c.from + ' Mbps...';
      run(0, c.from, 800, function () { timer = setTimeout(function () { sp.classList.add('boost'); cap.textContent = 'Speed Booster aktif!'; run(c.from, spd, 900, fin); }, 250); });
    } else { cap.textContent = (FIB.cap && !cur.fwa) ? FIB.cap : C.fwa.cap; run(0, spd, c.big ? 2200 : 1600, fin); }
  }
  function close() {
    cancelAnimationFrame(raf); clearTimeout(timer); root.classList.remove('on', 'is-speed'); document.body.style.overflow = '';
    setV(0); if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('fwpX').addEventListener('click', close); $('fwpSkip').addEventListener('click', showModal);
  root.addEventListener('click', function (e) { if (e.target === root) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('on')) close(); });

  document.querySelectorAll('.xp-card').forEach(function (card) {
    var btn = card.querySelector('.xp-btn-wa');
    if (btn) { btn.setAttribute('role', 'button'); btn.textContent = 'Lihat Detail Paket'; btn.removeAttribute('target'); btn.removeAttribute('onclick'); btn.setAttribute('href', '#detail'); }
    var hint = card.querySelector('.xp-wa-note'); if (hint) hint.textContent = 'Tap untuk lihat detail & tanya via WA';
    card.setAttribute('tabindex', '0');
    card.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(card); });
    card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); } });
  });
})();
