// ================================
// TOGGLE FAQ ACCORDION
// ================================

/**
 * Função para alternar o estado de abertura/fechamento do accordion
 * @param {Element} button - O botão clicado
 */
function toggleFaq(button) {
    // Fecha todos os outros acordeões abertos
    const allQuestions = document.querySelectorAll('.faq-question');
    const allAnswers = document.querySelectorAll('.faq-answer');

    allQuestions.forEach((q) => {
        if (q !== button) {
            q.classList.remove('active');
        }
    });

    allAnswers.forEach((a) => {
        if (a.previousElementSibling !== button) {
            a.classList.remove('active');
        }
    });

    // Toggle do elemento clicado
    button.classList.toggle('active');
    const answer = button.nextElementSibling;
    answer.classList.toggle('active');
}

// ================================
// SCROLL ANIMATIONS
// ================================

/**
 * Detecta elementos na viewport e aplica animação de fade-in
 */
function observeElements() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Observa elementos: sobre, faq items
    const elementsToObserve = document.querySelectorAll(
        '.sobre-text, .grid-item, .faq-item'
    );

    elementsToObserve.forEach((el) => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ================================
// SMOOTH SCROLL ANCHOR LINKS
// ================================

/**
 * Implementa smooth scroll para links âncora
 */
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                });
            }
        });
    });
}

// ================================
// ACTIVE NAV LINK ON SCROLL
// ================================

/**
 * Marca o link de navegação ativo baseado na seção visível
 */
function activeNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.style.color = '';
            link.style.borderBottom = '';

            if (link.getAttribute('href').slice(1) === current) {
                link.style.color = 'var(--color-primary)';
                link.style.borderBottom = '2px solid var(--color-primary)';
            }
        });
    });
}

// ================================
// INIT
// ================================

document.addEventListener('DOMContentLoaded', () => {
    observeElements();
    smoothScroll();
    activeNavLink();

    // Log para debug
    console.log('✅ Landing page Dra. Riane Dantas carregada com sucesso!');
});

// ================================
// PRELOAD IMAGES
// ================================

/**
 * Otimiza o carregamento de imagens quando adicionadas
 */
function setupImageOptimization() {
    const images = document.querySelectorAll('img');

    images.forEach((img) => {
        img.loading = 'lazy';
        img.decoding = 'async';
    });
}

window.addEventListener('load', setupImageOptimization);