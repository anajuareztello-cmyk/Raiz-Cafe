/* ==========================================
   RAÍZ — Café de Especialidad
   Interacciones del sitio (JavaScript puro)
   ========================================== */

/* ---------- 1. DATOS ---------- */
const cafes = [
  { id: 'et', name: 'Etiopía', finca: 'Finca Idido', region: 'Yirgacheffe · Finca Idido', process: 'Lavado', method: 'Filtrado', tags: ['filtro'], num: 'N.º 01',
    desc: 'Café en grano, 250 g. Floral y cítrico, proceso lavado. Cultivado a 1900 msnm por la familia Bekele.', precio: 14500, gramos: '250 g', detalle: 'Café en grano · 250 g',
    notes: 'Floral, cítrico y té negro', acid: 'w5', sweet: 'w3', body: 'w2', img: 'img/menu-etiopia.jpg', alt: 'Granos de café verde de Etiopía' },
  { id: 'co', name: 'Colombia', finca: 'Finca El Vergel', region: 'Huila · Finca El Vergel', process: 'Honey', method: 'Espresso y filtrado', tags: ['filtro', 'espresso'], num: 'N.º 02',
    desc: 'Café en grano, 250 g. Caramelo y frutos rojos, proceso honey. Cultivado a 1700 msnm.', precio: 13500, gramos: '250 g', detalle: 'Café en grano · 250 g',
    notes: 'Caramelo y frutos rojos', acid: 'w3', sweet: 'w5', body: 'w3', img: 'img/menu-colombia.jpg', alt: 'Granos y café molido de Colombia' },
  { id: 'br', name: 'Brasil', finca: 'Fazenda Santa Inês', region: 'Cerrado Mineiro · Fazenda Santa Inês', process: 'Natural', method: 'Espresso', tags: ['espresso'], num: 'N.º 03',
    desc: 'Café en grano, 250 g. Chocolate y nuez, proceso natural. Cultivado a 1100 msnm.', precio: 12500, gramos: '250 g', detalle: 'Café en grano · 250 g',
    notes: 'Chocolate y nuez', acid: 'w2', sweet: 'w4', body: 'w5', img: 'img/menu-brasil.jpg', alt: 'Granos de café tostado de Brasil' }
];

// Kits y experiencias de la tienda
const kits = [
  { id: 'kit-cata', name: 'Kit de cata — 3 orígenes', tipo: 'kit', num: 'N.º 04', precio: 19900, detalle: 'Kit · 3 bolsas de 100 g',
    desc: 'Etiopía, Colombia y Brasil en bolsas de 100 g, con ficha de cata.', img: 'img/origen-etiopia.jpg', alt: 'Del fruto al grano: cerezas, grano verde, tostado y molido' },
  { id: 'kit-filtrado', name: 'Kit de filtrado', tipo: 'kit', num: 'N.º 05', precio: 32000, detalle: 'Kit · dripper y filtros',
    desc: 'Dripper de vidrio, 40 filtros de papel y guía de preparación.', img: 'img/menu-kenia.jpg', alt: 'Café filtrado en un dripper de vidrio' },
  { id: 'entrada', name: 'Entrada a cata guiada', tipo: 'kit', num: 'N.º 06', precio: 18000, detalle: 'Experiencia · 1 lugar',
    desc: 'Un lugar en el próximo encuentro mensual. También sirve para regalar.', img: 'img/catas-bandeja.jpg', alt: 'Cafés servidos en una mesa de madera durante una cata' }
];

// Todos los productos que se pueden comprar (cafés + kits)
const productos = cafes.map(c => ({ ...c, name: c.name + ' — ' + c.finca, tipo: 'cafe' })).concat(kits);

