/* Ilustraciones hechas en SVG. Cada función devuelve un pedazo de dibujo. */
const DIBUJO = (() => {
  // Azar con semilla: el dibujo sale igual cada vez que se abre.
  let semilla = 7;
  const azar = (a = 0, b = 1) => {
    semilla = (semilla * 16807) % 2147483647;
    return a + (semilla / 2147483647) * (b - a);
  };
  const elegir = l => l[Math.floor(azar(0, l.length))];
  const n = v => v.toFixed(1);
  const VERDES = ['#1f5134', '#2c6a41', '#3d7f4d', '#56935a', '#6fa36a'];
  // Color de las ramas del árbol grande
  const ROSAS = ['#dd829f', '#e996b0', '#f0a9c0', '#f5bccd', '#f9cfdb'];

  const svg = (vb, contenido, extra = '') => `<svg viewBox="${vb}" ${extra} aria-hidden="true">${contenido}</svg>`;
  const g = (x, y, s, contenido, giro = 0) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${giro}) scale(${s})">${contenido}</g>`;

  // Rama de pino: tallo con agujas
  function rama(x, y, angulo, largo, colores = VERDES, aguja = 15) {
    const a = angulo * Math.PI / 180;
    const trazos = colores.map(() => '');
    for (let d = 0; d < largo; d += 3.2) {
      const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
      const l = aguja * (1 - d / largo * 0.45);
      [-1, 1].forEach(lado => {
        const b = a + lado * azar(0.5, 1.05);
        const c = Math.floor(azar(0, colores.length));
        trazos[c] += `M${n(px)} ${n(py)}l${n(Math.cos(b) * l)} ${n(Math.sin(b) * l)}`;
      });
    }
    return `<path d="M${n(x)} ${n(y)}l${n(Math.cos(a) * largo)} ${n(Math.sin(a) * largo)}" stroke="#6b4a2b" stroke-width="2.5"/>` +
      trazos.map((d, i) => `<path d="${d}" stroke="${colores[i]}" stroke-width="2" stroke-linecap="round" fill="none"/>`).join('');
  }

  const lazo = (x, y, s = 1, giro = 0) => g(x, y, s, `
    <path d="M-4 2 C-12 20 -20 32 -27 40 L-18 39 L-14 48 C-8 32 -2 18 3 5Z" fill="#a30f1f"/>
    <path d="M4 2 C10 20 20 30 29 37 L19 39 L18 48 C8 34 1 18 -3 5Z" fill="#c1182a"/>
    <path d="M0 0 C-14 -24 -44 -22 -40 -2 C-36 16 -14 9 0 0Z" fill="url(#rojo)"/>
    <path d="M0 0 C14 -24 44 -22 40 -2 C36 16 14 9 0 0Z" fill="url(#rojo)"/>
    <path d="M-6 -2 C-18 -12 -30 -10 -32 -3 C-24 -4 -16 -3 -6 -2Z M6 -2 C18 -12 30 -10 32 -3 C24 -4 16 -3 6 -2Z" fill="#7d0915" opacity=".65"/>
    <rect x="-8" y="-8" width="16" height="15" rx="6" fill="#c81d30"/>`, giro);

  const esfera = (x, y, r, tipo = 'rojo') => `<g>
    <rect x="${n(x - r * .25)}" y="${n(y - r * 1.28)}" width="${n(r * .5)}" height="${n(r * .4)}" rx="1" fill="#b98b2e"/>
    <circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${tipo})"/>
    <ellipse cx="${n(x - r * .36)}" cy="${n(y - r * .4)}" rx="${n(r * .24)}" ry="${n(r * .15)}" transform="rotate(-35 ${n(x - r * .36)} ${n(y - r * .4)})" fill="#fff" opacity=".75"/></g>`;

  const hoja = (x, y, s, giro) => g(x, y, s, `
    <path d="M0 0 C6 -12 14 -9 17 -14 C20 -8 27 -12 31 -9 C32 -5 38 -4 46 0 C38 4 32 5 31 9 C27 12 20 8 17 14 C14 9 6 12 0 0Z" fill="#2f6b3f"/>
    <path d="M2 0H40" stroke="#9cc58a" stroke-width="1.5"/>`, giro);

  const bayas = (x, y, s = 1) => g(x, y, s, [[-6, 2], [6, 0], [0, -8]].map(([a, b]) =>
    `<circle cx="${a}" cy="${b}" r="6.5" fill="url(#rojo)"/><circle cx="${a - 2}" cy="${b - 2}" r="1.6" fill="#fff" opacity=".8"/>`).join(''));

  const acebo = (x, y, s = 1, giro = 0) => g(x, y, s, hoja(0, 0, 1, -150) + hoja(0, 0, 1, -30) + hoja(0, 0, .85, 80) + bayas(0, 0), giro);

  const estrella = (x, y, r, color = '#f0b93a') => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r;
      d += `${i ? 'L' : 'M'}${n(x + Math.cos(a) * q)} ${n(y + Math.sin(a) * q)}`;
    }
    return `<path d="${d}Z" fill="${color}" stroke="${color}" stroke-width="${n(r * .14)}" stroke-linejoin="round"/>`;
  };

  const bastonDulce = (x, y, s = 1, giro = 0) => g(x, y, s, `
    <path d="M10 50 V-22 C10 -46 -24 -46 -24 -22" fill="none" stroke="#fff5ee" stroke-width="13" stroke-linecap="round"/>
    <path d="M10 50 V-22 C10 -46 -24 -46 -24 -22" fill="none" stroke="#c8202f" stroke-width="13" stroke-dasharray="8 9"/>`, giro);

  const campana = (x, y, s = 1, giro = 0) => g(x, y, s, `
    <circle cy="30" r="7" fill="#9c6b17"/>
    <path d="M-26 24 C-16 16 -20 -24 0 -26 C20 -24 16 16 26 24 C16 32 -16 32 -26 24Z" fill="url(#oro)"/>
    <path d="M-11 -14 C-15 -2 -13 10 -17 19" stroke="#fff" stroke-width="3.5" fill="none" opacity=".6" stroke-linecap="round"/>`, giro);

  const pina = (x, y, s = 1) => {
    let c = '';
    for (let f = 0; f < 6; f++) {
      const k = 3 - Math.abs(f - 2.2) * .5;
      for (let i = 0; i < k; i++) c += `<ellipse cx="${n((i - (Math.ceil(k) - 1) / 2) * 9)}" cy="${f * 6}" rx="7" ry="5" fill="${elegir(['#7a4a26', '#8f5a2e', '#6a3f20'])}" stroke="#4e2d16"/>`;
    }
    return g(x, y, s, c);
  };

  /* Guirnalda superior */
  function guirnalda() {
    let c = '';
    const alto = x => 14 + Math.pow(Math.sin(x * Math.PI / 250), 2) * 34;
    for (let x = -20; x < 520; x += 9) {
      c += rama(x, alto(x) + azar(-6, 2), azar(15, 65), azar(26, 44));
      c += rama(x, alto(x) + azar(-6, 2), azar(115, 165), azar(26, 44));
    }
    let cable = 'M-10 30';
    for (let x = 0; x <= 520; x += 10) cable += ` L${x} ${n(alto(x) + 8 + Math.sin(x / 17) * 9)}`;
    c += `<path d="${cable}" fill="none" stroke="#c9a14a" stroke-width="1.6"/>`;
    for (let x = 18; x < 500; x += 31) {
      const y = alto(x) + 9 + Math.sin(x / 17) * 9;
      c += `<circle class="luz" style="animation-delay:${n(azar(0, 2))}s" cx="${x}" cy="${n(y)}" r="4" fill="#ffe08a"/>`;
    }
    [[62, 'oro'], [188, 'rojo'], [312, 'oro'], [438, 'rojo']].forEach(([x, t]) => c += esfera(x, alto(x) + 34, 11, t));
    [0, 125, 250, 375, 500].forEach(x => c += lazo(x, alto(x) + 6, .8) + bayas(x + 24, alto(x) + 14, .7));
    return svg('0 -6 500 112', `<g filter="url(#acuarela)">${c}</g>`);
  }

  /* Estrella colgante de la portada */
  function estrellaFecha() {
    const p = [[120, 32], [145, 94], [212, 99], [161, 142], [177, 208], [120, 172], [63, 208], [79, 142], [28, 99], [95, 94]];
    let c = '<circle cx="120" cy="18" r="10" fill="none" stroke="#b5281f" stroke-width="4"/>';
    p.forEach((a, i) => {
      const b = p[(i + 1) % 10];
      c += `<path d="M120 126 L${a} L${b}Z" fill="${i % 2 ? '#eeb23c' : '#f8cf69'}"/>`;
    });
    c += `<path d="M${p.join(' L')}Z" fill="none" stroke="#d99a27" stroke-width="3" stroke-linejoin="round"/>`;
    c += '<circle cx="120" cy="128" r="37" fill="#fdf1cf" opacity=".9"/><text x="120" y="145" text-anchor="middle" class="veinticinco">25</text>';
    return svg('0 0 240 216', `<g filter="url(#acuarela)">${c}</g>`, 'class="estrella-grande"');
  }

  /* Iconos sobre la barra de carga */
  function iconos() {
    const casita = '<path d="M8 34 V58 H52 V34Z" fill="#c9853f"/><path d="M2 36 L30 8 L58 36Z" fill="#a9632a"/><path d="M2 36 L30 8 L58 36" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 58 V46 a6 6 0 0 1 12 0 V58Z" fill="#7a3f17"/><circle cx="30" cy="28" r="5" fill="#ffe7a3" stroke="#fff" stroke-width="2"/><path d="M11 40h9v9h-9z M40 40h9v9h-9z" fill="#ffe7a3" stroke="#fff" stroke-width="2"/>';
    const galleta = '<g stroke="#c27b35" stroke-width="11" stroke-linecap="round"><path d="M30 28V42 M14 34H46 M30 42L19 56 M30 42L41 56"/></g><circle cx="30" cy="18" r="13" fill="#c27b35"/><circle cx="25" cy="16" r="2" fill="#4b260c"/><circle cx="35" cy="16" r="2" fill="#4b260c"/><path d="M24 22q6 5 12 0 M11 31v7 M49 31v7" stroke="#fff" stroke-width="2" fill="none"/>' + lazo(30, 31, .24);
    const arbolito = rama(30, 12, 90, 40, VERDES, 6) + '<path d="M30 8 L50 52 H10Z" fill="#2c6a41"/><path d="M19 34q11 8 22-2 M14 46q16 9 32-1" stroke="#f3d27a" stroke-width="2" fill="none"/>' + esfera(27, 29, 4) + esfera(36, 43, 4, 'oro') + esfera(21, 45, 4) + estrella(30, 9, 9);
    const regalo = '<rect x="8" y="28" width="44" height="30" fill="#e8ab45"/><rect x="5" y="22" width="50" height="10" fill="#f4c262"/><rect x="26" y="22" width="8" height="36" fill="#b3141f"/>' + lazo(30, 20, .4);
    const taza = '<path d="M44 34c14-2 14 18-1 18" fill="none" stroke="#b3141f" stroke-width="5"/><path d="M12 28H46V48Q46 58 36 58H22Q12 58 12 48Z" fill="url(#rojo)"/><path d="M13 29q2-12 11-9q4-11 14-4q10 0 8 13Z" fill="#fff6ea"/><path d="M29 49c-12-8-5-16 0-10c5-6 12 2 0 10z" fill="#fff"/>';
    const piezas = [casita, lazo(30, 30, .68), galleta, arbolito, bastonDulce(36, 34, .62) + lazo(36, 38, .25), regalo, taza];
    return piezas.map(p => `<span>${svg('0 0 60 62', p)}</span>`).join('');
  }

  /* Pueblo nevado */
  function pinoNevado(x, base, h) {
    let c = `<rect x="${x - 3}" y="${base - 10}" width="6" height="12" fill="#6b4a2b"/>`;
    for (let i = 0; i < 6; i++) {
      const y = base - h + i * h * .14, w = h * (.07 + i * .036);
      c += `<path d="M${x} ${n(y)} L${n(x + w)} ${n(y + h * .22)} Q${x} ${n(y + h * .17)} ${n(x - w)} ${n(y + h * .22)}Z" fill="${VERDES[i % 3]}"/>`;
      c += `<path d="M${n(x - w * .8)} ${n(y + h * .2)} Q${n(x - w * .3)} ${n(y + h * .13)} ${x} ${n(y + h * .16)}" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    }
    return c;
  }

  function casa(x, w, h, muro, techo) {
    const y = 176 - h, m = x + w / 2;
    const ventana = (a, b) => `<rect x="${a}" y="${b}" width="13" height="15" rx="2" fill="#ffd873" stroke="#fff" stroke-width="2"/><path d="M${a + 6.5} ${b}v15M${a} ${b + 7}h13" stroke="#b47a3c" stroke-width="1"/>`;
    return `<rect x="${x + w - 18}" y="${y - 30}" width="9" height="24" fill="#a4503c"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${muro}"/>
      <path d="M${x - 9} ${y + 2} L${m} ${y - 36} L${x + w + 9} ${y + 2}Z" fill="${techo}"/>
      <path d="M${x - 9} ${y} L${m} ${y - 38} L${x + w + 9} ${y}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${m}" cy="${y - 12}" r="6" fill="#ffd873" stroke="#fff" stroke-width="2"/>
      ${ventana(x + 7, y + 10)}${ventana(x + w - 20, y + 10)}
      <path d="M${m - 9} 176v-22a9 9 0 0 1 18 0v22z" fill="#8d3b2e"/>
      <circle cx="${m}" cy="155" r="5" fill="none" stroke="#2f6b3f" stroke-width="3"/><circle cx="${m}" cy="160" r="2" fill="#c8202f"/>`;
  }

  const muneco = (x, y) => g(x, y, 1, `
    <circle cy="0" r="14" fill="#fff" stroke="#cfdcec"/><circle cy="-20" r="10" fill="#fff" stroke="#cfdcec"/>
    <path d="M-9 -13q9 6 18 0M4 -11l4 13" stroke="#c8202f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M-8 -28h16M-5 -29v-10h10v10" stroke="#333" stroke-width="3" fill="#333"/>
    <circle cx="-3" cy="-22" r="1.4"/><circle cx="4" cy="-22" r="1.4"/><path d="M0 -19l9 2l-9 2z" fill="#ee8a2d"/>`);

  function pueblo() {
    semilla = 31;
    let c = pinoNevado(30, 170, 100) + pinoNevado(205, 172, 130) + pinoNevado(248, 174, 172) + pinoNevado(290, 174, 118) + pinoNevado(480, 172, 150) + pinoNevado(455, 174, 90);
    c += casa(14, 54, 56, '#cd5c4d', '#8d3b2e') + casa(80, 62, 76, '#93acd8', '#4f6b9c') + casa(154, 46, 48, '#f0c9b4', '#a65f4a')
      + casa(312, 66, 82, '#ecd9b0', '#9a6a3d') + casa(392, 58, 60, '#a5c2de', '#546f95');
    c += '<path d="M0 172 C60 158 120 184 200 172 S330 160 390 176 S470 164 500 170 V200 H0Z" fill="#fff"/>';
    c += '<path d="M0 186 C90 172 170 198 270 184 S430 176 500 188 V200 H0Z" fill="#dcecfb"/>';
    c += muneco(150, 172) + muneco(372, 174);
    return svg('0 0 500 200', `<g filter="url(#acuarela)">${c}</g>`);
  }

  /* Árbol grande */
  function arbol() {
    semilla = 12;
    let c = '<path d="M178 470h44l6 60h-56z" fill="#7a4b2b"/>';
    for (let y = 490; y >= 100; y -= 19) {
      const w = 22 + (y - 100) * .46;
      for (let x = -w; x <= w; x += 21) {
        const lado = x / w;
        c += rama(200 + x * .72, y - 26 + Math.abs(lado) * 8, 90 - lado * 62 + azar(-18, 18), azar(36, 52), ROSAS, 16);
      }
    }
    for (let y = 120; y >= 55; y -= 13) c += rama(200, y, 62, 24, ROSAS, 11) + rama(200, y, 118, 24, ROSAS, 11);
    // nieve sobre las ramas
    [[185, 150, 34], [228, 215, 46], [150, 268, 52], [258, 322, 60], [125, 372, 66], [215, 412, 80], [305, 446, 46], [92, 456, 44]].forEach(([x, y, w]) => {
      c += `<path d="M${x - w / 2} ${y} q${w * .25} -13 ${w * .5} -4 q${w * .3} -8 ${w * .5} 5 q${-w * .2} 9 ${-w * .35} 2 q${-w * .15} 11 ${-w * .3} 1 q${-w * .2} 8 ${-w * .35} -4z" fill="#fff" opacity=".93"/>`;
    });
    // cuentas doradas
    ['M168 148Q205 178 240 150', 'M135 238Q200 290 272 228', 'M105 336Q200 402 300 318', 'M72 430Q200 505 332 420'].forEach(d => {
      c += `<path d="${d}" fill="none" stroke="#f2c14e" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 9"/>`;
    });
    [[180, 122, 10, 'rojo'], [222, 178, 13, 'oro'], [160, 196, 12, 'rojo'], [196, 232, 14, 'azul'], [255, 270, 13, 'rojo'], [140, 302, 15, 'oro'],
     [205, 330, 13, 'rojo'], [292, 356, 14, 'oro'], [105, 398, 15, 'rojo'], [180, 408, 13, 'oro'], [262, 402, 16, 'rojo'], [142, 456, 15, 'azul'], [245, 470, 14, 'oro'], [328, 456, 13, 'rojo']]
      .forEach(([x, y, r, t]) => c += `<g class="bola" style="animation-delay:${n(azar(0, 2))}s">${esfera(x, y, r, t)}</g>`);
    c += lazo(152, 252, .65, -10) + lazo(258, 214, .55, 12) + lazo(255, 366, .75, 8) + lazo(132, 362, .6, -8) + lazo(208, 452, .7);
    c += estrella(200, 46, 38, '#eeb53c') + estrella(200, 46, 21, '#fbdc85');
    const caja = (x, y, w, h, color, cinta) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${color}"/><rect x="${x - 3}" y="${y}" width="${w + 6}" height="12" rx="2" fill="${color}" stroke="#0002"/><rect x="${x + w / 2 - 5}" y="${y}" width="10" height="${h}" fill="${cinta}"/>` + lazo(x + w / 2, y - 3, .42);
    c += caja(66, 492, 62, 46, '#3f6fa8', '#f4e3b2') + caja(122, 510, 46, 30, '#e8ab45', '#b3141f') + caja(256, 498, 56, 42, '#b8202c', '#f4e3b2') + caja(308, 514, 40, 26, '#2f6b3f', '#f2c14e');
    c = `<ellipse cx="200" cy="540" rx="200" ry="20" fill="#fff"/>` + c;
    return svg('0 0 400 560', `<g filter="url(#acuarela)">${c}</g>`);
  }

  /* Adornos de la carta */
  function ramillete() {
    semilla = 55;
    let c = '';
    [[0, 105], [6, 55], [28, 90], [82, 60], [115, 62], [-22, 70], [52, 75]].forEach(([a, l]) => c += rama(58, 58, a, l));
    c += pina(100, 62, 1) + acebo(96, 34, .8) + acebo(38, 108, .75, 60) + esfera(92, 112, 15) + esfera(62, 138, 11, 'oro') + estrella(122, 98, 15) + lazo(58, 56, 1.1, -35);
    return svg('0 0 180 180', `<g filter="url(#acuarela)">${c}</g>`);
  }

  const campanas = () => svg('0 0 120 170', `<g filter="url(#acuarela)">
    ${rama(60, 16, 25, 50)}${rama(60, 16, 155, 50)}
    <path d="M60 18C40 50 36 66 36 82M60 18C76 60 80 84 80 106" stroke="#b3141f" stroke-width="3" fill="none"/>
    ${campana(36, 104, .95, 8)}${campana(80, 130, 1.1, -8)}${lazo(60, 20, .75)}</g>`);

  const baston = () => svg('0 0 80 130', `<g filter="url(#acuarela)">${bastonDulce(48, 66, 1.2, 8)}${lazo(52, 72, .7, -12)}</g>`);

  const sellos = () => svg('0 0 230 120', `<g filter="url(#acuarela)">
    <g fill="none" stroke="#9d3b33" stroke-width="1.8" opacity=".8">
      ${[44, 56, 68, 80].map(y => `<path d="M2 ${y}q12 -9 24 0t24 0t24 0"/>`).join('')}
      <circle cx="106" cy="62" r="38"/><circle cx="106" cy="62" r="27"/>
    </g>
    <path id="vuelta" d="M74 62a32 32 0 1 1 64 0a32 32 0 1 1-64 0" fill="none"/>
    <text font-size="9" fill="#9d3b33" letter-spacing="1"><textPath href="#vuelta">· FELIZ NAVIDAD · POLO NORTE ·</textPath></text>
    <text x="106" y="66" font-size="11" text-anchor="middle" fill="#9d3b33">25·XII</text>
    <g transform="rotate(6 180 60)">
      <rect x="146" y="20" width="68" height="84" fill="#f3e6c8"/>
      <rect x="146" y="20" width="68" height="84" fill="none" stroke="#dff0f5" stroke-width="6" stroke-dasharray="0 8.5" stroke-linecap="round"/>
      <rect x="153" y="27" width="54" height="70" fill="none" stroke="#9d3b33" stroke-width="1.5"/>
      ${acebo(180, 56, .5)}
      <text x="180" y="90" font-size="9" text-anchor="middle" fill="#9d3b33">CON AMOR</text>
    </g></g>`);

  const petirrojo = () => svg('0 0 120 100', `<g filter="url(#acuarela)">
    <path d="M62 52C50 20 28 10 10 14c8 8 6 14 14 18c-6 2-6 8 4 10c-4 4 4 10 14 8z" fill="#8b6a4c"/>
    <path d="M36 56L8 74l8 2l-4 8l30-14z" fill="#70533a"/>
    <ellipse cx="60" cy="58" rx="28" ry="21" fill="#a07b58" transform="rotate(-18 60 58)"/>
    <path d="M52 76C74 86 94 66 88 46C80 56 60 56 52 76z" fill="#e8713c"/>
    <circle cx="84" cy="44" r="16" fill="#a07b58"/><path d="M76 50q10 14 22-2q-8-2-22 2z" fill="#e8713c"/>
    <circle cx="90" cy="42" r="2.8" fill="#20150d"/><path d="M98 44l14 4l-13 5z" fill="#d99a27"/>
    <path d="M70 32q6-26 30-12q10 6 8 18z" fill="#c8202f"/><path d="M68 34q20-8 40 6" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="109" cy="40" r="6" fill="#fff"/></g>`);

  const adorno = (tipo) => svg('0 0 60 110', `<g filter="url(#acuarela)">
    <path d="M30 0V50" stroke="#c9a14a" stroke-width="2"/>${tipo === 'estrella' ? estrella(30, 70, 24) : esfera(30, 72, 22, tipo)}${lazo(30, 44, .4)}</g>`);

  return { guirnalda, estrellaFecha, iconos, pueblo, arbol, ramillete, campanas, baston, sellos, petirrojo, adorno, acebo: () => svg('0 0 100 60', acebo(50, 34, 1)) };
})();
