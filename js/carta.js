const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ---------- Textos ---------- */
$$('[data-de]').forEach(e => e.textContent = CARTA.de);
$$('[data-para]').forEach(e => e.textContent = CARTA.para);
$('#saludo').textContent = CARTA.saludo;
$('#despedida').textContent = CARTA.despedida;
CARTA.parrafos.forEach(t => {
  const p = document.createElement('p');
  p.textContent = t;
  $('#parrafos').appendChild(p);
});

/* ---------- Cupones ---------- */
// El cupón solo se marca como canjeado cuando ella confirma que envió el mensaje.
// (Una página web no puede saber por sí sola si WhatsApp lo envió.)
function leerEnviado(num, texto) {
  try { return localStorage.getItem('cupon-' + num) === texto; } catch (e) { return false; }
}

function preguntarEnvio(boton, texto, num) {
  const capa = document.createElement('div');
  capa.className = 'capa';
  capa.innerHTML = `<div class="aviso" role="dialog" aria-modal="true" aria-labelledby="pregunta">
    <p id="pregunta">¿Ya le diste a <b>enviar</b> en WhatsApp?</p>
    <button type="button" class="si">Sí, ya lo envié</button>
    <button type="button" class="otra">No, abrir WhatsApp otra vez</button>
    <button type="button" class="luego">Todavía no</button></div>`;
  capa.querySelector('.si').onclick = () => {
    capa.remove();
    boton.classList.add('canjeado');
    try { localStorage.setItem('cupon-' + num, texto); } catch (e) {}
    corazones(boton);
  };
  capa.querySelector('.otra').onclick = () => pedirPorWhatsApp(texto, num);
  capa.querySelector('.luego').onclick = () => capa.remove();
  document.body.appendChild(capa);
  capa.querySelector('.si').focus();
}

// Abre WhatsApp con el mensaje ya escrito; solo falta tocar "enviar".
function pedirPorWhatsApp(cupon, numero) {
  const mensaje = `Mi amor, quiero canjear mi cupón ${numero}: ${cupon} 🎄❤`;
  const url = `https://wa.me/${CARTA.whatsapp}?text=${encodeURIComponent(mensaje)}`;
  if (!window.open(url, '_blank')) window.location.href = url;
}

CARTA.cupones.forEach((texto, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'cupon';
  b.innerHTML = '<span class="num"></span><small>CUPÓN VÁLIDO PARA:</small><strong></strong>';
  b.querySelector('.num').textContent = String(i + 1).padStart(4, '0');
  b.querySelector('strong').textContent = texto;
  const num = b.querySelector('.num').textContent;
  if (leerEnviado(num, texto)) b.classList.add('canjeado');
  b.addEventListener('click', () => {
    if (b.classList.contains('canjeado')) return;
    pedirPorWhatsApp(texto, num);
    preguntarEnvio(b, texto, num);
  });
  $('#cupones').appendChild(b);
});

/* ---------- Dibujos ---------- */
$('#guirnalda-top').innerHTML = DIBUJO.guirnalda();
$('#guirnalda-cielo').innerHTML = DIBUJO.guirnalda();
$('#estrella').innerHTML = DIBUJO.estrellaFecha();
$('#iconos').innerHTML = DIBUJO.iconos();
const pueblo = DIBUJO.pueblo();
$$('[data-pueblo]').forEach(e => e.innerHTML = pueblo);
$('#arbol').innerHTML = DIBUJO.arbol();
$$('[data-dibujo]').forEach(e => e.innerHTML = DIBUJO[e.dataset.dibujo]());
$$('[data-adorno]').forEach(e => e.innerHTML = DIBUJO.adorno(e.dataset.adorno));

/* Estrellitas repartidas por la portada */
[[8, 17], [86, 14], [14, 36], [84, 41], [3, 55], [94, 60], [4, 70], [93, 72]].forEach(([x, y], i) => {
  const s = document.createElement('i');
  s.className = 'destello';
  s.textContent = i % 3 ? '✦' : '★';
  s.style.cssText = `left:${x}%;top:${y}%;animation-delay:${i * 0.35}s`;
  $('.portada').appendChild(s);
});

/* Corazones al canjear un cupón */
function corazones(boton) {
  for (let i = 0; i < 10; i++) {
    const c = document.createElement('i');
    c.className = 'corazon';
    c.textContent = '❤';
    c.style.cssText = `left:${20 + Math.random() * 60}%;animation-delay:${Math.random() * 0.3}s`;
    boton.appendChild(c);
    setTimeout(() => c.remove(), 1800);
  }
}

