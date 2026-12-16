
// Shared interactions used across the website.
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    // Open and close the mobile navigation menu.
    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.textContent = isOpen ? "✕" : "☰";
        });
    }

    // Display the current year in the footer.
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Display the current date.
    const currentDate = document.getElementById("current-date");

    if (currentDate) {
        currentDate.textContent = new Date().toLocaleDateString("en-CA", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }
});
