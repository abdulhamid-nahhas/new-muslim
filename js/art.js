// Drawings: flat shapes, no faces, no figures of prophets or angels, no words inside the picture.
let uid = 0;
export const star = (x, y, r, f, o = 1) => {
  const k = r * 0.707;
  return `<g fill="${f}" fill-opacity="${o}"><path d="M${x - k} ${y - k}h${2 * k}v${2 * k}h${-2 * k}z"/><path d="M${x} ${y - r}l${r} ${r}-${r} ${r}-${r}-${r}z"/></g>`;
};
export const pattern = (f = '#fff', o = 0.08) => {
  const id = 'p' + ++uid;
  return `<svg class="pattern" aria-hidden="true" width="100%" height="100%"><defs><pattern id="${id}" width="48" height="96" patternUnits="userSpaceOnUse">${star(24, 24, 15, f)}${star(0, 72, 15, f)}${star(48, 72, 15, f)}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})" opacity="${o}"/></svg>`;
};
const wrap = (body, bg = '#DCECE9') =>
  `<svg class="art" viewBox="0 0 390 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="390" height="220" fill="${bg}"/>${body}</svg>`;
const grad = (a, b, h = 220) => {
  const id = 'g' + ++uid;
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="390" height="${h}" fill="url(#${id})"/>`;
};
const dots = (a, f) => a.map(([x, y, r]) => star(x, y, r, f)).join('');
const sky = [
  [60, 40, 5],
  [120, 72, 3],
  [172, 30, 4],
  [236, 58, 5],
  [300, 34, 3],
  [338, 84, 5],
  [88, 104, 3],
  [268, 104, 3],
  [206, 92, 3],
];
const hills = `<path d="M0 168c70-40 130-28 200-8s130 10 190-18v78H0z" fill="#8FC0BC"/><path d="M0 196c90-24 170-14 240-4s110 2 150-10v38H0z" fill="#3F8A85"/>`;
const moon = (x, y, s, f) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M12-38a40 40 0 1 0 28 58 32 32 0 1 1-28-58z" fill="${f}"/>`;
const leaf = (x, y, r, f = '#3F8A85') =>
  `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0c4-20 24-28 44-26-2 22-22 34-44 26z" fill="${f}"/>`;
const A = {
  door: () =>
    wrap(
      `${star(60, 56, 24, '#C5DEDA')}${star(334, 70, 20, '#C5DEDA')}<path d="M195 220L60 220 120 196h150l60 24z" fill="#F9E9CC"/><path d="M120 200V104c0-44 48-52 75-88 27 36 75 44 75 88v96z" fill="#1F6B68"/><path d="M134 200v-92c0-38 40-46 61-74 21 28 61 36 61 74v92z" fill="#FFF6E0"/><path d="M134 200v-92c0-30 22-40 42-54v154z" fill="#C9A85C"/><path d="M134 200v-92c0-22 12-33 26-43v140z" fill="#A98739"/><circle cx="168" cy="140" r="4" fill="#7A5716"/><path d="M186 200l30-150 40 150z" fill="#F9E9CC"/>`,
    ),
  road: () =>
    wrap(
      `${grad('#A9D3D2', '#F9E9CC')}<circle cx="292" cy="74" r="28" fill="#FFF6E0"/>${hills}<path d="M150 220c30-26 110-24 96-46s-70-18-52-38c10-10 34-12 48-14" fill="none" stroke="#F3E8D2" stroke-width="16" stroke-linecap="round"/>${[
        [176, 208],
        [244, 184],
        [196, 152],
        [238, 123],
      ]
        .map(([x, y], i) => star(x, y, 11 - i * 1.6, '#1F6B68'))
        .join('')}`,
    ),
  nabawi: () =>
    wrap(
      `${grad('#A9D3D2', '#F9E9CC')}${moon(330, 58, 0.4, '#FFFDF5')}${[70, 316].map(x => `<path d="M${x} 190V70l9-26 9 26v120zM${x - 5} 96h28v8h-28z" fill="#F4FAF8"/><path d="M${x + 9} 44l9 26v120h-9z" fill="#D5E8E4"/>`).join('')}<path d="M104 190v-52h192v52z" fill="#F4FAF8"/><path d="M160 138v-14h70v14z" fill="#F4FAF8"/><path d="M162 124c-8-36 16-46 33-62 17 16 41 26 33 62z" fill="#3F8A85"/><path d="M195 62c17 16 41 26 33 62h-33z" fill="#1F6B68"/><path d="M195 62V46" stroke="#7A5716" stroke-width="3"/>${[116, 152, 216, 252].map(x => `<path d="M${x} 190v-22c0-9 7-11 12-17 5 6 12 8 12 17v22z" fill="#8FC0BC"/>`).join('')}<path d="M184 190v-24c0-9 6-11 11-17 5 6 11 8 11 17v24z" fill="#1F6B68"/><path d="M0 190h390v30H0z" fill="#D3BE8E"/>`,
    ),
  pillars: () =>
    wrap(
      `${[69, 121, 173, 225, 277].map((x, i) => `<g transform="translate(${x - 8} 26) scale(.9)"><path d="M0 150V72c0-18 14-24 26-38 12 14 26 20 26 38v78z" fill="${i % 2 ? '#3F8A85' : '#1F6B68'}"/><path d="M26 34c12 14 26 20 26 38v78H26z" fill="#154E4C" fill-opacity=".25"/></g>`).join('')}<rect x="42" y="161" width="306" height="14" rx="4" fill="#E4D3AE"/><rect x="28" y="175" width="334" height="16" rx="3" fill="#D3BE8E"/><path d="M0 191h390v29H0z" fill="#C5DEDA"/>`,
    ),
  mihrab: () =>
    wrap(
      `${star(46, 60, 22, '#C5DEDA')}${star(344, 60, 22, '#C5DEDA')}<path d="M110 200V96c0-46 56-54 85-90 29 36 85 44 85 90v104z" fill="#1F6B68"/><path d="M128 200V100c0-38 44-46 67-74 23 28 67 36 67 74v100z" fill="#F6FAF9"/><path d="M195 26v38" stroke="#C9A85C" stroke-width="2"/><path d="M183 64h24l6 14-8 20h-20l-8-20z" fill="#C9A85C"/><circle cx="195" cy="82" r="7" fill="#FFF6E0"/><path d="M96 220l36-54h126l36 54z" fill="#C9A85C"/><path d="M116 214l28-42h102l28 42z" fill="none" stroke="#F3E8D2" stroke-width="2.500"/><path d="M178 206c0-14 10-16 17-26 7 10 17 12 17 26z" fill="#F3E8D2"/>`,
    ),
  giving: () =>
    wrap(
      `${star(330, 54, 22, '#C5DEDA')}<path d="M0 184h390v36H0z" fill="#C5DEDA"/><path d="M108 128h174c0 40-34 62-87 62s-87-22-87-62z" fill="#C9A85C"/><path d="M195 128h87c0 40-34 62-87 62z" fill="#A98739"/><ellipse cx="195" cy="128" rx="87" ry="15" fill="#F3E8D2"/><ellipse cx="195" cy="130" rx="72" ry="10" fill="#D3BE8E"/><path d="M195 130c0-34-2-54 2-86" stroke="#1F6B68" stroke-width="5" fill="none" stroke-linecap="round"/>${leaf(196, 104, 0)}${leaf(195, 86, -88)}${leaf(196, 66, -8, '#1F6B68')}${leaf(197, 50, -70, '#1F6B68')}${[
        [62, 176],
        [86, 186],
        [322, 182],
      ]
        .map(
          ([x, y]) =>
            `<ellipse cx="${x}" cy="${y + 5}" rx="15" ry="6" fill="#A98739"/><ellipse cx="${x}" cy="${y}" rx="15" ry="6" fill="#E4C678"/>`,
        )
        .join('')}`,
    ),
  ramadan: () =>
    wrap(
      `${grad('#154E4C', '#3F8A85')}${dots(sky, '#F3E8D2')}${moon(300, 66, 0.9, '#F3E8D2')}<path d="M0 182h390v38H0z" fill="#C9A85C"/><path d="M0 182h390v7H0z" fill="#E4C678"/><path d="M62 146h124c0 26-24 40-62 40s-62-14-62-40z" fill="#F4FAF8"/><path d="M124 146h62c0 26-24 40-62 40z" fill="#D5E8E4"/>${[
        [92, 140, -14],
        [122, 134, 8],
        [152, 140, -6],
        [107, 124, 12],
        [138, 122, -10],
      ]
        .map(
          ([x, y, r]) =>
            `<ellipse transform="rotate(${r} ${x} ${y})" cx="${x}" cy="${y}" rx="17" ry="10" fill="#7A4A28"/><path transform="rotate(${r} ${x} ${y})" d="M${x - 9} ${y - 4}q8-4 16 0" stroke="#A87B55" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
        )
        .join(
          '',
        )}<path d="M228 116h46l-6 70h-34z" fill="#D8F0F2" fill-opacity=".55"/><path d="M230 134h42l-5 50h-32z" fill="#6FB6C4"/>`,
      '#154E4C',
    ),
  calendar: () =>
    wrap(
      `${star(56, 60, 24, '#C5DEDA')}${star(340, 150, 24, '#C5DEDA')}<rect x="112" y="36" width="172" height="156" rx="18" fill="#C5DEDA"/><rect x="106" y="30" width="172" height="156" rx="18" fill="#fff"/><path d="M106 66V48a18 18 0 0 1 18-18h136a18 18 0 0 1 18 18v18z" fill="#1F6B68"/><path d="M146 20v22M238 20v22" stroke="#C9A85C" stroke-width="7" stroke-linecap="round"/>${[0, 1, 2, 3].flatMap(r => [0, 1, 2, 3, 4].map(k => `<circle cx="${132 + k * 30}" cy="${88 + r * 26}" r="8" fill="${r === 1 && k < 4 ? '#D3BE8E' : '#DCECE9'}"/>`)).join('')}`,
    ),
  kaaba: () =>
    wrap(
      `${grad('#A9D3D2', '#F9E9CC')}<circle cx="78" cy="66" r="26" fill="#FFF6E0"/><path d="M0 150h390v70H0z" fill="#F4FAF8"/><ellipse cx="195" cy="184" rx="172" ry="30" fill="#E3EFEC"/><ellipse cx="195" cy="184" rx="128" ry="21" fill="#F4FAF8"/><path d="M126 60l88-14v142l-88-16z" fill="#24302F"/><path d="M214 46l60 18v106l-60 18z" fill="#17201F"/><path d="M126 84l88-10v14l-88 9z" fill="#C9A85C"/><path d="M214 74l60 12v11l-60-9z" fill="#A98739"/><path d="M178 118l22-2v70l-22-4z" fill="#C9A85C"/><path d="M183 124l12-1v56l-12-2z" fill="#E4C678"/>`,
    ),
  tree: () =>
    wrap(
      `${grad('#CFE6E3', '#F9EFD9')}<path d="M0 192c100-20 280-20 390 0v28H0z" fill="#8FC0BC"/><path d="M186 200c4-40 2-70 0-104h18c-2 34-4 64 2 104z" fill="#8A623C"/>${[
        [195, 150, 120, 112],
        [195, 138, 270, 104],
        [195, 118, 96, 66],
        [195, 110, 292, 60],
        [195, 98, 152, 34],
        [195, 94, 240, 30],
      ]
        .map(
          ([x, y, a, b], i) =>
            `<path d="M${x} ${y}Q${(x + a) / 2} ${y - 6} ${a} ${b}" stroke="#8A623C" stroke-width="${8 - i * 0.6}" fill="none" stroke-linecap="round"/><circle cx="${a}" cy="${b}" r="27" fill="${i % 2 ? '#3F8A85' : '#1F6B68'}"/><path d="M${a - 14} ${b - 10}a18 18 0 0 1 20-8" stroke="#8FC0BC" stroke-width="3" fill="none" stroke-linecap="round"/>`,
        )
        .join('')}`,
    ),
  night: () =>
    wrap(
      `${grad('#123E44', '#5FA39E')}${dots([...sky, [40, 128, 3], [356, 30, 3], [150, 120, 3], [322, 124, 3]], '#F3E8D2')}<path d="M0 150C90 60 300 20 390 60" stroke="#F3E8D2" stroke-opacity=".12" stroke-width="44" fill="none"/>${hills}`,
      '#123E44',
    ),
  light: () =>
    wrap(
      `${grad('#2B7F7A', '#F9E9CC')}${[-60, -40, -20, 0, 20, 40, 60].map((r, i) => `<path transform="rotate(${r} 195 236)" d="M181 236L168-60h54l-13 296z" fill="#FFF6E0" fill-opacity="${i % 2 ? 0.16 : 0.28}"/>`).join('')}<circle cx="195" cy="222" r="58" fill="#FFF6E0" fill-opacity=".6"/><circle cx="195" cy="222" r="36" fill="#FFFDF5"/>${dots(sky, '#FFFDF5')}`,
    ),
  mushaf: () =>
    wrap(
      `${star(64, 58, 26, '#C5DEDA')}${star(332, 58, 26, '#C5DEDA')}<path d="M112 206l76-62 12 12-70 56zM278 206l-76-62-12 12 70 56z" fill="#8A623C"/><path d="M195 78c-34-20-74-24-116-18v96c42-6 82-2 116 18z" fill="#1F6B68"/><path d="M195 78c34-20 74-24 116-18v96c-42-6-82-2-116 18z" fill="#154E4C"/><path d="M195 74c-30-18-66-22-104-17v88c38-5 74-1 104 17z" fill="#FFFDF5"/><path d="M195 74c30-18 66-22 104-17v88c-38-5-74-1-104 17z" fill="#F3E8D2"/>${[0, 1, 2, 3].map(i => `<path d="M108 ${76 + i * 17}c26-2 50 2 72 11M282 ${76 + i * 17}c-26-2-50 2-72 11" stroke="#D3BE8E" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}`,
    ),
  beacons: () =>
    wrap(
      `${grad('#1F6B68', '#F9E9CC')}${dots(sky.slice(0, 6), '#F3E8D2')}${hills}${[
        [66, 150, 1],
        [150, 140, 0.8],
        [232, 140, 0.66],
        [312, 128, 0.54],
      ]
        .map(
          ([x, y, s]) =>
            `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-72" r="34" fill="#FFF6E0" fill-opacity=".3"/><path d="M-14 40l5-100H9l5 100z" fill="#F4FAF8"/><path d="M0-60h9l5 100H0z" fill="#D5E8E4"/><path d="M-13-60h26v-6h-26zM-9-66V-80H9v14z" fill="#C9A85C"/><path d="M-12-80c0-10 8-12 12-18 4 6 12 8 12 18z" fill="#154E4C"/></g>`,
        )
        .join('')}`,
    ),
  garden: () =>
    wrap(
      `${grad('#A9D3D2', '#F9EFD9')}${hills}<path d="M176 150c30 20-40 30-30 70h110c8-40-70-46-50-70z" fill="#6FB6C4"/><path d="M190 162c14 14-14 28-10 52M206 176c14 12 14 22 16 38" stroke="#D8F0F2" stroke-width="4" fill="none" stroke-linecap="round"/>${[
        [62, 104],
        [324, 98],
        [112, 126],
        [284, 124],
      ]
        .map(
          ([x, y], i) =>
            `<path d="M${x - 4} ${y + 70}V${y}h8v${70}z" fill="#8A623C"/><circle cx="${x}" cy="${y - 12}" r="${i < 2 ? 34 : 24}" fill="${i % 2 ? '#3F8A85' : '#1F6B68'}"/>${[
              [-12, -18],
              [10, -8],
              [-4, 4],
            ]
              .map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="4" fill="#E4C678"/>`)
              .join('')}`,
        )
        .join('')}`,
    ),
  boat: () =>
    wrap(
      `${grad('#A9D3D2', '#F9E9CC')}<circle cx="296" cy="96" r="30" fill="#FFF6E0"/><path d="M0 138h390v82H0z" fill="#6FB6C4"/><path d="M0 138h390v10H0z" fill="#8FC9D3"/><path d="M190 40v112" stroke="#8A623C" stroke-width="5"/><path d="M196 44c44 24 58 56 60 92h-60z" fill="#FFFDF5"/><path d="M184 58c-30 22-42 48-44 78h44z" fill="#F3E8D2"/><path d="M116 150h152c-8 24-26 32-48 32h-58c-22 0-38-10-46-32z" fill="#1F6B68"/><path d="M116 150h152l-3 8H119z" fill="#C9A85C"/>${[
        [50, 176],
        [300, 192],
        [92, 202],
        [330, 164],
      ]
        .map(
          ([x, y]) =>
            `<path d="M${x} ${y}q14-6 28 0t28 0" stroke="#D8F0F2" stroke-width="3" fill="none" stroke-linecap="round"/>`,
        )
        .join('')}`,
    ),
  heart: () =>
    wrap(
      `${[-50, -25, 0, 25, 50].map(r => `<path transform="rotate(${r} 195 130)" d="M187 130l-14-190h44l-14 190z" fill="#F9E9CC" fill-opacity=".7"/>`).join('')}<path d="M195 176s-70-38-70-84a38 38 0 0 1 70-20 38 38 0 0 1 70 20c0 46-70 84-70 84z" fill="#1F6B68"/><path d="M195 72a38 38 0 0 1 70 20c0 46-70 84-70 84z" fill="#154E4C"/><path d="M195 160v-56" stroke="#F3E8D2" stroke-width="5" stroke-linecap="round"/>${leaf(196, 132, 0, '#8FC0BC')}${leaf(194, 118, -88, '#8FC0BC')}<path d="M0 192c100-16 290-16 390 0v28H0z" fill="#8FC0BC"/>`,
    ),
  sunrise: () =>
    wrap(
      `${grad('#8FC0BC', '#F9E9CC')}${[-75, -50, -25, 0, 25, 50, 75].map(r => `<path transform="rotate(${r} 195 168)" d="M188 90l7-34 7 34z" fill="#E4C678"/>`).join('')}<circle cx="195" cy="168" r="62" fill="#FFF6E0"/><circle cx="195" cy="168" r="44" fill="#F3D48C"/>${hills}`,
    ),
  home: () =>
    wrap(
      `${grad('#CFE6E3', '#F9E9CC')}${hills}<path d="M110 196V112h170v84z" fill="#F4FAF8"/><path d="M195 112h85v84h-85z" fill="#D5E8E4"/><path d="M92 116L195 44l103 72z" fill="#1F6B68"/><path d="M195 44l103 72H195z" fill="#154E4C"/><path d="M176 196v-40c0-12 12-14 19-22 7 8 19 10 19 22v40z" fill="#C9A85C"/><rect x="128" y="134" width="30" height="30" rx="4" fill="#F3D48C"/><rect x="232" y="134" width="30" height="30" rx="4" fill="#F3D48C"/><path d="M0 196h390v24H0z" fill="#3F8A85"/>`,
    ),
  food: () =>
    wrap(
      `${star(52, 54, 22, '#C5DEDA')}${star(342, 64, 22, '#C5DEDA')}<path d="M0 186h390v34H0z" fill="#C9A85C"/><circle cx="142" cy="96" r="25" fill="#C8553D"/><path d="M142 72q4-14 14-16" stroke="#8A623C" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="192" cy="88" r="27" fill="#E59B3A"/><path d="M214 118c10-50 34-64 52-66 0 24-8 50-32 68z" fill="#3F8A85"/><path d="M236 116c14-34 34-40 50-38-4 20-18 36-40 44z" fill="#1F6B68"/><path d="M104 114h182l-18 76H122z" fill="#A87B55"/><path d="M195 114h91l-18 76h-73z" fill="#8A623C"/>${[0, 1, 2].map(i => `<path d="M${108 + i * 5} ${130 + i * 20}H${282 - i * 5}" stroke="#D9B48C" stroke-width="4"/>`).join('')}<path d="M100 108h190v12H100z" rx="4" fill="#D9B48C"/>`,
    ),
};
const BY = {
  1.2: 'door',
  1.4: 'road',
  1.5: 'nabawi',
  2.1: 'pillars',
  2.3: 'mihrab',
  2.4: 'giving',
  2.5: 'ramadan',
  2.6: 'calendar',
  2.7: 'kaaba',
  3.1: 'tree',
  3.2: 'night',
  3.3: 'light',
  3.4: 'mushaf',
  3.5: 'beacons',
  3.6: 'garden',
  3.7: 'boat',
  4.1: 'heart',
  11.1: 'sunrise',
  11.2: 'home',
  11.3: 'food',
};
const SEC = {
  1: 'road',
  2: 'pillars',
  3: 'tree',
  4: 'heart',
  5: 'garden',
  6: 'mihrab',
  7: 'mushaf',
  8: 'mushaf',
  9: 'sunrise',
  10: 'mushaf',
  11: 'sunrise',
};
export const lessonArt = l => A[BY[l.id] || SEC[l.id.split('.')[0]]]();
// The mosque scene follows the time of day.
const SKY = {
  dawn: ['#A9D3D2', '#F9E9CC', '#FFF6E0', 206],
  day: ['#8CC6CF', '#E4F2EF', '#FFF6E0', 96],
  dusk: ['#4F8F94', '#F3C99A', '#FBE3B8', 222],
  night: ['#0F3540', '#3F8A85', '', 0],
};
export function mosque(part, plain) {
  const [a, b, sun, y] = SKY[part],
    id = 'm' + ++uid,
    night = part === 'night';
  return `<svg class="mosque" viewBox="0 50 390 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="390" height="372" fill="url(#${id})"/>${sun ? `<circle cx="92" cy="${y}" r="42" fill="${sun}"/>` : ''}${
    plain
      ? ''
      : night || part === 'dawn'
        ? `<path d="M318 52a30 30 0 1 0 22 44 24 24 0 1 1-22-44z" fill="#FFFDF5"/>${dots(
            night
              ? [
                  [268, 64, 5],
                  [222, 104, 4],
                  [352, 132, 4],
                  [60, 70, 4],
                  [130, 46, 5],
                  [96, 130, 3],
                  [176, 84, 3],
                ]
              : [
                  [268, 64, 5],
                  [222, 104, 4],
                  [352, 132, 4],
                ],
            '#FFFDF5',
          )}`
        : `<g fill="#fff" fill-opacity=".7"><path d="M250 92h70a14 14 0 0 0-10-24 22 22 0 0 0-40-2 14 14 0 0 0-20 26z"/><path d="M160 60h44a9 9 0 0 0-6-16 14 14 0 0 0-26 0 9 9 0 0 0-12 16z"/></g>`
  }<path d="M0 262c70-46 130-34 190-10s130 20 200-24v144H0z" fill="#8FC0BC"/><g fill="#F4FAF8"><path d="M132 300V222h126v78z"/><path d="M146 222c0-44 30-52 49-78 19 26 49 34 49 78z"/><path d="M284 300V150l9-20 9 20v150zM280 178h26v8h-26z"/></g><path d="M195 222v-78c19 26 49 34 49 78zM195 222h63v78h-63z" fill="#D5E8E4"/><path d="M195 144v-16" stroke="#7A5716" stroke-width="3"/><path d="M200 112a9 9 0 1 0 0 16 7 7 0 1 1 0-16z" fill="${night ? '#E4C678' : '#7A5716'}"/><path d="M179 300v-28c0-12 9-16 16-24 7 8 16 12 16 24v28z" fill="${night ? '#F3D48C' : '#1F6B68'}"/><path d="M146 262v-10c0-5 4-7 7-10 3 3 7 5 7 10v10zM230 262v-10c0-5 4-7 7-10 3 3 7 5 7 10v10z" fill="${night ? '#F3D48C' : '#8FC0BC'}"/><path d="M0 304c90-24 160-12 230-2s110 4 160-12v82H0z" fill="#3F8A85"/></svg>`;
}
const I = {
  back: '<path d="M9 5l7 7-7 7"/>',
  fwd: '<path d="M15 5l-7 7 7 7"/>',
  today: '<path d="M4 20v-7h16v7M6 13c0-4 3-5 6-8 3 3 6 4 6 8M12 5V3M10 20v-3a2 2 0 0 1 4 0v3M3 20h18"/>',
  learn:
    '<path d="M12 6c-2-1.600-5-2-8-1.600V18c3-.4 6 0 8 1.600 2-1.600 5-2 8-1.600V4.400C17 4 14 4.400 12 6zM12 6v13.600"/>',
  clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600l1.500 1.500M16.900 16.900l1.500 1.500M5.600 18.400l1.500-1.500M16.900 7.100l1.500-1.500"/>',
  moon: '<path d="M19 14.500A8 8 0 1 1 10 4.200a6.500 6.500 0 0 0 9 10.300z"/>',
  rise: '<path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 4v5M9.500 6.500L12 4l2.500 2.500"/>',
  star8: '<path d="M6 6h12v12H6z"/><path d="M12 3.500l8.500 8.500-8.500 8.500L3.500 12z"/>',
  drop: '<path d="M12 3c4 5 6 7.600 6 11a6 6 0 0 1-12 0c0-3.400 2-6 6-11z"/>',
  heart: '<path d="M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 20 9.500C20 15 12 20 12 20z"/>',
  chat: '<path d="M5 5h14v11H11l-4 4v-4H5z"/><path d="M9 9h6M9 12h4"/>',
  letter: '<path d="M4 11c0 5 3 6 8 6s8-1 8-6"/><circle cx="12" cy="21" r=".8"/>',
  path: '<path d="M5 20c0-6 14-4 14-10a4 4 0 0 0-8 0M5 20h.01"/><circle cx="15" cy="5" r="1.500"/>',
  home: '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
  tree: '<path d="M12 21v-9M12 15l-4-3M12 13l4-3M12 3a6 6 0 0 1 6 6 4 4 0 0 1-3 6H9a4 4 0 0 1-3-6 6 6 0 0 1 6-6z"/>',
  stop: '<path d="M7 7h10v10H7z" fill="currentColor"/>',
  gear: '<path d="M10.3 5.1L10.5 2.2L13.5 2.2L13.7 5.1L15.7 5.9L17.9 4.0L20.0 6.1L18.1 8.3L18.9 10.3L21.8 10.5L21.8 13.5L18.9 13.7L18.1 15.7L20.0 17.9L17.9 20.0L15.7 18.1L13.7 18.9L13.5 21.8L10.5 21.8L10.3 18.9L8.3 18.1L6.1 20.0L4.0 17.9L5.9 15.7L5.1 13.7L2.2 13.5L2.2 10.5L5.1 10.3L5.9 8.3L4.0 6.1L6.1 4.0L8.3 5.9z"/><circle cx="12" cy="12" r="3.2"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>',
  bellq: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15z"/>',
  belloff: '<path d="M6 16v-5a6 6 0 0 1 9-5.200M18 11v5l1.500 2h-13M4 4l16 16"/>',
  pin: '<path d="M12 21c-5-5.500-7-8-7-11a7 7 0 0 1 14 0c0 3-2 5.500-7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
  palette: '<path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.600-2.200-.5-1.600.4-2.800 2-2.800h1.700c1.900 0 3.200-1.400 3.200-3.300C20.500 7.300 16.700 3.500 12 3.500z"/><path d="M8 12.500h.01M9.500 8.500h.01M14.500 8.500h.01" stroke-width="2.600"/>',
  shade: '<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500a8.500 8.500 0 0 1 0 17z" fill="currentColor"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  sound: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
  link: '<path d="M14 5h5v5M19 5l-8 8M10 6H5v13h13v-5"/>',
};
export const icon = (k, s = 24) =>
  `<svg class="i${k === 'back' || k === 'fwd' ? ' flip' : ''}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
export const badge = (x, big) =>
  `<span class="badge${big ? ' big' : ''}"><svg viewBox="0 0 38 38" aria-hidden="true">${star(19, 19, 18, 'currentColor')}</svg><b>${x}</b></span>`;
