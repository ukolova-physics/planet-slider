/*
  Настройки приложения.

  startPlanetId  — id планеты, выбранной при запуске
  defaultMass    — масса по умолчанию, кг
  massMin/Max    — границы ползунка и поля ввода массы, кг
  massStep       — шаг кнопок «−» / «+» и ползунка, кг
  compareWithId  — с чем сравнивается вес в подписи внизу панели
*/
const APP_CONFIG = {
  startPlanetId: 'earth',
  defaultMass: 50,
  massMin: 0,
  massMax: 1000,
  massStep: 1,
  compareWithId: 'earth'
};

/*
  Список небесных тел слайдера. Одна планета = один объект; порядок в массиве
  задаёт порядок перелистывания. Чтобы добавить планету, допишите объект сюда —
  больше нигде править ничего не нужно.

  ПОЛЯ ПЛАНЕТЫ
    id          — уникальный строковый ключ (латиницей), используется в id
                  SVG-градиентов и в APP_CONFIG
    name        — подпись в слайдере
    where       — форма «на …» для строки «g на Луне» и текста сравнения
    g           — ускорение свободного падения, Н/кг. Только оно влияет на расчёт
    size        — относительный размер в слайдере (1 ≈ размер Земли),
                  на физику не влияет
    description — текст под слайдером
    art         — как нарисовать шар (см. ниже)
    ring        — кольцо вокруг планеты, необязательное поле

  ART
    base     — цвет освещённой стороны
    shadow   — цвет теневой стороны, им же подкрашиваются кратеры
    glow     — цвет свечения вокруг планеты (по умолчанию = base)
    features — детали поверхности, рисуются поверх шара в порядке перечисления
               и обрезаются по кругу планеты

  СИСТЕМА КООРДИНАТ FEATURES
    Круг планеты: центр (100, 100), радиус 90. Ось Y направлена вниз.

  ТИПЫ FEATURES
    { type: 'band',   y, h, color, opacity?, tilt? }
        горизонтальная полоса через всю планету: y — центр полосы,
        h — толщина, tilt — наклон в градусах
    { type: 'spot',   x, y, rx, ry, color, opacity?, rotate? }
        эллиптическое пятно: материк, вихрь, облако
    { type: 'crater', x, y, r, opacity? }
        кратер: сам рисует тень и подсветку края, цвет берёт из art
    { type: 'cap',    at: 'top' | 'bottom', h, color, opacity? }
        полярная шапка у верхнего или нижнего полюса

  RING
    { inner, outer, color, opacity?, tilt?, ratio? }
        inner/outer — радиусы кольца (радиус планеты = 90, так что outer > 90
        выносит кольцо за её край), tilt — наклон в градусах,
        ratio — степень сплюснутости эллипса, по умолчанию 0.27.
        Ближняя половина кольца рисуется поверх планеты автоматически.
*/
const PLANETS = [
  {
    id: 'mercury',
    name: 'Меркурий',
    where: 'на Меркурии',
    g: 3.7,
    size: 0.55,
    description: 'Самая маленькая планета Солнечной системы и ближайшая к Солнцу. Атмосферы почти нет, поэтому поверхность сплошь покрыта кратерами, а температура днём и ночью различается почти на 600 °C.',
    art: {
      base: '#b9ada0',
      shadow: '#574d47',
      glow: '#c6a98a',
      features: [
        { type: 'crater', x: 74, y: 60, r: 17 },
        { type: 'crater', x: 132, y: 92, r: 12 },
        { type: 'crater', x: 92, y: 132, r: 21 },
        { type: 'crater', x: 48, y: 106, r: 10 },
        { type: 'crater', x: 143, y: 143, r: 14 },
        { type: 'crater', x: 108, y: 46, r: 8 },
        { type: 'spot', x: 60, y: 160, rx: 34, ry: 14, color: '#4b423c', opacity: 0.25, rotate: -20 }
      ]
    }
  },
  {
    id: 'venus',
    name: 'Венера',
    where: 'на Венере',
    g: 8.9,
    size: 0.86,
    description: 'Ближайшая к нам планета и самая горячая: плотная углекислотная атмосфера создаёт парниковый эффект, разогревающий поверхность до 470 °C. Сила тяжести здесь почти как на Земле.',
    art: {
      base: '#f6d79a',
      shadow: '#a8632a',
      glow: '#f0b45f',
      features: [
        { type: 'band', y: 54, h: 20, color: '#fff0c8', opacity: 0.5, tilt: -8 },
        { type: 'band', y: 92, h: 26, color: '#e39a45', opacity: 0.45, tilt: -8 },
        { type: 'band', y: 132, h: 18, color: '#fbe3ab', opacity: 0.4, tilt: -8 },
        { type: 'spot', x: 120, y: 74, rx: 40, ry: 12, color: '#ffeec2', opacity: 0.35, rotate: -14 },
        { type: 'spot', x: 78, y: 152, rx: 44, ry: 14, color: '#c9762f', opacity: 0.3, rotate: -10 }
      ]
    }
  },
  {
    id: 'earth',
    name: 'Земля',
    where: 'на Земле',
    g: 9.8,
    size: 0.95,
    description: 'Наша планета — единственный известный мир с жидкой водой на поверхности и жизнью. Ускорение свободного падения здесь 9,8 Н/кг, и именно к такому весу тела мы привыкли.',
    art: {
      base: '#4aa8f0',
      shadow: '#123c72',
      glow: '#5ec8ff',
      features: [
        { type: 'spot', x: 72, y: 66, rx: 30, ry: 22, color: '#54b364', opacity: 0.95, rotate: -18 },
        { type: 'spot', x: 96, y: 92, rx: 16, ry: 12, color: '#6cc16f', opacity: 0.9, rotate: 25 },
        { type: 'spot', x: 130, y: 128, rx: 34, ry: 25, color: '#4f9f5c', opacity: 0.9, rotate: 12 },
        { type: 'spot', x: 56, y: 140, rx: 22, ry: 16, color: '#5fb867', opacity: 0.85, rotate: -30 },
        { type: 'spot', x: 152, y: 62, rx: 18, ry: 11, color: '#63b96b', opacity: 0.8, rotate: 20 },
        { type: 'band', y: 44, h: 12, color: '#ffffff', opacity: 0.5, tilt: -10 },
        { type: 'spot', x: 108, y: 112, rx: 46, ry: 10, color: '#ffffff', opacity: 0.35, rotate: -12 },
        { type: 'spot', x: 74, y: 172, rx: 40, ry: 12, color: '#ffffff', opacity: 0.4, rotate: -6 }
      ]
    }
  },
  {
    id: 'moon',
    name: 'Луна',
    where: 'на Луне',
    g: 1.6,
    size: 0.5,
    description: 'Единственный естественный спутник Земли. Притяжение здесь в шесть раз слабее земного — именно поэтому астронавты «Аполлонов» передвигались по поверхности прыжками.',
    art: {
      base: '#e2ded3',
      shadow: '#6f6a63',
      glow: '#cfd6e6',
      features: [
        { type: 'crater', x: 70, y: 64, r: 19, opacity: 0.5 },
        { type: 'crater', x: 122, y: 58, r: 11, opacity: 0.45 },
        { type: 'crater', x: 138, y: 104, r: 16, opacity: 0.45 },
        { type: 'crater', x: 84, y: 118, r: 24, opacity: 0.4 },
        { type: 'crater', x: 52, y: 132, r: 12, opacity: 0.45 },
        { type: 'crater', x: 116, y: 152, r: 15, opacity: 0.4 },
        { type: 'crater', x: 46, y: 88, r: 8, opacity: 0.45 },
        { type: 'spot', x: 104, y: 76, rx: 40, ry: 26, color: '#9a958c', opacity: 0.3, rotate: -15 }
      ]
    }
  },
  {
    id: 'mars',
    name: 'Марс',
    where: 'на Марсе',
    g: 3.7,
    size: 0.68,
    description: 'Красная планета: её цвет даёт оксид железа в грунте. Здесь находится Олимп — самый высокий вулкан Солнечной системы, а вес тела втрое меньше земного.',
    art: {
      base: '#f4794a',
      shadow: '#7d2410',
      glow: '#ff8a52',
      features: [
        { type: 'cap', at: 'top', h: 26, color: '#ffffff', opacity: 0.85 },
        { type: 'cap', at: 'bottom', h: 20, color: '#ffffff', opacity: 0.7 },
        { type: 'spot', x: 78, y: 92, rx: 32, ry: 18, color: '#a83a1c', opacity: 0.55, rotate: -18 },
        { type: 'spot', x: 134, y: 124, rx: 26, ry: 16, color: '#9c3417', opacity: 0.5, rotate: 15 },
        { type: 'spot', x: 60, y: 140, rx: 18, ry: 11, color: '#b8452a', opacity: 0.45, rotate: -8 },
        { type: 'crater', x: 128, y: 70, r: 12, opacity: 0.3 },
        { type: 'crater', x: 96, y: 148, r: 9, opacity: 0.28 }
      ]
    }
  },
  {
    id: 'jupiter',
    name: 'Юпитер',
    where: 'на Юпитере',
    g: 24.8,
    size: 1.3,
    description: 'Газовый гигант, самая массивная планета системы: в неё поместилось бы более 1300 Земель. Большое Красное Пятно — ураган, бушующий уже несколько столетий.',
    art: {
      base: '#f3d3a8',
      shadow: '#7b4520',
      glow: '#f0b06a',
      features: [
        { type: 'band', y: 40, h: 16, color: '#c98a4e', opacity: 0.6, tilt: -6 },
        { type: 'band', y: 62, h: 22, color: '#fff0d4', opacity: 0.65, tilt: -6 },
        { type: 'band', y: 88, h: 20, color: '#b9713a', opacity: 0.55, tilt: -6 },
        { type: 'band', y: 112, h: 24, color: '#ffeacb', opacity: 0.6, tilt: -6 },
        { type: 'band', y: 140, h: 18, color: '#c07c40', opacity: 0.55, tilt: -6 },
        { type: 'band', y: 162, h: 14, color: '#f7e0bd', opacity: 0.5, tilt: -6 },
        { type: 'spot', x: 122, y: 120, rx: 24, ry: 13, color: '#d9503a', opacity: 0.9, rotate: -6 },
        { type: 'spot', x: 122, y: 120, rx: 14, ry: 7, color: '#f07a5a', opacity: 0.8, rotate: -6 }
      ]
    }
  },
  {
    id: 'saturn',
    name: 'Сатурн',
    where: 'на Сатурне',
    g: 10.4,
    size: 1.15,
    description: 'Планета знаменита кольцами из миллиардов кусочков льда и камня. Сатурн настолько лёгкий для своих размеров, что смог бы плавать в воде — а вес тела на нём почти как на Земле.',
    art: {
      base: '#f7e3b0',
      shadow: '#8a6021',
      glow: '#ecc06d',
      features: [
        { type: 'band', y: 54, h: 20, color: '#fff6d8', opacity: 0.55, tilt: -12 },
        { type: 'band', y: 86, h: 22, color: '#d9a75c', opacity: 0.45, tilt: -12 },
        { type: 'band', y: 118, h: 20, color: '#fdefcd', opacity: 0.5, tilt: -12 },
        { type: 'band', y: 148, h: 16, color: '#c99247', opacity: 0.4, tilt: -12 }
      ]
    },
    ring: { inner: 108, outer: 152, color: '#f3dcae', opacity: 0.85, tilt: -16 }
  },
  {
    id: 'uranus',
    name: 'Уран',
    where: 'на Уране',
    g: 8.7,
    size: 1.0,
    description: 'Ледяной гигант, который «лежит на боку»: ось вращения наклонена почти на 98°. Метан в атмосфере придаёт планете бирюзовый цвет, а кольца расположены вертикально.',
    art: {
      base: '#a8ecec',
      shadow: '#1c6f86',
      glow: '#8fe6ea',
      features: [
        { type: 'band', y: 66, h: 18, color: '#d8fbfb', opacity: 0.45, tilt: -4 },
        { type: 'band', y: 104, h: 22, color: '#63c9d6', opacity: 0.35, tilt: -4 },
        { type: 'band', y: 140, h: 16, color: '#cdf7f7', opacity: 0.35, tilt: -4 },
        { type: 'spot', x: 118, y: 82, rx: 30, ry: 9, color: '#eafeff', opacity: 0.3, rotate: -4 }
      ]
    },
    ring: { inner: 104, outer: 128, color: '#bfeeff', opacity: 0.5, tilt: -78 }
  },
  {
    id: 'neptune',
    name: 'Нептун',
    where: 'на Нептуне',
    g: 11.2,
    size: 0.98,
    description: 'Самая далёкая планета Солнечной системы. Здесь дуют самые быстрые ветры — до 2000 км/ч, а год длится почти 165 земных лет.',
    art: {
      base: '#5b7ef5',
      shadow: '#111f63',
      glow: '#6f8cff',
      features: [
        { type: 'band', y: 58, h: 16, color: '#a9bcff', opacity: 0.4, tilt: -7 },
        { type: 'band', y: 96, h: 24, color: '#2c3fa8', opacity: 0.45, tilt: -7 },
        { type: 'band', y: 138, h: 18, color: '#93aaff', opacity: 0.35, tilt: -7 },
        { type: 'spot', x: 80, y: 96, rx: 26, ry: 15, color: '#16215e', opacity: 0.65, rotate: -10 },
        { type: 'spot', x: 138, y: 62, rx: 20, ry: 8, color: '#ffffff', opacity: 0.35, rotate: -12 }
      ]
    }
  },
  {
    id: 'pluto',
    name: 'Плутон',
    where: 'на Плутоне',
    g: 0.6,
    size: 0.45,
    description: 'Карликовая планета на краю системы, меньше Луны. Притяжение здесь настолько слабое, что человек весил бы примерно как небольшая кошка на Земле.',
    art: {
      base: '#e6d6c0',
      shadow: '#5e4f45',
      glow: '#d9c3a6',
      features: [
        { type: 'spot', x: 116, y: 118, rx: 40, ry: 32, color: '#fdf6ea', opacity: 0.7, rotate: 12 },
        { type: 'spot', x: 68, y: 76, rx: 30, ry: 20, color: '#8b7361', opacity: 0.45, rotate: -20 },
        { type: 'spot', x: 58, y: 136, rx: 22, ry: 14, color: '#7d6857', opacity: 0.4, rotate: 10 },
        { type: 'crater', x: 132, y: 58, r: 10, opacity: 0.3 },
        { type: 'cap', at: 'top', h: 16, color: '#fff8ee', opacity: 0.5 }
      ]
    }
  }
];

