/* Ilustrasi SVG kustom: kue, bendera, pesawat, dan pramugari. */

const INK = "#5b3a4a";

const shadow = `<ellipse cx="60" cy="106" rx="34" ry="6" fill="#6b4457" opacity=".13"/>`;

function face(x, y, s = 1) {
  return `<g>
    <ellipse cx="${x - 15 * s}" cy="${y + 5 * s}" rx="${5.4 * s}" ry="${3.4 * s}" fill="#ff8fb1" opacity=".55"/>
    <ellipse cx="${x + 15 * s}" cy="${y + 5 * s}" rx="${5.4 * s}" ry="${3.4 * s}" fill="#ff8fb1" opacity=".55"/>
    <circle cx="${x - 6.4 * s}" cy="${y}" r="${3.2 * s}" fill="${INK}"/>
    <circle cx="${x + 6.4 * s}" cy="${y}" r="${3.2 * s}" fill="${INK}"/>
    <circle cx="${x - 5.2 * s}" cy="${y - 1.2 * s}" r="${1.2 * s}" fill="#fff"/>
    <circle cx="${x + 7.6 * s}" cy="${y - 1.2 * s}" r="${1.2 * s}" fill="#fff"/>
    <path d="M${x - 3.6 * s} ${y + 5.2 * s} q${3.6 * s} ${4.2 * s} ${7.2 * s} 0" stroke="${INK}" stroke-width="${2.1 * s}" fill="none" stroke-linecap="round"/>
  </g>`;
}

const sprinkle = (x, y, r, color) =>
  `<rect x="${x}" y="${y}" width="5" height="2.4" rx="1.2" fill="${color}" transform="rotate(${r} ${x} ${y})"/>`;

