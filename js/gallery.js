export function initGallery() {
    const photos = [
        { src: 'FOTOS/foto1.jpg', label: 'Foto 1', title: 'Recuerdo 1', message: 'Aquí va tu mensaje dedicado para esta primera foto.' },
        { src: 'FOTOS/foto2.jpg', label: 'Foto 2', title: 'Recuerdo 2', message: 'Cada vez que veo esta foto vuelvo a sentir la misma calma a tu lado.' },
        { src: 'FOTOS/foto3.jpg', label: 'Foto 3', title: 'Recuerdo 3', message: 'Un instante favorito que guardo cerquita en el corazón.' },
        { src: 'FOTOS/foto4.jpg', label: 'Foto 4', title: 'Recuerdo 4', message: 'Contigo los días simples se vuelven inolvidables.' },
        { src: 'FOTOS/foto5.jpg', label: 'Foto 5', title: 'Recuerdo 5', message: 'Gracias por cada risa, cada abrazo y cada momento compartido.' },
        { src: 'FOTOS/foto6.jpg', label: 'Foto 6', title: 'Recuerdo 6', message: 'Por todo lo que ya hemos vivido y lo mucho que nos falta por recorrer.' },
        { src: 'FOTOS/foto7.jpg', label: 'Foto 7', title: 'Recuerdo 7', message: 'Hay miradas que dicen más que mil palabras, y esta es una de ellas.' },
        { src: 'FOTOS/foto8.jpg', label: 'Foto 8', title: 'Recuerdo 8', message: 'Mi lugar favorito siempre será el que compartimos tú y yo.' },
        { src: 'FOTOS/foto9.jpg', label: 'Foto 9', title: 'Recuerdo 9', message: 'Amo la complicidad que tenemos y cómo me haces sonreír sin intentarlo.' },
        { src: 'FOTOS/foto10.jpg', label: 'Foto 10', title: 'Recuerdo 10', message: 'Guardar este momento aquí es mi forma de revivir lo bonito que eres.' },
        { src: 'FOTOS/foto11.jpg', label: 'Foto 11', title: 'Recuerdo 11', message: 'Hoy, mañana y siempre, elijo seguir escribiendo nuestra historia contigo.' }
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