const origenes = [
  { id: 'et', num: '01', country: 'Etiopía', region: 'Yirgacheffe', pin: 'p-et', route: 'M218 84 C200 120 160 140 121.6 124.6', coords: '6.2° N · 38.2° E',
    altitude: '1900 msnm', variety: 'Familia Bekele', process: 'Lavado', harvest: 'Finca Idido', notes: 'floral, cítrico, té negro',
    story: 'Hace tres generaciones que la familia Bekele cultiva café en las tierras altas de Yirgacheffe. Cada lote se cosecha a mano y se seca al sol sobre camas africanas.' },
  { id: 'co', num: '02', country: 'Colombia', region: 'Huila', pin: 'p-co', route: 'M104.4 87.5 C100 105 110 115 121.6 124.6', coords: '2.5° N · 75.5° O',
    altitude: '1700 msnm', variety: 'Finca El Vergel', process: 'Honey', harvest: 'Finca El Vergel', notes: 'caramelo, frutos rojos',
    story: 'En las montañas de Colombia, el grano se seca con parte de su miel natural. Ese proceso honey le da su dulzor a caramelo y frutos rojos.' },
  { id: 'br', num: '03', country: 'Brasil', region: 'Cerrado Mineiro', pin: 'p-br', route: 'M132.8 108 C130 114 126 120 121.6 124.6', coords: '18.9° S · 47.0° O',
    altitude: '1100 msnm', variety: 'Fazenda Santa Inês', process: 'Natural', harvest: 'Fazenda Santa Inês', notes: 'chocolate, nuez',
    story: 'En las mesetas del Cerrado Mineiro, el fruto se seca entero al sol. Así se logra un café dulce y de mucho cuerpo, ideal para espresso o con leche.' }
];

const catas = [
  { id: 'a', num: '03', fecha: 'Oct · 17 h', title: 'Etiopía — Yirgacheffe', desc: 'Un origen distinto cada mes, narrado por quien lo prepara.', meta: 'Sábado 3 de octubre · 17 h' },
  { id: 'b', num: '07', fecha: 'Nov · 17 h', title: 'Colombia — Huila', desc: 'Un origen distinto cada mes, narrado por quien lo prepara.', meta: 'Sábado 7 de noviembre · 17 h' },
  { id: 'c', num: '05', fecha: 'Dic · 17 h', title: 'Brasil — Cerrado Mineiro', desc: 'Un origen distinto cada mes, narrado por quien lo prepara.', meta: 'Sábado 5 de diciembre · 17 h' }
];

/* ---------- 2. CAFÉ: filtros + tarjetas ---------- */
const filtros = [
  { id: 'todos', label: 'Todos' },
  { id: 'filtro', label: 'Filtrado' },
  { id: 'espresso', label: 'Espresso' }
];
let filtroActivo = 'todos';

function flecha() {
  return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>';
}

function renderFiltros() {
  const cont = document.getElementById('filtros');
  cont.innerHTML = filtros.map(f =>
    `<button type="button" class="pill ${f.id === filtroActivo ? 'on' : ''}" data-filtro="${f.id}">${f.label}</button>`
  ).join('');
}

