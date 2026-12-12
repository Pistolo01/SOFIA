const ESPACIO_ESPECIAL_CONFIG = {
    question: '¿Quieres seguir compartiendo tu vida conmigo?',
    modalTitle: 'Sabía que dirías que sí',
    specialMessage:
        'Gracias por elegirme cada día, mi amor. No hay nada en este mundo que me haga más feliz que caminar de tu mano, construir nuestro futuro y seguir compartiendo cada momento de mi vida contigo. Te quiero hoy, mañana y siempre.',
    noShrinkStep: 0.12,
    minNoScale: 0.44,
    yesGrowStep: 0.1,
    maxYesScale: 1.42,
    padding: 10,
    safetyGap: 14
};

export function initEspacioEspecial() {
    const viewEl = document.getElementById('view-espacio-especial');
    const arenaEl = document.getElementById('espacioArena');
    const yesBtn = document.getElementById('espacioYesBtn');
    const noBtn = document.getElementById('espacioNoBtn');
    const questionEl = viewEl?.querySelector('.ee-view__question');

    const modalEl = document.getElementById('espacioModal');
    const backdropEl = document.getElementById('espacioBackdrop');
    const closeBtnEl = document.getElementById('espacioCloseBtn');
    const modalTitleEl = document.getElementById('espacioModalTitle');
    const modalMessageEl = document.getElementById('espacioModalMessage');

    if (!viewEl || !arenaEl || !yesBtn || !noBtn || !modalEl) return;

    if (questionEl) {
        questionEl.textContent = ESPACIO_ESPECIAL_CONFIG.question;
    }
    if (modalMessageEl) {
        modalMessageEl.textContent = ESPACIO_ESPECIAL_CONFIG.specialMessage;
    }

    let noAttempts = 0;
    let yesScale = 1;
    let noScale = 1;
    let isFreeMoving = false;

    function getCenteredYesLeft() {
        const arenaWidth = arenaEl.clientWidth || 310;
        const baseWidth = yesBtn.offsetWidth || 118;
        return (arenaWidth - baseWidth) / 2;
    }

    function applyScalesAndYesPosition() {
        yesBtn.style.setProperty('--yes-scale', yesScale.toFixed(3));
        noBtn.style.setProperty('--no-scale', noScale.toFixed(3));

        if (isFreeMoving) {
            const centeredLeft = getCenteredYesLeft();
            yesBtn.style.setProperty('--yes-left', `${centeredLeft.toFixed(1)}px`);
        }
    }

    function resetButtons() {
        noAttempts = 0;
        yesScale = 1;
        noScale = 1;
        isFreeMoving = false;

        yesBtn.style.removeProperty('--yes-left');
        yesBtn.style.setProperty('--yes-scale', '1');

        noBtn.style.left = '';
        noBtn.style.top = '';
        noBtn.style.right = '';
        noBtn.style.bottom = '';
        noBtn.style.transform = '';
        noBtn.style.setProperty('--no-scale', '1');
    }

    function rectsOverlap(a, b, gap) {
        return !(
            a.right + gap <= b.left ||
            a.left - gap >= b.right ||
            a.bottom + gap <= b.top ||
            a.top - gap >= b.bottom
        );
    }

    function moveNoButtonSafely() {
        const arenaRect = arenaEl.getBoundingClientRect();
        const yesRect = yesBtn.getBoundingClientRect();

        const baseWidth = noBtn.offsetWidth || 118;
        const baseHeight = noBtn.offsetHeight || 46;
        const scaledWidth = baseWidth * noScale;
        const scaledHeight = baseHeight * noScale;

        const pad = ESPACIO_ESPECIAL_CONFIG.padding;
        const minLeft = pad + (scaledWidth - baseWidth) / 2;
        const maxLeft = arenaRect.width - pad - baseWidth - (scaledWidth - baseWidth) / 2;
        const minTop = pad + (scaledHeight - baseHeight) / 2;
        const maxTop = arenaRect.height - pad - baseHeight - (scaledHeight - baseHeight) / 2;

        const safeMinLeft = Math.min(minLeft, maxLeft);
        const safeMaxLeft = Math.max(minLeft, maxLeft);
        const safeMinTop = Math.min(minTop, maxTop);
        const safeMaxTop = Math.max(minTop, maxTop);

        const yesBox = {
            left: yesRect.left - arenaRect.left,
            top: yesRect.top - arenaRect.top,
            right: yesRect.right - arenaRect.left,
            bottom: yesRect.bottom - arenaRect.top
        };

        const currentLeft = parseFloat(noBtn.style.left) || safeMaxLeft;
        const currentTop = parseFloat(noBtn.style.top) || safeMinTop;

        let bestCandidate = null;
        let bestDistance = -1;

        for (let i = 0; i < 70; i++) {
            const candidateLeft =
                safeMinLeft + Math.random() * Math.max(0, safeMaxLeft - safeMinLeft);
            const candidateTop =
                safeMinTop + Math.random() * Math.max(0, safeMaxTop - safeMinTop);

            const candidateCenterX = candidateLeft + baseWidth / 2;
            const candidateCenterY = candidateTop + baseHeight / 2;
            const candidateBox = {
                left: candidateCenterX - scaledWidth / 2,
                top: candidateCenterY - scaledHeight / 2,
                right: candidateCenterX + scaledWidth / 2,
                bottom: candidateCenterY + scaledHeight / 2
            };

            const overlapsYes = rectsOverlap(
                candidateBox,
                yesBox,
                ESPACIO_ESPECIAL_CONFIG.safetyGap
            );
            const movedEnough =
                Math.hypot(candidateLeft - currentLeft, candidateTop - currentTop) >= 24;

            if (!overlapsYes && movedEnough) {
                bestCandidate = { left: candidateLeft, top: candidateTop };
                break;
            }

            if (!overlapsYes) {
                const yesCenterX = (yesBox.left + yesBox.right) / 2;
                const yesCenterY = (yesBox.top + yesBox.bottom) / 2;
                const dist = Math.hypot(
                    candidateCenterX - yesCenterX,
                    candidateCenterY - yesCenterY
                );
                if (dist > bestDistance) {
                    bestDistance = dist;
                    bestCandidate = { left: candidateLeft, top: candidateTop };
                }
            }
        }

        if (!bestCandidate) {
            const yesCenterX = (yesBox.left + yesBox.right) / 2;
            const arenaCenterX = arenaRect.width / 2;
            const fallbackLeft = yesCenterX < arenaCenterX ? safeMaxLeft : safeMinLeft;
            const fallbackTop =
                currentTop < (safeMinTop + safeMaxTop) / 2 ? safeMaxTop : safeMinTop;

            bestCandidate = { left: fallbackLeft, top: fallbackTop };
        }

        noBtn.style.left = `${bestCandidate.left.toFixed(1)}px`;
        noBtn.style.top = `${bestCandidate.top.toFixed(1)}px`;
        noBtn.style.transform = `scale(${noScale.toFixed(3)})`;
    }

    function handleNoClick(event) {
        event.preventDefault();
        noAttempts += 1;
        isFreeMoving = true;

        noScale = Math.max(
            ESPACIO_ESPECIAL_CONFIG.minNoScale,
            1 - noAttempts * ESPACIO_ESPECIAL_CONFIG.noShrinkStep
        );
        yesScale = Math.min(
            ESPACIO_ESPECIAL_CONFIG.maxYesScale,
            1 + noAttempts * ESPACIO_ESPECIAL_CONFIG.yesGrowStep
        );

        applyScalesAndYesPosition();

        const currentRect = noBtn.getBoundingClientRect();
        const arenaRect = arenaEl.getBoundingClientRect();
        noBtn.style.left = `${(currentRect.left - arenaRect.left).toFixed(1)}px`;
        noBtn.style.top = `${(currentRect.top - arenaRect.top).toFixed(1)}px`;
        noBtn.style.transform = `scale(${noScale.toFixed(3)})`;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                moveNoButtonSafely();
            });
        });
    }

    function openSuccessModal() {
        if (modalTitleEl) {
            const titleTextNode = modalTitleEl.querySelector('span:nth-child(2)');
            if (titleTextNode) {
                titleTextNode.textContent = ESPACIO_ESPECIAL_CONFIG.modalTitle;
            }
        }
        if (modalMessageEl) {
            modalMessageEl.textContent = ESPACIO_ESPECIAL_CONFIG.specialMessage;
        }
        modalEl.classList.add('is-open');
        modalEl.setAttribute('aria-hidden', 'false');
    }

    function closeSuccessModal() {
        modalEl.classList.remove('is-open');
        modalEl.setAttribute('aria-hidden', 'true');
        resetButtons();
    }

    noBtn.addEventListener('click', handleNoClick);
    yesBtn.addEventListener('click', openSuccessModal);
    closeBtnEl?.addEventListener('click', closeSuccessModal);
    backdropEl?.addEventListener('click', closeSuccessModal);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modalEl.classList.contains('is-open')) {
            closeSuccessModal();
        }
    });

    const observer = new MutationObserver(() => {
        if (!viewEl.classList.contains('is-active')) {
            closeSuccessModal();
        }
    });
    observer.observe(viewEl, { attributes: true, attributeFilter: ['class'] });

    resetButtons();
}