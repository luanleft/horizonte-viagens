const App = {
    init() {
        this.setupIcons();
        this.setupScrollEffect();
        this.setupAnimations();
        this.setupForms();
    },

    setupIcons() {
        if (typeof lucide !== 'undefined') lucide.createIcons();
    },

    setupScrollEffect() {
        const nav = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 60) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    },

    setupAnimations() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        }
    },

    setupForms() {
        const form = document.querySelector('.contact-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                form.reset();
            });
        }
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());