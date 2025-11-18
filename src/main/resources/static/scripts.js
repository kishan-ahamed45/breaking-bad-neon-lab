const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.25 });

const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
const sections = Array.from(document.querySelectorAll('section[id]'));

const progressTrack = document.querySelector('.progress-track');
const progressDot = document.querySelector('.progress-dot');

const updateProgress = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll ? window.scrollY / maxScroll : 0;
    progressTrack.style.transform = `scaleX(${progress})`;
    progressDot.style.transform = `translate(50%, -50%) scale(${progress > 0 ? 1 : 0})`;
};

const setActiveLink = () => {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    let currentId = '';

    sections.forEach((section) => {
        if (scrollPos >= section.offsetTop) {
            currentId = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
};

const parallaxHero = (event) => {
    const hero = document.querySelector('.hero-visual');
    if (!hero) return;

    const rect = hero.getBoundingClientRect();
    const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 20;
    const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 20;

    document.querySelectorAll('.hero-visual .character').forEach((img, index) => {
        const intensity = (index + 1) * 0.5;
        img.style.transform = `translate(${offsetX * intensity}px, ${offsetY * intensity}px)`;
    });
};

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.character-card, .panel, .spotlight-card').forEach(el => revealObserver.observe(el));
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    updateProgress();
    setActiveLink();

    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.addEventListener('mousemove', parallaxHero);
        heroVisual.addEventListener('mouseleave', () => {
            document.querySelectorAll('.hero-visual .character').forEach(img => {
                img.style.transform = 'translate(0, 0)';
            });
        });
    }
});

window.addEventListener('scroll', () => {
    updateProgress();
    setActiveLink();
});

