export function initMusic() {
    const tracks = [
        { title: 'Canción 1', artist: 'Artista 1', src: './CANCIONES/BELLOLOVE.mp3', quote: 'Frase especial dedicada para la canción 01.' },
        { title: 'Canción 2', artist: 'Artista 2', src: '', quote: 'Frase especial dedicada para la canción 02.' },
        { title: 'Canción 3', artist: 'Artista 3', src: '', quote: 'Frase especial dedicada para la canción 03.' },
        { title: 'Canción 4', artist: 'Artista 4', src: '', quote: 'Frase especial dedicada para la canción 04.' },
        { title: 'Canción 5', artist: 'Artista 5', src: '', quote: 'Frase especial dedicada para la canción 05.' },
        { title: 'Canción 6', artist: 'Artista 6', src: '', quote: 'Frase especial dedicada para la canción 06.' },
        { title: 'Canción 7', artist: 'Artista 7', src: '', quote: 'Frase especial dedicada para la canción 07.' },
        { title: 'Canción 8', artist: 'Artista 8', src: '', quote: 'Frase especial dedicada para la canción 08.' },
        { title: 'Canción 9', artist: 'Artista 9', src: '', quote: 'Frase especial dedicada para la canción 09.' },
        { title: 'Canción 10', artist: 'Artista 10', src: '', quote: 'Frase especial dedicada para la canción 10.' },
        { title: 'Canción 11', artist: 'Artista 11', src: '', quote: 'Frase especial dedicada para la canción 11.' }
    ];

    const viewEl = document.getElementById('view-music');
    const trackEl = document.getElementById('music-track');
    const carouselEl = document.getElementById('music-carousel');
    const dotsWrap = document.getElementById('music-dots');
    const prevBtn = document.getElementById('music-prev-btn');
    const nextBtn = document.getElementById('music-next-btn');

    const modal = document.getElementById('music-quote-modal');
    const backdrop = document.getElementById('music-modal-backdrop');
    const closeBtn = document.getElementById('music-modal-close');
    const modalSong = document.getElementById('music-modal-song');
    const modalArtist = document.getElementById('music-modal-artist');
    const modalQuote = document.getElementById('music-modal-quote');

    if (!trackEl || !carouselEl || !modal) return;

    const audio = new Audio();
    audio.preload = 'metadata';

    let activeIndex = 0;
    let playingIndex = null;
    let touchStartY = 0;

    const fmtNum = (i) => String(i + 1).padStart(2, '0');

    const dotButtons = dotsWrap
        ? tracks.map((song, idx) => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'music-view__dot';
              btn.setAttribute('aria-label', `Ir a ${song.title}`);
              btn.addEventListener('click', () => setIndex(idx));
              dotsWrap.appendChild(btn);
              return btn;
          })
        : [];

    function updatePositions() {
        const items = trackEl.querySelectorAll('.music-view__item');
        const total = tracks.length;

        items.forEach((item, idx) => {
            let diff = idx - activeIndex;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const absDiff = Math.abs(diff);
            const isActive = diff === 0;
            item.classList.toggle('is-active', isActive);

            if (absDiff > 2) {
                item.style.opacity = '0';
                item.style.pointerEvents = 'none';
                item.style.transform = `translate(-50%, calc(-50% + ${diff * 62}px)) scale(0.82)`;
                item.style.zIndex = '0';
            } else {
                const y = diff * 50;
                const scale = isActive ? 1 : Math.max(0.86, 1 - absDiff * 0.08);
                const opacity = isActive ? 1 : Math.max(0.35, 0.75 - absDiff * 0.2);

                item.style.opacity = String(opacity);
                item.style.pointerEvents = 'auto';
                item.style.transform = `translate(-50%, calc(-50% + ${y}px)) scale(${scale})`;
                item.style.zIndex = String(10 - absDiff);
            }
        });

        dotButtons.forEach((btn, idx) => {
            const active = idx === activeIndex;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    }

    function render() {
        trackEl.innerHTML = '';

        tracks.forEach((song, idx) => {
            const isPlaying = playingIndex === idx && !audio.paused;
            const row = document.createElement('div');
            row.className = 'music-view__item';
            row.dataset.index = String(idx);

            row.innerHTML = `
                <div class="music-view__meta">
                    <span class="music-view__num">${fmtNum(idx)}</span>
                    <div class="music-view__texts">
                        <span class="music-view__song">${song.title}</span>
                        <span class="music-view__artist">${song.artist}</span>
                    </div>
                </div>
                <div class="music-view__actions">
                    <button type="button" class="music-view__btn ${isPlaying ? 'is-playing' : ''}"
                        data-action="play" data-index="${idx}"
                        aria-label="${isPlaying ? 'Pausar' : 'Reproducir'} ${song.title}">
                        ${isPlaying ? '⏸' : '▶'}
                    </button>
                    <button type="button" class="music-view__btn"
                        data-action="quote" data-index="${idx}"
                        aria-label="Ver frase de ${song.title}">
                        💬
                    </button>
                </div>
            `;

            trackEl.appendChild(row);
        });

        updatePositions();
    }

    function setIndex(nextIdx) {
        const total = tracks.length;
        activeIndex = ((nextIdx % total) + total) % total;
        updatePositions();
    }

    function togglePlay(idx) {
        const song = tracks[idx];
        if (!song) return;

        setIndex(idx);

        if (playingIndex === idx && !audio.paused) {
            audio.pause();
            render();
            return;
        }

        if (playingIndex !== idx) {
            playingIndex = idx;
            if (song.src) audio.src = song.src;
        }

        if (song.src) {
            audio.play().catch(() => {});
        }

        render();
    }

    function openModal(idx) {
        const song = tracks[idx];
        if (!song) return;

        modalSong.textContent = `${fmtNum(idx)} · ${song.title}`;
        modalArtist.textContent = song.artist;
        modalQuote.textContent = `“${song.quote}”`;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        closeBtn?.focus();
    }

    function closeModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
    }

    trackEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (btn) {
            e.stopPropagation();
            const idx = Number(btn.dataset.index);
            if (btn.dataset.action === 'play') togglePlay(idx);
            if (btn.dataset.action === 'quote') openModal(idx);
            return;
        }

        const item = e.target.closest('.music-view__item');
        if (item) {
            const idx = Number(item.dataset.index);
            if (idx === activeIndex) togglePlay(idx);
            else setIndex(idx);
        }
    });

    prevBtn?.addEventListener('click', () => setIndex(activeIndex - 1));
    nextBtn?.addEventListener('click', () => setIndex(activeIndex + 1));

    carouselEl.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (Math.abs(e.deltaY) < 12) return;
        setIndex(activeIndex + (e.deltaY > 0 ? 1 : -1));
    }, { passive: false });

    carouselEl.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    carouselEl.addEventListener('touchend', (e) => {
        const deltaY = touchStartY - e.changedTouches[0].clientY;
        if (Math.abs(deltaY) > 28) {
            setIndex(activeIndex + (deltaY > 0 ? 1 : -1));
        }
    }, { passive: true });

    closeBtn?.addEventListener('click', closeModal);
    backdrop?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });

    audio.addEventListener('ended', () => {
        setIndex(activeIndex + 1);
        togglePlay(activeIndex);
    });

    if (viewEl) {
        const observer = new MutationObserver(() => {
            const isVisible =
                viewEl.classList.contains('is-active') ||
                getComputedStyle(viewEl).display !== 'none';
            if (isVisible) {
                activeIndex = 0;
                updatePositions();
            }
        });
        observer.observe(viewEl, { attributes: true, attributeFilter: ['class', 'style'] });
    }

    activeIndex = 0;
    render();
}