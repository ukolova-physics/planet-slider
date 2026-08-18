const carousel = document.getElementById('carousel');
const namesBox = document.getElementById('names');
const description = document.getElementById('description');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const massInput = document.getElementById('mass');
const massRange = document.getElementById('massRange');
const massMinus = document.getElementById('massMinus');
const massPlus = document.getElementById('massPlus');

const outMass = document.getElementById('outMass');
const outG = document.getElementById('outG');
const outWhere = document.getElementById('outWhere');
const outWeight = document.getElementById('outWeight');
const calc = document.getElementById('calc');
const compare = document.getElementById('compare');

const count = PLANETS.length;
let current = Math.max(0, PLANETS.findIndex((p) => p.id === APP_CONFIG.startPlanetId));
let mass = APP_CONFIG.defaultMass;

const items = [];
const nameEls = [];
let dragMoved = false;

function buildSlider() {
  PLANETS.forEach((planet, i) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'planet';
    item.innerHTML = planetSVG(planet);
    item.addEventListener('click', () => {
      if (dragMoved) return;
      select(i);
    });
    carousel.appendChild(item);
    items.push(item);

    const name = document.createElement('button');
    name.type = 'button';
    name.className = 'name';
    name.textContent = planet.name;
    name.addEventListener('click', () => select(i));
    namesBox.appendChild(name);
    nameEls.push(name);
  });
}

function wrap(offset) {
  let o = offset;
  while (o > count / 2) o -= count;
  while (o < -count / 2) o += count;
  return o;
}

function layout(drag = 0) {
  const w = carousel.clientWidth;
  const h = carousel.clientHeight;
  const base = Math.max(150, Math.min(w * 0.3, h * 0.5));
  const gap = Math.max(160, w * 0.31);
  const nameGap = Math.min(230, Math.max(120, w * 0.21));

  items.forEach((item, i) => {
    const planet = PLANETS[i];
    const o = wrap(i - current) + drag;
    const abs = Math.abs(o);
    const scale = Math.max(0.26, 1 - 0.45 * abs);
    const opacity = abs <= 1 ? 1 - 0.12 * abs : Math.max(0, 0.88 - 0.6 * (abs - 1));

    item.style.setProperty('--w', `${base * (planet.size || 1)}px`);
    item.style.transform = `translate(${o * gap}px, 0) scale(${scale})`;
    item.style.opacity = opacity.toFixed(3);
    item.style.filter = abs > 0.1 ? `blur(${Math.min(2.5, (abs - 0.1) * 1.4)}px)` : 'none';
    item.style.zIndex = String(100 - Math.round(abs * 10));
    item.style.pointerEvents = abs < 1.6 ? 'auto' : 'none';
    item.classList.toggle('is-active', abs < 0.02);
    item.setAttribute('aria-label', planet.name);
    item.setAttribute('aria-current', abs < 0.5 ? 'true' : 'false');
  });

  nameEls.forEach((el, i) => {
    const o = wrap(i - current) + drag;
    const abs = Math.abs(o);
    const scale = Math.max(0.7, 1 - 0.22 * abs);
    el.style.transform = `translate(calc(-50% + ${o * nameGap}px), 0) scale(${scale})`;
    el.style.opacity = abs > 1.6 ? '0' : String(Math.max(0, 1 - abs * 0.62));
    el.style.pointerEvents = abs > 1.6 ? 'none' : 'auto';
    el.classList.toggle('is-active', abs < 0.5);
    el.classList.toggle('is-side', abs >= 0.5);
  });
}

function select(index) {
  current = ((index % count) + count) % count;
  layout();
  updateDescription();
  updateWeight();
}

function updateDescription() {
  const text = PLANETS[current].description || '';
  description.style.opacity = '0';
  window.setTimeout(() => {
    description.textContent = text;
    description.style.opacity = '1';
  }, 180);
}

function fmt(value, digits) {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits
  }).format(value);
}

function fmtWeight(value) {
  return fmt(value, value >= 100 ? 0 : 1);
}

function timesWord(n) {
  const rounded = Math.round(n * 10) / 10;
  if (!Number.isInteger(rounded)) return 'раза';
  if (rounded % 100 >= 11 && rounded % 100 <= 14) return 'раз';
  const last = rounded % 10;
  if (last === 1) return 'раз';
  if (last >= 2 && last <= 4) return 'раза';
  return 'раз';
}