function renderCafes() {
  const grilla = document.getElementById('grilla-cafes');
  const lista = cafes.filter(c => filtroActivo === 'todos' || c.tags.includes(filtroActivo));
  grilla.innerHTML = lista.map(c => `
    <article class="ccard fade-key">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="eyebrow" style="font-size:11px;color:#5A5249">${c.method}</span>
        <span class="serif" style="font-size:14px;color:#8E4A26">${c.num}</span>
      </div>
      <div style="height:180px;border-radius:4px;position:relative;overflow:hidden;background:#2A2420">
        <img class="photo tone-img" src="${c.img}" alt="${c.alt}">
        <span class="serif" aria-hidden="true" style="position:absolute;right:12px;bottom:12px;width:40px;height:40px;border-radius:50%;background:rgba(244,239,230,.92);display:flex;align-items:center;justify-content:center;font-size:18px;color:#1E1B18">根</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <h3 class="serif" style="margin:0;font-size:26px;font-weight:500">${c.name}</h3>
        <span style="font-size:14px;color:#5A5249">${c.region} · ${c.process}</span>
        <p style="margin:6px 0 0;font-size:14px;line-height:1.6;color:#4A433C">${c.desc}</p>
        <a href="#origen" data-ver-origen="${c.id}" style="font-size:13px;font-weight:600;letter-spacing:.04em;text-decoration:none;display:inline-flex;gap:6px;align-items:center;min-height:32px;color:#8E4A26">Ver ficha de origen ${flecha()}</a>
      </div>
      <div class="notes-reveal">
        <div style="display:flex;flex-direction:column;gap:10px;padding-top:4px">
          <span style="font-size:14px;font-style:italic">${c.notes}</span>
          <div style="display:grid;grid-template-columns:70px minmax(0,1fr);gap:8px 12px;align-items:center;font-size:12px;color:#5A5249">
            <span>Acidez</span><div class="meter"><i class="${c.acid}"></i></div>
            <span>Dulzor</span><div class="meter"><i class="${c.sweet}"></i></div>
            <span>Cuerpo</span><div class="meter"><i class="${c.body}"></i></div>
          </div>
        </div>
      </div>
      <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:16px;border-top:1px solid rgba(30,27,24,.12)">
        <span style="display:flex;flex-direction:column"><span style="font-weight:700;font-size:18px">${pesos(c.precio)}</span><span style="font-size:12px;color:#5A5249">${c.gramos} · en grano o molido</span></span>
        <button type="button" class="btn btn-dark btn-add" data-agregar="${c.id}">Agregar</button>
      </div>
    </article>`).join('');
}

document.getElementById('filtros').addEventListener('click', e => {
  const btn = e.target.closest('[data-filtro]');
  if (!btn) return;
  filtroActivo = btn.dataset.filtro;
  renderFiltros();
  renderCafes();
});

document.getElementById('grilla-cafes').addEventListener('click', e => {
  const link = e.target.closest('[data-ver-origen]');
  if (link) mostrarOrigen(link.dataset.verOrigen);
});

/* ---------- 3. FICHA DE ORIGEN: pestañas + mapa ---------- */
let origenActivo = 'et';

function mostrarOrigen(id) {
  origenActivo = id;
  const o = origenes.find(x => x.id === id) || origenes[0];

  document.getElementById('tabs-origen').innerHTML = origenes.map(x => `
    <button type="button" role="tab" aria-selected="${x.id === id}" class="otab ${x.id === id ? 'on' : ''}" data-origen-id="${x.id}">
      <span style="font-size:12px;letter-spacing:.22em;text-transform:uppercase">${x.num} · ${x.country}</span>
      <span class="serif" style="font-size:30px">${x.region}</span>
    </button>`).join('');

  document.getElementById('rutas').innerHTML = origenes.map(x =>
    `<path class="route ${x.id === id ? 'on' : ''}" d="${x.route}"></path>`).join('');

  document.getElementById('pines').innerHTML = origenes.map(x =>
    `<span class="pin ${x.pin} ${x.id === id ? 'on' : ''}"></span>`).join('');

  document.querySelectorAll('[data-origen]').forEach(el => {
    el.textContent = o[el.dataset.origen];
  });
}

document.getElementById('tabs-origen').addEventListener('click', e => {
  const btn = e.target.closest('[data-origen-id]');
  if (btn) mostrarOrigen(btn.dataset.origenId);
});

/* ---------- 4. CATAS: reservar ---------- */
const reservas = {};

