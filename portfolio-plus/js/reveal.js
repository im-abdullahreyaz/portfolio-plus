// ==========================================
// Scroll Reveal Animation
// ==========================================

const revealElements = document.querySelectorAll(
    ".hero, section, .project-item, .service-card, .certificate-card, .skill-card, .contact-card, .resume-card, .info-card"
);

const revealOnScroll = () => {

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const revealTop = element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.classList.add("show");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);