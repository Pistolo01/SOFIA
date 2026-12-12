const TIEMPO_CONFIG = {
  hablar: {
    titulo: 'Desde que empezamos a hablar',
    fecha: '30-09-2026',
    startIso: '2026-09-30T00:00:00',
    icono: '♡',
    mensaje:
      'Aquel chiste de la manilla me ha dado el regalo mas valioso que tengo hoy en mi vida, algo que quiero cuidar por el resto de mis días, y ese 30 de septiembre lo voy a llevar guardado siempre en mi corazón.'
  },
  novios: {
    titulo: 'Desde que somos novios',
    fecha: '11-11-2026',
    startIso: '2026-11-11T00:00:00',
    icono: '♡',
    mensaje:
      'Elegirnos cada día ha sido lo más bonito. Cada día, hora, minuto y segundo a tu lado construye la historia que más quiero vivir.'
  },
  mensajeInferior: 'Cada segundo a tu lado vale la pena'
};

function pad2(num) {
  return String(Math.max(0, num)).padStart(2, '0');
}

function calcularDiasHorasMinSeg(startDate, nowDate) {
  const diffMs = Math.max(0, nowDate.getTime() - startDate.getTime());
  const totalSegundos = Math.floor(diffMs / 1000);

  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) / 3600);
  const min = Math.floor((totalSegundos % 3600) / 60);
  const seg = totalSegundos % 60;

  return { dias, horas, min, seg };
}

export function initTiempo() {
  const fechaHablarEl = document.getElementById('tiempo-fecha-hablar');
  const fechaNoviosEl = document.getElementById('tiempo-fecha-novios');
  const footerMsgEl = document.getElementById('tiempo-footer-message');

  const hablarDiasEl = document.getElementById('hablar-dias');
  const hablarHorasEl = document.getElementById('hablar-horas');
  const hablarMinEl = document.getElementById('hablar-min');
  const hablarSegEl = document.getElementById('hablar-seg');

  const noviosDiasEl = document.getElementById('novios-dias');
  const noviosHorasEl = document.getElementById('novios-horas');
  const noviosMinEl = document.getElementById('novios-min');
  const noviosSegEl = document.getElementById('novios-seg');

  const modalEl = document.getElementById('tiempo-modal');
  const modalBackdropEl = document.getElementById('tiempo-modal-backdrop');
  const modalCloseBtn = document.getElementById('tiempo-modal-close');
  const modalIconEl = document.getElementById('tiempo-modal-icon');
  const modalTitleEl = document.getElementById('tiempo-modal-title');
  const modalDateEl = document.getElementById('tiempo-modal-date');
  const modalTextEl = document.getElementById('tiempo-modal-text');

  if (!hablarDiasEl || !noviosDiasEl) return;

  if (fechaHablarEl) fechaHablarEl.textContent = TIEMPO_CONFIG.hablar.fecha;
  if (fechaNoviosEl) fechaNoviosEl.textContent = TIEMPO_CONFIG.novios.fecha;
  if (footerMsgEl) footerMsgEl.textContent = TIEMPO_CONFIG.mensajeInferior;

  const startHablar = new Date(TIEMPO_CONFIG.hablar.startIso);
  const startNovios = new Date(TIEMPO_CONFIG.novios.startIso);

  function renderCounters() {
    const now = new Date();

    const h = calcularDiasHorasMinSeg(startHablar, now);
    hablarDiasEl.textContent = String(h.dias);
    hablarHorasEl.textContent = pad2(h.horas);
    hablarMinEl.textContent = pad2(h.min);
    hablarSegEl.textContent = pad2(h.seg);

    const n = calcularDiasHorasMinSeg(startNovios, now);
    noviosDiasEl.textContent = String(n.dias);
    noviosHorasEl.textContent = pad2(n.horas);
    noviosMinEl.textContent = pad2(n.min);
    noviosSegEl.textContent = pad2(n.seg);
  }

  function openModal(key) {
    const data = TIEMPO_CONFIG[key];
    if (!data || !modalEl) return;

    if (modalIconEl) modalIconEl.textContent = data.icono;
    if (modalTitleEl) modalTitleEl.textContent = data.titulo;
    if (modalDateEl) modalDateEl.textContent = data.fecha;
    if (modalTextEl) modalTextEl.textContent = data.mensaje;

    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-tiempo-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-open-tiempo-modal');
      openModal(key);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalBackdropEl) {
    modalBackdropEl.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl?.classList.contains('is-open')) {
      closeModal();
    }
  });

  renderCounters();
  setInterval(renderCounters, 1000);
}