/* FWA 5G popup: animasi speed meter -> pop up detail produk -> auto text WA */
(function () {
  'use strict';
  var WA = '6287810963528';
  var PAKET = 'XL HOME FWA 5G 100 Mbps - Rp219.000/bulan';
  var IMG = 'images/fwa-perangkat-xl-satu.webp';

  // Auto text: tiap chip = pesan siap kirim, jadi audiens tidak bingung mau tanya apa
  var CHIPS = [
    { l: 'Bisa dipasang di area saya?', t: 'Halo, saya tertarik paket ' + PAKET + '. Apakah bisa dipasang di area saya? Alamat saya: ' },
    { l: 'Kapan bisa dipasang?', t: 'Halo, kalau saya ambil paket ' + PAKET + ', paling cepat kapan bisa dipasang?' },
    { l: 'Total biaya awal?', t: 'Halo, untuk paket ' + PAKET + ', berapa total biaya awal (instalasi + tagihan pertama)?' },
    { l: 'Cukup buat berapa HP?', t: 'Halo, paket FWA 5G 100 Mbps ini cukup untuk berapa orang/perangkat di rumah? Kebutuhan saya: ' },
    { l: 'Ada promo?', t: 'Halo, untuk paket ' + PAKET + ' ada promo atau diskon yang berlaku hari ini?' },
    { l: 'Beda FWA & Fiber?', t: 'Halo, bedanya FWA 5G dengan Fiber apa ya? Mana yang lebih cocok untuk rumah saya?' }
  ];

  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }

  var css = '\
.fwp{position:fixed;inset:0;z-index:2000;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(7,20,60,.72);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}\
.fwp.on{display:flex;animation:fwpFade .2s ease both}\
@keyframes fwpFade{from{opacity:0}to{opacity:1}}\
.fwp-speed{display:none;flex-direction:column;align-items:center;color:#fff;text-align:center}\
.fwp.is-speed .fwp-speed{display:flex}.fwp.is-speed .fwp-modal{display:none}\
.fwp-gauge{width:min(300px,78vw);height:auto}\
.fwp-num{font-size:64px;font-weight:900;line-height:1;margin-top:-6px;font-variant-numeric:tabular-nums}\
.fwp-num small{font-size:20px;font-weight:700;margin-left:6px;color:#7FE3DA}\
.fwp-cap{margin-top:10px;font-size:15px;font-weight:700;letter-spacing:.02em;opacity:.95}\
.fwp-skip{margin-top:18px;background:none;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:999px;padding:6px 16px;font:600 12px inherit;cursor:pointer}\
.fwp-modal{position:relative;background:#fff;border-radius:22px;max-width:520px;width:100%;max-height:92vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.4);animation:fwpUp .35s cubic-bezier(.2,.9,.3,1.1) both}\
@keyframes fwpUp{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}\
.fwp-x{position:absolute;top:10px;right:10px;z-index:2;width:36px;height:36px;border:none;border-radius:50%;background:rgba(255,255,255,.95);color:#0B3D91;font-size:22px;line-height:1;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)}\
.fwp-hero{background:linear-gradient(135deg,#00897F,#00A79D);padding:22px 20px 0;color:#fff;text-align:center}\
.fwp-badge{display:inline-block;background:#fff;color:#00897F;font-size:11px;font-weight:800;letter-spacing:.04em;border-radius:999px;padding:4px 10px}\
.fwp-hero h3{font-size:22px;font-weight:800;margin:8px 0 2px}\
.fwp-hero p{font-size:13px;opacity:.92;margin-bottom:10px}\
.fwp-hero img{display:block;width:100%;height:auto;border-radius:14px 14px 0 0;background:#fff}\
.fwp-body{padding:18px 20px 22px}\
.fwp-price{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}\
.fwp-price b{font-size:28px;font-weight:900;color:#0033A0}\
.fwp-price span{font-size:12.5px;color:#6B7A99}\
.fwp-t{font-size:13px;font-weight:800;color:#1a2540;margin:16px 0 8px}\
.fwp-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
.fwp-it{background:#F0F6FF;border-radius:12px;padding:10px 12px;font-size:13px;color:#334266;line-height:1.35}\
.fwp-it b{display:block;color:#0B3D91;font-size:14px}\
.fwp-list{list-style:none;padding:0;margin:0}\
.fwp-list li{position:relative;padding:5px 0 5px 24px;font-size:13.5px;color:#334266}\
.fwp-list li:before{content:"\\2713";position:absolute;left:0;top:5px;width:17px;height:17px;border-radius:50%;background:#00A79D;color:#fff;font-size:11px;font-weight:800;text-align:center;line-height:17px}\
.fwp-chips{display:flex;flex-wrap:wrap;gap:8px}\
.fwp-chip{text-decoration:none;background:#fff;color:#0E7A3F;border:1.5px solid #25D366;border-radius:999px;padding:7px 13px;font-size:13.5px;font-weight:700;transition:background .15s}\
.fwp-chip:hover{background:#25D366;color:#073B1D}\
.fwp-cta{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:16px;background:#128C4A;color:#fff;text-decoration:none;border-radius:12px;padding:14px;font-size:15.5px;font-weight:800}\
.fwp-cta:hover{background:#0E7A3F}\
.fwp-note{font-size:11.5px;color:#6B7A99;text-align:center;margin-top:10px;line-height:1.5}\
.xp-fwa{cursor:pointer}\
.xp-fwa .fwp-hint{display:block;text-align:center;font-size:12px;font-weight:700;color:#00897F;margin-top:8px}\
@media(max-width:520px){.fwp{padding:10px}.fwp-num{font-size:54px}.fwp-grid{grid-template-columns:1fr 1fr}}\
@media(prefers-reduced-motion:reduce){.fwp-modal,.fwp.on{animation:none}}';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // Gauge: busur 180 derajat, jari-jari 100, pusat (160,140) sesuai meter di kartu
  var ARC = Math.PI * 100; // panjang busur
  var html = '\
<div class="fwp" id="fwp" role="dialog" aria-modal="true" aria-label="Detail paket FWA 5G 100 Mbps">\
 <div class="fwp-speed" id="fwpSpeed" aria-live="polite">\
  <svg class="fwp-gauge" viewBox="0 0 320 170" aria-hidden="true">\
   <defs><linearGradient id="fwpG" x1="0" x2="1"><stop offset="0" stop-color="#00A79D"/><stop offset="1" stop-color="#4DA3FF"/></linearGradient></defs>\
   <path d="M60 140 A100 100 0 0 1 260 140" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="16" stroke-linecap="round"/>\
   <path id="fwpArc" d="M60 140 A100 100 0 0 1 260 140" fill="none" stroke="url(#fwpG)" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + ARC.toFixed(1) + '" stroke-dashoffset="' + ARC.toFixed(1) + '"/>\
   <g id="fwpNeedle" style="transform-origin:160px 140px;transform:rotate(-90deg)"><line x1="160" y1="140" x2="160" y2="62" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="140" r="8" fill="#fff"/></g>\
  </svg>\
  <div class="fwp-num"><span id="fwpNum">0</span><small>Mbps</small></div>\
  <div class="fwp-cap" id="fwpCap">Mengukur kecepatan WiFi 5G...</div>\
  <button type="button" class="fwp-skip" id="fwpSkip">Lewati</button>\
 </div>\
 <div class="fwp-modal" id="fwpModal">\
  <button type="button" class="fwp-x" id="fwpX" aria-label="Tutup">&times;</button>\
  <div class="fwp-hero">\
   <span class="fwp-badge">FWA 5G</span>\
   <h3>Internet Rumah 100 Mbps</h3>\
   <p>Paket Bulanan Reguler &middot; Tanpa kabel fiber</p>\
   <img src="' + IMG + '" alt="Perangkat XL SATU FWA: outdoor CPE, router indoor WiFi dual band, bracket, baut dan karet perekat" width="1100" height="733" loading="lazy">\
  </div>\
  <div class="fwp-body">\
   <div class="fwp-price"><b>Rp219.000/bln</b><span>Setelah PPN Rp243.090 &middot; &plusmn;Rp7rb/hari</span></div>\
   <p class="fwp-t">Spesifikasi singkat</p>\
   <div class="fwp-grid">\
    <div class="fwp-it"><b>100 Mbps</b>Kecepatan hingga</div>\
    <div class="fwp-it"><b>Hingga 7</b>Perangkat terhubung</div>\
    <div class="fwp-it"><b>5G + WiFi 6</b>Dual band 2.4 &amp; 5 GHz</div>\
    <div class="fwp-it"><b>Besok*</b>Bisa terpasang</div>\
   </div>\
   <p class="fwp-t">Isi paket perangkat</p>\
   <ul class="fwp-list">\
    <li>Outdoor CPE / Antena: menangkap sinyal dari menara XL</li>\
    <li>Router indoor: membagikan WiFi ke seluruh ruangan</li>\
    <li>Bracket, baut &amp; mur, karet perekat untuk pemasangan</li>\
   </ul>\
   <p class="fwp-t">Cocok untuk</p>\
   <ul class="fwp-list"><li>Streaming HD &amp; 4K</li><li>Video call &amp; WFH</li><li>Game online ringan&ndash;sedang</li></ul>\
   <p class="fwp-t">Bingung mau tanya apa? Tap salah satu, otomatis terkirim ke WA</p>\
   <div class="fwp-chips" id="fwpChips"></div>\
   <a class="fwp-cta" id="fwpCta" target="_blank" rel="noopener noreferrer">Pilih Paket &amp; Chat WA Sales</a>\
   <p class="fwp-note">*Ketersediaan & jadwal pasang mengikuti alamat. Kecepatan bersifat &quot;hingga&quot;. Gratis cek area.</p>\
  </div>\
 </div>\
</div>';

  var wrap = document.createElement('div'); wrap.innerHTML = html;
  var root = wrap.firstChild; document.body.appendChild(root);

  var arc = root.querySelector('#fwpArc'), needle = root.querySelector('#fwpNeedle'),
      num = root.querySelector('#fwpNum'), cap = root.querySelector('#fwpCap'),
      chips = root.querySelector('#fwpChips'), cta = root.querySelector('#fwpCta');

  chips.innerHTML = CHIPS.map(function (c) {
    return '<a class="fwp-chip" target="_blank" rel="noopener noreferrer" href="' + wa(c.t) + '">' + c.l + '</a>';
  }).join('');
  cta.href = wa('Halo, saya tertarik paket ' + PAKET + '. Apakah bisa terpasang secepatnya di area saya?');

  var raf = 0, timer = 0, lastFocus = null;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ease(t) { return 1 - Math.pow(1 - t, 3); }

  function showModal() {
    cancelAnimationFrame(raf); clearTimeout(timer);
    root.classList.remove('is-speed');
    root.querySelector('#fwpModal').scrollTop = 0;
    root.querySelector('#fwpX').focus();
  }

  function open() {
    lastFocus = document.activeElement;
    root.classList.add('on', 'is-speed');
    document.body.style.overflow = 'hidden';
    try { if (typeof trackEvt === 'function') trackEvt('fwa_popup_open', {}); } catch (e) {}
    if (reduce) { num.textContent = '100'; return showModal(); }
    var D = 1700, t0 = performance.now();
    cap.textContent = 'Mengukur kecepatan WiFi 5G...';
    (function tick(now) {
      var p = Math.min(1, (now - t0) / D), v = ease(p);
      num.textContent = Math.round(v * 100);
      arc.style.strokeDashoffset = (ARC * (1 - v)).toFixed(1);
      needle.style.transform = 'rotate(' + (-90 + 180 * v).toFixed(1) + 'deg)';
      if (p < 1) { raf = requestAnimationFrame(tick); }
      else { cap.textContent = 'Hingga 100 Mbps. Ngebut!'; timer = setTimeout(showModal, 550); }
    })(t0);
  }

  function close() {
    cancelAnimationFrame(raf); clearTimeout(timer);
    root.classList.remove('on', 'is-speed');
    document.body.style.overflow = '';
    arc.style.strokeDashoffset = ARC.toFixed(1);
    needle.style.transform = 'rotate(-90deg)';
    num.textContent = '0';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  root.querySelector('#fwpX').addEventListener('click', close);
  root.querySelector('#fwpSkip').addEventListener('click', showModal);
  root.addEventListener('click', function (e) { if (e.target === root) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('on')) close(); });

  // Setiap klik di kartu FWA (kecuali link WA di dalamnya) -> animasi lalu pop up
  document.querySelectorAll('.xp-fwa').forEach(function (card) {
    var btn = card.querySelector('.xp-btn-wa');
    if (btn) {
      // Tombol kartu diubah jadi pembuka pop up; link WA asli tersimpan sebagai fallback tanpa JS
      btn.setAttribute('role', 'button');
      btn.textContent = 'Lihat Detail Paket';
      btn.removeAttribute('target');
      btn.removeAttribute('onclick');
      btn.setAttribute('href', '#fwa-detail');
    }
    var hint = card.querySelector('.xp-wa-note');
    if (hint) { hint.textContent = 'Tap untuk lihat detail & tanya via WA'; }
    card.setAttribute('tabindex', '0');
    card.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); open(); });
    card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
})();
