(function () {
  // Repository Category Filter
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".repo-filter-btn"));
  var repoCards = Array.prototype.slice.call(document.querySelectorAll(".repo-card"));
  var countLabel = document.getElementById("repo-count-label");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      var visibleCount = 0;

      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.setAttribute("aria-pressed", active ? "true" : "false");
        if (active) {
          b.classList.add("bg-light-primary", "text-light-on-primary", "dark:bg-dark-primary", "dark:text-dark-on-primary");
          b.classList.remove("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        } else {
          b.classList.remove("bg-light-primary", "text-light-on-primary", "dark:bg-dark-primary", "dark:text-dark-on-primary");
          b.classList.add("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        }
      });

      repoCards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-category") === filter;
        if (match) {
          card.removeAttribute("hidden");
          card.classList.remove("hidden");
          card.style.display = "";
          visibleCount += 1;
        } else {
          card.setAttribute("hidden", "");
          card.classList.add("hidden");
          card.style.display = "none";
        }
      });

      if (countLabel) {
        countLabel.textContent = "Showing " + visibleCount + " of " + repoCards.length + " repositories";
      }
    });
  });
})();