function renderCatas() {
  const check = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12l5 5L20 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  document.getElementById('lista-catas').innerHTML = catas.map(k => {
    const hecho = !!reservas[k.id];
    return `
    <div class="cata">
      <div style="display:flex;flex-direction:column;gap:4px"><span class="serif" style="font-size:44px;line-height:1;color:#8E4A26">${k.num}</span><span style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#5A5249">${k.fecha}</span></div>
      <div style="display:flex;flex-direction:column;gap:8px;min-width:0">
        <h3 class="serif" style="margin:0;font-size:clamp(24px,2.4vw,34px);font-weight:500">${k.title}</h3>
        <span style="font-size:15px;line-height:1.6;color:#5A5249">${k.desc}</span>
        <span style="font-size:13px;font-weight:600;letter-spacing:.04em">${k.meta} · Cupos limitados</span>
      </div>
      <button type="button" class="btn ${hecho ? 'btn-done' : 'btn-dark'}" data-cata="${k.id}">${hecho ? check + ' Lugar reservado' : 'Reservar lugar'}</button>
    </div>`;
  }).join('');
}

document.getElementById('lista-catas').addEventListener('click', e => {
  const btn = e.target.closest('[data-cata]');
  if (!btn) return;
  reservas[btn.dataset.cata] = !reservas[btn.dataset.cata];
  renderCatas();
});

/* ---------- 5. CONTACTO: formulario ---------- */
const form = document.getElementById('form-contacto');
const gracias = document.getElementById('gracias');

form.addEventListener('submit', e => {
  e.preventDefault();
  form.hidden = true;
  gracias.hidden = false;
});

document.getElementById('otro-mensaje').addEventListener('click', () => {
  form.reset();
  gracias.hidden = true;
  form.hidden = false;
});

/* ---------- 6. PUNTOS INTERACTIVOS (Nosotros y Catas) ---------- */
// En celulares no hay "hover": al tocar un punto se abre su cartel.
document.querySelectorAll('.hot').forEach(p => {
  p.addEventListener('click', () => {
    const abierto = p.classList.contains('on');
    document.querySelectorAll('.hot').forEach(x => x.classList.remove('on'));
    if (!abierto) p.classList.add('on');
  });
});


/* ---------- 7. VIDEO: pausar / reproducir ---------- */
const video = document.getElementById('video-raiz');
const btnVideo = document.getElementById('btn-video');

function actualizarBotonVideo() {
  const pausado = video.paused;
  document.getElementById('ico-pausa').style.display = pausado ? 'none' : '';
  document.getElementById('ico-play').style.display = pausado ? '' : 'none';
  document.getElementById('txt-video').textContent = pausado ? 'Reproducir' : 'Pausar';
  btnVideo.setAttribute('aria-label', pausado ? 'Reproducir video' : 'Pausar video');
  video.parentElement.classList.toggle('paused', pausado);
}

btnVideo.addEventListener('click', () => {
  if (video.paused) video.play(); else video.pause();
});
video.addEventListener('play', actualizarBotonVideo);
video.addEventListener('pause', actualizarBotonVideo);

// Si la persona prefiere menos movimiento, el video arranca pausado
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.removeAttribute('autoplay');
  video.pause();
}

/* ---------- 8. CARRITO DE COMPRAS ---------- */
// Formato de precio en pesos argentinos: 12500 -> $12.500
function pesos(n) {
  return '$' + n.toLocaleString('es-AR');
}

const ENVIO_GRATIS_DESDE = 40000;
const COSTO_ENVIO = 3500;

// El carrito se guarda en el navegador para no perderlo al recargar
let carrito = [];
try { carrito = JSON.parse(localStorage.getItem('raiz-carrito')) || [];
  carrito = carrito.filter(x => productos.some(p => p.id === x.id)); } catch (e) { carrito = []; }

function guardarCarrito() {
  try { localStorage.setItem('raiz-carrito', JSON.stringify(carrito)); } catch (e) {}
}

const panel = document.getElementById('carrito');
const fondo = document.getElementById('carrito-fondo');

function abrirCarrito() {
  panel.classList.add('abierto');
  panel.setAttribute('aria-hidden', 'false');
  fondo.hidden = false;
  document.body.style.overflow = 'hidden';
}

function cerrarCarrito() {
  panel.classList.remove('abierto');
  panel.setAttribute('aria-hidden', 'true');
  fondo.hidden = true;
  document.body.style.overflow = '';
}