const SHAPES = {
  daifuku() {
    return `${shadow}
      <path d="M23 78c0-24 16-40 37-40s37 16 37 40c0 11-8 17-19 19-6 1-12 1.5-18 1.5S48 98 42 97C31 95 23 89 23 78Z" fill="#fff7f9" stroke="#f3c9d8" stroke-width="2.5"/>
      <path d="M31 62c3-11 12-18 24-20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
      <g fill="#f7dbe4" opacity=".9">
        <circle cx="36" cy="86" r="1.5"/><circle cx="46" cy="92" r="1.3"/><circle cx="82" cy="88" r="1.5"/><circle cx="74" cy="94" r="1.2"/>
      </g>
      <g transform="translate(60 35)">
        <path d="M0-13c9 0 14 7 14 14 0 9-7 14-14 14S-14 10-14 1c0-7 5-14 14-14Z" fill="#ff6f8f"/>
        <path d="M-11-9h22l-6-7H-6Z" fill="#8fd9a0"/>
        <g fill="#ffe3ea">
          <circle cx="-5" cy="-1" r="1.3"/><circle cx="5" cy="-1" r="1.3"/><circle cx="0" cy="7" r="1.3"/>
          <circle cx="-7" cy="7" r="1.3"/><circle cx="7" cy="7" r="1.3"/>
        </g>
      </g>
      ${face(60, 76)}`;
  },

  chiffon() {
    return `${shadow}
      <g class="art-jiggle">
        <path d="M30 54h60c7 0 11 6 11 14v20c0 9-6 14-15 14H34c-9 0-15-5-15-14V68c0-8 4-14 11-14Z" fill="#f8dfbb" stroke="#e8be8a" stroke-width="2.5"/>
        <ellipse cx="60" cy="54" rx="30" ry="7" fill="#fff1d9"/>
        <path d="M32 55c2 8 4 10 7 10s3-6 6-6 3 8 6 8 3-9 6-9 3 7 6 7 3-8 6-8 3 9 6 9 4-3 5-11Z" fill="#e9a96b" opacity=".5"/>
        <g transform="translate(60 38)">
          <path d="M0-13l11 6.5v13L0 13l-11-6.5v-13Z" fill="#d79a56" stroke="#b87a3c" stroke-width="2"/>
          <circle cx="0" cy="-4.5" r="2.4" fill="#b87a3c"/>
          <circle cx="-5" cy="3" r="2.4" fill="#b87a3c"/>
          <circle cx="5" cy="3" r="2.4" fill="#b87a3c"/>
        </g>
        ${face(60, 82)}
      </g>`;
  },

  macaron() {
    return `${shadow}
      <path d="M25 63c0-19 15-31 35-31s35 12 35 31Z" fill="#ead8ff" stroke="#c7a6f2" stroke-width="2.5"/>
      <path d="M27 60c8 4 20 5 33 5s25-1 33-5" fill="none" stroke="#c7a6f2" stroke-width="2" opacity=".55"/>
      <rect x="22" y="62" width="76" height="14" rx="7" fill="#ffc2d6"/>
      <path d="M24 63c6 3 18 4 36 4s30-1 36-4" fill="none" stroke="#ffa8c4" stroke-width="2" opacity=".7"/>
      <path d="M25 76c0 19 15 30 35 30s35-11 35-30Z" fill="#ead8ff" stroke="#c7a6f2" stroke-width="2.5"/>
      ${face(60, 88, 0.92)}`;
  },

  tiramisu() {
    return `${shadow}
      <path d="M27 50h58c6 0 10 4 10 10v32c0 7-4 11-11 11H38c-7 0-11-4-11-11Z" fill="#f6e7d2" stroke="#dcc0a0" stroke-width="2.5"/>
      <path d="M27 60v-6c0-4 4-8 10-8h48c6 0 10 4 10 8v6Z" fill="#8b5a44"/>
      <rect x="27" y="76" width="68" height="8" fill="#c99a74" opacity=".85"/>
      <rect x="27" y="84" width="68" height="7" fill="#fff6e9" opacity=".9"/>
      <rect x="27" y="91" width="68" height="6" fill="#c99a74" opacity=".65"/>
      <g fill="#6b4438" opacity=".55">
        <circle cx="36" cy="53" r="1.4"/><circle cx="48" cy="51" r="1.1"/><circle cx="74" cy="52" r="1.3"/><circle cx="84" cy="54" r="1"/>
      </g>
      <path d="M86 46c5-6 12-5 15-1-4 6-11 6-15 1Z" fill="#8fd9a0"/>
      ${face(60, 68, 0.94)}`;
  },

  castella() {
    return `${shadow}
      <g class="art-jiggle">
        <path d="M29 46c20-6 42-6 62 0v48c0 8-6 12-14 12H43c-8 0-14-4-14-12Z" fill="#ffe9a8" stroke="#f2cb6e" stroke-width="2.5"/>
        <path d="M29 46c20-6 42-6 62 0-20 7-42 7-62 0Z" fill="#ffd36b"/>
        <path d="M35 52v9M47 48v7M73 48v7M85 52v9" stroke="#f0b45c" stroke-width="3" stroke-linecap="round"/>
        ${face(60, 78)}
      </g>`;
  },

  cupcake() {
    return `${shadow}
      <path d="M32 72h56l-5 26c-1 4-4 6-8 6H45c-4 0-7-2-8-6Z" fill="#ff9db5"/>
      <path d="M44 74l-3 28M60 74v28M76 74l3 28" stroke="#fff" stroke-width="3" opacity=".5"/>
      <path d="M34 73c0-13 9-19 17-21 1-11 8-16 9-16s8 5 9 16c8 2 17 8 17 21Z" fill="#fff4ec" stroke="#ffd9c9" stroke-width="2.5"/>
      <path d="M48 58c4-6 9-8 12-8s8 2 12 8" stroke="#ffd9c9" stroke-width="2.5" fill="none"/>
      <circle cx="60" cy="27" r="8" fill="#ff5c7c"/>
      <path d="M60 19c1-5 4-7 8-7" stroke="#7ecb8a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      ${sprinkle(40, 62, 20, "#6fb6e8")}${sprinkle(78, 60, -25, "#ffc94a")}${sprinkle(72, 68, 60, "#8fd9a0")}
      ${face(60, 64, 0.9)}`;
  },

  mango() {
    return `${shadow}
      <path d="M26 76h68v14c0 8-15 12-34 12s-34-4-34-12Z" fill="#fbfdf8" stroke="#ddebd6" stroke-width="2.5"/>
      <ellipse cx="60" cy="76" rx="34" ry="9" fill="#fff"/>
      <g>
        <path d="M40 74c0-14 9-24 20-24s20 10 20 24c-6 5-13 7-20 7s-14-2-20-7Z" fill="#ffc94a" stroke="#f2a83b" stroke-width="2"/>
        <path d="M52 68c0-9 4-14 8-14s8 5 8 14" stroke="#ffe7a8" stroke-width="2.2" fill="none" opacity=".85"/>
      </g>
      <path d="M42 79c6 4 30 4 36 0" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>
      ${face(60, 88, 0.9)}`;
  },

  victoria() {
    return `${shadow}
      <rect x="26" y="56" width="68" height="46" rx="10" fill="#ffe9c8" stroke="#ebc98f" stroke-width="2.5"/>
      <path d="M26 66v-2c0-4 4-8 10-8h48c6 0 10 4 10 8v2Z" fill="#ffdca8"/>
      <rect x="26" y="72" width="68" height="9" fill="#ff7fa8"/>
      <rect x="26" y="81" width="68" height="8" fill="#fff7f0"/>
      <g fill="#fff" opacity=".85">
        <circle cx="38" cy="60" r="1.6"/><circle cx="52" cy="59" r="1.3"/><circle cx="70" cy="60" r="1.5"/><circle cx="82" cy="59" r="1.2"/>
      </g>
      <g transform="translate(60 44)">
        <path d="M0-9c7 0 11 5 11 10 0 6-5 10-11 10S-11 7-11 1c0-5 4-10 11-10Z" fill="#ff6f8f"/>
        <path d="M-8-6h16l-5-5H-3Z" fill="#8fd9a0"/>
      </g>
      ${face(60, 65, 0.9)}`;
  },

  fondant() {
    return `${shadow}
      <path d="M27 60c0-10 15-16 33-16s33 6 33 16v28c0 10-15 16-33 16s-33-6-33-16Z" fill="#6e4536"/>
      <ellipse cx="60" cy="60" rx="33" ry="10" fill="#8a5a47"/>
      <path d="M50 56c6-5 15-3 17 3 1 6-5 10-10 8s-9-7-7-11Z" fill="#c98b5e"/>
      <path d="M74 62c4 6 3 14-1 18" stroke="#c98b5e" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
      <g fill="#ffe3a8" opacity=".9">
        <circle cx="34" cy="54" r="1.6"/><circle cx="86" cy="56" r="1.3"/><circle cx="42" cy="66" r="1.2"/>
      </g>
      ${face(60, 84)}`;
  },

  lapis() {
    let lines = "";
    for (let y = 58; y <= 96; y += 5) {
      lines += `<rect x="27" y="${y}" width="66" height="2.4" fill="#e3a961" opacity=".75"/>`;
    }
    return `${shadow}
      <path d="M27 50h66v50c0 7-4 10-11 10H38c-7 0-11-3-11-10Z" fill="#f2c68f" stroke="#d9a468" stroke-width="2.5"/>
      ${lines}
      <path d="M27 53c8-6 18-9 33-9s25 3 33 9v3H27Z" fill="#fff0d2"/>
      <ellipse cx="60" cy="74" rx="20" ry="13" fill="#fff3df" opacity=".6"/>
      ${face(60, 74, 0.95)}`;
  },

  forest() {
    return `${shadow}
      <path d="M27 58h66v40c0 7-4 10-11 10H38c-7 0-11-3-11-10Z" fill="#5a3a2e"/>
      <ellipse cx="60" cy="58" rx="33" ry="9" fill="#fff4ec"/>
      <g fill="#d63b52">
        <circle cx="44" cy="52" r="6"/><circle cx="76" cy="52" r="6"/><circle cx="60" cy="45" r="6"/>
      </g>
      <g stroke="#7ecb8a" stroke-width="2" fill="none" stroke-linecap="round">
        <path d="M44 46c0-4 2-6 5-7"/><path d="M76 46c0-4-2-6-5-7"/><path d="M60 39c0-4 2-6 4-8"/>
      </g>
      <g fill="#3f261d" opacity=".65">
        <rect x="34" y="62" width="7" height="3" rx="1.5"/><rect x="78" y="64" width="7" height="3" rx="1.5"/><rect x="55" y="61" width="7" height="3" rx="1.5"/>
      </g>
      ${face(60, 80)}`;
  },

  brigadeiro() {
    return `${shadow}
      <path d="M34 80h52l-6 22c-1 3-4 5-8 5H48c-4 0-7-2-8-5Z" fill="#ffc6d9"/>
      <path d="M40 86h40" stroke="#fff" stroke-width="2.5" opacity=".7"/>
      <circle cx="44" cy="72" r="17" fill="#6e4536"/>
      <circle cx="76" cy="72" r="17" fill="#6e4536"/>
      <circle cx="60" cy="50" r="18" fill="#7a4b3a"/>
      <g>
        ${sprinkle(48, 40, 20, "#ff8fb1")}${sprinkle(66, 44, -30, "#6fb6e8")}${sprinkle(54, 56, 70, "#ffc94a")}
        ${sprinkle(36, 66, 10, "#8fd9a0")}${sprinkle(72, 64, -20, "#ffc6d9")}
      </g>
      ${face(60, 48, 0.95)}`;
  },
};