const VIEW = 200;
const CX = 100;
const CY = 100;
const R = 90;

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function renderFeature(feature, art) {
  switch (feature.type) {
    case 'band': {
      const h = feature.h;
      return `<rect x="-40" y="${feature.y - h / 2}" width="${VIEW + 80}" height="${h}" rx="${h / 2}"
        fill="${escapeAttr(feature.color)}" opacity="${feature.opacity ?? 0.5}"
        transform="rotate(${feature.tilt || 0} ${CX} ${CY})"/>`;
    }
    case 'spot':
      return `<ellipse cx="${feature.x}" cy="${feature.y}" rx="${feature.rx}" ry="${feature.ry}"
        fill="${escapeAttr(feature.color)}" opacity="${feature.opacity ?? 0.6}"
        transform="rotate(${feature.rotate || 0} ${feature.x} ${feature.y})"/>`;
    case 'crater': {
      const r = feature.r;
      const o = feature.opacity ?? 0.4;
      return `<g>
        <circle cx="${feature.x}" cy="${feature.y}" r="${r}" fill="${escapeAttr(art.shadow)}" opacity="${o * 0.7}"/>
        <circle cx="${feature.x - r * 0.14}" cy="${feature.y - r * 0.16}" r="${r * 0.82}" fill="${escapeAttr(art.base)}" opacity="${o * 0.55}"/>
        <circle cx="${feature.x + r * 0.05}" cy="${feature.y + r * 0.08}" r="${r * 0.66}" fill="${escapeAttr(art.shadow)}" opacity="${o * 0.5}"/>
      </g>`;
    }
    case 'cap':
      return `<ellipse cx="${CX}" cy="${feature.at === 'bottom' ? VIEW : 0}" rx="${R * 0.78}" ry="${feature.h * 1.6}"
        fill="${escapeAttr(feature.color)}" opacity="${feature.opacity ?? 0.8}"/>`;
    default:
      return '';
  }
}