/* ---------- Barra de carga ---------- */
let avance = 0;
const carga = setInterval(() => {
  avance = Math.min(100, avance + 2);
  $('#relleno').style.width = avance + '%';
  if (avance === 100) {
    clearInterval(carga);
    mostrarGuia();
  }
}, 80);

/* ---------- Nieve ---------- */
const lienzo = $('#nieve');
const ctx = lienzo.getContext('2d');
let copos = [];
function medir() {
  lienzo.width = lienzo.offsetWidth;
  lienzo.height = lienzo.offsetHeight;
  copos = Array.from({ length: 160 }, () => ({
    x: Math.random() * lienzo.width, y: Math.random() * lienzo.height,
    r: Math.random() * 2.6 + 0.8, v: Math.random() * 0.7 + 0.3
  }));
}
function nevar() {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  ctx.fillStyle = '#fff';
  copos.forEach(c => {
    c.y += c.v;
    c.x += Math.sin(c.y / 40) * 0.3;
    if (c.y > lienzo.height) c.y = -4;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(nevar);
}
window.addEventListener('load', () => { medir(); nevar(); });
// En celular la barra del navegador cambia el alto al deslizar: solo se rehace si cambia el ancho.
window.addEventListener('resize', () => { if (lienzo.width !== lienzo.offsetWidth) medir(); });

/* ---------- Aparecer al bajar ---------- */
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const ojo = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  }), { threshold: 0.05 });
  $$('.aparece').forEach(e => ojo.observe(e));
}

/* ---------- Música ----------
   Si pones un archivo "musica.mp3" junto a index.html, suena ese.
   Si no, suena "We Wish You a Merry Christmas" generado por el navegador. */
const boton = $('#musica');
const mp3 = new Audio('musica.mp3');
mp3.loop = true;
let sonando = false, audio = null, repetir = null;

/* "We Wish You a Merry Christmas" como cajita musical: melodía de campanitas,
   acompañamiento suave, cascabeles y un poco de eco. Compás de 3 tiempos. */
const SEMI = { C: 0, 'C#': 1, D: 2, E: 4, F: 5, 'F#': 6, G: 7, A: 9, B: 11 };
const hz = n => 440 * Math.pow(2, (SEMI[n.slice(0, -1)] + (Number(n.slice(-1)) + 1) * 12 - 69) / 12);
const leer = s => s.split(' ').map(x => { const [n, d] = x.split(':'); return [n, Number(d || 1)]; });

const ENTRADA = leer('D5');
const MELODIA = leer(
  'G5 G5:.5 A5:.5 G5:.5 F#5:.5 E5 E5 E5 A5 A5:.5 B5:.5 A5:.5 G5:.5 F#5 D5 D5 ' +
  'B5 B5:.5 C6:.5 B5:.5 A5:.5 G5 E5 D5:.5 D5:.5 E5 A5 F#5 G5:2 D5 ' +
  'G5 G5 G5 F#5:2 F#5 G5 F#5 E5 D5:2 A5 B5 A5 G5 D6 D5 D5:.5 D5:.5 E5 A5 F#5 G5:3');
// Un acorde por compás
const ACORDES = 'G C A D B Em D G G D Em D G D D G'.split(' ');
const NOTAS = {
  G: ['G2', 'B3', 'D4'], C: ['C3', 'C4', 'E4'], A: ['A2', 'C#4', 'E4'], D: ['D3', 'A3', 'F#4'],
  B: ['B2', 'B3', 'F#4'], Em: ['E3', 'B3', 'G4']
};
const PULSO = 0.36;
let salida = null, ruido = null;

function nota(frecuencia, cuando, dura, volumen, tipo = 'sine') {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = tipo;
  o.frequency.value = frecuencia;
  g.gain.setValueAtTime(0.0001, cuando);
  g.gain.exponentialRampToValueAtTime(volumen, cuando + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, cuando + dura);
  o.connect(g);
  g.connect(salida);
  o.start(cuando);
  o.stop(cuando + dura + 0.05);
}

function campanita(n, cuando, dura) {
  const f = hz(n), cola = Math.max(0.6, dura * PULSO * 2.2);
  nota(f, cuando, cola, 0.2);
  nota(f * 2, cuando, cola * 0.6, 0.06);
  nota(f * 3, cuando, cola * 0.3, 0.025);
}

