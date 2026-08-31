// Hero visual: cycles through six destinations, each with an original,
// simple line-art scene (no photography/trademarked imagery), synced with
// the "match" card rolling its percentage like an odometer.
(function () {
  const stage = document.getElementById('hero-visual');
  const card = document.getElementById('hero-match-card');
  if (!stage || !card) return;

  // --- Build the odometer + info markup inside the card ---
  card.innerHTML = `
    <div class="match-score" id="hero-odometer" aria-live="polite" aria-atomic="true">
      <span class="odometer">
        <span class="odometer-col"><span class="odometer-strip" id="hero-digit-0"></span></span>
        <span class="odometer-col"><span class="odometer-strip" id="hero-digit-1"></span></span>
      </span>
      <span class="odometer-sign">%</span>
    </div>
    <div class="match-info hero-slide-fade" id="hero-match-info">
      <b id="hero-match-title">Sleep &amp; Recovery</b><span id="hero-match-sub">Tokyo &middot; 60 min</span>
    </div>`;

  const digit0 = document.getElementById('hero-digit-0');
  const digit1 = document.getElementById('hero-digit-1');
  const infoEl = document.getElementById('hero-match-info');
  const titleEl = document.getElementById('hero-match-title');
  const subEl = document.getElementById('hero-match-sub');

  ['0123456789', '0123456789'].forEach((str, idx) => {
    const strip = idx === 0 ? digit0 : digit1;
    str.split('').forEach(ch => {
      const span = document.createElement('span');
      span.textContent = ch;
      strip.appendChild(span);
    });
  });

  // --- Six original destination scenes (simple line-art, brand colours) ---
  function scene(id, skyFrom, skyTo, motif) {
    return `
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky-${id}" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stop-color="${skyFrom}"/>
          <stop offset="100%" stop-color="${skyTo}"/>
        </linearGradient>
        <linearGradient id="scrim-${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#101014" stop-opacity="0"/>
          <stop offset="100%" stop-color="#101014" stop-opacity="0.72"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#sky-${id})"/>
      ${motif}
      <rect x="0" y="365" width="400" height="135" fill="url(#scrim-${id})"/>
    </svg>`;
  }

  const M = {
    japan: `
      <path d="M-10 420 L200 140 L410 420 Z" fill="#FFFFFF" opacity="0.9"/>
      <path d="M160 205 L200 140 L240 205 Z" fill="#EAF2FF" opacity="0.95"/>
      <circle cx="310" cy="90" r="42" fill="#FF6B6B" opacity="0.9"/>
      <g opacity="1" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round">
        <path d="M110 430 L110 355 M290 430 L290 355"/>
        <path d="M88 365 L312 365 M82 353 L318 353"/>
      </g>`,
    thailand: `
      <g fill="#FFFFFF" opacity="0.92">
        <path d="M130 420 L200 345 L270 420 Z"/>
        <path d="M148 355 L200 295 L252 355 Z"/>
        <path d="M166 300 L200 250 L234 300 Z"/>
      </g>
      <circle cx="200" cy="235" r="10" fill="#CCF179"/>
      <path d="M60 430 C110 375 135 375 160 420" stroke="#CCF179" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M340 430 C290 375 265 375 240 420" stroke="#CCF179" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.7"/>`,
    italy: `
      <g fill="none" stroke="#FFFFFF" stroke-width="10" opacity="0.92">
        <path d="M50 420 L50 330 A25 25 0 0 1 100 330 L100 420"/>
        <path d="M112 420 L112 330 A25 25 0 0 1 162 330 L162 420"/>
        <path d="M174 420 L174 330 A25 25 0 0 1 224 330 L224 420"/>
        <path d="M236 420 L236 330 A25 25 0 0 1 286 330 L286 420"/>
        <path d="M298 420 L298 330 A25 25 0 0 1 348 330 L348 420"/>
      </g>
      <circle cx="330" cy="110" r="34" fill="#CCF179" opacity="0.85"/>`,
    morocco: `
      <path d="M130 420 L130 290 A70 70 0 0 1 270 290 L270 420" fill="none" stroke="#FFFFFF" stroke-width="11" opacity="0.9"/>
      <g fill="#CCF179" opacity="0.95">
        <circle cx="80" cy="210" r="6"/><circle cx="320" cy="235" r="6"/>
        <circle cx="345" cy="165" r="4.5"/><circle cx="55" cy="155" r="4.5"/>
        <circle cx="200" cy="120" r="5"/>
      </g>`,
    brazil: `
      <path d="M20 420 C70 300 120 300 170 420 Z" fill="#FFFFFF" opacity="0.85"/>
      <path d="M210 420 C260 280 320 280 370 420 Z" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="315" cy="130" r="36" fill="#FFD84D" opacity="0.95"/>
      <path d="M10 445 C90 420 150 465 220 445 C290 420 350 465 400 445" stroke="#CCF179" stroke-width="7" fill="none" opacity="0.85"/>`,
    usa: `
      <g fill="#FFFFFF" opacity="0.9">
        <rect x="55" y="290" width="36" height="130"/>
        <rect x="101" y="240" width="36" height="180"/>
        <rect x="147" y="315" width="36" height="105"/>
        <rect x="193" y="205" width="36" height="215"/>
        <rect x="239" y="275" width="36" height="145"/>
        <rect x="285" y="250" width="36" height="170"/>
      </g>
      <path d="M20 420 C120 320 280 320 380 420" stroke="#CCF179" stroke-width="7" fill="none" opacity="0.9"/>`
  };

  const slides = [
    { key: 'japan',    country: 'Japan',         city: 'Tokyo',           percent: 92, title: 'Sleep &amp; Recovery',   sub: 'Tokyo &middot; 60 min',  from: '#4A5AF0', to: '#2029A8' },
    { key: 'thailand', country: 'Thailand',      city: 'Phuket',          percent: 89, title: 'Mindfulness',            sub: 'Phuket &middot; 45 min', from: '#22B8D4', to: '#0F6E82' },
    { key: 'italy',    country: 'Italy',         city: 'Rome',            percent: 95, title: 'Morning Yoga',           sub: 'Rome &middot; 45 min',   from: '#8452F2', to: '#4B26A8' },
    { key: 'morocco',  country: 'Morocco',       city: 'Marrakech',       percent: 87, title: 'Nutrition Consult',      sub: 'Marrakech &middot; 30 min', from: '#F0923D', to: '#B85A16' },
    { key: 'brazil',   country: 'Brazil',        city: 'Rio de Janeiro',  percent: 91, title: 'Fitness Session',        sub: 'Rio de Janeiro &middot; 50 min', from: '#2FC17E', to: '#0F7A4A' },
    { key: 'usa',      country: 'United States', city: 'Los Angeles',     percent: 93, title: 'Recovery Spa',           sub: 'Los Angeles &middot; 60 min', from: '#4A5AF0', to: '#1F2A8F' }
  ];

  // Build all scenes up front, each absolutely stacked, cross-fading via CSS.
  slides.forEach((s, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'hero-scene' + (idx === 0 ? ' active' : '');
    wrap.dataset.slide = String(idx);
    wrap.style.animationDelay = `${idx * -3.6}s`;
    wrap.innerHTML = scene(s.key, s.from, s.to, M[s.key]);

    const label = document.createElement('div');
    label.className = 'hero-scene-label';
    label.innerHTML = `<b>${s.country}</b><span>${s.city}</span>`;
    wrap.appendChild(label);

    stage.insertBefore(wrap, card);
  });

  const sceneEls = Array.from(stage.querySelectorAll('.hero-scene'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rowHeight = 18;
  let i = 0;

  function setDigits(percent) {
    const str = String(percent).padStart(2, '0');
    digit0.style.transform = `translateY(-${parseInt(str[0], 10) * rowHeight}px)`;
    digit1.style.transform = `translateY(-${parseInt(str[1], 10) * rowHeight}px)`;
  }

  function showSlide(index) {
    const slide = slides[index];
    sceneEls.forEach((el, idx) => el.classList.toggle('active', idx === index));

    if (prefersReduced) {
      setDigits(slide.percent);
      titleEl.innerHTML = slide.title;
      subEl.innerHTML = slide.sub;
      return;
    }
    infoEl.classList.add('fading');
    setTimeout(() => {
      titleEl.innerHTML = slide.title;
      subEl.innerHTML = slide.sub;
      infoEl.classList.remove('fading');
    }, 350);
    setDigits(slide.percent);
  }

  setDigits(slides[0].percent);

  if (!prefersReduced) {
    setInterval(() => {
      i = (i + 1) % slides.length;
      showSlide(i);
    }, 4200);
  }
})();