function ringPath(rOuter, rInner, ratio) {
  const oy = rOuter * ratio;
  const iy = rInner * ratio;
  return [
    `M ${CX - rOuter} ${CY}`,
    `a ${rOuter} ${oy} 0 1 0 ${rOuter * 2} 0`,
    `a ${rOuter} ${oy} 0 1 0 ${-rOuter * 2} 0 Z`,
    `M ${CX - rInner} ${CY}`,
    `a ${rInner} ${iy} 0 1 0 ${rInner * 2} 0`,
    `a ${rInner} ${iy} 0 1 0 ${-rInner * 2} 0 Z`
  ].join(' ');
}

function renderRing(ring, uid, half) {
  const outer = ring.outer;
  const inner = Math.min(ring.inner, outer - 6);
  const span = outer - inner;
  const ratio = ring.ratio ?? 0.27;
  const opacity = ring.opacity ?? 0.8;
  const color = escapeAttr(ring.color);

  const bands = [
    [outer, outer - span * 0.17, opacity * 0.45],
    [outer - span * 0.27, inner + span * 0.32, opacity],
    [inner + span * 0.22, inner, opacity * 0.6]
  ];

  const paths = bands
    .map(([a, b, o]) => `<path d="${ringPath(a, b, ratio)}" fill="${color}" fill-rule="evenodd" opacity="${o.toFixed(2)}"/>`)
    .join('');

  return `<g clip-path="url(#ring-${half}-${uid})" opacity="${half === 'back' ? 0.72 : 1}">
    <g transform="rotate(${ring.tilt ?? -16} ${CX} ${CY})">${paths}</g>
  </g>`;
}

