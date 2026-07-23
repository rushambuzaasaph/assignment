// ======================================================
// Portfolio — Scroll & Interaction Effects
// ======================================================

/* ---- Navbar: add .scrolled class on scroll ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* ---- Reveal on scroll (Intersection Observer) ---- */
const revealEls = document.querySelectorAll(
    '.skill-card, .timeline-card, .project-card, .contact-card, .section-title, .section-sub, .section-label'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Stagger siblings slightly
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, 80 * i);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

/* ---- Profile photo fallback ---- */
const profilePhoto = document.getElementById('profile-photo');
const avatarFallback = document.getElementById('avatar-fallback');

if (profilePhoto) {
    profilePhoto.addEventListener('error', () => {
        profilePhoto.style.display = 'none';
        if (avatarFallback) avatarFallback.style.display = 'flex';
    });
    // If the src is a local absolute path that browsers can't load, trigger fallback
    if (!profilePhoto.src || profilePhoto.src === window.location.href) {
        profilePhoto.style.display = 'none';
        if (avatarFallback) avatarFallback.style.display = 'flex';
    }
}
