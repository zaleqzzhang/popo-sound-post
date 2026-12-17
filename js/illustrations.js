(function () {
  let popoSerial = 0;

  const iconPaths = {
    volume:
      '<path d="M4 9.5v5h3.2l4.3 3.4V6.1L7.2 9.5H4Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.7 7.7 0 0 1 0 11"/>',
    slow:
      '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/><path d="M5.7 5.7 3.5 7.2"/>',
    lightbulb:
      '<path d="M9 18h6"/><path d="M9.7 21h4.6"/><path d="M8.3 14.5a6.5 6.5 0 1 1 7.4 0c-.8.7-1.2 1.5-1.2 2.5h-5c0-1-.4-1.8-1.2-2.5Z"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m14 6 6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m10 6-6 6 6 6"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    mail:
      '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="m4.5 8 7.5 6 7.5-6"/>',
    parent:
      '<circle cx="9" cy="8" r="3"/><path d="M3.5 20c.4-4 2.2-6 5.5-6 2 0 3.5.6 4.4 1.8"/><path d="M16 11v7"/><path d="M12.5 14.5h7"/>',
    settings:
      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
    check: '<path d="m4 12.5 5 5L20 6.5"/>',
    close: '<path d="m6 6 12 12"/><path d="M18 6 6 18"/>',
    lock:
      '<rect x="5" y="10" width="14" height="10" rx="3"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/><circle cx="12" cy="15" r="1"/>',
    print:
      '<path d="M7 8V3.5h10V8"/><rect x="4" y="8" width="16" height="10" rx="2"/><path d="M7 14h10v6.5H7z"/>',
    download:
      '<path d="M12 3.5v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4 20h16"/>',
    reset:
      '<path d="M4.5 8.5A8.5 8.5 0 1 1 4 15"/><path d="M4.5 4v4.5H9"/>',
    star:
      '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
    clock:
      '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    mic:
      '<rect x="8.5" y="3" width="7" height="11" rx="3.5"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/><path d="M8.5 21h7"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    pause: '<path d="M8 5v14"/><path d="M16 5v14"/>',
    record: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    spark:
      '<path d="M12 2.8c.5 5.6 2.6 7.8 8.2 8.2-5.6.5-7.7 2.7-8.2 8.2-.5-5.5-2.6-7.7-8.2-8.2 5.6-.4 7.7-2.6 8.2-8.2Z"/><path d="M19 2.5c.2 2 .8 2.7 2.8 3-2 .2-2.6.9-2.8 2.9-.2-2-.8-2.7-2.8-2.9 2-.3 2.6-1 2.8-3Z"/>',
    flower:
      '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8C9.6 8.8 9.5 5.3 12 4c2.5 1.3 2.4 4.8 0 5.8Z"/><path d="M14.2 12c1-2.4 4.5-2.5 5.8 0-1.3 2.5-4.8 2.4-5.8 0Z"/><path d="M12 14.2c2.4 1 2.5 4.5 0 5.8-2.5-1.3-2.4-4.8 0-5.8Z"/><path d="M9.8 12c-1 2.4-4.5 2.5-5.8 0 1.3-2.5 4.8-2.4 5.8 0Z"/>',
    book:
      '<path d="M4 5.5c3-1 5.4-.6 8 1.1 2.6-1.7 5-2.1 8-1.1v13c-3-1-5.4-.6-8 1.1-2.6-1.7-5-2.1-8-1.1v-13Z"/><path d="M12 6.6v13"/>',
    home:
      '<path d="m3.5 11 8.5-7 8.5 7"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
    send:
      '<path d="m3 11 18-8-7 18-3.2-7.3L3 11Z"/><path d="m10.8 13.7 4.8-5"/>',
    ear:
      '<path d="M7 9.2a5.2 5.2 0 1 1 10.1 1.8c-.6 2.1-2.5 2.9-3.1 4.8-.7 2.2-1.7 3.5-3.7 3.2-1.6-.2-2.5-1.4-2.7-2.8"/><path d="M10.2 9.3c.1-1.2.9-2 1.9-2s1.8.7 1.8 1.7c0 1.6-2 1.8-2 3.7"/>',
    stamp:
      '<path d="M6 14.5h12l1 5.5H5l1-5.5Z"/><path d="M9 14.5V8a3 3 0 0 1 6 0v6.5"/><path d="M8 7h8"/>',
    train:
      '<rect x="5" y="4" width="14" height="13" rx="4"/><path d="M8 17v3"/><path d="M16 17v3"/><path d="M7 9h10"/><path d="M9 13h.01"/><path d="M15 13h.01"/><path d="M5 20h5"/><path d="M14 20h5"/>',
    shuffle:
      '<path d="M4 7h3c5 0 5 10 10 10h3"/><path d="m17 14 3 3-3 3"/><path d="M4 17h3c1.7 0 2.9-1.1 4-2.7"/><path d="M14 8.6c.9-.9 1.8-1.6 3-1.6h3"/><path d="m17 4 3 3-3 3"/>',
    users:
      '<circle cx="9" cy="8" r="3"/><path d="M3.5 20c.4-4 2.2-6 5.5-6s5.1 2 5.5 6"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14c2.8-.1 4.2 1.6 4.5 4.7"/>',
    trophy:
      '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4v2a3 3 0 0 0 3 3"/><path d="M16 6h4v2a3 3 0 0 1-3 3"/><path d="M12 13v4"/><path d="M8 20h8"/><path d="M9.5 17h5v3h-5z"/>'
  };

  function icon(name, size = 22) {
    return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.star}</svg>`;
  }

  function logoMark() {
    return `
      <svg class="brand-mark" viewBox="0 0 64 64" role="img" aria-label="声芽岛标志">
        <defs>
          <linearGradient id="logo-leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#4fd0a8"/>
            <stop offset="1" stop-color="#1c9e83"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill="#173d42"/>
        <path d="M30 45V27" stroke="#fff8ea" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M30 31c-10 0-15-5-16-14 10-1 17 3 19 12" fill="url(#logo-leaf)"/>
        <path d="M32 35c8 0 13-4 15-12-8-1-14 2-17 9" fill="#ffd166"/>
        <path d="M12 45c6-5 11-6 17-2 5-4 12-4 21 2-9 7-29 8-38 0Z" fill="#ff8062"/>
        <path d="M20 45c3-2 6-2 9 0 4-2 8-2 14 0" fill="none" stroke="#fff8ea" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
  }

  function popo(options = {}) {
    const id = `popo-${++popoSerial}`;
    const mood = options.mood || "happy";
    const className = options.className || "";
    const label = options.label || "啵啵，戴邮差帽的薄荷色回声团子";
    const eyes =
      mood === "cheer"
        ? `<path d="M86 104c5-8 14-8 19 0" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>
           <path d="M132 104c5-8 14-8 19 0" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>`
        : mood === "thinking"
          ? `<ellipse cx="96" cy="103" rx="6.5" ry="8" fill="#173d42"/><circle cx="98" cy="100" r="2" fill="#fff"/>
             <path d="M132 104c5-7 13-7 18 0" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>`
          : mood === "oops"
            ? `<circle cx="96" cy="103" r="7" fill="#173d42"/><circle cx="99" cy="100" r="2.2" fill="#fff"/>
               <path d="M131 100l10 7M141 100l-10 7" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>`
            : `<ellipse cx="96" cy="103" rx="7" ry="9" fill="#173d42"/><ellipse cx="141" cy="103" rx="7" ry="9" fill="#173d42"/>
               <circle cx="98.5" cy="99.5" r="2.4" fill="#fff"/><circle cx="143.5" cy="99.5" r="2.4" fill="#fff"/>`;
    const mouth =
      mood === "thinking"
        ? `<ellipse cx="119" cy="127" rx="5" ry="6" fill="#173d42"/>`
        : mood === "oops"
          ? `<path d="M109 130c6-4 13-4 19 0" fill="none" stroke="#173d42" stroke-width="4.5" stroke-linecap="round"/>`
          : `<path d="M105 123c7 12 22 12 29 0" fill="#173d42"/><path d="M112 132c5 4 11 4 16 0" fill="#ff8e88"/>`;
    const armLeft =
      mood === "cheer"
        ? `<path d="M59 132c-20-8-24-28-18-39" fill="none" stroke="#3fb89e" stroke-width="18" stroke-linecap="round"/><circle cx="40" cy="89" r="10" fill="#8de1cb"/>`
        : `<path d="M61 133c-17 4-25 14-27 27" fill="none" stroke="#3fb89e" stroke-width="18" stroke-linecap="round"/><circle cx="33" cy="162" r="10" fill="#8de1cb"/>`;
    const armRight =
      mood === "cheer"
        ? `<path d="M176 130c18-9 21-27 15-38" fill="none" stroke="#3fb89e" stroke-width="18" stroke-linecap="round"/><circle cx="190" cy="88" r="10" fill="#8de1cb"/>`
        : `<path d="M176 133c17 2 26 13 28 25" fill="none" stroke="#3fb89e" stroke-width="18" stroke-linecap="round"/><circle cx="205" cy="160" r="10" fill="#8de1cb"/>`;
    return `
      <svg class="popo-art ${className}" viewBox="0 0 236 224" role="img" aria-label="${label}">
        <defs>
          <linearGradient id="${id}-body" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#a9eedb"/>
            <stop offset="0.56" stop-color="#66d0b6"/>
            <stop offset="1" stop-color="#35ad93"/>
          </linearGradient>
          <linearGradient id="${id}-ear" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#8fe3ce"/>
            <stop offset="1" stop-color="#37b39a"/>
          </linearGradient>
          <filter id="${id}-shadow" x="-30%" y="-30%" width="160%" height="180%">
            <feDropShadow dx="0" dy="9" stdDeviation="8" flood-color="#173d42" flood-opacity=".16"/>
          </filter>
        </defs>
        <ellipse cx="119" cy="207" rx="72" ry="12" fill="#173d42" opacity=".12"/>
        <g filter="url(#${id}-shadow)">
          <path d="M58 70C24 47 16 13 35 4c22-10 47 13 54 48" fill="url(#${id}-ear)" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/>
          <path d="M51 58C34 43 29 24 39 18c11-6 25 9 33 29" fill="#d8f9ef" opacity=".55"/>
          <path d="M178 68c34-23 43-57 24-66-22-10-48 13-55 48" fill="url(#${id}-ear)" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/>
          <path d="M185 57c18-15 23-34 13-40-11-6-25 9-33 29" fill="#d8f9ef" opacity=".55"/>
          ${armLeft}
          ${armRight}
          <path d="M80 190c-2 14-14 21-24 15-7-4-6-14 0-22" fill="#44bda2" stroke="#173d42" stroke-width="7" stroke-linecap="round"/>
          <path d="M159 190c2 14 14 21 24 15 7-4 6-14 0-22" fill="#44bda2" stroke="#173d42" stroke-width="7" stroke-linecap="round"/>
          <path d="M59 102c0-41 24-66 60-66 39 0 61 27 61 67 0 49-20 82-62 82-39 0-59-34-59-83Z" fill="url(#${id}-body)" stroke="#173d42" stroke-width="7"/>
          <ellipse cx="120" cy="120" rx="52" ry="47" fill="#fff7e8"/>
          <ellipse cx="78" cy="126" rx="11" ry="7" fill="#ff9c9a" opacity=".68"/>
          <ellipse cx="159" cy="126" rx="11" ry="7" fill="#ff9c9a" opacity=".68"/>
          ${eyes}
          ${mouth}
          <path d="M63 62c14-30 43-44 79-38 15 3 27 9 36 20-14-1-27 2-41 12-22 15-43 19-74 6Z" fill="#ff8062" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/>
          <path d="M89 38c13-12 34-18 53-12 8 3 15 8 20 15-16-4-30-1-44 8-10 6-18 8-29 9-5-7-5-13 0-20Z" fill="#ffc266"/>
          <path d="M68 69c24 8 49 5 74-10 9-5 17-9 27-10" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>
          <rect x="117" y="42" width="24" height="17" rx="4" fill="#fff8ea" stroke="#173d42" stroke-width="4" transform="rotate(8 129 50)"/>
          <path d="m120 46 9 6 10-7" fill="none" stroke="#ff8062" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M72 151c-4 19 0 33 12 44" fill="none" stroke="#d78542" stroke-width="10" stroke-linecap="round"/>
          <path d="M65 154c18 5 29 19 28 42-18 3-33-6-36-24-1-8 2-14 8-18Z" fill="#f6b85d" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/>
          <path d="M67 163c10 4 17 12 18 23" fill="none" stroke="#fff8ea" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 7"/>
        </g>
      </svg>`;
  }

  function heroScene() {
    return `
      <svg class="hero-scene-svg" viewBox="0 0 900 760" role="img" aria-label="晨光中的声芽岛：树屋邮局、钟楼、风车、运动草场和彩虹桥，小邮差与啵啵一起送信">
        <defs>
          <linearGradient id="hero-sky" x1="0" y1="0" x2="0.75" y2="1">
            <stop offset="0" stop-color="#fff3c8"/>
            <stop offset=".48" stop-color="#dff5ef"/>
            <stop offset="1" stop-color="#a7dfe5"/>
          </linearGradient>
          <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#7bd4dc"/>
            <stop offset="1" stop-color="#3daebf"/>
          </linearGradient>
          <linearGradient id="hero-island" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0" stop-color="#9edb7e"/>
            <stop offset=".55" stop-color="#58b77e"/>
            <stop offset="1" stop-color="#29836d"/>
          </linearGradient>
          <linearGradient id="hero-house" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fff7de"/>
            <stop offset="1" stop-color="#ffdca8"/>
          </linearGradient>
          <linearGradient id="hero-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ff9874"/>
            <stop offset="1" stop-color="#e45f4e"/>
          </linearGradient>
          <linearGradient id="hero-sun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffe27a"/>
            <stop offset="1" stop-color="#ffb64e"/>
          </linearGradient>
          <filter id="hero-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="11" flood-color="#173d42" flood-opacity=".16"/>
          </filter>
          <filter id="hero-blur">
            <feGaussianBlur stdDeviation="16"/>
          </filter>
        </defs>
        <rect width="900" height="760" rx="44" fill="url(#hero-sky)"/>
        <circle cx="700" cy="140" r="116" fill="#fff6bf" opacity=".55" filter="url(#hero-blur)"/>
        <circle cx="706" cy="138" r="66" fill="url(#hero-sun)"/>
        <g opacity=".9" fill="none" stroke="#ffc85a" stroke-width="7" stroke-linecap="round">
          <path d="M706 38v-18"/><path d="M780 67l15-13"/><path d="M632 66l-15-13"/><path d="M800 138h20"/><path d="M592 138h-20"/>
        </g>
        <g class="hero-cloud hero-cloud-a" fill="#fffdf4">
          <ellipse cx="164" cy="118" rx="68" ry="24"/><circle cx="136" cy="105" r="31"/><circle cx="184" cy="91" r="38"/><circle cx="219" cy="111" r="27"/>
        </g>
        <g class="hero-cloud hero-cloud-b" fill="#fffdf4" opacity=".88">
          <ellipse cx="516" cy="96" rx="63" ry="21"/><circle cx="493" cy="84" r="27"/><circle cx="535" cy="72" r="34"/><circle cx="565" cy="92" r="24"/>
        </g>
        <g class="hero-cloud hero-cloud-c" fill="#fffdf4" opacity=".74">
          <ellipse cx="82" cy="267" rx="60" ry="18"/><circle cx="61" cy="254" r="24"/><circle cx="98" cy="244" r="29"/>
        </g>

        <g class="hero-birds" fill="none" stroke="#173d42" stroke-width="4" stroke-linecap="round" opacity=".55">
          <path d="M344 154c10-10 19-10 28 0 9-10 19-10 28 0"/>
          <path d="M413 118c7-7 14-7 21 0 7-7 14-7 21 0"/>
        </g>

        <path d="M0 566c154-58 273-24 416 12 163 41 304-14 484 33v149H0V566Z" fill="url(#hero-water)"/>
        <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45">
          <path d="M65 645c31-14 62-14 93 0"/><path d="M173 681c41-16 82-16 123 0"/><path d="M682 633c35-13 70-13 105 0"/><path d="M763 686c28-10 56-10 84 0"/>
        </g>

        <g class="hero-island" filter="url(#hero-soft)">
          <path d="M107 450c31-91 116-139 222-149 45-4 94-8 147-1 111 15 205 67 239 151 20 49 0 92-68 112-88 28-199 31-315 22-131-10-247-47-225-135Z" fill="url(#hero-island)"/>
          <path d="M127 475c63 43 159 66 275 70 116 4 218-15 288-61-10 36-38 62-84 79-86 32-203 36-318 24-107-12-168-50-161-112Z" fill="#2d876c" opacity=".72"/>
          <path d="M144 444c73-63 151-91 251-95 88-4 181 19 253 72-58-26-142-42-246-39-99 3-184 22-258 62Z" fill="#b7e78d" opacity=".76"/>
        </g>

        <g class="hero-windmill" transform="translate(153 320)">
          <path d="M0 52 17 132h-34Z" fill="#fff5da" stroke="#173d42" stroke-width="5"/>
          <circle cx="0" cy="43" r="12" fill="#ffcc69" stroke="#173d42" stroke-width="5"/>
          <g class="windmill-blades" style="transform-origin:0 43px">
            <path d="M0 43 43-3c15 11 17 25 5 39L0 43Z" fill="#ff9874" stroke="#173d42" stroke-width="4"/>
            <path d="M0 43 47 79c-10 15-24 18-39 7L0 43Z" fill="#ffd166" stroke="#173d42" stroke-width="4"/>
            <path d="M0 43-43 89c-15-10-18-24-7-39L0 43Z" fill="#78c8e4" stroke="#173d42" stroke-width="4"/>
            <path d="M0 43-38-4c11-14 25-17 39-5L0 43Z" fill="#8b70d8" stroke="#173d42" stroke-width="4"/>
          </g>
          <circle cx="0" cy="43" r="8" fill="#fff8ea" stroke="#173d42" stroke-width="4"/>
        </g>

        <g class="hero-clocktower" transform="translate(688 246)">
          <path d="M14 154V42h67v112" fill="#f8e9c7" stroke="#173d42" stroke-width="6"/>
          <path d="m5 46 42-44 43 44Z" fill="#7862c7" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="48" cy="84" r="27" fill="#fff8ea" stroke="#173d42" stroke-width="6"/>
          <path d="M48 68v17l12 7" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>
          <path d="M35 122h26" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>
          <path d="M48 9V-13" stroke="#173d42" stroke-width="5" stroke-linecap="round"/><path d="m48-13 20 7-20 8Z" fill="#ff8062" stroke="#173d42" stroke-width="4"/>
        </g>

        <g class="hero-postoffice" transform="translate(360 274)">
          <path d="M-12 184C-24 99-7 35 54-3c58-36 135-20 174 30 37 48 39 108 14 171-73 24-175 21-254-14Z" fill="#2f8e74" stroke="#173d42" stroke-width="7"/>
          <path d="M16 83c33-47 86-66 144-59 45 5 78 30 92 66-60-33-147-34-236-7Z" fill="#61bd7c"/>
          <g fill="#8ed07d">
            <circle cx="5" cy="79" r="37"/><circle cx="48" cy="42" r="43"/><circle cx="101" cy="20" r="47"/><circle cx="158" cy="25" r="45"/><circle cx="209" cy="57" r="40"/><circle cx="244" cy="96" r="34"/>
          </g>
          <g fill="#b9e892" opacity=".78">
            <circle cx="26" cy="51" r="18"/><circle cx="78" cy="25" r="21"/><circle cx="138" cy="5" r="20"/><circle cx="188" cy="36" r="19"/><circle cx="230" cy="76" r="15"/>
          </g>
          <path d="M62 113 132 72l75 41v89H62Z" fill="url(#hero-house)" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/>
          <path d="m45 116 87-54 90 54-17 19-73-40-70 40Z" fill="url(#hero-roof)" stroke="#173d42" stroke-width="7" stroke-linejoin="round"/>
          <rect x="119" y="136" width="53" height="66" rx="21" fill="#5b9bd1" stroke="#173d42" stroke-width="6"/>
          <path d="M145 138v64" stroke="#173d42" stroke-width="4"/>
          <circle cx="156" cy="172" r="3.5" fill="#ffd166"/>
          <rect x="79" y="131" width="35" height="35" rx="8" fill="#fff7d6" stroke="#173d42" stroke-width="6"/>
          <path d="M97 132v33M80 148h33" stroke="#173d42" stroke-width="4"/>
          <rect x="182" y="132" width="35" height="35" rx="8" fill="#fff7d6" stroke="#173d42" stroke-width="6"/>
          <path d="M200 133v33M183 149h33" stroke="#173d42" stroke-width="4"/>
          <rect x="95" y="82" width="92" height="31" rx="11" fill="#173d42"/>
          <text x="141" y="103" text-anchor="middle" font-size="15" font-family="Arial Rounded MT Bold, sans-serif" font-weight="700" fill="#fff8ea" letter-spacing="1.5">POST</text>
          <path d="M111 72c18-14 38-14 56 0" fill="none" stroke="#173d42" stroke-width="6" stroke-linecap="round"/>
          <path d="M201 173h34v29l-17-9-17 9Z" fill="#ff8062" stroke="#173d42" stroke-width="5" stroke-linejoin="round"/>
          <path d="m208 182 10 7 11-8" fill="none" stroke="#fff8ea" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <g class="hero-rainbow" fill="none" stroke-linecap="round" opacity=".9">
          <path d="M540 345c44-78 131-86 182-10" stroke="#ff8062" stroke-width="11"/>
          <path d="M553 345c37-62 108-68 151-6" stroke="#ffd166" stroke-width="11"/>
          <path d="M567 345c29-46 85-50 120-2" stroke="#5fb4e8" stroke-width="11"/>
        </g>

        <g class="hero-path">
          <path d="M393 523c-52 39-68 78-128 101-54 21-104 42-154 82" fill="none" stroke="#fff3d1" stroke-width="48" stroke-linecap="round"/>
          <path d="M393 523c-52 39-68 78-128 101-54 21-104 42-154 82" fill="none" stroke="#e8b77d" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 18"/>
        </g>

        <g class="hero-sports" transform="translate(276 480)">
          <ellipse cx="0" cy="8" rx="67" ry="24" fill="#e8c27e" opacity=".8"/>
          <path d="M-48 2v-42M48 2v-42" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>
          <path d="M-48-38h96" stroke="#173d42" stroke-width="5"/>
          <path d="M-45-8 0-38l45 30" fill="none" stroke="#fff8ea" stroke-width="4" opacity=".8"/>
          <circle cx="0" cy="-9" r="17" fill="#ff9b55" stroke="#173d42" stroke-width="4"/>
          <path d="M-12-9h24M0-25v32M-10-20c8 5 12 11 12 22M10-20c-8 5-12 11-12 22" fill="none" stroke="#173d42" stroke-width="2.5"/>
        </g>

        <g class="hero-garden" transform="translate(618 500)">
          <g fill="#ff8062"><circle cx="-65" cy="0" r="9"/><circle cx="-48" cy="16" r="7"/><circle cx="62" cy="-8" r="8"/><circle cx="82" cy="9" r="6"/></g>
          <g stroke="#2c866a" stroke-width="4" stroke-linecap="round"><path d="M-65 0v22"/><path d="M-48 16v15"/><path d="M62-8v23"/><path d="M82 9v16"/></g>
          <g fill="#ffd166"><circle cx="-21" cy="18" r="7"/><circle cx="25" cy="12" r="8"/></g>
          <g stroke="#2c866a" stroke-width="4" stroke-linecap="round"><path d="M-21 18v16"/><path d="M25 12v21"/></g>
        </g>

        <g class="hero-child" transform="translate(287 438)">
          <ellipse cx="0" cy="141" rx="57" ry="13" fill="#173d42" opacity=".14"/>
          <path d="M-36 85c-8 23-7 43 4 55 9 8 24 6 34-2 10 8 25 8 34-2 10-13 8-33 0-55Z" fill="#5b8cd2" stroke="#173d42" stroke-width="6"/>
          <path d="M-24 72c-19 9-33 0-35-12 11-2 19-7 24-17M28 74c20 2 34-8 34-23-13 1-23-3-30-12" fill="none" stroke="#173d42" stroke-width="7" stroke-linecap="round"/>
          <path d="M-15 87v42M19 87v42" stroke="#173d42" stroke-width="8" stroke-linecap="round"/>
          <path d="M-24 136h20M10 136h20" stroke="#173d42" stroke-width="10" stroke-linecap="round"/>
          <path d="M-43 48c-2-41 18-68 50-67 31 2 47 30 43 68-3 30-21 48-48 47-28 0-44-18-45-48Z" fill="#ffd2a8" stroke="#173d42" stroke-width="6"/>
          <path d="M-45 51c-12-36 1-73 40-81 30-6 58 11 64 45-17-7-30-15-40-27-15 19-35 28-64 31Z" fill="#334c5e" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/>
          <path d="M-31 14c-20-21-39-18-42 3 16 2 28 9 36 22M47 21c16-18 34-17 41 0-14 6-24 13-31 23" fill="#ff8062" stroke="#173d42" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="-13" cy="52" r="5.5" fill="#173d42"/><circle cx="20" cy="52" r="5.5" fill="#173d42"/>
          <path d="M-3 69c8 8 18 8 26 0" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="-25" cy="68" rx="8" ry="5" fill="#ff9b91" opacity=".65"/><ellipse cx="33" cy="68" rx="8" ry="5" fill="#ff9b91" opacity=".65"/>
          <g transform="translate(55 43) rotate(11)">
            <rect x="-20" y="-14" width="42" height="29" rx="5" fill="#fff8ea" stroke="#173d42" stroke-width="5"/>
            <path d="m-18-11 20 15 18-15" fill="none" stroke="#ff8062" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
          <g transform="translate(-57 98)">
            <rect x="-26" y="-23" width="52" height="47" rx="13" fill="#ffb84f" stroke="#173d42" stroke-width="6"/>
            <path d="M-25-3h50" stroke="#173d42" stroke-width="5"/>
            <circle cx="0" cy="-3" r="7" fill="#fff8ea" stroke="#173d42" stroke-width="4"/>
          </g>
        </g>

        <g class="hero-mailbox" transform="translate(226 519)">
          <path d="M-6 46V4M6 46V4" stroke="#173d42" stroke-width="6" stroke-linecap="round"/>
          <path d="M-30 4c0-30 14-46 31-46 18 0 32 17 32 46Z" fill="#ff8062" stroke="#173d42" stroke-width="6"/>
          <rect x="-20" y="-22" width="39" height="10" rx="5" fill="#173d42"/>
          <path d="M31-18h17v18l-9-5-8 5Z" fill="#ffd166" stroke="#173d42" stroke-width="4"/>
        </g>

        <g class="hero-notes" fill="none" stroke="#173d42" stroke-width="5" stroke-linecap="round">
          <g class="note note-a" transform="translate(293 208) rotate(-12)">
            <path d="M0 27V0l22-6v27"/><circle cx="-7" cy="28" r="7" fill="#ffd166"/><circle cx="15" cy="21" r="7" fill="#ffd166"/>
          </g>
          <g class="note note-b" transform="translate(617 210) rotate(12)">
            <path d="M0 27V0l22-6v27"/><circle cx="-7" cy="28" r="7" fill="#ff8062"/><circle cx="15" cy="21" r="7" fill="#ff8062"/>
          </g>
          <g class="note note-c" transform="translate(795 314) rotate(-9)">
            <path d="M0 27V0l22-6v27"/><circle cx="-7" cy="28" r="7" fill="#8b70d8"/><circle cx="15" cy="21" r="7" fill="#8b70d8"/>
          </g>
        </g>

        <g class="hero-letters" fill="#fff8ea" stroke="#173d42" stroke-width="5" stroke-linejoin="round">
          <g transform="translate(118 361) rotate(-17)"><rect x="-23" y="-15" width="46" height="31" rx="6"/><path d="m-20-12 20 15 20-15" fill="none" stroke="#ff8062" stroke-width="4"/></g>
          <g transform="translate(553 208) rotate(14)"><rect x="-21" y="-14" width="42" height="28" rx="6"/><path d="m-18-11 18 14 18-14" fill="none" stroke="#ff8062" stroke-width="4"/></g>
          <g transform="translate(830 437) rotate(20)"><rect x="-19" y="-12" width="38" height="25" rx="5"/><path d="m-16-9 16 12 16-12" fill="none" stroke="#ff8062" stroke-width="4"/></g>
        </g>
        <g class="hero-sparkles" fill="#ffd166">
          <path d="M268 317c3 14 8 19 22 22-14 3-19 8-22 22-3-14-8-19-22-22 14-3 19-8 22-22Z"/>
          <path d="M598 287c2 10 6 14 16 16-10 2-14 6-16 16-2-10-6-14-16-16 10-2 14-6 16-16Z" fill="#ff8062"/>
          <path d="M749 425c2 9 5 12 14 14-9 2-12 5-14 14-2-9-5-12-14-14 9-2 12-5 14-14Z" fill="#fff8ea"/>
        </g>
      </svg>`;
  }

  function mapBackdrop() {
    return `
      <svg class="map-backdrop-svg" viewBox="0 0 1100 690" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="map-sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#c6edf0"/>
            <stop offset="1" stop-color="#85d0d9"/>
          </linearGradient>
          <linearGradient id="map-land" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0" stop-color="#d8f0b0"/>
            <stop offset="1" stop-color="#8fd395"/>
          </linearGradient>
          <filter id="map-shadow" x="-30%" y="-30%" width="160%" height="180%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#1c5d5f" flood-opacity=".15"/>
          </filter>
        </defs>
        <rect width="1100" height="690" rx="36" fill="url(#map-sea)"/>
        <g fill="#fff" opacity=".42">
          <ellipse cx="124" cy="90" rx="95" ry="18"/><ellipse cx="820" cy="84" rx="120" ry="20"/><ellipse cx="986" cy="366" rx="94" ry="17"/><ellipse cx="280" cy="637" rx="104" ry="18"/>
        </g>
        <path d="M40 200c42-130 179-174 337-156 132 14 236-4 369 23 144 30 274 94 315 214 37 110-48 200-173 229-103 24-163 60-283 75-143 18-256 13-381-22-150-43-250-147-184-363Z" fill="url(#map-land)" filter="url(#map-shadow)"/>
        <path d="M74 388c160 56 310 41 467 5 160-37 340-43 490 30-93 112-217 158-353 175-137 17-264 15-377-19-101-30-177-87-227-191Z" fill="#78c690" opacity=".56"/>
        <g fill="none" stroke="#fff8dc" stroke-width="20" stroke-linecap="round" opacity=".95">
          <path d="M110 90C162 90 212 200 275 200S408 83 462 83S592 193 649 193S780 83 836 83S956 193 1001 193"/>
          <path d="M110 414C164 414 214 538 275 538S406 407 462 407S602 538 660 538S790 407 847 407S952 474 1001 524"/>
        </g>
        <g fill="none" stroke="#d79958" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 16" opacity=".72">
          <path d="M110 90C162 90 212 200 275 200S408 83 462 83S592 193 649 193S780 83 836 83S956 193 1001 193"/>
          <path d="M110 414C164 414 214 538 275 538S406 407 462 407S602 538 660 538S790 407 847 407S952 474 1001 524"/>
        </g>
        <g opacity=".82">
          <g transform="translate(188 133)"><circle r="21" fill="#ffd166" stroke="#173d42" stroke-width="4"/><path d="M-8 1c4 7 12 7 16 0" fill="none" stroke="#173d42" stroke-width="3" stroke-linecap="round"/><circle cx="-6" cy="-4" r="2.5" fill="#173d42"/><circle cx="6" cy="-4" r="2.5" fill="#173d42"/></g>
          <g transform="translate(368 147)"><path d="M-28 4c5-16 20-25 36-17 11-9 28-1 27 17-8 13-53 13-63 0Z" fill="#ff9b55" stroke="#173d42" stroke-width="4"/><circle cx="-10" cy="-4" r="8" fill="#ffd166" stroke="#173d42" stroke-width="3"/></g>
          <g transform="translate(548 133)"><path d="M-27 8c6-17 22-23 36-13 9-11 25-7 28 8 12 0 19 7 20 16H-27Z" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><g stroke="#5fb4e8" stroke-width="3" stroke-linecap="round"><path d="M-15 22v9"/><path d="M2 23v10"/><path d="M18 22v9"/></g></g>
          <g transform="translate(738 143)"><path d="M0 25V4" stroke="#173d42" stroke-width="5" stroke-linecap="round"/><circle cy="-10" r="23" fill="#ef9bb2" stroke="#173d42" stroke-width="4"/><circle cx="-10" cy="-16" r="9" fill="#ffd166"/><circle cx="11" cy="-5" r="8" fill="#9bd887"/></g>
          <g transform="translate(918 143)"><path d="M-27 5 1-17l26 22-9 21H-17Z" fill="#6bbce8" stroke="#173d42" stroke-width="4" stroke-linejoin="round"/><path d="M-10 2h22M1-17v45" stroke="#fff8ea" stroke-width="3"/></g>
          <g transform="translate(190 474)"><rect x="-29" y="-17" width="58" height="34" rx="10" fill="#ff8062" stroke="#173d42" stroke-width="4"/><circle cx="-13" cy="20" r="7" fill="#173d42"/><circle cx="14" cy="20" r="7" fill="#173d42"/><path d="M-12-8h24M0-8v15" stroke="#fff8ea" stroke-width="3"/></g>
          <g transform="translate(370 474)"><circle r="22" fill="#fff8ea" stroke="#173d42" stroke-width="4"/><path d="M0-12v24M-12 0h24" stroke="#e15f65" stroke-width="8" stroke-linecap="round"/></g>
          <g transform="translate(560 471)"><path d="M-28 16V-12h12v28M-6 16V-20h12v36M17 16V-9h12v25" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M-30-3h62M-30 11h62" stroke="#b97a49" stroke-width="4" stroke-linecap="round"/></g>
          <g transform="translate(754 474)"><path d="M-26-4c12-9 25-8 36 2 10-10 23-11 36-2v30c-13-8-26-7-36 2-11-9-24-10-36-2Z" fill="#fffdf7" stroke="#173d42" stroke-width="4"/><path d="M10-2v30" stroke="#173d42" stroke-width="3"/></g>
          <g transform="translate(928 469)"><path d="M-24 10V-8l20-10v18M-4 10V-8l20-10v18" fill="none" stroke="#173d42" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-26" cy="12" r="8" fill="#8b70d8" stroke="#173d42" stroke-width="3"/><circle cx="-6" cy="12" r="8" fill="#8b70d8" stroke="#173d42" stroke-width="3"/></g>
        </g>
        <g fill="#2f9277" opacity=".7">
          <path d="M53 541c8-29 28-42 56-36 5-28 39-38 60-16 24-8 44 8 42 32-36 26-102 34-158 20Z"/>
          <path d="M941 144c7-26 25-38 49-32 6-25 36-34 54-14 21-6 39 8 37 28-31 23-89 31-140 18Z"/>
        </g>
        <g fill="#ffcf72">
          <circle cx="50" cy="231" r="13"/><circle cx="1022" cy="466" r="15"/><circle cx="576" cy="43" r="11"/><circle cx="526" cy="652" r="12"/>
        </g>
        <g fill="#fff8ea" opacity=".86">
          <path d="M183 105c15-11 31-10 44 0 12-10 27-11 42 0-28 15-57 15-86 0Z"/>
          <path d="M860 592c15-11 31-10 44 0 12-10 27-11 42 0-28 15-57 15-86 0Z"/>
        </g>
      </svg>`;
  }

  function postcardArt(unit) {
    return window.SoundPostScenes.postcardArt(unit);
  }

  window.SoundPostIllustrations = {
    icon,
    logoMark,
    popo,
    heroScene,
    mapBackdrop,
    postcardArt,
    unitScene(unit, options) {
      return window.SoundPostScenes.unitScene(unit, options);
    }
  };
})();