function planetSVG(planet) {
  const art = planet.art || {};
  const base = art.base || '#9aa7c7';
  const shadow = art.shadow || '#26304d';
  const glow = art.glow || base;
  const uid = planet.id;
  const features = (art.features || []).map((f) => renderFeature(f, { base, shadow })).join('\n');

  return `
<svg class="planet-svg" viewBox="-30 -30 ${VIEW + 60} ${VIEW + 60}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeAttr(planet.name)}">
  <defs>
    <radialGradient id="body-${uid}" cx="34%" cy="28%" r="85%">
      <stop offset="0%" stop-color="${escapeAttr(base)}"/>
      <stop offset="58%" stop-color="${escapeAttr(base)}"/>
      <stop offset="100%" stop-color="${escapeAttr(shadow)}"/>
    </radialGradient>
    <radialGradient id="shade-${uid}" cx="32%" cy="26%" r="82%">
      <stop offset="45%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#05010f" stop-opacity="0.72"/>
    </radialGradient>
    <radialGradient id="glow-${uid}" cx="50%" cy="50%" r="50%">
      <stop offset="62%" stop-color="${escapeAttr(glow)}" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="${escapeAttr(glow)}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="spec-${uid}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="clip-${uid}"><circle cx="${CX}" cy="${CY}" r="${R}"/></clipPath>
    ${planet.ring ? `
    <clipPath id="ring-back-${uid}">
      <rect x="-500" y="${CY - 600}" width="1200" height="600" transform="rotate(${planet.ring.tilt ?? -16} ${CX} ${CY})"/>
    </clipPath>
    <clipPath id="ring-front-${uid}">
      <rect x="-500" y="${CY}" width="1200" height="600" transform="rotate(${planet.ring.tilt ?? -16} ${CX} ${CY})"/>
    </clipPath>` : ''}
  </defs>

  <circle cx="${CX}" cy="${CY}" r="${R * 1.45}" fill="url(#glow-${uid})"/>
  ${planet.ring ? renderRing(planet.ring, uid, 'back') : ''}
  <circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#body-${uid})"/>
  <g clip-path="url(#clip-${uid})">
    ${features}
    <circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#shade-${uid})"/>
    <ellipse cx="${CX - R * 0.36}" cy="${CY - R * 0.42}" rx="${R * 0.42}" ry="${R * 0.3}"
      fill="url(#spec-${uid})" transform="rotate(-24 ${CX - R * 0.36} ${CY - R * 0.42})"/>
  </g>
  ${planet.ring ? renderRing(planet.ring, uid, 'front') : ''}
</svg>`;
}