function mostrarAviso(texto) {
  const aviso = document.getElementById('aviso');
  aviso.textContent = texto;
  aviso.classList.add('visible');
  clearTimeout(mostrarAviso.t);
  mostrarAviso.t = setTimeout(() => aviso.classList.remove('visible'), 2200);
}

function agregarAlCarrito(id) {
  const item = carrito.find(x => x.id === id);
  if (item) item.cantidad++;
  else carrito.push({ id: id, cantidad: 1 });
  guardarCarrito();
  renderCarrito();
  const cafe = productos.find(c => c.id === id);
  mostrarAviso(cafe.name + ' agregado al carrito');
  const cont = document.getElementById('contador');
  cont.classList.remove('pop'); void cont.offsetWidth; cont.classList.add('pop');
}

function cambiarCantidad(id, cambio) {
  const item = carrito.find(x => x.id === id);
  if (!item) return;
  item.cantidad += cambio;
  if (item.cantidad <= 0) carrito = carrito.filter(x => x.id !== id);
  guardarCarrito();
  renderCarrito();
}

function renderCarrito() {
  const cantidadTotal = carrito.reduce((s, x) => s + x.cantidad, 0);
  const subtotal = carrito.reduce((s, x) => s + productos.find(c => c.id === x.id).precio * x.cantidad, 0);
  const envio = subtotal >= ENVIO_GRATIS_DESDE || subtotal === 0 ? 0 : COSTO_ENVIO;

  document.getElementById('contador').textContent = cantidadTotal;

  document.getElementById('carrito-items').innerHTML = carrito.map(x => {
    const c = productos.find(cafe => cafe.id === x.id);
    return `
    <li class="cart-item">
      <img src="${c.img}" alt="${c.alt}">
      <div style="display:flex;flex-direction:column;gap:4px;min-width:0">
        <span class="serif" style="font-size:20px">${c.name}</span>
        <span style="font-size:13px;color:#5A5249">${c.detalle}</span>
        <button type="button" class="quitar" data-quitar="${c.id}" style="align-self:flex-start">Quitar</button>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <span style="font-weight:700">${pesos(c.precio * x.cantidad)}</span>
        <div class="qty">
          <button type="button" data-menos="${c.id}" aria-label="Restar uno">−</button>
          <span>${x.cantidad}</span>
          <button type="button" data-mas="${c.id}" aria-label="Sumar uno">+</button>
        </div>
      </div>
    </li>`;
  }).join('');

  const vacio = carrito.length === 0;
  document.getElementById('carrito-vacio').hidden = !vacio;
  document.getElementById('carrito-items').hidden = vacio;
  document.getElementById('carrito-pie').hidden = vacio;
  document.getElementById('carrito-ok').hidden = true;

  document.getElementById('subtotal').textContent = pesos(subtotal);
  document.getElementById('envio').textContent = envio === 0 ? 'Gratis' : pesos(envio);
  document.getElementById('total').textContent = pesos(subtotal + envio);
  const falta = ENVIO_GRATIS_DESDE - subtotal;
  document.getElementById('envio-nota').textContent = falta > 0
    ? 'Te faltan ' + pesos(falta) + ' para el envío gratis'
    : '¡Tenés envío gratis!';
}

// Botones "Agregar" de las tarjetas
document.getElementById('grilla-cafes').addEventListener('click', e => {
  const btn = e.target.closest('[data-agregar]');
  if (btn) agregarAlCarrito(btn.dataset.agregar);
});

// Sumar, restar y quitar dentro del carrito
document.getElementById('carrito-items').addEventListener('click', e => {
  const mas = e.target.closest('[data-mas]');
  const menos = e.target.closest('[data-menos]');
  const quitar = e.target.closest('[data-quitar]');
  if (mas) cambiarCantidad(mas.dataset.mas, 1);
  if (menos) cambiarCantidad(menos.dataset.menos, -1);
  if (quitar) cambiarCantidad(quitar.dataset.quitar, -999);
});

