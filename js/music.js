export function initMusic() {
    const defaultCover =
        'data:image/svg+xml;utf8,' +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
                <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#6b2d3e"/>
                        <stop offset="100%" stop-color="#2b0f18"/>
                    </linearGradient>
                </defs>
                <rect width="200" height="200" fill="url(#g)"/>
                <circle cx="100" cy="100" r="52" fill="none" stroke="#f6d59a" stroke-opacity="0.45" stroke-width="2"/>
                <text x="100" y="112" text-anchor="middle" fill="#f6d59a" font-size="42">♪</text>
            </svg>`
        );

    const tracks = [
        { title: 'Bello Love', artist: 'Feid / Lil Supa', cover: './PORTADAS/BELLO-LOVE.png', src: './CANCIONES/BELLOLOVE.mp3', quote: 'Me quedo contigo, yo jamás te abandonaría, a tu lado y te regalo toda mi vida, te abrazo si las noches se ponen sombrías.' },
        { title: 'A Susurros Suaves', artist: 'Rupatrupa', cover: './PORTADAS/A-SUSURROS-SUAVES.png', src: './CANCIONES/ASUSURROSSUAVES.mp3', quote: 'Si fuera azul, que me encierren en tus ojos, si fuera mar, moriría en tus orillas, mamá, enrédame en tu pelo, que el cielo eterno está encerrado en tu mirar' },
        { title: 'Como Tu', artist: 'Klibre / Zona Infame', cover: './PORTADAS/COMO-TU.png', src: './CANCIONES/COMOTU.mp3', quote: 'Una mujer como tú, que sea tan tú, que me quiera, que me mire y que me bese como tú.' },
        { title: 'Donde Nadie Pueda Ir', artist: 'Manuel Medrano', cover: './PORTADAS/DONDE-NADIE-PUEDA-IR.png', src: './CANCIONES/DONDENADIEPUEDAIR.mp3', quote: 'Tú eres la única que me pone a bailar, que me pone a sudar, la única que me pone la cabeza andar, el corazón a palpitar.' },
        { title: 'Eres', artist: 'Café Tacvba', cover: './PORTADAS/ERES.png', src: './CANCIONES/ERES.mp3', quote: 'Aquí estoy a tu lado, y espero aquí sentado hasta el final, no te has imaginado, lo que por tí esperado, pues eres, lo que yo amo en éste mundo, eso eres, cada minuto lo que pienso, eso eres, lo que más cuido en este mundo, eso eres.' },
        { title: 'La Vida En Un Beso', artist: 'WarCry', cover: './PORTADAS/LA-VIDA-EN-UN-BESO.png', src: './CANCIONES/LAVIDAENUNBESO.mp3', quote: 'Triste mortal, solamente su siervo, loco de amor, es su amor, lo que anhelo, mi bella flor, ruego a Dios, dame el valor, pues sin ella nada soy ni tengo.' },
        { title: 'Piel', artist: 'Tiago PZK / Ke Personajes', cover: './PORTADAS/PIEL.png', src: './CANCIONES/PIEL.mp3', quote: 'El cielo yo te podría bajar, pero eso no serviría de na, porque vos, bebé, sos una estrella, una mujer tan bella, como ella no hay.' },
        { title: 'Me Gustas Tu', artist: 'Manu Chao', cover: './PORTADAS/ME-GUSTAS-TU.png', src: './CANCIONES/MEGUSTASTU.mp3', quote: 'Me gusta la mañana, me gustas tú, me gusta el viento, me gustas tú, me gusta soñar, me gustas tú, me gusta la mar, me gustas tú.' },
        { title: 'Querer Querernos', artist: 'Canserbero', cover: './PORTADAS/QUERER-QUERERNOS.png', src: './CANCIONES/QUERERQUERERNOS.mp3', quote: 'A través de mis ojos tú te vieras, y en mi cuerpo sintieras lo que me inspiras, te vieras con sed de abrazarte, quisieras, ya que esa es la forma como estos ojos te miran.' },
        { title: 'Si Tu No Vas Yo tampoco', artist: 'Nanpa Basico / Apache', cover: './PORTADAS/SI-TU-NO-VAS-YO-TAMPOCO.png', src: './CANCIONES/SITUNOVASYOTAMPOCO.mp3', quote: 'Dime te amo flaco, no me digas te quiero, mai` por ti vivo, mai` por ti muero.' },
        { title: 'Tiroteo', artist: 'Marc Seguí / Rauw Alejandro / Pol Granch', cover: './PORTADAS/TIROTEO.png', src: './CANCIONES/TIROTEO.mp3', quote: 'Tú y yo, los dos juntitos frente al mar, sé por dónde quieres ir a parar, aunque mires así, no servirá, si es que nos entendemos sin hablar.' }
    ];

    const viewEl = document.getElementById('view-music');
    const trackEl = document.getElementById('music-track');
    const carouselEl = document.getElementById('music-carousel');
    const dotsWrap = document.getElementById('music-dots');
    const prevBtn = document.getElementById('music-prev-btn');
    const nextBtn = document.getElementById('music-next-btn');

    const modal = document.getElementById('music-player-modal');
    const backdrop = document.getElementById('player-modal-backdrop');
    const closeBtn = document.getElementById('player-close-btn');
    const minimizeBtn = document.getElementById('player-minimize-btn');
    const coverEl = document.getElementById('player-cover');
    const titleEl = document.getElementById('player-modal-title');
    const artistEl = document.getElementById('player-modal-artist');
    const seekEl = document.getElementById('player-seek');
    const currentTimeEl = document.getElementById('player-current-time');
    const durationEl = document.getElementById('player-duration');
    const prevTrackBtn = document.getElementById('player-prev-track');
    const playToggleBtn = document.getElementById('player-play-toggle');
    const nextTrackBtn = document.getElementById('player-next-track');
    const commentBtn = document.getElementById('player-comment-btn');

    const commentModal = document.getElementById('music-comment-modal');
    const commentBackdrop = document.getElementById('comment-modal-backdrop');
    const commentCloseBtn = document.getElementById('comment-modal-close');
    const commentTitleEl = document.getElementById('comment-modal-title');
    const commentArtistEl = document.getElementById('comment-modal-artist');
    const commentQuoteEl = document.getElementById('comment-modal-quote');

    const miniPlayerEl = document.getElementById('music-mini-player');
    const miniExpandEl = document.getElementById('mini-player-expand');
    const miniCoverEl = document.getElementById('mini-player-cover');
    const miniTitleEl = document.getElementById('mini-player-title');
    const miniArtistEl = document.getElementById('mini-player-artist');
    const miniPlayBtn = document.getElementById('mini-player-play');
    const miniCloseBtn = document.getElementById('mini-player-close');
    const miniProgressFillEl = document.getElementById('mini-player-progress-fill');

    if (!trackEl || !carouselEl || !modal) return;

    const audio = new Audio();
    audio.preload = 'metadata';

    let activeIndex = 0;
    let currentTrackIndex = null;
    let isSeeking = false;
    let isMinimized = false;
    let touchStartY = 0;

    const fmtNum = (i) => String(i + 1).padStart(2, '0');
    const fmtTime = (sec) => {
        if (!Number.isFinite(sec) || sec < 0) return '0:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${m}:${String(s).padStart(2, '0')}`;
    };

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

    function syncMiniProgress(pct = 0) {
        if (!miniProgressFillEl) return;
        const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
        miniProgressFillEl.style.width = `${clamped}%`;
    }

    function resetTrackProgressUI() {
        isSeeking = false;
        if (seekEl) seekEl.value = '0';
        if (currentTimeEl) currentTimeEl.textContent = '0:00';
        if (durationEl) durationEl.textContent = '0:00';
        syncMiniProgress(0);
    }

    function syncMiniPlayerTrack(idx) {
        const song = tracks[idx];
        if (!song) return;

        if (miniTitleEl) miniTitleEl.textContent = `${fmtNum(idx)} · ${song.title}`;
        if (miniArtistEl) miniArtistEl.textContent = song.artist;
        if (miniCoverEl) {
            miniCoverEl.src = song.cover || defaultCover;
            miniCoverEl.alt = `Portada de ${song.title}`;
        }
    }

    function showMiniPlayer() {
        if (!miniPlayerEl) return;
        const idx = currentTrackIndex ?? activeIndex;
        syncMiniPlayerTrack(idx);
        isMinimized = true;
        miniPlayerEl.classList.add('is-visible');
        miniPlayerEl.setAttribute('aria-hidden', 'false');
    }

    function hideMiniPlayer() {
        if (!miniPlayerEl) return;
        isMinimized = false;
        miniPlayerEl.classList.remove('is-visible');
        miniPlayerEl.setAttribute('aria-hidden', 'true');
    }

    function syncPlayUI() {
        const playing = !audio.paused && currentTrackIndex !== null;
        if (playToggleBtn) {
            playToggleBtn.textContent = playing ? '⏸' : '▶';
            playToggleBtn.setAttribute('aria-label', playing ? 'Pausar canción' : 'Reproducir canción');
        }
        if (miniPlayBtn) {
            miniPlayBtn.textContent = playing ? '⏸' : '▶';
            miniPlayBtn.setAttribute('aria-label', playing ? 'Pausar canción' : 'Reproducir canción');
        }
    }

    function syncModalTrack(idx) {
        const song = tracks[idx];
        if (!song) return;

        if (titleEl) titleEl.textContent = `${fmtNum(idx)} · ${song.title}`;
        if (artistEl) artistEl.textContent = song.artist;
        if (coverEl) {
            coverEl.src = song.cover || defaultCover;
            coverEl.alt = `Portada de ${song.title}`;
        }
        syncMiniPlayerTrack(idx);
    }

    function openCommentModal() {
        const idx = currentTrackIndex ?? activeIndex;
        const song = tracks[idx];
        if (!song || !commentModal) return;

        if (commentTitleEl) commentTitleEl.textContent = `${fmtNum(idx)} · ${song.title}`;
        if (commentArtistEl) commentArtistEl.textContent = song.artist;
        if (commentQuoteEl) commentQuoteEl.textContent = `“${song.quote}”`;

        commentModal.classList.add('is-open');
        commentModal.setAttribute('aria-hidden', 'false');
        commentCloseBtn?.focus();
    }

    function closeCommentModal() {
        if (!commentModal) return;
        commentModal.classList.remove('is-open');
        commentModal.setAttribute('aria-hidden', 'true');
    }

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
            const row = document.createElement('button');
            row.type = 'button';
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

    function openPlayerModal() {
        const idx = currentTrackIndex ?? activeIndex;
        syncModalTrack(idx);
        hideMiniPlayer();
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closePlayerModal() {
        closeCommentModal();
        hideMiniPlayer();
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        audio.pause();
        syncPlayUI();
    }

    function minimizePlayerModal() {
        closeCommentModal();
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        showMiniPlayer();
        syncPlayUI();
    }

    function togglePlayPause() {
        if (currentTrackIndex === null) {
            selectAndPlayTrack(activeIndex);
            return;
        }
        const song = tracks[currentTrackIndex];
        if (!song?.src) return;

        if (audio.paused) {
            audio.play().catch(() => {});
        } else {
            audio.pause();
        }
        syncPlayUI();
    }

    function selectAndPlayTrack(idx) {
        const total = tracks.length;
        const normalizedIdx = ((idx % total) + total) % total;
        const song = tracks[normalizedIdx];
        if (!song) return;

        const isNewTrack = currentTrackIndex !== normalizedIdx;

        currentTrackIndex = normalizedIdx;
        setIndex(normalizedIdx);
        syncModalTrack(normalizedIdx);
        openPlayerModal();

        if (isNewTrack) {
            audio.pause();
            resetTrackProgressUI();

            if (song.src) {
                audio.src = song.src;
                audio.currentTime = 0;
                audio.load();
            } else {
                audio.removeAttribute('src');
            }
        }

        if (song.src) {
            audio.play().catch(() => {});
        }
        syncPlayUI();
    }

    trackEl.addEventListener('click', (e) => {
        const item = e.target.closest('.music-view__item');
        if (!item) return;
        const idx = Number(item.dataset.index);
        selectAndPlayTrack(idx);
    });

    playToggleBtn?.addEventListener('click', togglePlayPause);
    miniPlayBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlayPause();
    });

    miniCloseBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        closePlayerModal();
    });

    miniExpandEl?.addEventListener('click', () => {
        if (!isMinimized) return;
        openPlayerModal();
    });

    miniExpandEl?.addEventListener('keydown', (e) => {
        if (!isMinimized) return;
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPlayerModal();
        }
    });

    prevTrackBtn?.addEventListener('click', () => {
        const base = currentTrackIndex ?? activeIndex;
        selectAndPlayTrack(base - 1);
    });

    nextTrackBtn?.addEventListener('click', () => {
        const base = currentTrackIndex ?? activeIndex;
        selectAndPlayTrack(base + 1);
    });

    seekEl?.addEventListener('input', () => {
        isSeeking = true;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            const pct = Number(seekEl.value) / 100;
            if (currentTimeEl) currentTimeEl.textContent = fmtTime(pct * audio.duration);
            syncMiniProgress(Number(seekEl.value));
        }
    });

    seekEl?.addEventListener('change', () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            const pct = Number(seekEl.value) / 100;
            audio.currentTime = pct * audio.duration;
            syncMiniProgress(pct * 100);
        }
        isSeeking = false;
    });

    audio.addEventListener('loadedmetadata', () => {
        if (durationEl) durationEl.textContent = fmtTime(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
        if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        if (!isSeeking) {
            if (seekEl) seekEl.value = String(pct);
            if (currentTimeEl) currentTimeEl.textContent = fmtTime(audio.currentTime);
        }
        syncMiniProgress(pct);
        if (durationEl) durationEl.textContent = fmtTime(audio.duration);
    });

    audio.addEventListener('play', syncPlayUI);
    audio.addEventListener('pause', syncPlayUI);
    audio.addEventListener('ended', () => {
        const base = currentTrackIndex ?? activeIndex;
        selectAndPlayTrack(base + 1);
    });

    commentBtn?.addEventListener('click', openCommentModal);
    commentCloseBtn?.addEventListener('click', closeCommentModal);
    commentBackdrop?.addEventListener('click', closeCommentModal);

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

    minimizeBtn?.addEventListener('click', minimizePlayerModal);
    closeBtn?.addEventListener('click', closePlayerModal);
    backdrop?.addEventListener('click', closePlayerModal);

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (commentModal?.classList.contains('is-open')) {
            closeCommentModal();
        } else if (modal.classList.contains('is-open')) {
            closePlayerModal();
        }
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
    syncPlayUI();
}