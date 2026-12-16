document.addEventListener("DOMContentLoaded", function () {

  Mobile navigation menu
  const menuButton = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuButton && mainNav) {

    menuButton.addEventListener("click", function () {

      const isOpen = mainNav.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuButton.textContent = isOpen ? "×" : "☰";

    });

     Close menu after selecting a link
    mainNav.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        mainNav.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute("aria-label", "Open navigation");

        menuButton.textContent = "☰";

      });

    });
  }

   Filter destination cards
  const filterButtons = document.querySelectorAll(".filter-chip");
  const placeCards = document.querySelectorAll(".place-card");

  filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(function (item) {

        item.classList.remove("active");

        item.setAttribute("aria-pressed", "false");

      });

      button.classList.add("active");

      button.setAttribute("aria-pressed", "true");

      placeCards.forEach(function (card) {

        const matches =
          selectedFilter === "all" ||
          card.dataset.category === selectedFilter;

        card.hidden = !matches;

      });

    });

  });

   Back-to-top button
  const backToTop = document.querySelector(".back-to-top");

  if (backToTop) {

    window.addEventListener("scroll", function () {

      backToTop.classList.toggle("visible", window.scrollY > 350);

    });

    backToTop.addEventListener("click", function () {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }

});