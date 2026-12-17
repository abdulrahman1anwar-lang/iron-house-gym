
document.addEventListener("DOMContentLoaded", function () {

    console.log("IRON HOUSE SYSTEM ONLINE");

    // MOBILE MENU

    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", function() {

        item.classList.toggle("active");

    });

});
    });

    // CLOSE MENU AFTER CLICKING A LINK

    mainNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(
        ".about-content, .about-image, .section-heading, " +
        ".program-card, .trainer-card, .pricing-card, " +
        ".contact-container"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });


    // MEMBERSHIP SELECTION

    const planButtons = document.querySelectorAll("[data-plan]");
    const planSelect = document.getElementById("selected-plan");

    planButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            planSelect.value = this.dataset.plan;

        });

    });


    // CONTACT FORM DEMO

    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        formMessage.textContent =
            "Demo only: Your form is ready for backend integration.";

        formMessage.style.color = "#ff5a1f";

        contactForm.reset();

    });

});
