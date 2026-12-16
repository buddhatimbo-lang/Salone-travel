document.addEventListener("DOMContentLoaded", () => {
    const chips = document.querySelectorAll(".filter-chip");
    const cards = document.querySelectorAll(".place-card");

    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            const filter = chip.dataset.filter;

            chips.forEach(c => {
                const on = c === chip;
                c.classList.toggle("active", on);
                c.setAttribute("aria-pressed", on);
            });

            cards.forEach(card => {
                const categories = (card.dataset.category || "").split(/\s+/);
                const show = filter === "all" || categories.includes(filter);
                card.style.display = show ? "" : "none";
            });
        });
    });
});