function updateWeight() {
  const planet = PLANETS[current];
  const weight = mass * planet.g;

  outMass.textContent = `${fmt(mass, 1)} кг`;
  outWhere.textContent = planet.where;
  outG.textContent = `${fmt(planet.g, 2)} Н/кг`;
  outWeight.textContent = `${fmtWeight(weight)} Н`;
  calc.textContent = `P = ${fmt(mass, 1)} кг · ${fmt(planet.g, 2)} Н/кг = ${fmtWeight(weight)} Н`;

  const reference = PLANETS.find((p) => p.id === APP_CONFIG.compareWithId);
  if (!reference || reference.id === planet.id) {
    compare.textContent = 'Масса тела всюду одинакова — меняется только вес.';
    return;
  }

  const ratio = planet.g / reference.g;
  if (Math.abs(ratio - 1) < 0.03) {
    compare.textContent = `Сила тяжести почти такая же, как ${reference.where}. Масса тела не меняется — меняется только вес.`;
    return;
  }

  const k = ratio < 1 ? 1 / ratio : ratio;
  const word = ratio < 1 ? 'легче' : 'тяжелее';
  compare.textContent = `В ${fmt(k, 1)} ${timesWord(k)} ${word}, чем ${reference.where}. Масса тела не меняется — меняется только вес.`;
}

function setMass(value, updateField = true) {
  const clamped = Math.min(APP_CONFIG.massMax, Math.max(APP_CONFIG.massMin, value));
  mass = Math.round(clamped * 10) / 10;
  if (updateField) massInput.value = fmt(mass, 1);
  massRange.value = String(mass);
  updateRangeFill();
  updateWeight();
}

function updateRangeFill() {
  const min = Number(massRange.min);
  const max = Number(massRange.max);
  const percent = ((Number(massRange.value) - min) / (max - min)) * 100;
  massRange.style.setProperty('--fill', `${percent}%`);
}

function initMassControls() {
  massRange.min = String(APP_CONFIG.massMin);
  massRange.max = String(APP_CONFIG.massMax);
  massRange.step = String(APP_CONFIG.massStep);

  massInput.addEventListener('input', () => {
    const raw = massInput.value.replace(',', '.').replace(/[^\d.]/g, '');
    const parsed = parseFloat(raw);
    if (Number.isFinite(parsed)) setMass(parsed, false);
  });

  massInput.addEventListener('blur', () => setMass(mass));
  massInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') massInput.blur();
    if (e.key === 'ArrowUp') { e.preventDefault(); setMass(mass + APP_CONFIG.massStep); }
    if (e.key === 'ArrowDown') { e.preventDefault(); setMass(mass - APP_CONFIG.massStep); }
  });

  massRange.addEventListener('input', () => setMass(Number(massRange.value)));
  massMinus.addEventListener('click', () => setMass(mass - APP_CONFIG.massStep));
  massPlus.addEventListener('click', () => setMass(mass + APP_CONFIG.massStep));
}

function initNavigation() {
  prevBtn.addEventListener('click', () => select(current - 1));
  nextBtn.addEventListener('click', () => select(current + 1));

  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); select(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); select(current + 1); }
  });

  let startX = 0;
  let dragging = false;

  carousel.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true;
    dragMoved = false;
    startX = e.clientX;
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (!dragMoved && Math.abs(dx) > 6) {
      dragMoved = true;
      carousel.classList.add('is-dragging');
    }
    if (!dragMoved) return;
    const gap = Math.max(160, carousel.clientWidth * 0.31);
    layout(Math.max(-1, Math.min(1, dx / gap)));
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    carousel.classList.remove('is-dragging');
    if (!dragMoved) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 50) select(current - Math.sign(dx));
    else layout();
  };

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', () => layout());
}

function initStars() {
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stars = [];

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const total = Math.round((w * h) / 5200);
    stars = Array.from({ length: total }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.6 + 0.25,
      speed: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function draw(time) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    stars.forEach((s) => {
      const twinkle = reduced ? 1 : 0.65 + 0.35 * Math.sin(time / 900 * s.speed + s.phase);
      ctx.globalAlpha = Math.min(1, s.a * twinkle);
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (!reduced) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
}

buildSlider();
initMassControls();
initNavigation();
initStars();
setMass(mass);
select(current);
description.textContent = PLANETS[current].description;
