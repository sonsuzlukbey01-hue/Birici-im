class SurpriseView {
    constructor() {
        this.screens = {
            1: document.getElementById('screen-1'),
            2: document.getElementById('screen-2'),
            3: document.getElementById('screen-3'),
            4: document.getElementById('screen-4')
        };

        this.btnStart = document.getElementById('btn-start');
        this.btnContinue = document.getElementById('btn-continue');
        this.tulipsImg = document.getElementById('tulips-img'); 
        this.btnRestart = document.getElementById('btn-restart');
        
        this.flowerBox = document.getElementById('flower-box');
        this.heartContainer = document.getElementById('heart-container');
        this.finalLetterEl = document.getElementById('final-letter-text');

        this.startHeartGenerator();

        setTimeout(() => {
            this.screens[1].classList.add('show');
        }, 100);
    }

    renderScreen(screenNumber) {
        let activeScreen = null;
        
        Object.keys(this.screens).forEach(key => {
            if (this.screens[key].classList.contains('active')) {
                activeScreen = this.screens[key];
            }
        });

        const showNewScreen = () => {
            Object.keys(this.screens).forEach(key => {
                this.screens[key].classList.remove('active', 'show');
            });

            const newScreen = this.screens[screenNumber];
            if (newScreen) {
                newScreen.classList.add('active');
                void newScreen.offsetWidth;
                newScreen.classList.add('show');
            }
        };

        if (activeScreen) {
            activeScreen.classList.remove('show');
            setTimeout(showNewScreen, 400);
        } else {
            showNewScreen();
        }
    }

    renderBloom(isBloomed) {
        if (isBloomed) {
            this.flowerBox.classList.add('rabbit-approach');
            this.triggerFloralConfetti();
        } else {
            this.flowerBox.classList.remove('rabbit-approach');
        }
    }

    initTexts(finalLetter) {
        if (this.finalLetterEl) this.finalLetterEl.innerText = finalLetter;
    }

    startHeartGenerator() {
        const createHeart = () => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            
            if (Math.random() > 0.5) {
                heart.classList.add('purple');
            }

            heart.style.left = Math.random() * 100 + 'vw';
            const size = Math.random() * 25 + 25;
            heart.style.width = size + 'px';
            heart.style.height = size + 'px';
            
            const duration = Math.random() * 6 + 6;
            heart.style.animationDuration = duration + 's';

            this.heartContainer.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
        };

        for (let i = 0; i < 8; i++) { createHeart(); }
        setInterval(createHeart, 450);
    }

    triggerFloralConfetti() {
        if (typeof confetti === 'function') {
            const colors = ['#ef7a8b', '#fad1d8', '#e06576', '#7d3c80', '#4a0e4e', '#ffffff'];
            confetti({ particleCount: 70, angle: 60, spread: 55, origin: { x: 0.2, y: 0.65 }, colors: colors });
            confetti({ particleCount: 70, angle: 120, spread: 55, origin: { x: 0.8, y: 0.65 }, colors: colors });
        }
    }

    bindStartClick(handler) { this.btnStart.addEventListener('click', handler); }
    bindContinueClick(handler) { this.btnContinue.addEventListener('click', handler); }
    bindFlowerClick(handler) { this.tulipsImg.addEventListener('click', handler); } 
    bindRestartClick(handler) { this.btnRestart.addEventListener('click', handler); }
}