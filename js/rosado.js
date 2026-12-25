/* Portada rosada: personajes y colores. Se ejecuta después de carta.js. */
(() => {
  const svg = (vb, c) => `<svg viewBox="${vb}" aria-hidden="true">${c}</svg>`;
  const ojos = (x1, x2, y) => `<path d="M${x1 - 6} ${y}q6 -7 12 0M${x2 - 6} ${y}q6 -7 12 0" stroke="#4a2b22" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const cachetes = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="8" ry="5" fill="#f58fab" opacity=".65"/><ellipse cx="${x2}" cy="${y}" rx="8" ry="5" fill="#f58fab" opacity=".65"/>`;
  const nubes = (puntos, color) => puntos.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join('');

  const PERSONAJES = {
    santa: svg('0 0 160 172', `
      <path d="M30 70C34 14 104 -2 132 34C146 52 146 70 140 84L116 62Z" fill="#ec7fa6"/>
      <circle cx="141" cy="90" r="15" fill="#fff" stroke="#f3cfdb" stroke-width="2"/>
      <ellipse cx="80" cy="86" rx="48" ry="40" fill="#ffd9c4"/>
      ${nubes([[36, 108, 20], [52, 134, 22], [80, 146, 25], [108, 134, 22], [124, 108, 20], [66, 122, 20], [96, 122, 20]], '#fff')}
      ${nubes([[34, 66, 13], [54, 60, 14], [78, 58, 15], [102, 60, 14], [124, 68, 13]], '#fff')}
      ${ojos(62, 98, 85)}${cachetes(50, 110, 97)}
      <path d="M68 116q12 14 24 0z" fill="#a8354f"/>
      ${nubes([[66, 108, 12], [94, 108, 12]], '#fff')}
      <circle cx="80" cy="99" r="9" fill="#f6a8a0"/>`),
    reno: svg('0 0 150 172', `
      <path d="M50 46C30 36 34 20 24 8M38 30L20 30M100 46C120 36 116 20 126 8M112 30L130 30" stroke="#8a5a36" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="75" cy="132" rx="34" ry="34" fill="#c58a57"/><ellipse cx="75" cy="142" rx="19" ry="22" fill="#f3d9bd"/>
      <ellipse cx="34" cy="70" rx="18" ry="10" fill="#c58a57" transform="rotate(25 34 70)"/><ellipse cx="116" cy="70" rx="18" ry="10" fill="#c58a57" transform="rotate(-25 116 70)"/>
      <ellipse cx="75" cy="76" rx="40" ry="38" fill="#cf9661"/><ellipse cx="75" cy="92" rx="24" ry="18" fill="#f3d9bd"/>
      ${ojos(58, 92, 70)}${cachetes(48, 102, 84)}
      <circle cx="75" cy="85" r="9" fill="#e0334f"/><circle cx="72" cy="82" r="3" fill="#fff" opacity=".8"/>
      <path d="M67 99q8 7 16 0" stroke="#7a4326" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M44 108q31 18 62 0l-3 14q-28 14-56 0z" fill="#ee86ab"/><path d="M90 118l10 30l14-5l-10-28z" fill="#f4a3c0"/>
      <ellipse cx="54" cy="164" rx="14" ry="8" fill="#8a5a36"/><ellipse cx="96" cy="164" rx="14" ry="8" fill="#8a5a36"/>`),
    nevado: svg('0 0 120 170', `
      <path d="M22 108L4 94M10 98l-2 -12M98 108l18 -14M110 98l2 -12" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/>
      <circle cx="60" cy="126" r="40" fill="#fff" stroke="#f0c6d5" stroke-width="2.5"/>
      <circle cx="60" cy="66" r="31" fill="#fff" stroke="#f0c6d5" stroke-width="2.5"/>
      <path d="M30 44C32 6 88 6 90 44Z" fill="#ec7fa6"/><path d="M40 20l-5 22M52 14l-2 28M68 14l2 28M80 20l5 22" stroke="#f8bdd1" stroke-width="4"/>
      <rect x="27" y="39" width="66" height="13" rx="6" fill="#d9608b"/><circle cx="60" cy="12" r="10" fill="#fff" stroke="#f0c6d5" stroke-width="2"/>
      <circle cx="49" cy="64" r="4" fill="#3b2620"/><circle cx="71" cy="64" r="4" fill="#3b2620"/>${cachetes(40, 80, 74)}
      <path d="M60 68l20 6l-20 5z" fill="#f29340"/><path d="M50 82q10 8 20 0" stroke="#3b2620" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M32 88q28 18 56 0l2 12q-30 18-60 0z" fill="#ec7fa6"/><path d="M76 98l6 30l15-4l-7-30z" fill="#f4a3c0"/>
      <circle cx="60" cy="120" r="4.5" fill="#8c3d5a"/><circle cx="60" cy="138" r="4.5" fill="#8c3d5a"/>`),
    bota: svg('0 0 90 110', `
      <path d="M24 26H62V66L80 80C90 94 76 108 60 104L32 92C22 86 24 76 24 66Z" fill="#ea759f"/>
      <path d="M62 92q14-2 18-14M24 72q14 0 16 17" stroke="#fff" stroke-width="7" fill="none"/>
      <path d="M36 58h18M45 49v18M39 52l12 12M51 52L39 64" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="16" y="14" width="54" height="20" rx="10" fill="#fff" stroke="#f3cfdb" stroke-width="2"/>`),
    bastoncito: svg('0 0 60 100', `
      <path d="M40 92V34C40 8 10 8 10 34" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
      <path d="M40 92V34C40 8 10 8 10 34" fill="none" stroke="#e66794" stroke-width="14" stroke-dasharray="9 10"/>
      <path d="M40 56c-24-18-30 14 0 2c30 12 24-20 0-2zM40 58l-12 22M40 58l12 22" fill="#f49abb" stroke="#f49abb" stroke-width="5" stroke-linejoin="round"/>`),
    paquete: svg('0 0 100 100', `
      <rect x="16" y="42" width="68" height="50" rx="6" fill="#f6a9c4"/><rect x="10" y="32" width="80" height="18" rx="6" fill="#ee86ab"/>
      <path d="M30 50v42M70 50v42M16 68h68" stroke="#fbd0df" stroke-width="7"/><rect x="43" y="32" width="14" height="60" fill="#fff"/>
      <path d="M50 30C24 -2 6 36 50 32C94 36 76 -2 50 30Z" fill="#fff" stroke="#f3cfdb" stroke-width="3"/>`)
  };
  document.querySelectorAll('[data-personaje]').forEach(e => e.innerHTML = PERSONAJES[e.dataset.personaje]);

  /* Cambia a rosado los rojos (y, en el pueblo, también pinos y casas) */
  const ROJOS = { 'url(#rojo)': 'url(#rosa)', '#a30f1f': '#d6578a', '#c1182a': '#e66f9d', '#7d0915': '#b8436f', '#c81d30': '#ea7ba6', '#b3141f': '#dd6893', '#c8202f': '#e66f9d' };
  const PUEBLO = {
    '#1f5134': '#d9779a', '#2c6a41': '#e88fad', '#3d7f4d': '#f2a9c2', '#2f6b3f': '#d9779a',
    '#cd5c4d': '#ee8fae', '#93acd8': '#f6b8cd', '#f0c9b4': '#fbdbe4', '#ecd9b0': '#ffe3cf', '#a5c2de': '#dfa6cb',
    '#8d3b2e': '#b8517a', '#4f6b9c': '#cf6f97', '#a65f4a': '#d4839f', '#9a6a3d': '#c4698c', '#546f95': '#a96596'
  };
  const pintar = (selector, mapa) => document.querySelectorAll(selector).forEach(e => {
    let h = e.innerHTML;
    Object.entries(mapa).forEach(([de, a]) => { h = h.split(de).join(a); });
    e.innerHTML = h;
  });
  pintar('#guirnalda-top, #iconos, .lateral.izq', ROJOS);
  pintar('.hoja .deco, .zona-cupones .separador', { ...ROJOS, '#9d3b33': '#c4547f', '#dff0f5': '#ffe3ee' });
  pintar('.pueblo', { ...ROJOS, ...PUEBLO });
  pintar('#guirnalda-cielo', ROJOS);
  pintar('#arbol', { ...ROJOS, 'url(#azul)': 'url(#rosa)', '#3f6fa8': '#c96fae', '#e8ab45': '#f49abb', '#b8202c': '#e0628f', '#2f6b3f': '#b9679a' });
})();

/* Copos y corazones que caen en la portada */
for (let i = 0; i < 26; i++) {
  const s = document.createElement('i'), amor = i % 4 === 0;
  s.className = 'cae' + (amor ? ' amor' : '');
  s.textContent = amor ? '♥' : (i % 2 ? '❄' : '•');
  const dura = 6 + Math.random() * 7;
  s.style.cssText = `left:${Math.random() * 96}%;font-size:${10 + Math.random() * 12}px;animation-duration:${dura}s;animation-delay:${-Math.random() * dura}s`;
  document.querySelector('.portada').appendChild(s);
}
