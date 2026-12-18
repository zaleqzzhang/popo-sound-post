(function () {
  let serial = 0;

  function defs(p, unit) {
    return `<defs>
      <linearGradient id="${p}-sky" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff4d2"/><stop offset=".55" stop-color="#e2f6ef"/><stop offset="1" stop-color="#b7e8e5"/></linearGradient>
      <linearGradient id="${p}-warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb079"/><stop offset="1" stop-color="${unit.accent}"/></linearGradient>
      <linearGradient id="${p}-ground" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#b8e58b"/><stop offset=".58" stop-color="#6dc58a"/><stop offset="1" stop-color="#32947b"/></linearGradient>
      <linearGradient id="${p}-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b071"/><stop offset="1" stop-color="#b97847"/></linearGradient>
      <linearGradient id="${p}-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f8ff"/><stop offset="1" stop-color="#c6eaf7"/></linearGradient>
      <filter id="${p}-shadow" x="-35%" y="-35%" width="170%" height="180%"><feDropShadow dx="0" dy="9" stdDeviation="8" flood-color="#173d42" flood-opacity=".16"/></filter>
      <filter id="${p}-soft" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#173d42" flood-opacity=".12"/></filter>
      <pattern id="${p}-grain" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="4" cy="6" r="1.2" fill="#fff" opacity=".32"/><circle cx="18" cy="16" r="1" fill="#173d42" opacity=".07"/></pattern>
    </defs>`;
  }

  function cloud(x, y, s = 1, opacity = 0.92) {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="#fffdf4" opacity="${opacity}"><ellipse cy="8" rx="48" ry="16"/><circle cx="-22" r="20"/><circle cx="5" cy="-12" r="27"/><circle cx="32" cy="2" r="19"/></g>`;
  }

  function sky(p, unit, warm = false) {
    return `<rect width="640" height="400" rx="30" fill="url(#${p}-${warm ? "warm" : "sky"})"/>
      <circle cx="548" cy="72" r="88" fill="#fff5b7" opacity=".55"/><circle cx="548" cy="72" r="48" fill="#ffd166" stroke="#f0a43a" stroke-width="5"/>
      <g fill="none" stroke="#ffc85a" stroke-width="6" stroke-linecap="round"><path d="M548 8V-4"/><path d="M596 24l11-10"/><path d="M500 24l-11-10"/></g>
      ${cloud(112, 72, 0.9)}${cloud(352, 58, 0.62, 0.82)}<g class="scene-cloud">${cloud(86, 148, 0.52, 0.72)}</g>`;
  }

  function ground(p, unit, y = 270) {
    return `<path d="M0 ${y + 24}c88-48 170-45 255-12 87 34 176 28 258-10 51-23 94-18 127 5v173H0Z" fill="url(#${p}-ground)"/>
      <path d="M0 ${y + 80}c102-42 202-26 289 8 84 33 204 28 351-19v87H0Z" fill="#2d8e74" opacity=".32"/><rect width="640" height="400" rx="30" fill="url(#${p}-grain)" opacity=".7"/>`;
  }

  function flower(x, y, color = "#ff8062", s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 4v22" stroke="#2f8c6d" stroke-width="4" stroke-linecap="round"/><g fill="${color}"><circle cy="-7" r="7"/><circle cx="8" r="7"/><circle cy="7" r="7"/><circle cx="-8" r="7"/></g><circle r="5" fill="#ffd166"/></g>`;
  }

  function tree(x, y, s = 1, leaf = "#65bb7d", light = "#a8df8c", trunk = "#9a6c42") {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="8" rx="54" ry="12" fill="#173d42" opacity=".13"/><path d="M-9 5C-5-24-7-54-14-80h27C8-52 8-23 13 5Z" fill="${trunk}" stroke="#173d42" stroke-width="5"/><circle cx="-34" cy="-80" r="34" fill="${leaf}" stroke="#173d42" stroke-width="5"/><circle cx="5" cy="-102" r="42" fill="${leaf}" stroke="#173d42" stroke-width="5"/><circle cx="43" cy="-76" r="34" fill="${leaf}" stroke="#173d42" stroke-width="5"/><circle cx="-18" cy="-94" r="20" fill="${light}" opacity=".82"/><circle cx="20" cy="-111" r="19" fill="${light}" opacity=".82"/></g>`;
  }

  function child(x, y, s = 1, shirt = "#5b8cd2", hair = "#334c5e", pose = "wave") {
    const arms = pose === "up"
      ? `<path d="M-27 67c-23-8-28-31-22-44M27 67c23-8 28-31 22-44" fill="none" stroke="#ffd2a8" stroke-width="12" stroke-linecap="round"/><circle cx="-50" cy="20" r="8" fill="#ffd2a8" stroke="#173d42" stroke-width="4"/><circle cx="50" cy="20" r="8" fill="#ffd2a8" stroke="#173d42" stroke-width="4"/>`
      : pose === "hold"
        ? `<path d="M-26 70c-24 5-34 22-38 36M26 70c24 5 34 22 38 36" fill="none" stroke="#ffd2a8" stroke-width="12" stroke-linecap="round"/><circle cx="-65" cy="108" r="8" fill="#ffd2a8" stroke="#173d42" stroke-width="4"/><circle cx="65" cy="108" r="8" fill="#ffd2a8" stroke="#173d42" stroke-width="4"/>`
        : `<path d="M-26 70c-22 8-30 24-31 37M27 68c20-3 30-17 33-32" fill="none" stroke="#ffd2a8" stroke-width="12" stroke-linecap="round"/><circle cx="-58" cy="108" r="8" fill="#ffd2a8" stroke="#173d42" stroke-width="4"/><circle cx="61" cy="35" r="8" fill="#ffd2a8" stroke="#173d42" stroke-width="4"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="139" rx="48" ry="11" fill="#173d42" opacity=".15"/><path d="M-29 85c-8 21-6 39 4 51 8 8 20 6 29-1 9 7 22 8 31 0 9-12 8-31 0-51Z" fill="${shirt}" stroke="#173d42" stroke-width="6"/><path d="M-12 87v42M18 87v42" stroke="#173d42" stroke-width="7" stroke-linecap="round"/><path d="M-20 135h18M9 135h18" stroke="#173d42" stroke-width="9" stroke-linecap="round"/>${arms}<path d="M-39 47c-2-38 16-64 45-63 29 2 44 28 40 64-3 28-19 44-44 43-26 0-40-17-41-44Z" fill="#ffd2a8" stroke="#173d42" stroke-width="6"/><path d="M-41 50c-10-34 2-68 37-76 29-6 54 10 60 42-16-6-28-14-38-25-14 17-32 26-59 29Z" fill="${hair}" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/><path d="M-29 14c-17-18-34-16-37 2 14 2 24 8 31 19M43 20c15-16 31-15 37 0-13 5-22 11-28 21" fill="${shirt === "#5b8cd2" ? "#ff8062" : shirt === "#ff8062" ? "#ffd166" : "#50c7a8"}" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><circle cx="-12" cy="50" r="5" fill="#173d42"/><circle cx="18" cy="50" r="5" fill="#173d42"/><path d="M-2 67c7 7 16 7 23 0" fill="none" stroke="#173d42" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="-23" cy="65" rx="7" ry="4.5" fill="#ff9b91" opacity=".6"/><ellipse cx="30" cy="65" rx="7" ry="4.5" fill="#ff9b91" opacity=".6"/></g>`;
  }

  function star(x, y, s = 1, color = "#ffd166") {
    return `<path transform="translate(${x} ${y}) scale(${s})" d="M0-15 4.5-4.5 16-4 7 3.7 9.8 15 0 8.7-9.8 15-7 3.7-16-4-4.5-4.5Z" fill="${color}" stroke="#173d42" stroke-width="2.5" stroke-linejoin="round"/>`;
  }

  function note(x, y, s = 1, color = "#ff8062") {
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-8)" fill="${color}" stroke="#173d42" stroke-width="4"><path d="M0 26V0l24-6v26" fill="none" stroke-linecap="round"/><circle cx="-8" cy="27" r="8"/><circle cx="16" cy="20" r="8"/></g>`;
  }

  function mask(x, y, kind, s = 1, rotate = 0, p = "") {
    const fill = kind === "happy" ? "#ffd166" : kind === "sad" ? "#8ac9e8" : "#ff9274";
    const mouth = kind === "happy" ? `<path d="M-15 7c8 13 22 13 30 0" fill="#173d42"/><path d="M-7 15c5 4 10 4 15 0" fill="#ff8e88"/>` : kind === "sad" ? `<path d="M-14 18c7-11 21-11 28 0" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>` : `<path d="M-14 17c9-8 19-8 28 0" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>`;
    const brows = kind === "angry" ? `<path d="M-18-8 5 0M18-8-5 0" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>` : kind === "sad" ? `<path d="M-17-2 3-8M17-2-3-8" stroke="#173d42" stroke-width="4" stroke-linecap="round"/>` : "";
    return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${s})" filter="url(#${p}-soft)"><circle r="34" fill="${fill}" stroke="#173d42" stroke-width="6"/><circle cx="-13" cy="-2" r="5" fill="#173d42"/><circle cx="13" cy="-2" r="5" fill="#173d42"/>${brows}${mouth}</g>`;
  }

  function popo(x, y, s = 1, pose = "wave") {
    const arms = pose === "up"
      ? `<path d="M-27 8c-20-8-25-27-18-39M27 8c20-8 25-27 18-39" fill="none" stroke="#66d3b7" stroke-width="10" stroke-linecap="round"/><circle cx="-45" cy="-31" r="7" fill="#66d3b7" stroke="#173d42" stroke-width="4"/><circle cx="45" cy="-31" r="7" fill="#66d3b7" stroke="#173d42" stroke-width="4"/>`
      : pose === "hold"
        ? `<path d="M-26 7c-15 12-21 25-20 36M26 7c15 12 21 25 20 36" fill="none" stroke="#66d3b7" stroke-width="10" stroke-linecap="round"/><circle cx="-46" cy="43" r="7" fill="#66d3b7" stroke="#173d42" stroke-width="4"/><circle cx="46" cy="43" r="7" fill="#66d3b7" stroke="#173d42" stroke-width="4"/>`
        : `<path d="M-27 8c-14 7-20 20-20 31M27 8c15-6 22-20 20-33" fill="none" stroke="#66d3b7" stroke-width="10" stroke-linecap="round"/><circle cx="-47" cy="39" r="7" fill="#66d3b7" stroke="#173d42" stroke-width="4"/><circle cx="47" cy="-25" r="7" fill="#66d3b7" stroke="#173d42" stroke-width="4"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="38" rx="34" ry="8" fill="#173d42" opacity=".14"/>${arms}<circle r="33" fill="#66d3b7" stroke="#173d42" stroke-width="6"/><path d="M-28-12c2-25 54-25 58 0l-8 9c-13-8-29-8-42 0Z" fill="#ff9b55" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><path d="M6-37c2-12 10-16 17-11-2 9-8 14-17 11Z" fill="#7dc78a" stroke="#173d42" stroke-width="3"/><circle cx="-11" cy="1" r="4.5" fill="#173d42"/><circle cx="11" cy="1" r="4.5" fill="#173d42"/><path d="M-7 12c5 6 11 6 16 0" fill="none" stroke="#173d42" stroke-width="4" stroke-linecap="round"/><ellipse cx="-21" cy="10" rx="6" ry="4" fill="#ff9b91" opacity=".7"/><ellipse cx="21" cy="10" rx="6" ry="4" fill="#ff9b91" opacity=".7"/></g>`;
  }

  function football(x, y, s = 1, rotate = 0) {
    return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${s})"><ellipse cy="20" rx="20" ry="5" fill="#173d42" opacity=".14"/><circle r="21" fill="#fffdf7" stroke="#173d42" stroke-width="5"/><path d="M0-10 10-4 7 8-7 8-10-4Z" fill="#173d42"/><g fill="#173d42"><circle cx="-17" cy="-5" r="4"/><circle cx="17" cy="-5" r="4"/><circle cx="0" cy="17" r="4"/></g></g>`;
  }

  function apple(x, y, s = 1, color = "#e85c54") {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="19" rx="18" ry="5" fill="#173d42" opacity=".13"/><path d="M0-15c-8-8-23-4-23 11 0 13 12 24 23 23 11 1 23-10 23-23 0-15-15-19-23-11Z" fill="${color}" stroke="#173d42" stroke-width="5"/><path d="M0-15c0-8 4-12 10-14" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/><path d="M8-23c7-7 15-6 20-2-6 7-14 9-20 2Z" fill="#6fc28a" stroke="#173d42" stroke-width="3.5"/><path d="M-11-5c-4 5-4 11-1 16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/></g>`;
  }

  function banana(x, y, s = 1, rotate = 0) {
    return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${s})"><ellipse cy="17" rx="22" ry="5" fill="#173d42" opacity=".11"/><path d="M-25 2c5 18 25 23 42 10 6-5 9-11 7-17-3-6-10-4-13 2-7 13-19 14-27 1-3-5-9-2-9 4Z" fill="#ffd166" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><path d="M-21 2c-3-4-6-4-9-2M24-5c4 0 6-2 7-5" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/><path d="M-13 10c6 8 16 9 24 3" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".6"/></g>`;
  }

  function cakeSlice(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="20" rx="31" ry="7" fill="#173d42" opacity=".13"/><ellipse cy="15" rx="30" ry="8" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M-24-4c0 9 48 9 48 0v18c0 12-48 12-48 0Z" fill="#ffe2a6" stroke="#173d42" stroke-width="5"/><ellipse cy="-4" rx="24" ry="10" fill="#ff9fb8" stroke="#173d42" stroke-width="5"/><path d="M-20 3v11M-8 7v12M8 7v12M20 3v11" stroke="#ff9fb8" stroke-width="6" stroke-linecap="round"/><path d="M-10 11h20" stroke="#fff8ea" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-18" r="7" fill="#e85c54" stroke="#173d42" stroke-width="4"/><path d="M0-25c0-5 4-7 8-7" fill="none" stroke="#6fc28a" stroke-width="3.5" stroke-linecap="round"/></g>`;
  }

  function iceCream(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="26" rx="18" ry="5" fill="#173d42" opacity=".12"/><path d="M-15 1h30l-15 33Z" fill="#e8b071" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><path d="M-9 8 4 18M6 6 0 24" stroke="#b97847" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-2" r="17" fill="#ff9fb8" stroke="#173d42" stroke-width="5"/><circle cx="-7" cy="-16" r="11" fill="#7fd6bd" stroke="#173d42" stroke-width="4"/><circle cx="0" cy="-29" r="6" fill="#e85c54" stroke="#173d42" stroke-width="3.5"/></g>`;
  }

  function milk(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="29" rx="20" ry="5" fill="#173d42" opacity=".12"/><rect x="-14" y="-22" width="28" height="49" rx="9" fill="#fffdf7" stroke="#173d42" stroke-width="5"/><rect x="-10" y="-33" width="20" height="14" rx="5" fill="#6bbce8" stroke="#173d42" stroke-width="4"/><path d="M-13 5h26v14h-26Z" fill="#6bbce8" stroke="#173d42" stroke-width="4"/><path d="M0-5c-7 0-10 6-8 11h16c2-5-1-11-8-11Z" fill="#fffdf7" stroke="#173d42" stroke-width="3"/><path d="M-8-15v8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`;
  }

  function bread(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="20" rx="31" ry="7" fill="#173d42" opacity=".12"/><path d="M-31 13c-4-17 7-34 29-35 23 1 35 16 32 35-5 11-55 11-61 0Z" fill="#e8ae67" stroke="#173d42" stroke-width="5"/><path d="M-17-9c5 8 5 15 0 23M1-12c5 8 5 16 0 24M18-8c4 7 4 14 0 20" fill="none" stroke="#fff0c9" stroke-width="5" stroke-linecap="round"/></g>`;
  }

  function clockFace(x, y, r = 38, hour = 6, minute = 0) {
    const hourAngle = ((hour % 12) + minute / 60) * 30;
    const minuteAngle = minute * 6;
    return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fffdf7" stroke="#173d42" stroke-width="7"/><circle r="${r - 8}" fill="none" stroke="#eadfca" stroke-width="3"/><g stroke="#173d42" stroke-width="3.5" stroke-linecap="round"><path d="M0 ${-r + 8}v7"/><path d="M${r - 8} 0h-7"/><path d="M0 ${r - 8}v-7"/><path d="M${-r + 8} 0h7"/></g><path d="M0 0V${-r * 0.47}" stroke="#173d42" stroke-width="5" stroke-linecap="round" transform="rotate(${hourAngle})"/><path d="M0 0V${-r * 0.7}" stroke="#e36d58" stroke-width="3.5" stroke-linecap="round" transform="rotate(${minuteAngle})"/><circle r="5" fill="#ffd166" stroke="#173d42" stroke-width="3"/></g>`;
  }

  function rainBoot(x, y, s = 1, color = "#5fb4e8", flip = 1) {
    return `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})"><path d="M-11-25h20l2 32c11 0 20 3 20 12 0 7-8 9-25 9h-20c-5 0-8-3-8-8Z" fill="${color}" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><path d="M-19 20h46" stroke="#173d42" stroke-width="5" stroke-linecap="round"/><path d="M-10-16h18" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/></g>`;
  }

  function paperCut(x, y, s = 1, kind = "fish", rotate = 0) {
    if (kind === "fish") {
      return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${s})"><path d="M-29 0c11-19 34-20 48 0-14 20-37 19-48 0Z" fill="#d94f53" stroke="#7e2f38" stroke-width="4"/><path d="M19 0 37-17 31 0 37 17Z" fill="#d94f53" stroke="#7e2f38" stroke-width="4" stroke-linejoin="round"/><circle cx="-13" cy="-2" r="5" fill="#fff1cf" stroke="#7e2f38" stroke-width="2.5"/><path d="M-5 5c7 5 15 5 22 0M2-9c5 3 10 3 15 0M5 0c4 2 8 2 12 0" fill="none" stroke="#ffe2a6" stroke-width="3.5" stroke-linecap="round"/></g>`;
    }
    if (kind === "flower") {
      return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${s})"><g fill="#d94f53" stroke="#7e2f38" stroke-width="4"><circle cy="-17" r="12"/><circle cx="16" cy="-5" r="12"/><circle cx="10" cy="15" r="12"/><circle cx="-10" cy="15" r="12"/><circle cx="-16" cy="-5" r="12"/></g><circle r="10" fill="#ffe2a6" stroke="#7e2f38" stroke-width="4"/><circle r="4" fill="#d94f53"/><path d="M0 23c0 10 0 17 0 23" stroke="#7e2f38" stroke-width="4" stroke-linecap="round"/></g>`;
    }
    return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${s})"><path d="M0-25 8-8 27-5 13 8 17 27 0 17-17 27-13 8-27-5-8-8Z" fill="#d94f53" stroke="#7e2f38" stroke-width="4" stroke-linejoin="round"/><path d="M0-11 5 0 0 11-5 0Z" fill="#ffe2a6" stroke="#7e2f38" stroke-width="2.5"/></g>`;
  }

  function steam(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#fffdf7" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M-16 0c-8-10 8-15 0-27"/><path d="M0 3c-9-12 9-19 0-32"/><path d="M16 0c-8-10 8-15 0-27"/></g>`;
  }

  function labelPill(x, y, text, bg = "#173d42", fg = "#fffaf0", size = 11) {
    const width = Math.round(text.length * size * 0.62 + 18);
    return `<g transform="translate(${x} ${y})"><rect x="${-width / 2}" y="${-size}" width="${width}" height="${size * 2 + 2}" rx="${size + 1}" fill="${bg}" stroke="#173d42" stroke-width="2"/><text y="${size * 0.36}" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="${size}" font-weight="800" fill="${fg}">${text}</text></g>`;
  }

  function basket(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="28" rx="43" ry="8" fill="#173d42" opacity=".12"/><path d="M-38 3h76l-10 32h-56Z" fill="#d99252" stroke="#173d42" stroke-width="6"/><path d="M-31 4c2-28 14-43 31-43s30 15 31 43" fill="none" stroke="#173d42" stroke-width="7"/><path d="M-24 15h48M-20 27h40" stroke="#fff8ea" stroke-width="4" stroke-linecap="round"/></g>`;
  }

  function sceneOne(u, p) {
    return `${defs(p, u)}${sky(p, u, true)}
      <rect y="282" width="640" height="118" fill="#4b365b"/><rect y="280" width="640" height="30" fill="url(#${p}-wood)" stroke="#173d42" stroke-width="5"/>
      <path d="M36 34h568v248H36Z" fill="#f9e5c4" stroke="#173d42" stroke-width="7"/><path d="M36 34h128c-8 62-43 111-102 130L36 150ZM604 34H476c8 62 43 111 102 130l26-14Z" fill="#d94f53" stroke="#173d42" stroke-width="7"/>
      <path d="M86 44c18 58-2 99-42 122M554 44c-18 58 2 99 42 122" fill="none" stroke="#ffc266" stroke-width="6" stroke-linecap="round"/><path d="M282 0 250 190h140L358 0Z" fill="#fff6bd" opacity=".56"/>
      <path d="M72 72c150 36 348 36 496 0" fill="none" stroke="#173d42" stroke-width="4"/>${mask(194, 106, "happy", 0.62, -8, p)}${mask(340, 94, "sad", 0.68, 3, p)}${mask(488, 106, "angry", 0.62, 8, p)}
      <g transform="translate(76 110)"><circle r="46" fill="#fffdf7" stroke="#173d42" stroke-width="5" opacity=".92"/>${clockFace(0, 0, 34, 6, 0)}${labelPill(0, 54, "6:00", "#173d42", "#fffaf0", 10)}</g>
      <g transform="translate(88 292)"><rect x="-36" y="-10" width="72" height="12" rx="6" fill="#e8b071" stroke="#173d42" stroke-width="5"/><path d="M-27 2v34M27 2v34" stroke="#173d42" stroke-width="6" stroke-linecap="round"/>${apple(0, -28, 0.72)}</g>
      ${child(158, 224, 0.52, "#f0789a", "#334c5e", "wave")}${child(490, 222, 0.52, "#ffd166", "#334c5e", "up")}
      ${child(320, 148, 0.84, "#ff8062", "#334c5e", "hold")}
      <g transform="translate(245 280) rotate(-9)"><rect x="-26" y="-17" width="52" height="34" rx="6" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M-16-6h32M-16 3h26M-16 12h20" stroke="#8aa2a3" stroke-width="3" stroke-linecap="round"/></g>
      <g transform="translate(320 250)"><circle r="39" fill="#ffd166" stroke="#173d42" stroke-width="6"/><path d="M-17 5c9 15 25 15 34 0" fill="#173d42"/><circle cx="-13" cy="-5" r="5" fill="#173d42"/><circle cx="13" cy="-5" r="5" fill="#173d42"/></g>
      <g fill="#8ac9e8" stroke="#173d42" stroke-width="3"><path d="M0-9c8 10 12 16 8 22-4 5-12 4-15-1-4-6 1-13 7-21Z"/><path d="M25-4c6 8 9 13 6 18-3 4-9 3-11-1-3-5 1-10 5-17Z"/></g>
      ${popo(566, 286, 0.56, "up")}
      <g fill="#2e2947"><circle cx="42" cy="372" r="25"/><circle cx="96" cy="378" r="27"/><circle cx="548" cy="378" r="27"/><circle cx="602" cy="370" r="25"/></g>
      ${star(88, 212, 0.62)}${star(552, 210, 0.62, "#ff8062")}${note(214, 168, 0.6, "#8b70d8")}${note(432, 170, 0.56, "#50c7a8")}<path d="M0 342c128-17 237-12 320 0 90 13 196 15 320 0v58H0Z" fill="#3e304d"/>`;
  }

  function sceneTwo(u, p) {
    return `${defs(p, u)}${sky(p, u)}
      <path d="M0 274c93-42 172-33 251-4 92 34 186 28 260-4 51-22 94-18 129 1v133H0Z" fill="url(#${p}-ground)"/>
      <path d="M376 260c72-38 174-29 264 17v100c-92-22-180-16-264 17Z" fill="#6fc8dc" stroke="#173d42" stroke-width="6"/><path d="M414 300c51-15 105-15 168 2M438 332c45-12 91-10 133 4" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>${tree(66, 276, 0.7, "#67bb7c", "#b7e48f")}
      <g transform="translate(330 320) rotate(-2)"><path d="M-244-44 233-49l20 82-492 3Z" fill="#fff5d8" stroke="#173d42" stroke-width="6"/><path d="M-206-35 156-39l6 22-366 2ZM-133-7 52-11l6 22-185 2ZM84-8l78-2 6 22-78 2Z" fill="#ff9c7e" opacity=".7"/></g>
      ${basket(160, 302, 0.82)}
      ${cakeSlice(232, 326, 0.72)}${iceCream(282, 326, 0.72)}
      ${apple(329, 335, 0.62)}${apple(358, 340, 0.58, "#8fce6e")}
      ${banana(405, 326, 0.68, -12)}${banana(421, 334, 0.64, 5)}
      ${bread(466, 330, 0.7)}${milk(520, 322, 0.82)}
      ${child(282, 214, 0.62, "#ffd166", "#334c5e", "hold")}${child(402, 214, 0.62, "#f0789a", "#334c5e", "wave")}
      ${popo(580, 276, 0.54, "wave")}
      ${flower(70, 330, "#ff8062", 0.76)}${flower(110, 346, "#ffd166", 0.66)}${flower(600, 354, "#8b70d8", 0.66)}
      ${star(264, 88, 0.45, "#ff8062")}${star(456, 104, 0.42, "#fff8ea")}`;
  }

  function sceneThree(u, p) {
    return `${defs(p, u)}<rect width="640" height="400" rx="30" fill="#eaf6fb"/>
      <path d="M0 304c124-25 250-24 365 2 104 23 194 19 275-8v102H0Z" fill="#d7a56c"/><path d="M0 344c160-25 334-20 640 18" fill="none" stroke="#b77a4b" stroke-width="5"/>
      <rect x="28" y="42" width="330" height="238" rx="25" fill="#173d42" stroke="#173d42" stroke-width="7"/>
      <rect x="38" y="52" width="310" height="218" rx="18" fill="#fffdf7"/>
      <circle cx="58" cy="70" r="7" fill="#e85c54"/><text x="74" y="75" font-family="Avenir Next, Arial, sans-serif" font-size="12" font-weight="800" fill="#173d42">LIVE · WEATHER</text>
      <g transform="translate(46 92)"><rect width="140" height="162" rx="16" fill="#fff1bd" stroke="#173d42" stroke-width="5"/><circle cx="70" cy="72" r="31" fill="#ffd166" stroke="#173d42" stroke-width="5"/><g stroke="#f0a43a" stroke-width="4" stroke-linecap="round"><path d="M70 27v-8M112 35l6-6M28 35l-6-6M122 72h9M18 72h-9"/></g><path d="M27 119c12-22 42-24 56-6 13-9 32-3 34 17H27Z" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M50 132h41" stroke="#e8a93e" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>
      <g transform="translate(198 92)"><rect width="140" height="162" rx="16" fill="#d9efff" stroke="#173d42" stroke-width="5"/><path d="M29 74c10-26 39-35 62-23 13-14 40-8 44 16 18 1 28 12 27 27H29Z" fill="#7fb9d6" stroke="#173d42" stroke-width="5"/><g stroke="#4ca7db" stroke-width="5" stroke-linecap="round"><path d="M47 102v22M72 105v27M98 102v22M121 106v19"/></g><g fill="none" stroke="#fffdf7" stroke-width="5" stroke-linecap="round"><path d="M23 139c18-11 35-6 43 4 12-8 28-4 34 6"/><path d="M61 149c18-10 35-5 43 5"/></g></g>
      ${labelPill(116, 274, "Beijing · sunny", "#173d42", "#fffaf0", 10)}${labelPill(268, 274, "Shanghai · rainy", "#3a6d86", "#fffaf0", 10)}
      <g transform="translate(432 46)"><rect width="176" height="244" rx="25" fill="#173d42" stroke="#173d42" stroke-width="7"/><rect x="10" y="10" width="156" height="224" rx="18" fill="#d9efff"/><rect x="10" y="10" width="156" height="34" rx="18" fill="#fffdf7"/><text x="88" y="33" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="12" font-weight="800" fill="#173d42">Shanghai</text>
        ${cloud(92, 78, 0.58, 1)}<g stroke="#4ca7db" stroke-width="4" stroke-linecap="round"><path d="M49 99v15M72 104v17M96 100v16M120 104v13"/></g>
        <g fill="none" stroke="#fffdf7" stroke-width="5" stroke-linecap="round"><path d="M25 132c20-12 37-7 47 5 11-8 27-4 33 6"/><path d="M70 148c18-10 34-6 43 4"/></g>
        ${child(90, 144, 0.58, "#ff8062", "#334c5e", "wave")}
        <path d="M48 185c6-21 26-30 44-22 12-8 28-1 31 15v25H48Z" fill="#ff8062" stroke="#173d42" stroke-width="4" opacity=".92"/>
        ${rainBoot(73, 214, 0.62, "#5fb4e8", 1)}${rainBoot(108, 214, 0.62, "#5fb4e8", -1)}
      </g>
      ${child(388, 250, 0.66, "#ffd166", "#334c5e", "wave")}<g transform="translate(418 282) rotate(14)"><rect x="-4" y="-23" width="8" height="34" rx="4" fill="#173d42"/><circle cy="-27" r="10" fill="#8b70d8" stroke="#173d42" stroke-width="4"/></g>
      ${popo(586, 340, 0.58, "up")}
      ${star(378, 96, 0.48, "#ff8062")}${star(612, 304, 0.42, "#50c7a8")}`;
  }

  function sceneFour(u, p) {
    return `${defs(p, u)}${sky(p, u)}${ground(p, u, 284)}
      <g transform="translate(32 42)" filter="url(#${p}-shadow)"><rect width="272" height="238" rx="23" fill="#fffdf7" stroke="#173d42" stroke-width="7"/><rect x="12" y="12" width="248" height="202" rx="14" fill="#f7ead1" stroke="#173d42" stroke-width="4"/>
        <g transform="translate(16 16)"><rect width="112" height="88" rx="9" fill="#e6f7df" stroke="#173d42" stroke-width="4"/><text x="8" y="18" font-family="Avenir Next, Arial, sans-serif" font-size="10" font-weight="800" fill="#247e69">spring</text>${flower(28, 52, "#ff7fa0", 0.55)}<g transform="translate(76 42) rotate(10)"><path d="M0-20 15 0 0 20-15 0Z" fill="#ff8062" stroke="#173d42" stroke-width="4"/><path d="M0 20c-8 10 4 15 0 25" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/></g></g>
        <g transform="translate(136 16)"><rect width="112" height="88" rx="9" fill="#fff0bd" stroke="#173d42" stroke-width="4"/><text x="8" y="18" font-family="Avenir Next, Arial, sans-serif" font-size="10" font-weight="800" fill="#8c6417">summer</text><circle cx="28" cy="42" r="15" fill="#ffd166" stroke="#173d42" stroke-width="4"/><g stroke="#f0a43a" stroke-width="3" stroke-linecap="round"><path d="M28 22v-6M48 28l5-5M8 28l-5-5"/></g>${iceCream(78, 58, 0.52)}<path d="M22 76c12-7 23-4 29 3 9-6 21-3 27 4" fill="none" stroke="#5fb4e8" stroke-width="4" stroke-linecap="round"/></g>
        <g transform="translate(16 112)"><rect width="112" height="88" rx="9" fill="#ffe5bd" stroke="#173d42" stroke-width="4"/><text x="8" y="18" font-family="Avenir Next, Arial, sans-serif" font-size="10" font-weight="800" fill="#9b5c18">autumn</text><path d="M48 26c17 4 26 16 23 31-15 3-27-7-28-23-9-5-9-17 0-22 8 3 12 8 12 15Z" fill="#ef7b4e" stroke="#173d42" stroke-width="4"/><path d="M36 59c11-3 20 2 22 12-10 4-19-1-22-12Z" fill="#ffd166" stroke="#173d42" stroke-width="3.5"/><path d="M22 48c-8 8-7 17 2 22M78 49c8 5 8 13 1 19" fill="none" stroke="#fffdf7" stroke-width="4" stroke-linecap="round"/></g>
        <g transform="translate(136 112)"><rect width="112" height="88" rx="9" fill="#e0f2ff" stroke="#173d42" stroke-width="4"/><text x="8" y="18" font-family="Avenir Next, Arial, sans-serif" font-size="10" font-weight="800" fill="#387eac">winter</text><g transform="translate(56 54)"><circle cy="-14" r="15" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><circle cy="13" r="21" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><circle cx="-5" cy="-16" r="2.5" fill="#173d42"/><circle cx="6" cy="-16" r="2.5" fill="#173d42"/><path d="M-3-9c4 3 8 3 12 0" fill="none" stroke="#173d42" stroke-width="3" stroke-linecap="round"/><path d="M-10 8h20M-14 20h28" stroke="#173d42" stroke-width="4" stroke-linecap="round"/></g><g fill="#6bbce8"><circle cx="92" cy="35" r="3"/><circle cx="20" cy="46" r="2.5"/><circle cx="94" cy="72" r="2.5"/></g></g>
      </g>
      <g transform="translate(460 184)"><path d="M-24 66 24 66 38 132-38 132Z" fill="#fff3d8" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/><path d="M-15 96h30M-10 80h20" stroke="#e8b071" stroke-width="5" stroke-linecap="round"/><circle cy="32" r="17" fill="#ffd166" stroke="#173d42" stroke-width="5"/><g fill="#fffdf7" stroke="#173d42" stroke-width="5" stroke-linejoin="round"><path d="M0 32 58-17c16 14 14 33-2 47Z"/><path d="M0 32 77 82c-10 20-29 22-43 6Z"/><path d="M0 32-70 73c-17-11-19-29-5-43Z"/><path d="M0 32-49-22c14-15 32-16 46-3Z"/></g><circle cy="32" r="10" fill="#ff8062" stroke="#173d42" stroke-width="5"/></g>
      ${child(366, 272, 0.78, "#c56b85", "#c9c2b7", "wave")}<circle cx="366" cy="225" r="15" fill="#c9c2b7" stroke="#173d42" stroke-width="5"/><path d="M349 250c11 7 23 7 34 0" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>
      ${child(94, 300, 0.56, "#f0789a", "#334c5e", "up")}${child(570, 302, 0.54, "#ffd166", "#334c5e", "hold")}
      ${flower(68, 330, "#ff8062", 0.7)}${flower(594, 330, "#ffd166", 0.65)}${star(414, 84, 0.44, "#ff8062")}${star(580, 118, 0.42, "#50c7a8")}`;
  }

  function shoe(x, y, s = 1, color = "#ffd166", flip = 1) {
    return `<g transform="translate(${x} ${y}) scale(${flip * s} ${s})"><path d="M-24-8c0-8 7-13 15-11l7 5c7-4 19-2 25 7 4 7 3 15-4 18h-38c-6 0-9-4-7-10Z" fill="${color}" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><path d="M-21 8h44M-6-6l10 5M1-9l10 5" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/></g>`;
  }

  function sceneFive(u, p) {
    return `${defs(p, u)}<rect width="640" height="400" rx="30" fill="#f5ead5"/>
      <rect x="36" y="34" width="568" height="270" rx="24" fill="#fffaf0" stroke="#173d42" stroke-width="7"/>
      <path d="M0 316h640v84H0Z" fill="#d6a56c"/><path d="M0 342h640M80 316v84M172 316v84M264 316v84M356 316v84M448 316v84M540 316v84" stroke="#b37a4c" stroke-width="4"/>
      <g transform="translate(508 128)"><rect width="78" height="112" rx="14" fill="#dff4ff" stroke="#173d42" stroke-width="6"/><path d="M39 0v112M0 56h78" stroke="#173d42" stroke-width="4"/><path d="M12 72c16-10 29-5 36 5 11-7 21-3 25 5M12 94c16-10 29-5 36 5" fill="none" stroke="#fffdf7" stroke-width="5" stroke-linecap="round"/><g fill="#ef7b4e"><path d="M18 36c8-5 14-4 19 2-7 4-14 3-19-2Z"/><path d="M48 28c8-5 14-4 19 2-7 4-14 3-19-2Z"/></g></g>
      <path d="M44 88c172-25 379-25 552 0" fill="none" stroke="#173d42" stroke-width="8" stroke-linecap="round"/><path d="M58 88v192M586 88v190" stroke="#173d42" stroke-width="9" stroke-linecap="round"/>
      <g filter="url(#${p}-soft)"><path d="M94 96c32-13 72-11 95 2l10 108c-9 26-71 32-108 8l-12-79Z" fill="#2f3b45" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/><path d="M118 94c12 14 26 14 38 0" fill="none" stroke="#fff8ea" stroke-width="4" stroke-linecap="round"/><path d="M110 130 82 196M174 130l28 65" fill="none" stroke="#173d42" stroke-width="8" stroke-linecap="round"/><circle cx="142" cy="146" r="5" fill="#ffd166"/><circle cx="145" cy="172" r="5" fill="#ffd166"/><circle cx="148" cy="198" r="5" fill="#ffd166"/></g>
      <g transform="translate(292 92)" filter="url(#${p}-soft)"><path d="M-50 5c11-15 28-22 51-22 24 0 42 7 53 22l12 78c-5 31-33 44-65 44-33 0-62-13-67-44Z" fill="#6bbce8" stroke="#173d42" stroke-width="6"/><path d="M-38 1c6-26 25-38 40-38 16 0 34 12 40 38-15-10-27-15-40-15-14 0-27 5-40 15Z" fill="#8fd4ee" stroke="#173d42" stroke-width="5"/><path d="M0 24v82" stroke="#fff8ea" stroke-width="5"/><circle cx="-10" cy="48" r="5" fill="#ffd166" stroke="#173d42" stroke-width="2"/><circle cx="-10" cy="72" r="5" fill="#ffd166" stroke="#173d42" stroke-width="2"/><circle cx="-10" cy="96" r="5" fill="#ffd166" stroke="#173d42" stroke-width="2"/><path d="M33 28c17 3 25 12 25 27M-33 28c-17 3-25 12-25 27" fill="none" stroke="#173d42" stroke-width="7" stroke-linecap="round"/></g>
      <g transform="translate(438 98)" filter="url(#${p}-soft)"><path d="M-38 2h76l8 86c-11 22-64 24-82 2Z" fill="#ff8fb1" stroke="#173d42" stroke-width="6"/><path d="M-24 2c3-19 12-29 24-29s22 10 25 29" fill="none" stroke="#173d42" stroke-width="6"/><path d="M0 8v78" stroke="#fff8ea" stroke-width="4"/><path d="M48 2c16-17 36-16 47 0l-10 33c-10-8-20-8-28 0Z" fill="#ffd166" stroke="#173d42" stroke-width="6"/></g>
      ${labelPill(142, 242, "black · too big", "#2f3b45", "#fffaf0", 9)}${labelPill(292, 242, "blue · just right", "#2d6f94", "#fffaf0", 9)}
      <g transform="translate(126 304)"><rect x="-88" y="-18" width="176" height="66" rx="18" fill="#f0a868" stroke="#173d42" stroke-width="6"/><path d="M-66 48v14M66 48v14" stroke="#173d42" stroke-width="7" stroke-linecap="round"/><rect x="-68" y="-8" width="52" height="38" rx="10" fill="#ffcf8a" stroke="#173d42" stroke-width="4"/><rect x="12" y="-8" width="52" height="38" rx="10" fill="#ffcf8a" stroke="#173d42" stroke-width="4"/></g>
      ${shoe(82, 354, 0.8, "#ffd166", 1)}${shoe(208, 354, 0.8, "#ffd166", -1)}
      <g transform="translate(512 310)"><path d="M-78-20 70-26l8 68H-86Z" fill="#6bbce8" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/><path d="M-72-20 52-61l18 35H-72Z" fill="#9ad8ee" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/><rect x="-28" y="6" width="58" height="24" rx="7" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M-13 18h28" stroke="#ff8062" stroke-width="4" stroke-linecap="round"/></g>
      ${child(236, 270, 0.68, "#f0789a", "#334c5e", "wave")}${child(350, 272, 0.68, "#ffd166", "#334c5e", "up")}
      <g fill="none" stroke="#fffdf7" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M470 176c24-17 51-8 45 12-5 16-29 17-38 4"/><path d="M494 210c24-12 47 0 43 17-4 13-25 12-33 2"/></g>
      ${star(292, 74, 0.48, "#fff8ea")}${star(372, 92, 0.42, "#ff8062")}${star(74, 116, 0.44, "#50c7a8")}`;
  }

  function sceneSix(u, p) {
    return `${defs(p, u)}<rect width="640" height="400" rx="30" fill="#d94f53"/><circle cx="564" cy="66" r="74" fill="#ffd166" opacity=".25"/><circle cx="564" cy="66" r="42" fill="#ffd166" stroke="#b63e43" stroke-width="5"/>
      <path d="M0 292c98-30 193-28 280-2 96 29 211 25 360-10v120H0Z" fill="#a9383d"/><path d="M0 342c112-22 218-18 318 3 106 22 213 14 322-18v73H0Z" fill="#7e2f38"/>
      <g fill="none" stroke="#8b2c33" stroke-width="7" stroke-linecap="round"><path d="M20 30c158 46 442 46 600 0"/></g>
      <g><g transform="translate(82 72)"><path d="M0-30c18 11 21 29 7 42-10 8-24 2-27-10-4-14 2-25 20-32Z" fill="#ff8062" stroke="#7e2f38" stroke-width="5"/><path d="M0-38v9M0 13v15M-9 15h18" stroke="#7e2f38" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(220 82)"><path d="M0-28c17 10 20 27 6 39-9 7-22 2-25-9-4-13 2-23 19-30Z" fill="#ff9b55" stroke="#7e2f38" stroke-width="5"/><path d="M0-36v9M0 12v14M-8 14h16" stroke="#7e2f38" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(548 82)"><path d="M0-28c17 10 20 27 6 39-9 7-22 2-25-9-4-13 2-23 19-30Z" fill="#ff8062" stroke="#7e2f38" stroke-width="5"/><path d="M0-36v9M0 12v14M-8 14h16" stroke="#7e2f38" stroke-width="5" stroke-linecap="round"/></g></g>
      <g transform="translate(30 50)"><rect width="286" height="226" rx="20" fill="#fff1cf" stroke="#7e2f38" stroke-width="7"/><rect x="13" y="13" width="260" height="188" rx="12" fill="url(#${p}-glass)" stroke="#7e2f38" stroke-width="4"/><path d="M143 13v188M13 107h260" stroke="#7e2f38" stroke-width="5"/>${paperCut(82, 66, 0.82, "fish", -5)}${paperCut(205, 65, 0.8, "flower", 7)}${paperCut(143, 150, 0.86, "star", 0)}<path d="M-8 206h302l-20 25H12Z" fill="#7e2f38"/></g>
      <g transform="translate(374 296)"><ellipse cy="65" rx="152" ry="20" fill="#4f2028" opacity=".26"/><path d="M-138 58 0-10l138 68Z" fill="#f1c06d" stroke="#7e2f38" stroke-width="7"/><rect x="-122" y="58" width="244" height="44" rx="13" fill="#fff1cf" stroke="#7e2f38" stroke-width="7"/><path d="M-98 66v28M-58 66v28M-18 66v28M22 66v28M62 66v28M100 66v28" stroke="#7e2f38" stroke-width="4" stroke-linecap="round"/></g>
      <g transform="translate(368 286) rotate(-7)"><rect x="-28" y="-20" width="56" height="40" rx="5" fill="#e45f5a" stroke="#7e2f38" stroke-width="4"/><path d="M-17-10 0-16l17 6v20L0 16l-17-6Z" fill="none" stroke="#ffe2a6" stroke-width="3"/></g>
      <g transform="translate(392 310) rotate(10)"><path d="M-20-18 20-10M-18 18 20 10" stroke="#173d42" stroke-width="5" stroke-linecap="round"/><circle cx="-25" cy="-18" r="10" fill="none" stroke="#173d42" stroke-width="5"/><circle cx="-23" cy="18" r="10" fill="none" stroke="#173d42" stroke-width="5"/></g>
      <g transform="translate(470 302)"><ellipse cy="20" rx="52" ry="12" fill="#fffdf7" stroke="#7e2f38" stroke-width="5"/><g fill="#fff3d2" stroke="#7e2f38" stroke-width="3.5"><path d="M-34 8c0-13 14-20 27-11 10-10 27-5 28 11-2 10-13 14-27 10-12 5-26 1-28-10Z"/><path d="M-2 2c6-12 23-13 30-2 10-3 18 5 16 13-6 6-17 6-24 2-9 3-19-3-22-13Z"/><path d="M-40-6c0-8 9-13 17-7 7-7 18-4 19 7-2 7-9 9-18 6-7 4-17 0-18-6Z"/></g>${steam(0, -18, 0.72)}</g>
      ${labelPill(174, 290, "put up", "#7e2f38", "#fffaf0", 10)}${labelPill(470, 270, "hot · blow first", "#7e2f38", "#fffaf0", 9)}
      ${child(250, 238, 0.6, "#f0789a", "#334c5e", "up")}${child(344, 264, 0.62, "#ffd166", "#334c5e", "hold")}
      ${child(550, 238, 0.8, "#c56b85", "#c9c2b7", "wave")}<circle cx="550" cy="196" r="14" fill="#c9c2b7" stroke="#7e2f38" stroke-width="5"/><path d="M534 224c11 7 22 7 33 0" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>
      ${star(318, 86, 0.48, "#fff8ea")}${star(610, 132, 0.45, "#ffd166")}`;
  }

  function sceneSeven(u, p) {
    return `${defs(p, u)}${sky(p, u)}<path d="M0 274c92-46 188-43 274-8 91 37 188 31 268-6 38-17 71-20 98-10v150H0Z" fill="url(#${p}-ground)"/>
      <path d="M0 322c166-42 365-32 640 22v56H0Z" fill="#55657a"/><path d="M0 344c178-34 374-24 640 28" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="32 24" opacity=".72"/>
      <g transform="translate(510 98) rotate(-8)"><path d="M-82 10 32-30l66 20-111 42Z" fill="#fffdf7" stroke="#173d42" stroke-width="6"/><path d="M-19 14 35-4l14 24-57 21Z" fill="#6bbce8" stroke="#173d42" stroke-width="5"/><path d="M-48 8 22-17l12 17-73 25Z" fill="#ff8062" stroke="#173d42" stroke-width="5"/><path d="m-82 10-27 19 50-6M-13 32l-7 26 27-16" fill="#ffd166" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/></g>
      ${labelPill(502, 70, "Sanya · by plane", "#173d42", "#fffaf0", 9)}
      <g transform="translate(120 244)"><ellipse cy="86" rx="103" ry="15" fill="#173d42" opacity=".2"/><rect x="-86" y="-12" width="172" height="82" rx="25" fill="#ffd166" stroke="#173d42" stroke-width="7"/><rect x="-68" y="2" width="56" height="34" rx="9" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/><rect x="6" y="2" width="56" height="34" rx="9" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/><path d="M-88 35h176" stroke="#173d42" stroke-width="6"/><circle cx="-54" cy="71" r="22" fill="#334c5e" stroke="#173d42" stroke-width="7"/><circle cx="54" cy="71" r="22" fill="#334c5e" stroke="#173d42" stroke-width="7"/><circle cx="-54" cy="71" r="8" fill="#fff8ea"/><circle cx="54" cy="71" r="8" fill="#fff8ea"/></g>
      ${labelPill(120, 206, "school · by bus", "#173d42", "#fffaf0", 9)}
      <g transform="translate(342 252)"><ellipse cy="82" rx="132" ry="16" fill="#173d42" opacity=".2"/><path d="M-104 54V-34c0-24 18-40 43-40h83c27 0 45 17 45 43v85Z" fill="#e96449" stroke="#173d42" stroke-width="7"/><path d="M-102 9h166" stroke="#fff8ea" stroke-width="8"/><rect x="-76" y="-56" width="54" height="43" rx="9" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/><rect x="-8" y="-56" width="54" height="43" rx="9" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/><path d="M72 52V-22c0-22 14-37 34-37 19 0 32 15 32 37v74Z" fill="#f08a66" stroke="#173d42" stroke-width="7"/><circle cx="105" cy="-20" r="20" fill="#ffd166" stroke="#173d42" stroke-width="5"/><circle cx="-66" cy="72" r="18" fill="#334c5e" stroke="#173d42" stroke-width="6"/><circle cx="49" cy="72" r="18" fill="#334c5e" stroke="#173d42" stroke-width="6"/><circle cx="105" cy="68" r="17" fill="#334c5e" stroke="#173d42" stroke-width="6"/></g>
      ${labelPill(338, 184, "farm · by train", "#173d42", "#fffaf0", 9)}
      <g transform="translate(566 246)"><path d="M-52 42V-10l52-34 53 34v76Z" fill="#fff8ea" stroke="#173d42" stroke-width="6"/><path d="M-62-9 1-50l63 41" fill="none" stroke="#173d42" stroke-width="7" stroke-linecap="round"/><rect x="-18" y="8" width="36" height="34" rx="6" fill="#ffd166" stroke="#173d42" stroke-width="5"/><path d="M-71 42h142" stroke="#173d42" stroke-width="6" stroke-linecap="round"/></g>
      ${tree(604, 300, 0.44, "#65bb7d", "#a8df8c")}
      <g fill="#fffdf7" stroke="#173d42" stroke-width="3"><ellipse cx="352" cy="354" rx="8" ry="12"/><ellipse cx="384" cy="346" rx="8" ry="12"/><ellipse cx="418" cy="340" rx="8" ry="12"/><ellipse cx="452" cy="334" rx="8" ry="12"/></g>
      ${labelPill(408, 372, "park · walk", "#173d42", "#fffaf0", 9)}
      ${child(504, 282, 0.62, "#8b70d8", "#334c5e", "hold")}<g transform="translate(554 328)"><rect x="-27" y="-27" width="54" height="50" rx="11" fill="#ffd166" stroke="#173d42" stroke-width="6"/><path d="M-13-27v-12h26v12M-17 0h34M0-13v25" stroke="#173d42" stroke-width="4.5" stroke-linecap="round"/><circle cx="-16" cy="26" r="6" fill="#334c5e"/><circle cx="16" cy="26" r="6" fill="#334c5e"/></g>
      ${star(244, 88, 0.5)}${star(614, 174, 0.42, "#ff8062")}`;
  }

  function sceneEight(u, p) {
    return `${defs(p, u)}${sky(p, u)}${ground(p, u, 294)}<path d="M0 334c126-28 234-24 330 2 100 27 204 20 310-16v80H0Z" fill="#e6d5bc"/>
      <g transform="translate(94 196)"><rect x="-70" y="-78" width="140" height="146" rx="18" fill="#fffdf7" stroke="#173d42" stroke-width="7"/><path d="m-84-72 74-46 86 46Z" fill="#6bbce8" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/><circle cy="-23" r="28" fill="#fff0ef" stroke="#173d42" stroke-width="5"/><path d="M0-42v38M-19-23h38" stroke="#e15f65" stroke-width="10" stroke-linecap="round"/><rect x="-42" y="28" width="32" height="40" rx="5" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/><rect x="12" y="28" width="32" height="40" rx="5" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/></g>
      <g transform="translate(264 230)"><path d="M-62 66V-8l62-42 63 42v74Z" fill="#fff3d8" stroke="#173d42" stroke-width="7"/><path d="m-76-7 76-53 77 53Z" fill="#ff9b55" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/><path d="M-42 62V14h84v48" fill="#e6f7e5" stroke="#173d42" stroke-width="5"/><g transform="translate(0 36)"><path d="M0 22C-23 9-23-12 0-22 23-10 24 10 0 22Z" fill="#6fc28a" stroke="#173d42" stroke-width="4"/><path d="M0-17V20M0 1l14-10M0 10l-14-10" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/></g></g>
      <g transform="translate(518 196)"><rect x="-88" y="-62" width="176" height="126" rx="18" fill="#fffdf7" stroke="#173d42" stroke-width="7"/><path d="m-104-58 92-44 108 44Z" fill="#8b70d8" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/><rect x="-60" y="-20" width="120" height="46" rx="8" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/><path d="M-42-20v46M0-20v46M42-20v46" stroke="#173d42" stroke-width="4"/></g>
      <g transform="translate(512 240)"><rect x="-88" y="-34" width="176" height="78" rx="24" fill="#ffd166" stroke="#173d42" stroke-width="7"/><rect x="-72" y="-20" width="52" height="30" rx="8" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/><rect x="-10" y="-20" width="52" height="30" rx="8" fill="#d7f2f8" stroke="#173d42" stroke-width="5"/><path d="M-90 20h180" stroke="#173d42" stroke-width="6"/><circle cx="-55" cy="47" r="18" fill="#334c5e" stroke="#173d42" stroke-width="6"/><circle cx="55" cy="47" r="18" fill="#334c5e" stroke="#173d42" stroke-width="6"/><circle cx="-55" cy="47" r="6" fill="#fff8ea"/><circle cx="55" cy="47" r="6" fill="#fff8ea"/></g>
      <g transform="translate(422 228)"><path d="M0 70V-38" stroke="#173d42" stroke-width="7" stroke-linecap="round"/><circle cy="-44" r="18" fill="#fffdf7" stroke="#173d42" stroke-width="5"/><path d="M-11-45h22M0-56v22" stroke="#6bbce8" stroke-width="6" stroke-linecap="round"/></g>
      <g transform="translate(80 276)"><ellipse cy="62" rx="42" ry="8" fill="#173d42" opacity=".13"/><path d="M-31 46c0-38 12-64 31-64 20 0 34 26 34 64Z" fill="#fffdf7" stroke="#173d42" stroke-width="6"/><path d="M-19 8c10 7 20 7 30 0" fill="none" stroke="#6bbce8" stroke-width="5" stroke-linecap="round"/><circle cx="2" cy="-34" r="22" fill="#ffd2a8" stroke="#173d42" stroke-width="5"/><path d="M-18-38c5-19 25-27 43-15-12 1-22 7-28 17Z" fill="#334c5e" stroke="#173d42" stroke-width="4"/><circle cx="-5" cy="-34" r="3.5" fill="#173d42"/><circle cx="11" cy="-34" r="3.5" fill="#173d42"/><path d="M-2-25c5 5 10 5 16 0" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/><path d="M-14 12c0 15 7 24 16 24s16-9 16-24" fill="none" stroke="#173d42" stroke-width="4"/><circle cx="2" cy="39" r="6" fill="#6bbce8" stroke="#173d42" stroke-width="3"/></g>
      <g transform="translate(148 282)"><ellipse cy="52" rx="34" ry="7" fill="#173d42" opacity=".13"/><path d="M-27 38c0-34 11-57 28-57 18 0 30 23 30 57Z" fill="#ff9fb8" stroke="#173d42" stroke-width="6"/><circle cx="1" cy="-33" r="21" fill="#ffd2a8" stroke="#173d42" stroke-width="5"/><path d="M-17-37c4-17 22-25 39-14-11 1-20 7-26 16Z" fill="#334c5e" stroke="#173d42" stroke-width="4"/><path d="M-17-49c-2-11 6-17 16-18 10 2 18 8 17 18-10-5-21-5-33 0Z" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M1-57v11M-4-52h10" stroke="#e15f65" stroke-width="4" stroke-linecap="round"/><circle cx="-6" cy="-32" r="3.5" fill="#173d42"/><circle cx="9" cy="-32" r="3.5" fill="#173d42"/><path d="M-2-23c5 5 10 5 15 0" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/></g>
      <g transform="translate(258 274)"><ellipse cy="58" rx="38" ry="8" fill="#173d42" opacity=".13"/><path d="M-29 42c0-38 12-64 29-64 18 0 31 26 31 64Z" fill="#6fc28a" stroke="#173d42" stroke-width="6"/><circle cx="1" cy="-34" r="22" fill="#ffd2a8" stroke="#173d42" stroke-width="5"/><path d="M-18-38c5-18 24-26 42-14-12 1-22 7-28 16Z" fill="#334c5e" stroke="#173d42" stroke-width="4"/><path d="M-34-49h68l-16-20c-11-7-25-7-36 0Z" fill="#ffd166" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><circle cx="-5" cy="-34" r="3.5" fill="#173d42"/><circle cx="11" cy="-34" r="3.5" fill="#173d42"/><path d="M-2-25c5 5 10 5 16 0" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/><g transform="translate(43 5) rotate(10)"><path d="M0 34V-10" stroke="#173d42" stroke-width="4" stroke-linecap="round"/><path d="M0-18c-16-4-22 8-15 20 10-4 15-10 15-20ZM0-10c15-5 22 5 16 18-10-3-16-8-16-18Z" fill="#ffd166" stroke="#173d42" stroke-width="4"/></g></g>
      <g transform="translate(372 286)"><ellipse cy="60" rx="40" ry="8" fill="#173d42" opacity=".13"/><path d="M-31 44c0-38 12-64 31-64 19 0 32 26 32 64Z" fill="#f0789a" stroke="#173d42" stroke-width="6"/><circle cx="1" cy="-35" r="22" fill="#ffd2a8" stroke="#173d42" stroke-width="5"/><path d="M-19-39c5-19 26-27 44-14-13 1-23 7-29 17Z" fill="#334c5e" stroke="#173d42" stroke-width="4"/><circle cx="-5" cy="-35" r="3.5" fill="#173d42"/><circle cx="11" cy="-35" r="3.5" fill="#173d42"/><path d="M-2-26c5 5 10 5 16 0" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/><g transform="translate(40 -8) rotate(8)"><rect x="-13" y="-17" width="28" height="34" rx="5" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M-6-7h14M-6 0h12M-6 7h9" stroke="#8aa2a3" stroke-width="2.5" stroke-linecap="round"/></g></g>
      <g transform="translate(458 276)"><ellipse cy="56" rx="38" ry="8" fill="#173d42" opacity=".13"/><path d="M-30 42c0-37 12-62 30-62 19 0 32 25 32 62Z" fill="#ffd166" stroke="#173d42" stroke-width="6"/><circle cx="1" cy="-34" r="22" fill="#ffd2a8" stroke="#173d42" stroke-width="5"/><path d="M-18-38c5-18 24-26 42-14-12 1-22 7-28 16Z" fill="#334c5e" stroke="#173d42" stroke-width="4"/><path d="M-29-47c7-16 48-16 57 0l-11 9c-10-8-24-8-35 0Z" fill="#6bbce8" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><circle cx="-5" cy="-34" r="3.5" fill="#173d42"/><circle cx="11" cy="-34" r="3.5" fill="#173d42"/><path d="M-2-25c5 5 10 5 16 0" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/></g>
      <g transform="translate(566 302)"><ellipse cy="42" rx="31" ry="7" fill="#173d42" opacity=".13"/><path d="M-23 30c0-28 9-47 23-47 15 0 25 19 25 47Z" fill="#8b70d8" stroke="#173d42" stroke-width="5"/><circle cx="1" cy="-27" r="18" fill="#ffd2a8" stroke="#173d42" stroke-width="5"/><path d="M-15-31c4-15 20-21 35-11-10 1-18 5-23 13Z" fill="#334c5e" stroke="#173d42" stroke-width="4"/><circle cx="-4" cy="-27" r="3" fill="#173d42"/><circle cx="9" cy="-27" r="3" fill="#173d42"/><path d="M-1-19c4 4 8 4 12 0" fill="none" stroke="#173d42" stroke-width="3" stroke-linecap="round"/></g>
      ${labelPill(94, 120, "doctor · nurse", "#173d42", "#fffaf0", 9)}${labelPill(258, 152, "farmer", "#173d42", "#fffaf0", 9)}${labelPill(494, 138, "bus driver", "#173d42", "#fffaf0", 9)}
      ${star(338, 86, 0.42, "#ff8062")}${star(606, 176, 0.42, "#50c7a8")}`;
  }

  function sceneNine(u, p) {
    return `${defs(p, u)}${sky(p, u)}${ground(p, u, 274)}<path d="M0 260c86-32 166-30 238-5 82 29 164 25 234-7 58-26 111-26 168-4v156H0Z" fill="#79c978"/><path d="M0 314c100-31 193-24 281 8 91 32 211 28 359-14v92H0Z" fill="#3f9d70" opacity=".42"/>
      <g transform="translate(548 186)"><path d="M-74 122V18L0-52l75 70v104Z" fill="#e45f4e" stroke="#173d42" stroke-width="7"/><path d="m-92 22 92-84 93 84-16 17L0-29-76 39Z" fill="#ff9b55" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/><rect x="-28" y="42" width="56" height="80" rx="7" fill="#fff3d1" stroke="#173d42" stroke-width="6"/><path d="M0 44v76M-27 82h54" stroke="#173d42" stroke-width="5"/><rect x="-54" y="18" width="28" height="28" rx="5" fill="#fff7da" stroke="#173d42" stroke-width="5"/><rect x="26" y="18" width="28" height="28" rx="5" fill="#fff7da" stroke="#173d42" stroke-width="5"/></g>
      <g transform="translate(198 262)"><path d="M-11 8c4-27 3-57-5-86h31c-8 29-9 59-5 86Z" fill="#9a6c42" stroke="#173d42" stroke-width="5"/><circle cx="-40" cy="-78" r="37" fill="#65bb7d" stroke="#173d42" stroke-width="5"/><circle cx="4" cy="-104" r="44" fill="#65bb7d" stroke="#173d42" stroke-width="5"/><circle cx="48" cy="-76" r="37" fill="#65bb7d" stroke="#173d42" stroke-width="5"/><circle cx="-18" cy="-92" r="20" fill="#a8df8c" opacity=".82"/><circle cx="22" cy="-111" r="19" fill="#a8df8c" opacity=".82"/><g fill="#e85c54" stroke="#173d42" stroke-width="3"><circle cx="-44" cy="-76" r="7"/><circle cx="-5" cy="-103" r="7"/><circle cx="42" cy="-68" r="7"/><circle cx="10" cy="-68" r="6"/><circle cx="-24" cy="-110" r="6"/></g></g>
      <g stroke="#173d42" stroke-width="6" stroke-linecap="round"><path d="M18 280v-70M78 280v-70M138 280v-70M198 280v-70"/><path d="M4 240h206M4 272h206"/></g>
      <g transform="translate(230 276) rotate(24)"><rect x="-48" y="-54" width="96" height="104" rx="8" fill="none" stroke="#173d42" stroke-width="7"/><path d="M-48-20h96M-48 14h96M-16-54v104M16-54v104" stroke="#173d42" stroke-width="4"/></g>
      ${labelPill(92, 218, "open gate", "#173d42", "#fffaf0", 9)}
      <g transform="translate(116 338)"><path d="M-40 12c10-26 29-39 50-35 9-15 29-17 39-4 16-5 29 8 26 25-28 15-76 21-115 14Z" fill="#a8df8c" stroke="#173d42" stroke-width="5"/><path d="M-28 2c13-12 24-14 36-8M4-15c8 4 13 10 15 18" fill="none" stroke="#2f8c6d" stroke-width="4" stroke-linecap="round"/></g>
      <g transform="translate(500 314)"><ellipse cy="42" rx="70" ry="12" fill="#173d42" opacity=".15"/><path d="M-52 28c-4-39 16-66 53-66 38 0 59 27 55 66Z" fill="#fffdf7" stroke="#173d42" stroke-width="7"/><path d="M-49-26c-13-9-18-22-9-31 5 10 12 16 22 18M49-26c13-9 18-22 9-31-5 10-12 16-22 18" fill="#ffd166" stroke="#173d42" stroke-width="5" stroke-linecap="round"/><path d="M-46 12c-20-3-29 8-25 23 17 5 29-1 34-12M44 12c20-3 29 8 25 23-17 5-29-1-34-12" fill="#fffdf7" stroke="#173d42" stroke-width="6"/><path d="M-21 18c12-14 32-13 42 0-8 12-32 14-42 0Z" fill="#ffc2b7" stroke="#173d42" stroke-width="5"/><circle cx="-24" cy="-6" r="6" fill="#173d42"/><circle cx="24" cy="-6" r="6" fill="#173d42"/><g fill="#334c5e"><circle cx="-31" cy="3" r="9"/><circle cx="32" cy="3" r="9"/></g><path d="M-38 26v34M-5 27v33M22 27v33M49 26v34" stroke="#173d42" stroke-width="9" stroke-linecap="round"/><path d="M-45-17c13-15 29-17 43-8 10-11 29-10 38 2" fill="none" stroke="#334c5e" stroke-width="8" stroke-linecap="round"/></g>
      <g transform="translate(416 334)"><ellipse cy="28" rx="45" ry="8" fill="#173d42" opacity=".14"/><path d="M-37 16c-3-27 13-45 38-45 26 0 41 18 38 45Z" fill="#fffdf7" stroke="#173d42" stroke-width="6"/><path d="M-28-15c10 9 20 9 30 0" fill="none" stroke="#173d42" stroke-width="4" stroke-linecap="round"/><circle cx="-12" cy="0" r="4" fill="#173d42"/><circle cx="14" cy="0" r="4" fill="#173d42"/><path d="M-20 18v17M20 18v17" stroke="#173d42" stroke-width="6" stroke-linecap="round"/></g>
      <g transform="translate(270 326)"><ellipse cy="25" rx="35" ry="7" fill="#173d42" opacity=".14"/><path d="M-28 14c-2-21 11-37 30-37 20 0 33 16 31 37-7 16-54 16-61 0Z" fill="#fffdf7" stroke="#173d42" stroke-width="5"/><circle cx="25" cy="-16" r="15" fill="#fffdf7" stroke="#173d42" stroke-width="5"/><path d="M38-23c8-4 12 2 10 9-5 1-9-1-11-5Z" fill="#ffd166" stroke="#173d42" stroke-width="3"/><circle cx="30" cy="-20" r="3.5" fill="#173d42"/><path d="M-17 15v17M11 15v17" stroke="#173d42" stroke-width="5.5" stroke-linecap="round"/></g>
      <g transform="translate(352 346)"><ellipse cy="22" rx="24" ry="5" fill="#173d42" opacity=".12"/><path d="M-19 11c-4-16 5-28 20-28 15 0 24 12 20 28-5 11-35 11-40 0Z" fill="#fffdf7" stroke="#173d42" stroke-width="4.5"/><circle cx="18" cy="-15" r="11" fill="#fffdf7" stroke="#173d42" stroke-width="4.5"/><path d="M28-20c6-2 9 2 7 8-4 0-7-2-8-5Z" fill="#ffd166" stroke="#173d42" stroke-width="2.5"/><circle cx="21" cy="-17" r="2.5" fill="#173d42"/></g>
      <g fill="#ffd166" stroke="#173d42" stroke-width="4"><path d="M368 364c-6-17 5-30 19-30 14 0 23 13 18 30-8 6-29 6-37 0Z"/><circle cx="389" cy="331" r="12"/><path d="M398 330 410 324 405 337Z" fill="#ff9b55"/><circle cx="387" cy="328" r="2.5" fill="#173d42"/></g>
      ${child(146, 282, 0.62, "#f0789a", "#334c5e", "hold")}${child(320, 280, 0.64, "#ffd166", "#334c5e", "up")}
      <g transform="translate(590 252)"><ellipse cy="72" rx="38" ry="8" fill="#173d42" opacity=".13"/><path d="M-29 54c0-40 12-68 29-68 18 0 31 28 31 68Z" fill="#6fc28a" stroke="#173d42" stroke-width="6"/><circle cx="1" cy="-36" r="22" fill="#ffd2a8" stroke="#173d42" stroke-width="5"/><path d="M-18-40c5-18 24-26 42-14-12 1-22 7-28 16Z" fill="#334c5e" stroke="#173d42" stroke-width="4"/><path d="M-35-51h70l-17-19c-11-7-25-7-36 0Z" fill="#ffd166" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><circle cx="-5" cy="-36" r="3.5" fill="#173d42"/><circle cx="11" cy="-36" r="3.5" fill="#173d42"/><path d="M-2-27c5 5 10 5 16 0" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/></g>
      ${labelPill(272, 294, "one sheep", "#173d42", "#fffaf0", 9)}${labelPill(500, 238, "ten + one = eleven", "#173d42", "#fffaf0", 9)}
      ${flower(64, 326, "#ff8062", 0.7)}${flower(606, 358, "#8b70d8", 0.62)}${star(452, 104, 0.44, "#fff8ea")}`;
  }

  function sceneTen(u, p) {
    return `${defs(p, u)}<rect width="640" height="400" rx="30" fill="#fff5e3"/>
      <path d="M0 304h640v96H0Z" fill="#d6a56c"/><path d="M0 342h640M90 304v96M180 304v96M270 304v96M360 304v96M450 304v96M540 304v96" stroke="#b37a4c" stroke-width="4"/>
      <rect x="20" y="36" width="222" height="250" rx="23" fill="#fffdf7" stroke="#173d42" stroke-width="7"/><rect x="36" y="54" width="190" height="150" rx="16" fill="#2f7b69" stroke="#173d42" stroke-width="6"/><text x="131" y="79" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="13" font-weight="800" fill="#fff8ea">Today's classes</text>
      <g font-family="Avenir Next, Arial, sans-serif" font-size="10" font-weight="800" text-anchor="middle"><g transform="translate(58 106)"><rect x="-16" y="-17" width="44" height="34" rx="10" fill="#ffb0ca" stroke="#173d42" stroke-width="3"/><text y="4" fill="#173d42">art</text></g><g transform="translate(113 106)"><rect x="-21" y="-17" width="54" height="34" rx="10" fill="#c9b8f2" stroke="#173d42" stroke-width="3"/><text y="4" fill="#173d42">music</text></g><g transform="translate(172 106)"><rect x="-24" y="-17" width="58" height="34" rx="10" fill="#ffd166" stroke="#173d42" stroke-width="3"/><text y="4" fill="#173d42">maths</text></g><g transform="translate(80 158)"><rect x="-27" y="-17" width="68" height="34" rx="10" fill="#9bd9f2" stroke="#173d42" stroke-width="3"/><text y="4" fill="#173d42">English</text></g><g transform="translate(165 158)"><rect x="-20" y="-17" width="48" height="34" rx="10" fill="#9fe1c8" stroke="#173d42" stroke-width="3"/><text y="4" fill="#173d42">PE</text></g></g>
      <g transform="translate(128 248)"><ellipse cy="36" rx="74" ry="10" fill="#173d42" opacity=".12"/><path d="M-62 18h124v26H-62Z" fill="#e8b071" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/><path d="M-54 18V0h108v18" fill="#fff3d8" stroke="#173d42" stroke-width="5"/><path d="M-38 0v18M-12 0v18M14 0v18M40 0v18" stroke="#173d42" stroke-width="5"/><path d="M-72 44h144" stroke="#173d42" stroke-width="6" stroke-linecap="round"/></g>
      <path d="M244 32v282" stroke="#173d42" stroke-width="6" stroke-linecap="round" opacity=".55"/>
      <rect x="258" y="38" width="352" height="248" rx="23" fill="#e7f5ef" stroke="#173d42" stroke-width="7"/><rect x="274" y="54" width="320" height="176" rx="16" fill="#d5eff7" stroke="#173d42" stroke-width="5"/><path d="M274 230h320" stroke="#173d42" stroke-width="5"/>
      <path d="M282 196c56-15 117-15 166 2M430 204c49-13 101-12 154 0" fill="none" stroke="#fffdf7" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <g transform="translate(522 98)"><circle r="27" fill="#ffd166" stroke="#173d42" stroke-width="5"/><g stroke="#f0a43a" stroke-width="4" stroke-linecap="round"><path d="M0-37v-8M27-25l6-6M-27-25l-6-6"/></g></g>
      ${cloud(326, 92, 0.5, 0.9)}
      <g transform="translate(374 246)"><ellipse cy="72" rx="40" ry="8" fill="#173d42" opacity=".13"/><path d="M-31 54c0-40 12-68 31-68 19 0 32 28 32 68Z" fill="#4fa78e" stroke="#173d42" stroke-width="6"/><circle cx="1" cy="-36" r="22" fill="#ffd2a8" stroke="#173d42" stroke-width="5"/><path d="M-19-40c5-18 26-27 44-14-13 1-23 7-29 17Z" fill="#6b4b3e" stroke="#173d42" stroke-width="4"/><path d="M17-45c15 2 23 14 20 31" fill="none" stroke="#6b4b3e" stroke-width="8" stroke-linecap="round"/><circle cx="-5" cy="-36" r="3.5" fill="#173d42"/><circle cx="11" cy="-36" r="3.5" fill="#173d42"/><path d="M-2-27c5 5 10 5 16 0" fill="none" stroke="#173d42" stroke-width="3.5" stroke-linecap="round"/><path d="M-9 12c8 13 21 13 29 0" fill="none" stroke="#173d42" stroke-width="4"/><circle cx="5" cy="36" r="6" fill="#ffd166" stroke="#173d42" stroke-width="3"/></g>
      ${child(298, 272, 0.64, "#8b70d8", "#334c5e", "hold")}${child(496, 270, 0.64, "#ffd166", "#334c5e", "up")}
      <g transform="translate(360 326)"><circle r="24" fill="#ff9b55" stroke="#173d42" stroke-width="6"/><path d="M-22-9c14 8 30 8 44 0M-22 9c14-8 30-8 44 0M0-24v48" fill="none" stroke="#fff8ea" stroke-width="5"/></g>
      <path d="M468 316c-38 20-65 17-84 5" fill="none" stroke="#173d42" stroke-width="5" stroke-dasharray="8 9" stroke-linecap="round"/><path d="m389 321 14 7-10 9" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(564 338)"><path d="M-15 16 0-16l15 32Z" fill="#ff9b55" stroke="#173d42" stroke-width="4"/><path d="M-22 16h44" stroke="#173d42" stroke-width="5" stroke-linecap="round"/></g>
      ${labelPill(414, 346, "pass the ball", "#173d42", "#fffaf0", 9)}${labelPill(390, 74, "Let me show you!", "#173d42", "#fffaf0", 9)}
      ${note(610, 114, 0.42, "#8b70d8")}${star(310, 86, 0.42, "#ff8062")}${star(604, 264, 0.4, "#50c7a8")}`;
  }

  function sceneEleven(u, p) {
    return `${defs(p, u)}${sky(p, u)}<path d="M0 286c98-40 194-38 286-6 98 34 213 31 354-12v132H0Z" fill="url(#${p}-ground)"/>
      <path d="M0 308c110-28 221-24 330 3 97 24 200 19 310-13" fill="none" stroke="#fffdf7" stroke-width="6" opacity=".72"/><path d="M0 366c137-21 281-16 640 15" fill="none" stroke="#fffdf7" stroke-width="6" opacity=".72"/>
      <g transform="translate(482 212)"><path d="M-82 78V-42h164v120" fill="none" stroke="#173d42" stroke-width="12" stroke-linejoin="round"/><path d="M-82 78V-42h164v120" fill="none" stroke="#fffdf7" stroke-width="6" stroke-linejoin="round"/><g stroke="#fffdf7" stroke-width="3" opacity=".9"><path d="M-72-32v100M-54-32v100M-36-32v100M-18-32v100M0-32v100M18-32v100M36-32v100M54-32v100M72-32v100"/><path d="M-82-24h164M-82-2h164M-82 20h164M-82 42h164M-82 64h164"/></g><path d="M-82 78V-42h164v120" fill="none" stroke="#173d42" stroke-width="9" stroke-linejoin="round"/></g>
      <g transform="translate(320 312)"><path d="M-148-20c38-48 84-70 148-72 65 2 112 24 150 72" fill="none" stroke="#173d42" stroke-width="5" stroke-dasharray="8 9" stroke-linecap="round"/><path d="m144 5 14-25-28-5" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
      ${child(212, 254, 0.68, "#f0789a", "#334c5e", "wave")}${child(306, 248, 0.76, "#ffd166", "#334c5e", "up")}
      <g fill="none" stroke="#fffdf7" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M250 300c22-12 39-7 49 4M248 320c24-11 43-6 55 6"/></g>
      ${football(370, 326, 0.96, 14)}${popo(574, 286, 0.62, "up")}
      <g fill="#ff9b55" stroke="#173d42" stroke-width="4"><path d="M76 334 90 304l14 30Z"/><path d="M-8 2h32"/><path d="M430 354 442 328l13 26Z"/></g>
      <g transform="translate(500 344)"><ellipse cy="16" rx="27" ry="6" fill="#173d42" opacity=".12"/><path d="M-21 9c0-18 7-30 21-30 13 0 21 12 21 30-5 8-37 8-42 0Z" fill="#ffd166" stroke="#173d42" stroke-width="4.5"/><path d="M-13-9c7-7 20-7 27 0" fill="none" stroke="#173d42" stroke-width="3" stroke-linecap="round"/></g>
      <g><path d="M84 72c150-40 311-40 472 0" fill="none" stroke="#173d42" stroke-width="6" stroke-linecap="round"/><path d="M108 74 136 130h-56Z" fill="#ff8062" stroke="#173d42" stroke-width="4"/><path d="M190 60 220 118h-60Z" fill="#ffd166" stroke="#173d42" stroke-width="4"/><path d="M274 54 304 112h-60Z" fill="#6bbce8" stroke="#173d42" stroke-width="4"/><path d="M358 54 388 112h-60Z" fill="#8b70d8" stroke="#173d42" stroke-width="4"/><path d="M442 62 472 120h-60Z" fill="#50c7a8" stroke="#173d42" stroke-width="4"/><path d="M522 76 550 132h-56Z" fill="#ff9b55" stroke="#173d42" stroke-width="4"/></g>
      ${labelPill(238, 224, "pass", "#173d42", "#fffaf0", 9)}${labelPill(338, 222, "kick", "#173d42", "#fffaf0", 9)}${labelPill(486, 322, "goal", "#173d42", "#fffaf0", 9)}
      ${tree(78, 286, 0.6, "#67bb7c", "#b7e48f")}${flower(70, 346, "#ff8062", 0.68)}${flower(610, 340, "#ffd166", 0.62)}${star(410, 126, 0.44, "#fff8ea")}`;
  }

  function sceneTwelve(u, p) {
    const days = [
      { x: 52, label: "Mon", fill: "#e4f3ff", special: "today" },
      { x: 131, label: "Tue", fill: "#fff7e3" },
      { x: 210, label: "Wed", fill: "#f2f8e7" },
      { x: 289, label: "Thu", fill: "#ffe3da", special: "birthday" },
      { x: 368, label: "Fri", fill: "#dff5ee", special: "football" },
      { x: 447, label: "Sat", fill: "#f2edff" },
      { x: 526, label: "Sun", fill: "#fff0d4" }
    ];
    const cells = days.map((day) => `<g transform="translate(${day.x} 72)"><text x="34" y="-7" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="12" font-weight="800" fill="${day.special ? "#c9513f" : "#345d62"}">${day.label}</text><rect width="68" height="116" rx="14" fill="${day.fill}" stroke="${day.special ? "#173d42" : "#b9b1a3"}" stroke-width="${day.special ? 5 : 2.5}"/>${day.special === "today" ? `<circle cx="34" cy="34" r="16" fill="#6bbce8" stroke="#173d42" stroke-width="4"/><path d="m26 34 6 6 11-13" fill="none" stroke="#fffdf7" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="34" y="82" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="9" font-weight="800" fill="#345d62">today</text>` : ""}${day.special === "birthday" ? `<g transform="translate(34 42)"><path d="M-25 10h50v20h-50Z" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M-25 10c0-13 50-13 50 0" fill="#ff9fb8" stroke="#173d42" stroke-width="4"/><path d="M0-2v-14" stroke="#173d42" stroke-width="4" stroke-linecap="round"/><path d="M0-18c-7 5-5 11 0 13 5-2 7-8 0-13Z" fill="#ffd166" stroke="#173d42" stroke-width="2.5"/><path d="M-16 15h32" stroke="#e85c54" stroke-width="4" stroke-linecap="round"/></g><text x="34" y="89" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="9" font-weight="800" fill="#a23e31">birthday</text>` : ""}${day.special === "football" ? `${football(34, 40, 0.82, -8)}<text x="34" y="86" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="9" font-weight="800" fill="#176d5a">football</text>` : ""}</g>`).join("");
    return `${defs(p, u)}<rect width="640" height="400" rx="30" fill="#f7ead2"/>
      <path d="M0 302h640v98H0Z" fill="#d6a56c"/><path d="M0 344h640M100 302v98M200 302v98M300 302v98M400 302v98M500 302v98" stroke="#b37a4c" stroke-width="4"/>
      <g transform="translate(20 34)"><rect width="596" height="206" rx="24" fill="#fffdf7" stroke="#173d42" stroke-width="7"/><path d="M0 30h596" stroke="#173d42" stroke-width="5"/><circle cx="22" cy="15" r="6" fill="#ff8062"/><circle cx="42" cy="15" r="6" fill="#ffd166"/><circle cx="62" cy="15" r="6" fill="#50c7a8"/><text x="298" y="20" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="12" font-weight="800" fill="#173d42">MY HAPPY WEEK</text>${cells}</g>
      <g transform="translate(44 276)"><ellipse cy="82" rx="188" ry="18" fill="#173d42" opacity=".14"/><path d="M-174 18 0-22l176 40-16 74H-160Z" fill="#e8b071" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/><path d="M-166 34h334" stroke="#fff3d8" stroke-width="5" opacity=".7"/>
        <g transform="translate(-112 42) rotate(-7)"><rect x="-34" y="-38" width="68" height="72" rx="8" fill="#fffdf7" stroke="#173d42" stroke-width="5"/><path d="M0-16c-11-16-34-6-28 13 5 15 19 22 28 28 9-6 23-13 28-28 6-19-17-29-28-13Z" fill="#ff8062" stroke="#173d42" stroke-width="4"/><text y="28" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="10" font-weight="800" fill="#173d42">Grandma</text></g>
        <g transform="translate(-32 46)"><path d="M-38-8 0-28l38 20v44H-38Z" fill="#6bbce8" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><path d="M-38-8 0-28l38 20" fill="#9ad8ee" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/><g transform="translate(-13 14) rotate(-8)"><rect x="-15" y="-13" width="30" height="26" rx="3" fill="#fffdf7" stroke="#173d42" stroke-width="3.5"/><circle cx="1" cy="-2" r="5" fill="#ffd166"/><path d="M-8 8c6-5 12-5 18 0" fill="none" stroke="#6fc28a" stroke-width="3"/></g><g transform="translate(18 18) rotate(8)"><rect x="-14" y="-13" width="28" height="26" rx="3" fill="#fffdf7" stroke="#173d42" stroke-width="3.5"/><circle cx="-2" cy="-2" r="5" fill="#ff9fb8"/><path d="M-9 8c7-5 14-5 20 0" fill="none" stroke="#6fc28a" stroke-width="3"/></g></g>
        <g transform="translate(58 54)"><rect x="-40" y="-22" width="80" height="48" rx="8" fill="#ff9fb8" stroke="#173d42" stroke-width="5"/><path d="M-24-22v48M-2-22v48M20-22v48" stroke="#fff8ea" stroke-width="4"/><rect x="-46" y="-30" width="92" height="14" rx="6" fill="#ffd166" stroke="#173d42" stroke-width="4"/></g>
        <g transform="translate(126 68)"><path d="M-20-18 20-10M-18 18 20 10" stroke="#173d42" stroke-width="5" stroke-linecap="round"/><circle cx="-25" cy="-18" r="10" fill="none" stroke="#173d42" stroke-width="5"/><circle cx="-23" cy="18" r="10" fill="none" stroke="#173d42" stroke-width="5"/></g>
      </g>
      ${child(280, 226, 0.66, "#f0789a", "#334c5e", "hold")}<g transform="translate(246 316) rotate(-5)"><rect x="-30" y="-23" width="60" height="46" rx="6" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M0-7c-8-12-25-5-21 9 4 11 14 16 21 21 7-5 17-10 21-21 4-14-13-21-21-9Z" fill="#ff8062"/></g>
      ${child(486, 230, 0.78, "#4fa78e", "#6b4b3e", "wave")}<path d="M497 192c13 2 20 12 18 27" fill="none" stroke="#6b4b3e" stroke-width="8" stroke-linecap="round"/><g transform="translate(452 300) rotate(-8)"><g transform="rotate(-12)"><rect x="-18" y="-24" width="30" height="42" rx="5" fill="#ff9fb8" stroke="#173d42" stroke-width="4"/></g><g><rect x="-11" y="-20" width="30" height="42" rx="5" fill="#ffd166" stroke="#173d42" stroke-width="4"/></g><g transform="rotate(12)"><rect x="-4" y="-17" width="30" height="42" rx="5" fill="#8fdcc5" stroke="#173d42" stroke-width="4"/></g></g>
      ${star(592, 76, 0.44, "#ff8062")}${star(82, 256, 0.4, "#50c7a8")}`;
  }

  const RASTER_SCENES = {
    u1: "assets/illustrations/u1.webp",
    u2: "assets/illustrations/u2.webp",
    u3: "assets/illustrations/u3.webp",
    u4: "assets/illustrations/u4.webp",
    u5: "assets/illustrations/u5.webp",
    u6: "assets/illustrations/u6.webp",
    u7: "assets/illustrations/u7.webp",
    u8: "assets/illustrations/u8.webp",
    u9: "assets/illustrations/u9.webp",
    u10: "assets/illustrations/u10.webp",
    u11: "assets/illustrations/u11.webp",
    u12: "assets/illustrations/u12.webp"
  };

  function weekPlannerOverlay(prefix) {
    const days = [
      { label: "Mon", fill: "#e4f3ff", special: "today" },
      { label: "Tue", fill: "#fff7e3" },
      { label: "Wed", fill: "#f2f8e7" },
      { label: "Thu", fill: "#ffe3da", special: "birthday" },
      { label: "Fri", fill: "#dff5ee", special: "football" },
      { label: "Sat", fill: "#f2edff" },
      { label: "Sun", fill: "#fff0d4" }
    ];
    const startX = 108;
    const step = 63.4;
    const cards = days
      .map((day, index) => {
        const x = startX + index * step;
        const accent = day.special === "birthday" ? "#a23e31" : day.special === "football" ? "#176d5a" : "#345d62";
        let icon = "";
        if (day.special === "today") {
          icon = `<circle cx="${x + 29}" cy="96" r="13" fill="#6bbce8" stroke="#2f7e9f" stroke-width="2.5"/><path d="m${x + 22} 96 5 5 9-11" fill="none" stroke="#fffdf7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="${x + 29}" y="132" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="9" font-weight="800" fill="#345d62">today</text>`;
        } else if (day.special === "birthday") {
          icon = `<g transform="translate(${x + 29} 94)"><path d="M-19 8h38v16h-38Z" fill="#fffdf7" stroke="#8e4b43" stroke-width="2.5"/><path d="M-19 8c0-10 38-10 38 0" fill="#ff9fb8" stroke="#8e4b43" stroke-width="2.5"/><path d="M0-2v-11" stroke="#8e4b43" stroke-width="2.5" stroke-linecap="round"/><path d="M0-14c-5 4-4 8 0 10 4-2 5-6 0-10Z" fill="#ffd166" stroke="#8e4b43" stroke-width="1.8"/></g><text x="${x + 29}" y="139" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#a23e31">birthday</text>`;
        } else if (day.special === "football") {
          icon = `<g transform="translate(${x + 29} 95)"><circle r="14" fill="#fffdf7" stroke="#285d50" stroke-width="2.5"/><path d="M0-7 6-3 4 5-4 5-6-3Z" fill="#285d50"/><g fill="#285d50"><circle cx="-11" cy="-3" r="2.6"/><circle cx="11" cy="-3" r="2.6"/><circle cx="0" cy="11" r="2.6"/></g></g><text x="${x + 29}" y="139" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="8.5" font-weight="800" fill="#176d5a">football</text>`;
        } else {
          icon = `<circle cx="${x + 29}" cy="116" r="5" fill="${accent}" opacity=".18"/>`;
        }
        return `<g><text x="${x + 29}" y="63" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="9.5" font-weight="800" fill="${accent}">${day.label}</text><rect x="${x}" y="69" width="58" height="103" rx="12" fill="${day.fill}" stroke="${day.special ? accent : "#c8bda9"}" stroke-width="${day.special ? 2.5 : 1.5}"/>${icon}</g>`;
      })
      .join("");
    return `<g filter="url(#${prefix}-plan-shadow)"><defs><filter id="${prefix}-plan-shadow" x="-15%" y="-20%" width="130%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#3a2d22" flood-opacity=".24"/></filter></defs><rect x="94" y="20" width="464" height="164" rx="17" fill="#fffaf0" stroke="#d4c3a8" stroke-width="2.5"/><path d="M94 49h464" stroke="#e5d6bd" stroke-width="2"/><text x="326" y="40" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="12" font-weight="900" letter-spacing=".4" fill="#3c544f">MY HAPPY WEEK</text>${cards}</g>`;
  }

  function rasterLayer(unit, prefix) {
    const source = RASTER_SCENES[unit.id];
    if (!source) return "";
    const seasonLabel =
      unit.id === "u4"
        ? `<g transform="translate(118 48)"><rect x="-44" y="-12" width="88" height="24" rx="12" fill="#fff8ea" fill-opacity=".97" stroke="#b99a73" stroke-width="1.5"/><text y="4" text-anchor="middle" font-family="Avenir Next, Arial, sans-serif" font-size="10.5" font-weight="800" fill="#76563a">spring</text></g>`
        : "";
    return `<image href="${source}" x="0" y="0" width="640" height="400" preserveAspectRatio="xMidYMid slice"/>${seasonLabel}${unit.id === "u12" ? weekPlannerOverlay(prefix) : ""}`;
  }

  function unitSceneContent(unit, prefix) {
    const renderers = { u1: sceneOne, u2: sceneTwo, u3: sceneThree, u4: sceneFour, u5: sceneFive, u6: sceneSix, u7: sceneSeven, u8: sceneEight, u9: sceneNine, u10: sceneTen, u11: sceneEleven, u12: sceneTwelve };
    const vectorFallback = (renderers[unit.id] || sceneOne)(unit, prefix);
    const raster = rasterLayer(unit, prefix);
    return raster ? vectorFallback + raster : vectorFallback;
  }

  function unitScene(unit, options = {}) {
    const prefix = `us-${unit.id}-${++serial}`;
    const fit = options.fit === "meet" ? "xMidYMid meet" : "xMidYMax slice";
    return `<svg class="unit-scene-svg ${options.className || ""}" viewBox="0 0 640 400" preserveAspectRatio="${fit}" role="img" aria-label="${options.label || unit.station + "：" + unit.titleZh + "场景插图"}">${unitSceneContent(unit, prefix)}</svg>`;
  }

  function postcardArt(unit) {
    const prefix = `pc-${unit.id}-${++serial}`;
    return `<svg class="postcard-doodle" viewBox="0 0 560 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="scale(.875)">${unitSceneContent(unit, prefix)}</g><rect width="560" height="330" rx="28" fill="none" stroke="${unit.accent}" stroke-opacity=".4" stroke-width="4"/><g transform="translate(502 54)"><circle r="35" fill="#fffaf0" fill-opacity=".92" stroke="#173d42" stroke-width="4"/><text y="12" text-anchor="middle" font-size="38">${unit.stampReward.emoji}</text></g></svg>`;
  }

  window.SoundPostScenes = { unitScene, unitSceneContent, postcardArt };
})();
