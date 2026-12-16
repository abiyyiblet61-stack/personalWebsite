// ===================================
// 1. MOBILE NAVIGATION MENU
// ===================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    const menuIsOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = menuIsOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", menuIsOpen);

});

// Close menu after clicking a navigation link

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ===================================
// 2. TYPING ANIMATION
// ===================================

const typingText = document.getElementById("typing-text");

const roles = [
    "Software Engineering Student",
    "Aspiring Web Developer",
    "Problem Solver"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent =
        currentRole.substring(0, characterIndex);

    let delay = deleting ? 45 : 90;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;
        delay = 1400;

    }

    else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        delay = 350;

    }

    setTimeout(typeRole, delay);

}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typeRole();
}


// ===================================
// 3. ACTIVE NAVIGATION
// ===================================

const pageSections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            navigationLinks.forEach(function (link) {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

pageSections.forEach(function (section) {
    sectionObserver.observe(section);
});


// ===================================
// 4. SCROLL REVEAL ANIMATION
// ===================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    // IMPORTANT: Observe ALL elements with the reveal class.
    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });

} else {

    revealItems.forEach(function (item) {
        item.classList.add("show");
    });

}


// ===================================
// 5. BACK TO TOP BUTTON
// ===================================

const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    backToTopButton.classList.toggle(
        "visible",
        window.scrollY > 400
    );

});

backToTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===================================
// 6. DARK / LIGHT THEME
// ===================================

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {

    document.body.setAttribute("data-theme", "light");

    themeToggle.textContent = "☾";

}

themeToggle.addEventListener("click", function () {

    const lightThemeIsActive =
        document.body.getAttribute("data-theme") === "light";

    if (lightThemeIsActive) {

        document.body.removeAttribute("data-theme");

        localStorage.setItem("portfolio-theme", "dark");

        themeToggle.textContent = "☼";

    } else {

        document.body.setAttribute("data-theme", "light");

        localStorage.setItem("portfolio-theme", "light");

        themeToggle.textContent = "☾";

    }

});


// ===================================
// 7. CONTACT FORM
// ===================================

const contactForm = document.getElementById("contact-form");

const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

    }

    const senderName =
        document.getElementById("sender-name").value.trim();

    const senderEmail =
        document.getElementById("sender-email").value.trim();

    const senderMessage =
        document.getElementById("sender-message").value.trim();

    const subject = encodeURIComponent(
        "Portfolio message from " + senderName
    );

    const body = encodeURIComponent(
        "Name: " + senderName +
        "\nEmail: " + senderEmail +
        "\n\n" + senderMessage
    );

    window.location.href =
        "mailto:abiyyiblet61@gmail.com?subject=" +
        subject + "&body=" + body;

    formNote.textContent =
        "Your email application should open with the message prepared.";

});


// ===================================
// 8. AUTOMATIC COPYRIGHT YEAR
// ===================================

document.getElementById("current-year").textContent =
    new Date().getFullYear();
