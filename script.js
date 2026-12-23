// Mobile navigation: show or hide the menu when the button is clicked.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    // The "open" class controls whether the links are visible on small screens.
    navLinks.classList.toggle("open");

    // Keep the accessibility state in sync with the menu.
    const menuIsOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", menuIsOpen);
    menuToggle.setAttribute("aria-label", menuIsOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the mobile menu after someone chooses a section.
const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

// Automatically show the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
