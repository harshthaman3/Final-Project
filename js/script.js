
// Shared interactions used across the website.
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");
    const themeButton = document.querySelector(".theme-toggle");

    // Open and close the mobile navigation menu.
    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.textContent = isOpen ? "✕" : "☰";
        });
    }

    // Switch between light and dark themes.
    if (themeButton) {
        themeButton.addEventListener("click", function () {
            document.body.classList.toggle("dark");
            themeButton.textContent =
                document.body.classList.contains("dark") ? "☀" : "◐";
        });
    }

    // Display the current year in the footer.
    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Filter cheat-sheet cards using the search field.
    const searchInput = document.querySelector(".cheat-search");
    const cards = document.querySelectorAll(".cheat-card");
    const noResults = document.querySelector(".no-results");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchText = searchInput.value.toLowerCase().trim();
            let visibleCount = 0;

            cards.forEach(function (card) {
                const matches = card.textContent
                    .toLowerCase()
                    .includes(searchText);

                card.hidden = !matches;

                if (matches) {
                    visibleCount++;
                }
            });

            if (noResults) {
                noResults.hidden = visibleCount !== 0;
            }
        });
    }

    // Copy the code example from a card.
    document.querySelectorAll(".copy-button").forEach(function (button) {
        button.addEventListener("click", async function () {
            const code = button.parentElement.querySelector("pre code").textContent;

            try {
                await navigator.clipboard.writeText(code);
                button.textContent = "Copied!";
            } catch (error) {
                button.textContent = "Select code to copy";
            }

            setTimeout(function () {
                button.textContent = "Copy example";
            }, 1600);
        });
    });

    // A small interactive JavaScript demonstration.
    const demoButton = document.getElementById("demo-button");
    const demoOutput = document.getElementById("demo-output");

    if (demoButton && demoOutput) {
        let clickCount = 0;

        demoButton.addEventListener("click", function () {
            clickCount++;

            demoOutput.textContent =
                "Great! You clicked the button " +
                clickCount +
                (clickCount === 1 ? " time." : " times.");
        });
    }
});
