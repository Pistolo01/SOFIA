export function initGallery() {
    const photos = [
        { src: 'FOTOS/8.jpeg', label: 'Foto 1', title: 'TU ESENCIA', message: 'Tienes esa forma tan tuya de suavizarlo todo con solo estar presente.' },
        { src: 'FOTOS/15.jpeg', label: 'Foto 2', title: 'LO QUE ME GUSTA DE TI', message: 'Me enamora tu manera sincera de mirar y de hacerme sentir acompañado.' },
        { src: 'FOTOS/19.jpeg', label: 'Foto 3', title: 'TU LUZ PROPIA', message: 'Brillas sin esfuerzo, y a mí me encanta estar cerca para verlo.' },
        { src: 'FOTOS/3.jpeg', label: 'Foto 4', title: 'MI CARIÑO POR TI', message: 'Es un querer tranquilo, firme y hondo que crece sin pedir permiso.' },
        { src: 'FOTOS/11.jpeg', label: 'Foto 5', title: 'TU FORMA DE SER', message: 'Admiro tu ternura, tu fuerza y lo auténtica que eres en cada detalle.' },
        { src: 'FOTOS/12.jpeg', label: 'Foto 6', title: 'AMARTE ASÍ', message: 'Te quiero en lo grande y en lo pequeño, en los días claros y en los nublados.' },
        { src: 'FOTOS/4.jpeg', label: 'Foto 7', title: 'TODO LO QUE ERES', message: 'Cada rasgo tuyo, cada gesto y cada palabra me recuerdan por qué te elijo.' },
        { src: 'FOTOS/25.jpeg', label: 'Foto 8', title: 'MI LUGAR EN TI', message: 'Tener un espacio en tu vida es de los regalos más lindos que me han dado.' },
        { src: 'FOTOS/26.jpeg', label: 'Foto 9', title: 'QUIEN ERES PARA MÍ', message: 'Eres mi calma, mi alegría más cercana y la persona que quiero cuidar.' },
        { src: 'FOTOS/27.jpeg', label: 'Foto 10', title: 'ESTE AMOR', message: 'Lo que siento por ti no necesita adornos: es real, noble y profundo.' },
        { src: 'FOTOS/22.jpeg', label: 'Foto 11', title: 'SIEMPRE TÚ', message: 'Si algo tengo claro es lo mucho que te quiero y lo valiosa que eres para mí.' }
    ];

    const photoImg = document.getElementById('galleryPhotoImg');
    const photoPlaceholder = document.getElementById('galleryPhotoPlaceholder');
    const counterEl = document.getElementById('galleryCounter');
    const prevBtn = document.getElementById('galleryPrev');
    const nextBtn = document.getElementById('galleryNext');
    const dotsWrap = document.getElementById('galleryDots');
    const openBtn = document.getElementById('galleryOpenModal');

    const modal = document.getElementById('memoryModal');
    const backdrop = document.getElementById('memoryModalBackdrop');
    const closeBtn = document.getElementById('memoryModalClose');
    const modalTitle = document.getElementById('memoryModalTitle');
    const modalText = document.getElementById('memoryModalText');
    const miniImg = document.getElementById('memoryMiniImg');
    const miniPlaceholder = document.getElementById('memoryMiniPlaceholder');

    if (!photoImg || !dotsWrap || !modal) return;

    let currentIndex = 0;

    function setImageSource(imgEl, placeholderEl, src, label, alt) {
        imgEl.classList.remove('is-loaded');
        placeholderEl.style.display = 'flex';
        placeholderEl.textContent = label;
        imgEl.alt = alt;

        imgEl.onload = () => {
            placeholderEl.style.display = 'none';
            imgEl.classList.add('is-loaded');
        };
        imgEl.onerror = () => {
            imgEl.classList.remove('is-loaded');
            placeholderEl.style.display = 'flex';
        };

        imgEl.src = src;
        if (imgEl.complete && imgEl.naturalWidth > 0) {
            placeholderEl.style.display = 'none';
            imgEl.classList.add('is-loaded');
        }
    }

    const dotButtons = photos.map((photo, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gallery-view__dot';
        btn.setAttribute('aria-label', `Ir a ${photo.title}`);
        btn.addEventListener('click', () => {
            currentIndex = idx;
            render();
        });
        dotsWrap.appendChild(btn);
        return btn;
    });

    function render() {
        const item = photos[currentIndex];
        setImageSource(photoImg, photoPlaceholder, item.src, item.label, item.title);

        if (counterEl) {
            counterEl.textContent = `${currentIndex + 1} / ${photos.length}`;
        }

        dotButtons.forEach((btn, idx) => {
            const active = idx === currentIndex;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
    }

    function openModal() {
        const item = photos[currentIndex];
        modalTitle.textContent = item.title;
        modalText.textContent = item.message;
        setImageSource(miniImg, miniPlaceholder, item.src, item.label, item.title);

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        closeBtn?.focus();
    }

    function closeModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        openBtn?.focus();
    }

    prevBtn?.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + photos.length) % photos.length;
        render();
    });

    nextBtn?.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % photos.length;
        render();
    });

    openBtn?.addEventListener('click', openModal);
    closeBtn?.addEventListener('click', closeModal);
    backdrop?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });

    render();
}