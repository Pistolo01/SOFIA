const PARA_CUANDO_DATA = {
    triste: {
        label: 'Triste',
        icon: '♡',
        title: 'Cuando el día pesa un poco más',
        subtitle: 'Si hoy tienes ganas de llorar o el pecho apretado',
        message: 'No tienes que ser fuerte todo el tiempo conmigo. Si hoy te sientes triste, aquí estoy para escucharte, acompañarte o simplemente quedarme cerquita mientras pasa la tormenta.'
    },
    cansada: {
        label: 'Cansada',
        icon: '✦',
        title: 'Para cuando el cuerpo y la mente piden pausa',
        subtitle: 'Si hoy vienes agotada de tanto dar y resolver',
        message: 'Ya hiciste bastante por hoy. Suelta un poco la carga, toma agüita, descansa los ojos y déjame recordarte lo mucho que admiro tu esfuerzo diario.'
    },
    estresada: {
        label: 'Estresada',
        icon: '✿',
        title: 'Un respiro en medio del ruido',
        subtitle: 'Cuando la cabeza va muy rápido y todo parece mucho',
        message: 'Inhala en cuatro tiempos, sostén dos, exhala suave. No tienes que resolver la vida entera en este minuto; vamos paso a paso, yo te acompaño.'
    },
    feliz: {
        label: 'Feliz',
        icon: '★',
        title: 'Que esa sonrisa no se apague',
        subtitle: 'Cuando el día viene bonito y brillan las ganas',
        message: 'Verte bien o saber que estás contenta me alegra el alma entera. Guarda este momento, que tu alegría es de las cosas más bonitas de este mundo.'
    },
    enojada: {
        label: 'Enojada',
        icon: '✦',
        title: 'Cuando algo te saca de quicio',
        subtitle: 'Si hoy el día te tiene molesta o con rabia',
        message: 'Tienes todo el derecho a estar molesta cuando algo no sale bien. Desahógate con calma, que aquí no te juzgo ni te minimizo.'
    },
    sin_animo: {
        label: 'Sin ánimo',
        icon: '♡',
        title: 'Para los días de batería baja',
        subtitle: 'Cuando no hay ganas de nada pero igual importas',
        message: 'No pasa nada si hoy no tienes ganas de hacer gran cosa. Quédate suave, ve a tu ritmo y recuerda que no tienes que forzar una sonrisa.'
    }
};

export function initParaCuando() {
    const viewEl = document.getElementById('view-para-cuando');
    const gridEl = document.getElementById('paraCuandoGrid');
    const modalEl = document.getElementById('paraCuandoModal');
    const backdropEl = document.getElementById('paraCuandoBackdrop');
    const closeBtnEl = document.getElementById('paraCuandoCloseBtn');
    const iconEl = document.getElementById('paraCuandoIcon');
    const titleEl = document.getElementById('paraCuandoTitle');
    const subtitleEl = document.getElementById('paraCuandoSubtitle');
    const messageEl = document.getElementById('paraCuandoMessage');

    if (!viewEl || !gridEl || !modalEl || !messageEl) return;

    const moodButtons = Array.from(gridEl.querySelectorAll('[data-para-mood]'));
    let activeMood = null;

    function closeModal() {
        activeMood = null;
        modalEl.classList.remove('is-open');
        modalEl.setAttribute('aria-hidden', 'true');

        moodButtons.forEach((btn) => {
            btn.classList.remove('is-active');
            btn.setAttribute('aria-pressed', 'false');
        });
    }

    function openMoodModal(moodKey) {
        const mood = PARA_CUANDO_DATA[moodKey];
        if (!mood) return;

        activeMood = moodKey;

        if (iconEl) iconEl.textContent = mood.icon;
        if (titleEl) titleEl.textContent = mood.title;
        if (subtitleEl) subtitleEl.textContent = mood.subtitle;
        messageEl.textContent = mood.message;

        moodButtons.forEach((btn) => {
            const selected = btn.dataset.paraMood === activeMood;
            btn.classList.toggle('is-active', selected);
            btn.setAttribute('aria-pressed', String(selected));
        });

        modalEl.classList.add('is-open');
        modalEl.setAttribute('aria-hidden', 'false');
    }

    gridEl.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-para-mood]');
        if (!btn) return;
        openMoodModal(btn.dataset.paraMood);
    });

    closeBtnEl?.addEventListener('click', closeModal);
    backdropEl?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modalEl.classList.contains('is-open')) {
            closeModal();
        }
    });

    const observer = new MutationObserver(() => {
        if (!viewEl.classList.contains('is-active')) {
            closeModal();
        }
    });
    observer.observe(viewEl, { attributes: true, attributeFilter: ['class'] });

    closeModal();
}