export function cakeArt(cake, size = 100) {
  const draw = SHAPES[cake.shape] || SHAPES.daifuku;
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true" focusable="false">${draw()}</svg>`;
}

/* ---------------- bendera ---------------- */
const FLAGS = {
  JP: `<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5.4" fill="#bc002d"/>`,
  KR: `<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#cd2e3a"/>
    <path d="M15 5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 0 0 5 5 5 0 0 0 0-10Z" fill="#0047a0"/>
    <g stroke="#2b2b2b" stroke-width="1"><path d="M4 4l3 2M23 14l3 2M4 16l3-2M23 6l3-2"/></g>`,
  FR: `<rect width="10" height="20" fill="#0055a4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ef4135"/>`,
  IT: `<rect width="10" height="20" fill="#008c45"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#cd212a"/>`,
  TW: `<rect width="30" height="20" fill="#fe0000"/><rect width="16" height="10" fill="#000095"/>
    <circle cx="8" cy="5" r="3.2" fill="#fff"/>
    <g stroke="#fff" stroke-width=".8"><path d="M8 1v8M4 5h8M5.2 2.2l5.6 5.6M10.8 2.2l-5.6 5.6"/></g>`,
  US: `<rect width="30" height="20" fill="#fff"/>
    <g fill="#b22234"><rect width="30" height="2.86"/><rect y="5.72" width="30" height="2.86"/><rect y="11.44" width="30" height="2.86"/><rect y="17.16" width="30" height="2.86"/></g>
    <rect width="13" height="11.44" fill="#3c3b6e"/>
    <g fill="#fff"><circle cx="3" cy="3" r=".9"/><circle cx="7" cy="3" r=".9"/><circle cx="11" cy="3" r=".9"/><circle cx="5" cy="6" r=".9"/><circle cx="9" cy="6" r=".9"/><circle cx="3" cy="9" r=".9"/><circle cx="7" cy="9" r=".9"/><circle cx="11" cy="9" r=".9"/></g>`,
  TH: `<rect width="30" height="20" fill="#a51931"/><rect y="3.4" width="30" height="3.3" fill="#f4f5f8"/><rect y="6.7" width="30" height="6.6" fill="#2d2a4a"/><rect y="13.3" width="30" height="3.3" fill="#f4f5f8"/>`,
  GB: `<rect width="30" height="20" fill="#012169"/>
    <path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/>
    <path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" stroke-width="2"/>
    <path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/>
    <path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3"/>`,
  CH: `<rect width="30" height="20" fill="#d52b1e"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/>`,
  ID: `<rect width="30" height="10" fill="#ce1126"/><rect y="10" width="30" height="10" fill="#fff"/>`,
  DE: `<rect width="30" height="6.66" fill="#000"/><rect y="6.66" width="30" height="6.66" fill="#dd0000"/><rect y="13.32" width="30" height="6.68" fill="#ffce00"/>`,
  BR: `<rect width="30" height="20" fill="#009c3b"/><path d="M15 3l12 7-12 7-12-7Z" fill="#ffdf00"/><circle cx="15" cy="10" r="4" fill="#002776"/>
    <path d="M11 8.6c3 1.4 5.6 1.2 8-.6" stroke="#fff" stroke-width="1" fill="none"/>`,
};

