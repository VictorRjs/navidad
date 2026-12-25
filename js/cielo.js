/* Sección del árbol: trineo volando. */
(() => {
  /* ---------- Trineo rosado con renos ---------- */
  const reno = (x, y, clase) => `<g transform="translate(${x} ${y})"><g class="${clase}">
    <path d="M-12 10l-10 16M-4 12l-2 18M12 12l4 18M20 10l12 14" stroke="#9b6440" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="4" cy="4" rx="23" ry="13" fill="#cf9661"/><path d="M20 -2L32 -18" stroke="#cf9661" stroke-width="11" stroke-linecap="round"/>
    <ellipse cx="36" cy="-20" rx="12" ry="9" fill="#cf9661"/><circle cx="47" cy="-19" r="4" fill="#e0334f"/><circle cx="37" cy="-23" r="2" fill="#3b2418"/>
    <path d="M31 -28l-6 -15m3 8l-9 -3M37 -29l4 -15m-2 8l9 -5" stroke="#8a5a36" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M18 -6q6 10 14 4" stroke="#e66794" stroke-width="5" fill="none"/></g></g>`;
  document.querySelector('#trineo').innerHTML = `<svg viewBox="0 0 300 110" aria-hidden="true">
    <path d="M84 66Q130 82 164 58T232 54" stroke="#fff" stroke-width="2.5" fill="none"/>
    ${reno(180, 58, 'galope')}${reno(242, 48, 'galope dos')}
    <circle cx="34" cy="42" r="19" fill="#fff" opacity=".95"/><circle cx="28" cy="36" r="17" fill="#f6a9c4"/>
    <path d="M24 34h18v10H24z" fill="#fff"/>
    <circle cx="62" cy="34" r="13" fill="#ffd9c4"/><path d="M48 30Q58 2 84 20L76 30Z" fill="#e66794"/><circle cx="85" cy="21" r="5" fill="#fff"/>
    <rect x="47" y="26" width="30" height="7" rx="3.5" fill="#fff"/>
    <path d="M52 38q0 18 12 18t12 -18q-12 8 -24 0z" fill="#fff"/><circle cx="68" cy="34" r="1.8" fill="#3b2418"/><circle cx="73" cy="39" r="3.5" fill="#f6a8a0"/>
    <path d="M10 46Q8 84 40 84H78Q100 82 96 54Q90 64 76 60Q64 44 40 52Q20 58 10 46Z" fill="#e66794"/>
    <path d="M16 62Q40 74 92 66" stroke="#fff" stroke-width="4" fill="none"/>
    <path d="M30 84v10M74 84v10M12 94H88q16 0 12 -14" stroke="#e3a93c" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
})();
