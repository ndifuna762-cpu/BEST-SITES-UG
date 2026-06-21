/* ============================================================
   BEST SITES — MAIN JS
   ============================================================ */

// ---- NAVBAR scroll effect ----
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ---- Mobile menu toggle ----
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        // Animate hamburger lines
        const spans = navToggle.querySelectorAll("span");
        const isOpen = navLinks.classList.contains("open");
        spans[0].style.transform = isOpen ? "translateY(7px) rotate(45deg)" : "";
        spans[1].style.opacity = isOpen ? "0" : "1";
        spans[2].style.transform = isOpen ? "translateY(-7px) rotate(-45deg)" : "";
    });
    // Close menu when a link is clicked
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.querySelectorAll("span").forEach(s => { s.style.transform = ""; s.style.opacity = "1"; });
        });
    });
}

// ---- Project filter tabs ----
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // Active state
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        projectCards.forEach(card => {
            if (filter === "all" || card.dataset.category === filter) {
                card.classList.remove("hidden");
                card.style.animation = "fadeInUp 0.4s ease both";
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

// ---- FAQ accordion ----
document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("open");
        // Close all
        document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
        // Open clicked if it was closed
        if (!isOpen) item.classList.add("open");
    });
});

// ---- Scroll reveal (simple intersection observer) ----
const reveals = document.querySelectorAll(
    ".project-card, .value-card, .pricing-card, .contact-card, .addon-item, .highlight-item"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

reveals.forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = `opacity 0.5s ${i * 0.05}s ease, transform 0.5s ${i * 0.05}s ease`;
    observer.observe(el);
});

// ---- Smooth scroll for # links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
}); 