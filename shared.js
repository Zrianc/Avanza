// ===== AVANZA – zajednički kod =====
// Sav sadržaj (tekstovi, usluge, klijenti, recenzije) nalazi se u mapi /content
// i uređuje se kroz Pages CMS (https://app.pagescms.org). Ovaj kod ga samo prikazuje.

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (i) => String(i + 1).padStart(2, '0');
const telHref = (t) => 'tel:' + String(t || '').replace(/[^\d+]/g, '');

async function loadJSON(name) {
  const res = await fetch(`content/${name}.json?v=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Ne mogu učitati ' + name);
  return res.json();
}

function renderNav(activePage) {
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'o-nama.html', label: 'O nama' },
    { href: 'usluge.html', label: 'Usluge' },
    { href: 'klijenti.html', label: 'Klijenti' },
  ];
  document.getElementById('nav-placeholder').innerHTML = `
    <nav id="main-nav">
      <a href="index.html" class="nav-logo">avanza</a>
      <ul class="nav-links">
        ${pages.map(p => `<li><a href="${p.href}" class="${p.href === activePage ? 'active' : ''}">${p.label}</a></li>`).join('')}
        <li><a href="kontakt.html" class="nav-cta">Kontakt</a></li>
      </ul>
    </nav>
  `;
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (nav) nav.style.background = window.scrollY > 40 ? 'rgba(10,10,10,0.98)' : 'rgba(10,10,10,0.9)';
  });
}

function renderFooter(opce, usluge) {
  const social = [
    ['Facebook', opce.facebook], ['LinkedIn', opce.linkedin],
    ['Instagram', opce.instagram], ['TikTok', opce.tiktok],
  ].filter(([, url]) => url);
  document.getElementById('footer-placeholder').innerHTML = `
    <footer>
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="nav-logo">avanza</a>
          <p>${esc(opce.footer_opis)}</p>
        </div>
        <div class="footer-col">
          <h4>Linkovi</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="o-nama.html">O nama</a></li>
            <li><a href="usluge.html">Usluge</a></li>
            <li><a href="klijenti.html">Klijenti</a></li>
            <li><a href="kontakt.html">Kontakt</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Usluge</h4>
          <ul>
            ${(usluge.usluge || []).map(u => `<li><a href="usluge.html">${esc(u.naziv)}</a></li>`).join('')}
          </ul>
        </div>
        <div class="footer-col">
          <h4>Kontakt</h4>
          <ul>
            <li><a href="mailto:${esc(opce.email)}">${esc(opce.email)}</a></li>
            <li><a href="${esc(telHref(opce.telefon))}">${esc(opce.telefon)}</a></li>
            <li><span style="color:var(--grey);font-size:.875rem;">${esc(opce.radno_vrijeme)}</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>©${new Date().getFullYear()} Avanza. All Rights Reserved.</p>
        <div class="social-links">
          ${social.map(([n, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${n}</a>`).join('')}
        </div>
      </div>
    </footer>
  `;
}

function renderMarquee(items) {
  const doubled = [...items, ...items];
  return `<div class="marquee-wrap"><div class="marquee-track">${doubled.map(i => `<span class="marquee-item">${esc(i)}</span>`).join('')}</div></div>`;
}

// ===== Liste (usluge, klijenti, recenzije, ...) =====
const LISTS = {
  statistike: (d) => d.opce.statistike.map(s =>
    `<div><div class="stat-num">${esc(s.broj)}</div><div class="stat-label">${esc(s.opis)}</div></div>`),

  'statistike-kartice': (d) => d.opce.statistike.map(s => `
    <div class="stat-card">
      <div class="stat-card-num">${esc(s.broj)}</div>
      <div class="stat-card-label">${esc(s.opis)}</div>
    </div>`),

  'usluge-kratko': (d) => d.usluge.usluge.map((u, i) => `
    <a href="usluge.html" class="service-mini fade-up">
      <div class="num">${num(i)}</div>
      <div class="name">${esc(u.naziv)}</div>
      <div class="desc">${esc(u.kratki_opis)}</div>
    </a>`),

  usluge: (d) => d.usluge.usluge.map((u, i) => `
    <div class="usluga-card fade-up">
      <div class="usluga-num">${num(i)}</div>
      <div class="usluga-title">${esc(u.naziv)}</div>
      <p class="usluga-desc">${esc(u.opis)}</p>
      <ul class="usluga-features">${(u.stavke || []).map(s => `<li>${esc(s)}</li>`).join('')}</ul>
      ${u.cijena ? `<div class="usluga-cijena">${esc(u.cijena)}</div>` : ''}
      <a href="kontakt.html" class="usluga-link">Zatraži ponudu &rarr;</a>
    </div>`),

  'usluge-odabir': (d) => [
    '<option value="">Odaberite uslugu...</option>',
    ...d.usluge.usluge.map(u => `<option>${esc(u.naziv)}</option>`),
    '<option>Sve usluge</option>'],

  klijenti: (d) => d.klijenti.klijenti.map(k => {
    const inner = k.logo
      ? `<img src="${esc(k.logo)}" alt="${esc(k.naziv)}" loading="lazy">`
      : `<span>${esc(k.naziv)}</span>`;
    return k.link
      ? `<a class="client-logo" href="${esc(k.link)}" target="_blank" rel="noopener" title="${esc(k.naziv)}">${inner}</a>`
      : `<div class="client-logo" title="${esc(k.naziv)}">${inner}</div>`;
  }),

  recenzije: (d) => d.klijenti.recenzije.map(r => `
    <div class="testimonial fade-up">
      <div class="stars">★★★★★</div>
      <p class="testimonial-text">"${esc(r.tekst)}"</p>
      <div class="author">
        <div class="avatar">${esc((r.ime || '?').trim().charAt(0).toUpperCase())}</div>
        <div><div class="author-name">${esc(r.ime)}</div><div class="author-role">${esc(r.firma)}</div></div>
      </div>
    </div>`),

  vrijednosti: (d) => d.stranica.vrijednosti.map((v, i) => `
    <div class="card fade-up">
      <div class="card-num">${num(i)}</div>
      <div class="card-title">${esc(v.naslov)}</div>
      <p class="card-text">${esc(v.tekst)}</p>
    </div>`),

  proces: (d) => d.stranica.proces.map((p, i) => `
    <div class="process-item fade-up">
      <div class="process-num">${num(i)}</div>
      <div class="process-content"><h4>${esc(p.naslov)}</h4><p>${esc(p.tekst)}</p></div>
    </div>`),
};

function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// Glavna funkcija – poziva se na dnu svake stranice
async function initPage(activePage, contentName) {
  renderNav(activePage);
  try {
    const [opce, usluge, klijenti, stranica] = await Promise.all([
      loadJSON('opce'), loadJSON('usluge'), loadJSON('klijenti'), loadJSON(contentName),
    ]);
    const d = { opce, usluge, klijenti, stranica };

    // Tekstovi stranice: <el data-c="kljuc">  /  opći podaci: <el data-o="kljuc">
    document.querySelectorAll('[data-c]').forEach(el => { el.textContent = stranica[el.dataset.c] ?? ''; });
    document.querySelectorAll('[data-o]').forEach(el => { el.textContent = opce[el.dataset.o] ?? ''; });
    document.querySelectorAll('[data-mail]').forEach(el => { el.href = 'mailto:' + opce.email; });
    document.querySelectorAll('[data-tel]').forEach(el => { el.href = telHref(opce.telefon); });

    // Liste: <el data-list="ime-liste">
    document.querySelectorAll('[data-list]').forEach(el => {
      const fn = LISTS[el.dataset.list];
      if (fn) el.innerHTML = fn(d).join('');
    });

    document.querySelectorAll('.marquee-slot').forEach(el => { el.innerHTML = renderMarquee(opce.traka || []); });
    renderFooter(opce, usluge);
  } catch (e) {
    console.error(e);
  }
  document.body.classList.add('loaded');
  initAnimations();
}