export function flagArt(code, w = 22) {
  const h = Math.round((w * 2) / 3);
  return `<svg class="flag" viewBox="0 0 30 20" width="${w}" height="${h}" aria-hidden="true" focusable="false">${FLAGS[code] || ""}</svg>`;
}

/* ---------------- pesawat keranjang ---------------- */
export function planeArt(width = 52) {
  return `<svg viewBox="0 0 120 84" width="${width}" height="${Math.round(width * 0.7)}" aria-hidden="true" focusable="false">
    <path d="M14 36L4 14h13l14 22Z" fill="#bfe3ff" stroke="#6fb6e8" stroke-width="3" stroke-linejoin="round"/>
    <path d="M10 40c30-14 74-16 98-4 6 3 8 6 8 9s-2 6-8 8c-24 10-68 8-98-6Z" fill="#fff" stroke="#6fb6e8" stroke-width="3"/>
    <path d="M46 34L36 8h13l16 26Z" fill="#bfe3ff" stroke="#6fb6e8" stroke-width="3" stroke-linejoin="round"/>
    <path d="M46 48L36 74h13l16-26Z" fill="#bfe3ff" stroke="#6fb6e8" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="100" cy="34" rx="5.5" ry="3.6" fill="#bfe3ff" stroke="#6fb6e8" stroke-width="2.5"/>
    <circle cx="80" cy="35" r="3.2" fill="#6fb6e8"/>
    <circle cx="90" cy="35" r="3.2" fill="#6fb6e8"/>
    <path d="M56 46v4M84 46v4" stroke="#ff8fb1" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="54" y="48" width="30" height="24" rx="6" fill="#ffc6d9" stroke="#ff8fb1" stroke-width="2.5"/>
    <path d="M69 48v24M54 60h30" stroke="#fff" stroke-width="2.5"/>
  </svg>`;
}

