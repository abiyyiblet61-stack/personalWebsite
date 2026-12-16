const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const menuIsOpen = navLinks.classList.toggle("open");
        menuToggle.textContent = menuIsOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", menuIsOpen);
    });

    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    const pageSections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window && pageSections.length > 0) {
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
    }
}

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
    if (!typingText) {
        return;
    }

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentRole.substring(0, characterIndex);

    let delay = deleting ? 45 : 90;

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1400;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
    }

    setTimeout(typeRole, delay);
}

if (typingText && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typeRole();
}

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

    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });
} else {
    revealItems.forEach(function (item) {
        item.classList.add("show");
    });
}

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {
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
}

const themeToggle = document.getElementById("theme-toggle");

function syncThemeToggle(isLight) {
    if (!themeToggle) {
        return;
    }

    themeToggle.textContent = isLight ? "☼" : "☾";
    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );
}

if (themeToggle) {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const initiallyLight = savedTheme === "light";

    if (initiallyLight) {
        document.body.setAttribute("data-theme", "light");
    }

    syncThemeToggle(initiallyLight);

    themeToggle.addEventListener("click", function () {
        const lightThemeIsActive =
            document.body.getAttribute("data-theme") === "light";

        if (lightThemeIsActive) {
            document.body.removeAttribute("data-theme");
            localStorage.setItem("portfolio-theme", "dark");
            syncThemeToggle(false);
        } else {
            document.body.setAttribute("data-theme", "light");
            localStorage.setItem("portfolio-theme", "light");
            syncThemeToggle(true);
        }
    });
}

const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const nameInput = document.getElementById("sender-name");
        const emailInput = document.getElementById("sender-email");
        const messageInput = document.getElementById("sender-message");

        const senderName = nameInput ? nameInput.value.trim() : "";
        const senderEmail = emailInput ? emailInput.value.trim() : "";
        const senderMessage = messageInput ? messageInput.value.trim() : "";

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

        if (formNote) {
            formNote.textContent =
                "Your email application should open with the message prepared.";
        }
    });
}

const currentYearElement = document.getElementById("current-year");

if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}