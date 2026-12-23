/* Portfolio interactions */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function setMenuOpen(open) {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    const icon = menuToggle.querySelector("i");
    if (icon) icon.className = `fas ${open ? "fa-xmark" : "fa-bars"}`;
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => setMenuOpen(!navMenu.classList.contains("active")));
    navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenuOpen(false)));
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") setMenuOpen(false);
    });
}

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light-mode");
function updateThemeButton() {
    const light = document.body.classList.contains("light-mode");
    const icon = themeToggle?.querySelector("i");
    if (icon) icon.className = `fas ${light ? "fa-sun" : "fa-moon"}`;
    themeToggle?.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} mode`);
    themeToggle?.setAttribute("aria-pressed", String(light));
}
updateThemeButton();
themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    localStorage.setItem("portfolio-theme", document.body.classList.contains("light-mode") ? "light" : "dark");
    updateThemeButton();
});

const currentYear = document.getElementById("currentYear");
if (currentYear) currentYear.textContent = new Date().getFullYear();

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");
function updateActiveLink() {
    const marker = window.scrollY + 180;
    let current = "";
    sections.forEach(section => {
        if (marker >= section.offsetTop && marker < section.offsetTop + section.offsetHeight) current = section.id;
    });
    navLinks.forEach(link => {
        const active = link.getAttribute("href") === `#${current}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
}
window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("load", updateActiveLink);

const revealElements = document.querySelectorAll(".section-heading, .about-text, .stat-card, .timeline-item, .project-card, .skill-category, .contact-box");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealElements.forEach(element => element.classList.add("is-visible"));
} else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}


const heroVideo = document.querySelector(".hero-video");
if (heroVideo) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        heroVideo.pause();
    } else {
        heroVideo.play().catch(() => {});
    }
}