function cascabel(cuando, volumen) {
  const s = audio.createBufferSource(), filtro = audio.createBiquadFilter(), g = audio.createGain();
  s.buffer = ruido;
  filtro.type = 'bandpass';
  filtro.frequency.value = 8000;
  filtro.Q.value = 3;
  g.gain.setValueAtTime(volumen, cuando);
  g.gain.exponentialRampToValueAtTime(0.0001, cuando + 0.12);
  s.connect(filtro);
  filtro.connect(g);
  g.connect(salida);
  s.start(cuando);
  s.stop(cuando + 0.13);
}

// Se prepara una sola vez: volumen general, eco y el ruido de los cascabeles.
function prepararSonido() {
  salida = audio.createGain();
  salida.gain.value = 2.6; // VOLUMEN: sube o baja este número
  // El compresor evita que se distorsione al sonar fuerte.
  const tope = audio.createDynamicsCompressor();
  tope.threshold.value = -10;
  tope.knee.value = 6;
  tope.ratio.value = 12;
  tope.attack.value = 0.003;
  tope.release.value = 0.2;
  tope.connect(audio.destination);
  const eco = audio.createDelay(), regreso = audio.createGain(), nivel = audio.createGain();
  eco.delayTime.value = 0.23;
  regreso.gain.value = 0.3;
  nivel.gain.value = 0.28;
  salida.connect(tope);
  salida.connect(eco);
  eco.connect(regreso);
  regreso.connect(eco);
  eco.connect(nivel);
  nivel.connect(tope);
  ruido = audio.createBuffer(1, audio.sampleRate * 0.15, audio.sampleRate);
  const datos = ruido.getChannelData(0);
  for (let i = 0; i < datos.length; i++) datos[i] = Math.random() * 2 - 1;
}

function tocarMelodia() {
  if (!salida) prepararSonido();
  const inicio = audio.currentTime + 0.08;
  let t = inicio;
  ENTRADA.concat(MELODIA).forEach(([n, d]) => {
    campanita(n, t, d);
    t += d * PULSO;
  });
  ACORDES.forEach((acorde, i) => {
    const compas = inicio + (1 + i * 3) * PULSO;
    const [bajo, medio, alto] = NOTAS[acorde].map(hz);
    nota(bajo, compas, PULSO * 2.4, 0.16, 'triangle');
    [1, 2].forEach(g => [medio, alto].forEach(f => nota(f, compas + g * PULSO, PULSO * 0.9, 0.045)));
    [0, 1, 2].forEach(g => cascabel(compas + g * PULSO, g ? 0.05 : 0.09));
  });
  repetir = setTimeout(tocarMelodia, (t - audio.currentTime + 1.2) * 1000);
}

function parar() {
  mp3.pause();
  clearTimeout(repetir);
  if (audio) { audio.close(); audio = null; salida = null; }
}

boton.addEventListener('click', () => {
  sonando = !sonando;
  boton.classList.toggle('sonando', sonando);
  boton.setAttribute('aria-pressed', sonando);
  if (!sonando) return parar();
  mp3.play().catch(() => {
    if (!sonando || audio) return;
    audio = new (window.AudioContext || window.webkitAudioContext)();
    tocarMelodia();
  });
});

// En la portada el pueblo se recorta por arriba (no se aplasta) cuando la pantalla es baja.
document.querySelector('.portada .pueblo svg').setAttribute('preserveAspectRatio', 'xMidYMax slice');

/* ---------- Guía animada: primero la música, después bajar ---------- */
function mostrarGuia() {
  if (avance < 100) return;
  const tocado = boton.classList.contains('tocado');
  const estado = document.querySelector('#estado');
  estado.textContent = tocado ? '¡Ahora desliza hacia abajo!' : '¡Dale click a la música!';
  estado.className = 'globo' + (tocado ? ' abajo' : '');
}
boton.insertAdjacentHTML('beforeend', '<span class="dedo" aria-hidden="true">👆</span>');
boton.addEventListener('click', () => {
  boton.classList.add('tocado');
  mostrarGuia();
});
const flecha = document.querySelector('.flecha');
flecha.addEventListener('click', () => document.querySelector('.cielo').scrollIntoView({ behavior: 'smooth' }));
