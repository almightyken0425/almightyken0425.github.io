// Keep English readable without JavaScript and pair each translation with its source.
(() => {
    const switcher = document.querySelector('.language-switcher');
    if (!switcher) return;

    const storageKey = 'portfolio-language';
    const buttons = switcher.querySelectorAll('[data-language]');
    const translations = [];

    document.querySelectorAll('[data-zh]').forEach(element => {
        translations.push({ element, english: element.textContent, chinese: element.dataset.zh });
    });

    ['content', 'alt', 'aria-label', 'href'].forEach(attribute => {
        document.querySelectorAll(`[data-zh-${attribute}]`).forEach(element => {
            translations.push({
                element,
                attribute,
                english: element.getAttribute(attribute),
                chinese: element.getAttribute(`data-zh-${attribute}`)
            });
        });
    });

    const setLanguage = language => {
        const isChinese = language === 'zh-Hant';
        document.documentElement.lang = language;
        translations.forEach(({ element, attribute, english, chinese }) => {
            const value = isChinese ? chinese : english;
            if (attribute) {
                element.setAttribute(attribute, value);
            } else {
                element.textContent = value;
            }
        });
        buttons.forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.language === language));
        });
    };

    let language = 'en';
    try {
        if (localStorage.getItem(storageKey) === 'zh-Hant') language = 'zh-Hant';
    } catch {
        // Language switching remains available when browser storage is blocked.
    }
    setLanguage(language);
    switcher.hidden = false;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const language = button.dataset.language;
            setLanguage(language);
            try {
                localStorage.setItem(storageKey, language);
            } catch {
                // Keep the current selection for this visit without persistence.
            }
        });
    });
})();

// Simple smooth scroll (no fancy effects)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
});

// Screenshot lightbox
const lightbox = document.getElementById('lightbox');

if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');

    const openLightbox = (src, alt) => {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('is-open');
        lightboxImg.src = '';
        document.body.style.overflow = '';
    };

    document.querySelectorAll('.app-gallery img').forEach(img => {
        img.addEventListener('click', () => openLightbox(img.src, img.alt));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
}
