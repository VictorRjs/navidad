/* Duendes navideños con las caras de Victor y Sofia (fotos/cara-*.jpg). */
(() => {
  const OSCURO = '#5a1f3a';
  const borde = `stroke="${OSCURO}" stroke-width="2.5" stroke-linejoin="round"`;
  const linea = (d, color, ancho) => `<path d="${d}" fill="none" stroke="${OSCURO}" stroke-width="${ancho + 5}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const felpa = (d, ancho = 13) => linea(d, '#fff', ancho);
  const gorro = `<path d="M-48 -38C-48 -96 6 -112 38 -92C62 -78 74 -60 76 -36L52 -50L48 -36Z" fill="#e8558a" ${borde}/>
    <circle cx="77" cy="-30" r="14" fill="#fff" ${borde}/>${felpa('M-50 -42Q0 -68 50 -42', 17)}`;
  const mitones = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#d93d77" ${borde}/><path d="M${x - 7} ${y}h14M${x} ${y - 7}v14M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10" stroke="#fff" stroke-width="1.8"/>`;

  const cara = (foto, id) => `<clipPath id="${id}"><ellipse rx="44" ry="50"/></clipPath>
    <image href="${foto}" x="-46" y="-55" width="92" height="111" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>
    <ellipse rx="44" ry="50" fill="none" stroke="#fff" stroke-width="4"/>`;

  const victor = `
    ${linea('M-24 66L-62 30', '#e8558a', 20)}${linea('M24 66L58 92', '#e8558a', 20)}
    ${felpa('M-60 40L-52 30', 9)}${felpa('M48 90L56 80', 9)}${mitones(-68, 22)}${mitones(66, 99)}
    ${linea('M-14 118L-40 156', '#e8558a', 22)}${linea('M14 118L20 162', '#e8558a', 22)}
    <path d="M-48 148q-24 8 -24 22q18 14 40 -2l-4 -18zM8 158l-2 22q26 12 42 -2q-4 -14 -22 -18z" fill="#7a3f2e" ${borde}/>
    ${felpa('M-47 150L-31 160', 10)}${felpa('M9 160L31 158', 10)}
    <path d="M-30 50Q0 42 30 50L38 118Q0 132 -38 118Z" fill="#e8558a" ${borde}/>
    ${felpa('M0 56V110', 8)}<circle cy="72" r="4" fill="#f2c14e"/><circle cy="90" r="4" fill="#f2c14e"/>
    <path d="M-35 100H35V112H-35Z" fill="#3b2230"/><rect x="-10" y="97" width="20" height="18" rx="3" fill="none" stroke="#f2c14e" stroke-width="5"/>
    ${felpa('M-37 119Q0 133 37 119', 11)}
    <path d="M-44 -14L-78 -34L-48 14ZM44 -14L78 -34L48 14Z" fill="#e0a57f" ${borde}/>
    <path d="M-50 -6C-58 -60 58 -60 50 -6L40 -30L-40 -30Z" fill="#17100d"/>
    ${cara('fotos/cara-victor.jpg', 'recorte-victor')}
    ${linea('M-30 50Q0 68 30 50', '#f7a8c4', 14)}${linea('M18 60L30 100', '#f7a8c4', 13)}
    <path d="M-20 57l3 9M-2 60v10M22 76l10 -3M26 89l10 -3" stroke="#fff" stroke-width="4"/>
    ${gorro}`;

  const sofia = `
    <path d="M-44 -30C-86 -10 -60 30 -76 58C-88 86 -52 108 -30 86L30 86C52 108 88 86 76 58C60 30 86 -10 44 -30Z" fill="#2a1a15" ${borde}/>
    ${linea('M-22 66L-56 84', '#e8558a', 19)}${linea('M22 66L58 40', '#e8558a', 19)}
    ${felpa('M-52 76L-44 90', 9)}${felpa('M46 40L56 54', 9)}${mitones(-65, 89)}${mitones(68, 33)}
    ${linea('M-10 120L-14 164', '#fff', 14)}${linea('M14 120Q26 148 52 142', '#fff', 14)}
    <path d="M-22 160l-4 20q-16 2 -16 12q22 8 36 -2l0 -30zM48 130l18 -6q14 18 2 26q-14 8 -18 -8z" fill="#f49abb" ${borde}/>
    ${felpa('M-23 161H-7', 9)}${felpa('M47 133L54 149', 9)}
    <path d="M-24 52Q0 44 24 52L28 88Q46 108 56 126Q0 146 -56 126Q-46 108 -28 88Z" fill="#e8558a" ${borde}/>
    ${felpa('M-54 126Q0 144 54 126', 13)}${felpa('M-22 54Q0 70 22 54', 12)}
    <circle cy="76" r="4" fill="#f2c14e"/><circle cy="90" r="4" fill="#f2c14e"/>
    <path d="M0 102C-22 88 -28 112 0 104C28 112 22 88 0 102M0 104l-9 18M0 104l9 18" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    ${cara('fotos/cara-sofia.jpg', 'recorte-sofia')}
    ${gorro}
    <path d="M-48 -26C-62 0 -58 36 -50 54M48 -26C62 0 58 36 50 54" stroke="#2a1a15" stroke-width="13" fill="none" stroke-linecap="round"/>
    <circle cx="-54" cy="4" r="14" fill="#fff6f0" ${borde}/><circle cx="54" cy="4" r="14" fill="#fff6f0" ${borde}/>`;

  const corazon = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="late" d="M0 8C-18 -6 -10 -20 0 -10C10 -20 18 -6 0 8Z" fill="#e2436f"/></g>`;

  document.querySelector('#nosotros').innerHTML = `<svg viewBox="0 0 360 330" role="img" aria-label="Victor y Sofia vestidos de duendes navideños">
    <rect width="360" height="330" fill="#fbd0df"/>
    <g fill="#fff">${[[20, 24, 3], [60, 60, 2], [20, 180, 2.5], [342, 130, 3], [330, 220, 2], [178, 30, 2.5], [182, 260, 2], [340, 30, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    <path d="M0 300Q70 280 150 300T290 298T360 290V330H0Z" fill="#fff"/>
    <g transform="translate(94 122)"><g class="muneco">${victor}</g></g>
    <g transform="translate(266 122)"><g class="muneco dos">${sofia}</g></g>
    ${corazon(180, 100, 1.4)}${corazon(166, 68, .7)}${corazon(196, 58, .8)}</svg>`;
})();
