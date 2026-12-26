/* =================================
   RUTUJA HODE - PORTFOLIO SCRIPT
================================= */


/* 1. CURRENT YEAR UPDATE */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 2. SMOOTH SCROLLING */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* 3. ACTIVE NAVIGATION LINK */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".header nav a");

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveLink);


/* 4. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".project-card, .dashboard, .highlight, .profile-area, .hero-info"
);

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* 5. BUTTON CLICK EFFECT */

document.querySelectorAll(".btn-primary, .btn-light").forEach(button => {

    button.addEventListener("click", function () {

        this.classList.add("clicked");

        setTimeout(() => {
            this.classList.remove("clicked");
        }, 250);

    });

});


/* 6. NAVBAR SHADOW ON SCROLL */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (header) {

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

});


/* 7. CONSOLE MESSAGE */

console.log("Welcome to Rutuja Hode's Portfolio!");
console.log("Portfolio loaded successfully.");
/* JAVASCRIPT ANIMATIONS */

.reveal {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.6s ease, transform 0.6s ease;
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}

.header.scrolled {
    box-shadow: 0 5px 20px rgba(20, 45, 75, 0.12);
}

.header nav a.active {
    color: #285a91;
    font-weight: 800;
}

.btn-primary.clicked,
.btn-light.clicked {
    transform: scale(0.96);
}