const PARA_CUANDO_DATA = {
    triste: {
        label: 'Triste',
        icon: '♡',
        title: 'Cuando el día pesa un poco más',
        subtitle: 'Si hoy tienes ganas de llorar o el pecho apretado',
        messages: [
            'No tienes que ser fuerte todo el tiempo conmigo. Si hoy te sientes triste, aquí estoy para escucharte, acompañarte o simplemente quedarme cerquita mientras pasa la tormenta.',
            'A veces el corazón se cansa sin avisar, y está bien sentirlo. Respira despacio: no estás sola en esto, y tu tristeza jamás me molesta ni me aleja de ti.'
        ]
    },
    cansada: {
        label: 'Cansada',
        icon: '✦',
        title: 'Para cuando el cuerpo y la mente piden pausa',
        subtitle: 'Si hoy vienes agotada de tanto dar y resolver',
        messages: [
            'Ya hiciste bastante por hoy. Suelta un poco la carga, toma agüita, descansa los ojos y déjame recordarte lo mucho que admiro tu esfuerzo diario.',
            'Si hoy solo te alcanza para descansar, es más que suficiente. Mereces calma, apapachos y un espacio donde no tengas que demostrar nada.'
        ]
    },
    estresada: {
        label: 'Estresada',
        icon: '✿',
        title: 'Un respiro en medio del ruido',
        subtitle: 'Cuando la cabeza va muy rápido y todo parece mucho',
        messages: [
            'Inhala en cuatro tiempos, sostén dos, exhala suave. No tienes que resolver la vida entera en este minuto; vamos paso a paso, yo te acompaño.',
            'Cuando sientas que todo se amontona, recuerda que conmigo siempre hay un lugar tranquilo. Aquí cabe lo que sientes sin juicios.'
        ]
    },
    feliz: {
        label: 'Feliz',
        icon: '★',
        title: 'Que esa sonrisa no se apague',
        subtitle: 'Cuando el día viene bonito y brillan las ganas',
        messages: [
            'Verte bien o saber que estás contenta me alegra el alma entera. Guarda este momento, que tu alegría es de las cosas más bonitas de este mundo.',
            '¡Qué bonito que hoy te sientas así! Celebro cada risa tuya y me encanta ser testigo de lo increíble que eres cuando estás radiante.'
        ]
    },
    enojada: {
        label: 'Enojada',
        icon: '✦',
        title: 'Cuando algo te saca de quicio',
        subtitle: 'Si hoy el día te tiene molesta o con rabia',
        messages: [
            'Tienes todo el derecho a estar molesta cuando algo no sale bien. Desahógate con calma, que aquí no te juzgo ni te minimizo.',
            'Respira profundo, mi amor. Si necesitas espacio o si quieres contarme qué pasó para darte la razón y apapacharte, aquí estoy.'
        ]
    },
    sin_animo: {
        label: 'Sin ánimo',
        icon: '♡',
        title: 'Para los días de batería baja',
        subtitle: 'Cuando no hay ganas de nada pero igual importas',
        messages: [
            'No pasa nada si hoy no tienes ganas de hacer gran cosa. Quédate suave, ve a tu ritmo y recuerda que no tienes que forzar una sonrisa.',
            'Incluso en los días sin chispa ni ganas, sigues siendo lo más bonito para mí. Te acompaño sin presión.'
        ]
    }
};

export function initParaCuando() {
    const viewEl = document.getElementById('view-para-cuando');
    const gridEl = document.getElementById('paraCuandoGrid');
    const emptyHintEl = document.getElementById('paraCuandoEmptyHint');
    const cardEl = document.getElementById('paraCuandoCard');
    const iconEl = document.getElementById('paraCuandoIcon');
    const titleEl = document.getElementById('paraCuandoTitle');
    const subtitleEl = document.getElementById('paraCuandoSubtitle');
    const messageEl = document.getElementById('paraCuandoMessage');
    const nextBtnEl = document.getElementById('paraCuandoNextBtn');

    if (!viewEl || !gridEl || !cardEl || !messageEl) return;

    const moodButtons = Array.from(gridEl.querySelectorAll('[data-para-mood]'));
    let activeMood = null;
    let messageIndex = 0;

    function resetView() {
        activeMood = null;
        messageIndex = 0;
        cardEl.hidden = true;
        if (emptyHintEl) emptyHintEl.hidden = false;

        moodButtons.forEach((btn) => {
            btn.classList.remove('is-active');
            btn.setAttribute('aria-pressed', 'false');
        });
    }

    function renderActiveMood() {
        if (!activeMood || !PARA_CUANDO_DATA[activeMood]) {
            resetView();
            return;
        }

        const mood = PARA_CUANDO_DATA[activeMood];
        const pool = mood.messages;
        const safeIdx = ((messageIndex % pool.length) + pool.length) % pool.length;

        if (emptyHintEl) emptyHintEl.hidden = true;
        cardEl.hidden = false;

        if (iconEl) iconEl.textContent = mood.icon;
        if (titleEl) titleEl.textContent = mood.title;
        if (subtitleEl) subtitleEl.textContent = mood.subtitle;
        messageEl.textContent = pool[safeIdx];

        moodButtons.forEach((btn) => {
            const selected = btn.dataset.paraMood === activeMood;
            btn.classList.toggle('is-active', selected);
            btn.setAttribute('aria-pressed', String(selected));
        });
    }

    gridEl.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-para-mood]');
        if (!btn) return;

        const chosen = btn.dataset.paraMood;
        if (!PARA_CUANDO_DATA[chosen]) return;

        if (chosen === activeMood) {
            messageIndex += 1;
        } else {
            activeMood = chosen;
            messageIndex = 0;
        }
        renderActiveMood();
    });

    nextBtnEl?.addEventListener('click', () => {
        if (!activeMood) return;
        messageIndex += 1;
        renderActiveMood();
    });

    const observer = new MutationObserver(() => {
        if (!viewEl.classList.contains('is-active')) {
            resetView();
        }
    });
    observer.observe(viewEl, { attributes: true, attributeFilter: ['class'] });

    resetView();
}