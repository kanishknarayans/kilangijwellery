// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Sticky Header Transparency on Scroll
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = "rgba(243, 235, 227, 0.9)"; // Transparent Beige
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        } else {
            header.style.backgroundColor = "#F3EBE3"; // Solid Beige
            header.style.boxShadow = "none";
        }
    });

    // 2. Scroll Reveal Animation (Fade-in Up)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, observerOptions);

    // Select all sections to animate
    const sections = document.querySelectorAll("section");
    sections.forEach(section => {
        section.classList.add("fade-section");
        observer.observe(section);
    });
});