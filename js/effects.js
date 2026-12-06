export function initEffects() {
    initEmbers();
    initNebulas();
}

function initEmbers() {
    const canvas = document.getElementById('embers-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    const colors = [
        'rgba(223, 182, 121,',
        'rgba(255, 165, 95,',
        'rgba(244, 150, 175,',
        'rgba(255, 225, 170,'
    ];

    class Ember {
        constructor() {
            this.reset(true);
        }

        reset(initial = false) {
            this.x = Math.random() * width;
            this.y = initial ? Math.random() * height : height + 10;
            this.size = Math.random() * 2.8 + 1.2;
            this.speedY = Math.random() * 0.7 + 0.25;
            this.swaySpeed = Math.random() * 0.02 + 0.008;
            this.swayAngle = Math.random() * Math.PI * 2;
            this.colorBase = colors[Math.floor(Math.random() * colors.length)];
            this.baseAlpha = Math.random() * 0.45 + 0.3;
            this.alpha = this.baseAlpha;
        }

        update() {
            this.y -= this.speedY;
            this.swayAngle += this.swaySpeed;
            this.x += Math.sin(this.swayAngle) * 0.45;
            this.alpha = Math.min(0.85, Math.max(0.15, this.baseAlpha + Math.sin(this.swayAngle * 2) * 0.2));

            if (this.y < -15) {
                this.reset(false);
            }
        }

        draw() {
            ctx.save();
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `${this.colorBase} ${this.alpha})`;
            ctx.shadowBlur = 10;
            ctx.shadowColor = `${this.colorBase} 0.8)`;
            ctx.fill();
            ctx.restore();
        }
    }

    const embers = Array.from({ length: 55 }, () => new Ember());

    function loop() {
        ctx.clearRect(0, 0, width, height);
        embers.forEach((ember) => {
            ember.update();
            ember.draw();
        });
        requestAnimationFrame(loop);
    }

    loop();
}

function initNebulas() {
    const orbs = [
        { baseX: 0.25, baseY: 0.28, radiusX: 0.22, radiusY: 0.16, speedX: 0.008, speedY: 0.006, phase: 0, size: 160, colorInner: 'rgba(255, 200, 115, 0.34)', colorOuter: 'rgba(255, 200, 115, 0)' },
        { baseX: 0.75, baseY: 0.45, radiusX: 0.24, radiusY: 0.20, speedX: -0.006, speedY: 0.009, phase: 1.8, size: 185, colorInner: 'rgba(244, 143, 177, 0.36)', colorOuter: 'rgba(244, 143, 177, 0)' },
        { baseX: 0.45, baseY: 0.72, radiusX: 0.26, radiusY: 0.15, speedX: 0.007, speedY: -0.007, phase: 3.4, size: 175, colorInner: 'rgba(255, 218, 155, 0.30)', colorOuter: 'rgba(255, 218, 155, 0)' },
        { baseX: 0.60, baseY: 0.22, radiusX: 0.18, radiusY: 0.18, speedX: -0.009, speedY: -0.005, phase: 5.0, size: 145, colorInner: 'rgba(235, 115, 145, 0.32)', colorOuter: 'rgba(235, 115, 145, 0)' }
    ];

    document.querySelectorAll('.card-canvas').forEach((cardCanvas) => {
        const ctx = cardCanvas.getContext('2d');
        let time = 0;

        function resizeCard() {
            cardCanvas.width = cardCanvas.offsetWidth || 360;
            cardCanvas.height = cardCanvas.offsetHeight || 600;
        }

        window.addEventListener('resize', resizeCard);
        resizeCard();

        function loop() {
            if (cardCanvas.offsetWidth && (cardCanvas.width !== cardCanvas.offsetWidth || cardCanvas.height !== cardCanvas.offsetHeight)) {
                resizeCard();
            }

            ctx.clearRect(0, 0, cardCanvas.width, cardCanvas.height);
            ctx.globalCompositeOperation = 'screen';

            orbs.forEach((orb) => {
                const x = cardCanvas.width * (orb.baseX + Math.sin(time * orb.speedX + orb.phase) * orb.radiusX);
                const y = cardCanvas.height * (orb.baseY + Math.cos(time * orb.speedY + orb.phase) * orb.radiusY);
                const currentSize = orb.size + Math.sin(time * 0.015 + orb.phase) * 18;

                const grad = ctx.createRadialGradient(x, y, 0, x, y, currentSize);
                grad.addColorStop(0, orb.colorInner);
                grad.addColorStop(0.55, orb.colorInner.replace(/0\.\d+\)/, '0.12)'));
                grad.addColorStop(1, orb.colorOuter);

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(x, y, currentSize, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.globalCompositeOperation = 'source-over';
            time += 1;
            requestAnimationFrame(loop);
        }

        loop();
    });
}