/* ---------------- pramugari ---------------- */
export function crewArt() {
  return `<svg viewBox="0 0 120 170" aria-hidden="true" focusable="false">
    <path d="M28 64c0-25 14-40 32-40s32 15 32 40v16H28Z" fill="#7a4b3a"/>
    <rect x="52" y="76" width="16" height="20" rx="8" fill="#ffe3ce"/>
    <path d="M34 96h52l8 58H26Z" fill="#ff8fb1"/>
    <g class="crew__wave">
      <path d="M86 104c12 2 18-4 20-14" stroke="#ffe3ce" stroke-width="11" fill="none" stroke-linecap="round"/>
      <circle cx="107" cy="88" r="7.5" fill="#ffe3ce"/>
    </g>
    <path d="M34 106c-10 4-14 12-14 22" stroke="#ffe3ce" stroke-width="11" fill="none" stroke-linecap="round"/>
    <rect x="6" y="126" width="28" height="6" rx="3" fill="#fff" stroke="#ffd5b4" stroke-width="1.5"/>
    <circle cx="20" cy="121" r="5" fill="#ffd5b4" stroke="#ff8fb1" stroke-width="1.5"/>
    <path d="M46 116h28l4 38H42Z" fill="#fff7ec" opacity=".92"/>
    <path d="M50 96l10 12 10-12Z" fill="#fff"/>
    <circle cx="60" cy="110" r="4" fill="#ffc6d9"/>
    <circle cx="60" cy="60" r="27" fill="#ffe3ce"/>
    <path d="M33 58c0-18 12-30 27-30s27 12 27 30c-6-12-16-16-27-16s-21 4-27 16Z" fill="#7a4b3a"/>
    <path d="M34 40h52c2 0 3 2 2 4l-2 6H34l-2-6c-1-2 0-4 2-4Z" fill="#6fb6e8"/>
    <rect x="30" y="47" width="60" height="6" rx="3" fill="#4e9bd1"/>
    <path d="M46 62q4-5 8 0M66 62q4-5 8 0" stroke="#5b3a4a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="42" cy="70" rx="5" ry="3" fill="#ff8fb1" opacity=".55"/>
    <ellipse cx="78" cy="70" rx="5" ry="3" fill="#ff8fb1" opacity=".55"/>
    <path d="M56 72q4 5 8 0" stroke="#e86b93" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M44 100l-8-7v14ZM76 100l8-7v14Z" fill="#ffc6d9"/>
  </svg>`;
}
