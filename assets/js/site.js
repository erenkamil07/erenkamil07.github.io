(() => {
  const K = window.KISI, $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  // Sayaç, log, QR ve telefon ekranları yer değiştiren hareket değil; hareketi azalt ayarında da çalışırlar.
  const azHareket = false;
  const kacis = (m) => String(m).replace(/[&<>"]/g, (h) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[h]));

  // ---------- Kişisel bilgiler ----------
  $$('[data-ad]').forEach((e) => (e.textContent = K.ad));
  $$('[data-unvan]').forEach((e) => (e.textContent = K.unvan));
  $$('[data-ozet]').forEach((e) => (e.textContent = K.ozet));
  $$('[data-konum]').forEach((e) => (e.textContent = K.konum));
  $$('[data-eposta]').forEach((e) => (e.textContent = K.eposta));
  $$('[data-github]').forEach((e) => (e.href = K.github));
  $$('[data-linkedin]').forEach((e) => (e.href = K.linkedin));
  $('#yil').textContent = new Date().getFullYear();

  // ---------- Hakkımda ----------
  const HK = window.HAKKIMDA;
  $$('[data-durum]').forEach((e) => (e.textContent = HK.profil.durum));
  const deger = (d) => Array.isArray(d)
    ? '<span class="p">[</span>' + d.map((x) => `<span class="s">"${kacis(x)}"</span>`).join('<span class="p">, </span>') + '<span class="p">]</span>'
    : typeof d === 'number' ? `<span class="n">${d}</span>` : `<span class="s">"${kacis(d)}"</span>`;
  const anahtarlar = Object.keys(HK.profil);
  $('#profilKod').innerHTML = '<span class="satir-k p">{</span>' + anahtarlar.map((k, i) =>
    `<span class="satir-k" style="transition-delay:${(i + 1) * 70}ms">  <span class="a">"${k}"</span><span class="p">: </span>${deger(HK.profil[k])}${i < anahtarlar.length - 1 ? '<span class="p">,</span>' : ''}</span>`).join('') +
    `<span class="satir-k p" style="transition-delay:${(anahtarlar.length + 1) * 70}ms">}</span>`;
  // Metindeki ad, okul ve bölümü vurgula
  const vurgula = (t) => kacis(t).replace(/(Eren Kamil Göksel|Mersin Üniversitesi|Bilişim Sistemleri ve Teknolojileri|sağlık bilişimi|Etkin)/g, '<b>$1</b>');
  $('#hakkimdaMetin').innerHTML = HK.paragraflar.map((p) => `<p>${vurgula(p)}</p>`).join('') +
    `<div class="ilgiler">${HK.ilgiler.map((x) => `<span class="etiket">${kacis(x)}</span>`).join('')}</div>`;

  // ---------- Sayaçlar ----------
  const sayac = $('#sayaclar');
  sayac.innerHTML = window.SAYACLAR.map((s) => `<div><dt data-hedef="${s.deger}" data-son="${kacis(s.son)}">0${kacis(s.son)}</dt><dd>${kacis(s.etiket)}</dd></div>`).join('');
  const say = () => $$('dt', sayac).forEach((dt) => {
    const hedef = +dt.dataset.hedef, sonEk = dt.dataset.son, bas = performance.now(), sure = 1600;
    const adim = (t) => {
      const p = Math.min(1, (t - bas) / sure), e = 1 - Math.pow(1 - p, 3);
      dt.textContent = Math.round(hedef * e).toLocaleString('tr-TR') + sonEk;
      if (p < 1) requestAnimationFrame(adim);
    };
    azHareket ? (dt.textContent = hedef.toLocaleString('tr-TR') + sonEk) : requestAnimationFrame(adim);
  });
  setTimeout(say, 500);

  // ---------- Canlı log ----------
  const rs = (a) => a[Math.floor(Math.random() * a.length)];
  const sayi = (a, b) => Math.floor(a + Math.random() * (b - a));
  const barkod = () => '26121' + sayi(700000, 799999);
  const loglar = [
    () => ['lbys', `ASTM <span class="ok">ENQ→ACK</span> BIOKIM-1 çerçeve ${sayi(1, 7)}/7 sağlama ${sayi(16, 255).toString(16).toUpperCase().padStart(2, '0')}`],
    () => ['lbys', `HL7 ORU^R01 ayrıştırıldı · HEMATO-1 · ${sayi(4, 19)} ms`],
    () => ['lbys', `${barkod()} · 6 sonuç · <span class="ok">5 otomatik onay</span>, <span class="hata">1 panik (K 2,4)</span>`],
    () => ['lbys', `<span class="uyar">NAK</span> sağlama uyuşmadı → cihaz yeniden gönderdi <span class="ok">ACK</span>`],
    () => ['hbys', `MEDULA provizyon alındı · takip no ${sayi(1e6, 9e6)}`],
    () => ['hbys', `ön fatura denetimi: 9/9 kural <span class="ok">geçti</span>`],
    () => ['hbys', `<span class="uyar">fatura durduruldu</span>: endikasyon eksik (SUT)`],
    () => ['hbys', `e-Nabız paketi <span class="uyar">tekrar ${sayi(2, 4)}</span> → <span class="ok">gönderildi</span>`],
    () => ['stok', `İTS karekod çözüldü · GTIN 0869${sayi(1e8, 9e8)} · FEFO çıkış`],
    () => ['stok', `SKT riski: ₺${sayi(1200, 9800).toLocaleString('tr-TR')} · transfer önerildi`],
    () => ['randevu', `gelmeme olasılığı %${sayi(8, 61)} · AUC 0,7${sayi(1, 9)}`],
    () => ['nobet', `tavlama turu ${sayi(2000, 9000)} · sert ihlal <span class="ok">0</span> · adalet ±${sayi(1, 4)}`],
    () => ['epikriz', `${sayi(9, 24)} cümle kaynağa bağlandı · doğrulama <span class="ok">temiz</span>`],
    () => ['etkin', `QR token yenilendi · HMAC-SHA256 · <span class="ok">geçerli</span>`],
    () => ['etkin', `kapı ${sayi(1, 5)}: bilet okundu · <span class="ok">giriş</span> · +10 kulüp puanı`],
    () => ['etkin', `aynı bilet kapı ${sayi(2, 5)}'te: <span class="hata">reddedildi</span> (zaten girdi)`],
    () => ['xgym', `üye girişi · tek kullanımlık kod <span class="ok">doğrulandı</span>`],
    () => ['xgym', `haftalık hedef tamam · çark hakkı kazanıldı`],
  ];
  const log = $('#log');
  const saat = () => new Date().toLocaleTimeString('tr-TR', { hour12: false });
  function logYaz() {
    const [m, metin] = rs(loglar)();
    const s = document.createElement('div');
    s.className = 'satir';
    s.innerHTML = `<span class="z">${saat()}</span> <span class="m m-${m}">${m.toUpperCase()}</span> ${metin}`;
    log.appendChild(s);
    while (log.children.length > 14) log.firstChild.remove();
  }
  for (let i = 0; i < 9; i++) logYaz();
  if (!azHareket) (function dongu() { logYaz(); setTimeout(dongu, sayi(650, 1500)); })();

  // ---------- Hastane vitrini ----------
  const H = window.HASTANE;
  $('[data-h="baslik"]').textContent = H.baslik;
  $('[data-h="aciklama"]').textContent = H.aciklama;
  $('[data-h-repo]').href = H.repo;
  $('#ortakTeknoloji').innerHTML = H.ortakTeknoloji.map((t) => `<span class="etiket">${kacis(t)}</span>`).join('');
  const sekmeler = $('#sekmeler'), modul = $('#modul');
  sekmeler.innerHTML = '<span class="sekme-golge"></span>' + H.moduller.map((m, i) =>
    `<button class="sekme" role="tab" id="sekme-${i}" aria-controls="modul" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${kacis(m.kod)}</button>`).join('');
  const golge = $('.sekme-golge', sekmeler);
  let secili = 0, otoDongu;
  function modulGoster(i, odak) {
    secili = i;
    const m = H.moduller[i];
    $$('.sekme', sekmeler).forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    const b = $$('.sekme', sekmeler)[i];
    golge.style.left = b.offsetLeft + 'px'; golge.style.width = b.offsetWidth + 'px';
    if (odak) b.focus();
    modul.setAttribute('aria-labelledby', b.id);
    modul.classList.remove('gecis'); void modul.offsetWidth; modul.classList.add('gecis');
    modul.innerHTML = `
      <div>
        <p class="modul-ad">${kacis(m.ad)}</p>
        <h4>${kacis(m.kod)}</h4>
        <p class="problem"><b>Problem:</b> ${kacis(m.problem)}</p>
        <ul>${m.maddeler.map((x) => `<li>${kacis(x)}</li>`).join('')}</ul>
        <div class="etiketler">${m.etiketler.map((t) => `<span class="etiket">${kacis(t)}</span>`).join('')}</div>
        <div class="modul-alt" style="margin-top:18px">
          <span class="test-rozet"><span class="nabiz"></span>${m.test} otomatik test geçiyor</span>
          <a class="dugme kucuk" href="${m.link}" target="_blank" rel="noopener">GitHub'da incele →</a>
        </div>
      </div>
      <figure class="ekran" style="margin:0" data-buyut="${m.resim}">
        <div class="ekran-bar"><i></i><i></i><i></i></div>
        <div class="tarama"></div>
        <img src="${m.resim}" alt="${kacis(m.kod)} ekran görüntüsü" loading="lazy">
      </figure>`;
  }
  sekmeler.addEventListener('click', (e) => {
    const b = e.target.closest('.sekme'); if (!b) return;
    clearInterval(otoDongu);
    modulGoster($$('.sekme', sekmeler).indexOf(b));
  });
  sekmeler.addEventListener('keydown', (e) => {
    const n = H.moduller.length;
    if (e.key === 'ArrowRight') modulGoster((secili + 1) % n, true);
    else if (e.key === 'ArrowLeft') modulGoster((secili - 1 + n) % n, true);
    else return;
    clearInterval(otoDongu); e.preventDefault();
  });
  modulGoster(0);
  addEventListener('resize', () => { const b = $$('.sekme', sekmeler)[secili]; golge.style.left = b.offsetLeft + 'px'; golge.style.width = b.offsetWidth + 'px'; });
  // Vitrin ekrandayken ve kullanıcı dokunmadıysa modüller kendiliğinden döner
  const vitrin = $('#hastane');
  let vitrinUzerinde = false;
  vitrin.addEventListener('pointerenter', () => (vitrinUzerinde = true));
  vitrin.addEventListener('pointerleave', () => (vitrinUzerinde = false));
  if (!azHareket) otoDongu = setInterval(() => { if (!vitrinUzerinde && !document.hidden && gorunurMu(vitrin)) modulGoster((secili + 1) % H.moduller.length); }, 7000);
  function gorunurMu(el) { const r = el.getBoundingClientRect(); return r.top < innerHeight * .7 && r.bottom > innerHeight * .3; }

  // ---------- Diğer projeler ----------
  const liste = $('#projeListesi');
  liste.innerHTML = window.PROJELER.map((p, i) => {
    let gorsel = '';
    if (p.gorsel?.tur === 'telefon') {
      const r = p.gorsel.resimler;
      gorsel = `<div class="telefon-gorsel">
        <div class="telefon"><div class="telefon-ekran" data-dondur>${(p.genis ? r.slice(0, -1) : r).map((s, j) => `<img src="${s}" alt="${kacis(p.ad)} ekranı ${j + 1}" class="${j === 0 ? 'gorunur' : ''}" loading="lazy">`).join('')}</div></div>
        <div class="telefon ikinci"><div class="telefon-ekran"><img class="gorunur" src="${r[r.length - 1]}" alt="" loading="lazy"></div></div>
      </div>`;
    } else if (p.gorsel?.tur === 'qr') {
      gorsel = `<div class="qr-alan">
        <div class="telefon"><div class="telefon-ekran"><img class="gorunur" src="${p.gorsel.resim}" alt="${kacis(p.ad)} bilet ekranı" loading="lazy"></div></div>
        <div>
          <div class="qr-kart" data-qr><canvas width="29" height="29" aria-label="Her 15 saniyede yenilenen örnek QR bilet"></canvas></div>
          <div class="qr-satir">
            <div class="halka-kap"><svg class="halka" viewBox="0 0 64 64"><circle class="iz" cx="32" cy="32" r="28"/><circle class="dolu" cx="32" cy="32" r="28"/></svg><span data-qr-sn>15</span></div>
            <div class="qr-bilgi">HMAC-SHA256<br>cihaza bağlı anahtar<br>ekran görüntüsü işe yaramaz</div>
          </div>
        </div>
      </div>`;
    } else if (p.gorsel?.resim) {
      gorsel = `<img data-buyut="${p.gorsel.resim}" src="${p.gorsel.resim}" alt="${kacis(p.gorsel.aciklama || p.ad)}" style="position:relative;z-index:1;max-height:260px;border-radius:12px;cursor:zoom-in" loading="lazy">`;
    }
    const linkler = (p.linkler || []).map((l) => `<a class="dugme kucuk" href="${l.url}" target="_blank" rel="noopener">${kacis(l.ad)} →</a>`).join('');
    return `<article class="proje belir${p.genis ? ' genis' : ''}${p.ters ? ' ters' : ''}" style="--vurgu:${p.vurgu || 'var(--cyan)'};--parla:${p.vurgu || 'rgba(34,211,238,.75)'};transition-delay:${i * 90}ms">
      <div class="proje-gorsel">${gorsel}</div>
      <p class="proje-tur">${kacis(p.tur)}</p>
      <h3>${kacis(p.ad)}</h3>
      <p>${kacis(p.ozet)}</p>
      <ul>${p.maddeler.map((x) => `<li>${kacis(x)}</li>`).join('')}</ul>
      <div class="etiketler">${p.etiketler.map((t) => `<span class="etiket">${kacis(t)}</span>`).join('')}</div>
      ${p.dipnot ? `<p class="soluk dipnot">${kacis(p.dipnot)}</p>` : ''}<div class="proje-alt">${linkler || ''}${p.not ? `<span class="kilit"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M6 11V8a6 6 0 0112 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" stroke-width="2"/></svg>${kacis(p.not)}</span>` : ''}</div>
    </article>`;
  }).join('');

  // Telefon ekranlarını döndür
  $$('[data-dondur]').forEach((ekran) => {
    const resimler = $$('img', ekran); let i = 0;
    if (resimler.length > 1 && !azHareket) setInterval(() => { resimler[i].classList.remove('gorunur'); i = (i + 1) % resimler.length; resimler[i].classList.add('gorunur'); }, 2600);
  });

  // Canlı QR: QR benzeri desen, 15 saniyede bir yeni "token"
  $$('[data-qr]').forEach((kart) => {
    const tuval = $('canvas', kart), c = tuval.getContext('2d'), N = 29;
    const sn = $('[data-qr-sn]', kart.parentElement), halka = $('.halka .dolu', kart.parentElement);
    const bulucu = (x, y) => {
      c.fillStyle = '#0b0b0f'; c.fillRect(x, y, 7, 7);
      c.fillStyle = '#fff'; c.fillRect(x + 1, y + 1, 5, 5);
      c.fillStyle = '#0b0b0f'; c.fillRect(x + 2, y + 2, 3, 3);
    };
    const ciz = () => {
      c.fillStyle = '#fff'; c.fillRect(0, 0, N, N);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const koseMi = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
        if (!koseMi && Math.random() < .5) { c.fillStyle = '#0b0b0f'; c.fillRect(x, y, 1, 1); }
      }
      for (let i = 8; i < N - 8; i += 2) { c.fillStyle = '#0b0b0f'; c.fillRect(i, 6, 1, 1); c.fillRect(6, i, 1, 1); }
      bulucu(0, 0); bulucu(N - 7, 0); bulucu(0, N - 7);
      kart.classList.remove('yenilendi'); void kart.offsetWidth; kart.classList.add('yenilendi');
    };
    let kalan = 15;
    ciz(); halka.style.strokeDashoffset = 0;
    if (azHareket) return;
    setInterval(() => {
      kalan -= 1;
      if (kalan <= 0) { kalan = 15; ciz(); }
      sn.textContent = kalan;
      halka.style.strokeDashoffset = 176 * (1 - kalan / 15);
    }, 1000);
  });

  // ---------- Açık kaynak ----------
  const AK = window.ACIKKAYNAK;
  $('#akOzet').textContent = AK.ozet;
  $('#akListe').innerHTML = AK.depolar.map((d) => `<section class="ak-depo">
    <header>
      <h3><a href="https://github.com/${d.repo}" target="_blank" rel="noopener">${kacis(d.ad)}</a></h3>
      <p>${kacis(d.alan)}</p>
    </header>
    <ul>${d.duzeltmeler.map((x) => `<li><a href="https://github.com/${d.repo}/pull/${x.no}" target="_blank" rel="noopener">
      <span class="ak-konu">${kacis(x.konu)}</span>
      <span class="ak-fark"><del><span class="gizli">Önce: </span>${kacis(x.once)}</del><ins><span class="gizli">Sonra: </span>${kacis(x.sonra)}</ins></span>
      <span class="ak-no">#${x.no}</span>
    </a></li>`).join('')}</ul>
  </section>`).join('');
  $('#akEk').innerHTML = `${kacis(AK.ek.metin)} <a href="${AK.ek.url}" target="_blank" rel="noopener">${kacis(AK.ek.ad)}</a>`;

  // ---------- Yetenekler ----------
  $('#yetenekIzgara').innerHTML = window.YETENEKLER.map((y, i) => `<div class="yetenek belir" style="transition-delay:${i * 70}ms">
    <h3>${kacis(y.grup)}</h3>
    <div class="etiketler">${y.ogeler.map((o) => `<span class="etiket">${kacis(o)}</span>`).join('')}</div>
  </div>`).join('');

  // ---------- Zaman çizelgesi ----------
  const zaman = $('#zaman');
  zaman.insertAdjacentHTML('beforeend', window.ZAMAN.map((z) => `<li class="belir">
    ${z.tarih ? `<span class="tarih">${kacis(z.tarih)}</span>` : ''}
    <h3>${kacis(z.baslik)}</h3>
    <p class="yer">${kacis(z.yer)}</p>
    <p>${kacis(z.aciklama)}</p>
  </li>`).join(''));
  const dolgu = $('.zaman-dolgu', zaman);
  const dolgukaydir = () => {
    const r = zaman.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / r.height));
    dolgu.style.height = (r.height - 12) * p + 'px';
  };

  // ---------- Kaydırma: menü, belirme, aktif bölüm ----------
  const ust = $('.ust');
  const navLinkler = $$('nav a');
  addEventListener('scroll', () => {
    ust.classList.toggle('kaydi', scrollY > 30);
    dolgukaydir();
  }, { passive: true });
  dolgukaydir();

  const gozcu = new IntersectionObserver((girdiler) => girdiler.forEach((g) => {
    if (g.isIntersecting) { g.target.classList.add('gorundu'); gozcu.unobserve(g.target); }
  }), { threshold: .12 });
  $$('.belir').forEach((e) => gozcu.observe(e));

  const bolumGozcu = new IntersectionObserver((girdiler) => girdiler.forEach((g) => {
    if (g.isIntersecting) navLinkler.forEach((a) => a.classList.toggle('aktif', a.getAttribute('href') === '#' + g.target.id && !a.classList.contains('nav-cta')));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => bolumGozcu.observe(s));

  // Kartlarda fareyi izleyen kenar parlaması
  document.addEventListener('pointermove', (e) => {
    const kart = e.target.closest?.('.vitrin, .proje, .yetenek');
    if (!kart) return;
    const r = kart.getBoundingClientRect();
    kart.style.setProperty('--kx', e.clientX - r.left + 'px');
    kart.style.setProperty('--ky', e.clientY - r.top + 'px');
  }, { passive: true });

  // ---------- E-posta kopyala ----------
  const bildirim = $('#bildirim');
  const bildir = (m) => { bildirim.textContent = m; bildirim.classList.add('goster'); clearTimeout(bildir.t); bildir.t = setTimeout(() => bildirim.classList.remove('goster'), 2200); };
  $('#epostaKopyala').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(K.eposta); bildir('E-posta adresi kopyalandı ✓'); }
    catch { location.href = 'mailto:' + K.eposta; }
  });

  // ---------- Görsel büyütme ----------
  const kutu = $('#isikkutu');
  document.addEventListener('click', (e) => {
    const f = e.target.closest('[data-buyut]');
    if (f) { $('img', kutu).src = f.dataset.buyut; kutu.hidden = false; return; }
    if (e.target.closest('#isikkutu')) kutu.hidden = true;
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') kutu.hidden = true; });
})();