document.getElementById('btn-carrito').addEventListener('click', abrirCarrito);
document.getElementById('cerrar-carrito').addEventListener('click', cerrarCarrito);
fondo.addEventListener('click', cerrarCarrito);
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarCarrito(); });
document.getElementById('ir-a-cafes').addEventListener('click', cerrarCarrito);

// Finalizar compra (simulado: en un sitio real acá iría el pago)
document.getElementById('finalizar').addEventListener('click', () => {
  carrito = [];
  guardarCarrito();
  document.getElementById('contador').textContent = 0;
  document.getElementById('carrito-items').hidden = true;
  document.getElementById('carrito-pie').hidden = true;
  document.getElementById('carrito-ok').hidden = false;
});
document.getElementById('seguir-comprando').addEventListener('click', () => {
  renderCarrito();
  cerrarCarrito();
});


/* ---------- TIENDA: filtros + productos ---------- */
let filtroTienda = 'todos';
function renderTienda() {
  const opciones = [{ id: 'todos', label: 'Todos' }, { id: 'cafe', label: 'Café en grano' }, { id: 'kit', label: 'Kits y experiencias' }];
  document.getElementById('filtros-tienda').innerHTML = opciones.map(f =>
    `<button type="button" class="pill ${f.id === filtroTienda ? 'on' : ''}" data-filtro-tienda="${f.id}">${f.label}</button>`).join('');
  document.getElementById('grilla-tienda').innerHTML = productos
    .filter(p => filtroTienda === 'todos' || p.tipo === filtroTienda)
    .map(p => `
    <article class="ccard fade-key" style="min-height:0">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="eyebrow" style="font-size:11px;color:#5A5249">${p.tipo === 'cafe' ? 'Café en grano' : 'Kits y experiencias'}</span>
        <span class="serif" style="font-size:14px;color:#8E4A26">${p.num}</span>
      </div>
      <div style="height:200px;border-radius:4px;position:relative;overflow:hidden;background:#2A2420">
        <img class="photo tone-img" src="${p.img}" alt="${p.alt}">
        <span class="serif" aria-hidden="true" style="position:absolute;right:12px;bottom:12px;width:40px;height:40px;border-radius:50%;background:rgba(244,239,230,.92);display:flex;align-items:center;justify-content:center;font-size:18px;color:#1E1B18">根</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <h3 class="serif" style="margin:0;font-size:24px;font-weight:500">${p.name}</h3>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#4A433C">${p.desc}</p>
        ${p.tipo === 'cafe' ? `<a href="#origen" data-ver-origen="${p.id}" style="font-size:13px;font-weight:600;text-decoration:none;color:#8E4A26;min-height:32px;display:inline-flex;align-items:center;gap:6px">Ver ficha de origen ${flecha()}</a>` : ''}
      </div>
      <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:16px;border-top:1px solid rgba(30,27,24,.12)">
        <span style="font-weight:700;font-size:18px">${pesos(p.precio)}</span>
        <button type="button" class="btn btn-dark btn-add" data-agregar="${p.id}">Agregar al carrito</button>
      </div>
    </article>`).join('');
}
document.getElementById('filtros-tienda').addEventListener('click', e => {
  const b = e.target.closest('[data-filtro-tienda]');
  if (!b) return;
  filtroTienda = b.dataset.filtroTienda;
  renderTienda();
});
document.getElementById('grilla-tienda').addEventListener('click', e => {
  const btn = e.target.closest('[data-agregar]');
  if (btn) agregarAlCarrito(btn.dataset.agregar);
  const link = e.target.closest('[data-ver-origen]');
  if (link) mostrarOrigen(link.dataset.verOrigen);
});

/* ---------- INICIO ---------- */
renderFiltros();
renderCafes();
mostrarOrigen(origenActivo);
renderCatas();
renderCarrito();
renderTienda();
