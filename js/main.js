// ---------- Theme ----------
const root = document.documentElement;
document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
});
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
});

// ---------- Nav ----------
const nav = document.getElementById('nav');
const toggle = document.getElementById('nav-toggle');
const links = document.getElementById('nav-links');

const setMenu = (open) => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    const fr = root.lang === 'fr';
    toggle.setAttribute('aria-label', open ? (fr ? 'Fermer le menu' : 'Close menu') : (fr ? 'Ouvrir le menu' : 'Open menu'));
};
toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setMenu(false); });

window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 8), { passive: true });

// Highlight the section in view
const navAnchors = [...links.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
navAnchors.forEach((a) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) sectionObserver.observe(target);
});

// ---------- Reveal on scroll ----------
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ---------- Bar chart tooltip ----------
const tip = document.getElementById('tooltip');
document.querySelectorAll('.bar-row').forEach((row) => {
    row.addEventListener('mousemove', (e) => {
        tip.textContent = row.dataset.tip;
        tip.hidden = false;
        const pad = 14;
        const w = tip.offsetWidth;
        const x = Math.min(e.clientX + pad, window.innerWidth - w - 8);
        tip.style.left = x + 'px';
        tip.style.top = (e.clientY + pad) + 'px';
    });
    row.addEventListener('mouseleave', () => { tip.hidden = true; });
});

// ---------- Figure lightbox ----------
const box = document.getElementById('lightbox');
const boxImg = box.querySelector('img');
document.querySelectorAll('.shot-img').forEach((btn) => {
    btn.addEventListener('click', () => {
        const img = btn.querySelector('img');
        boxImg.src = btn.dataset.full;
        boxImg.alt = img.alt;
        box.showModal();
    });
});
box.addEventListener('click', () => box.close());
