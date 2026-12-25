(function () {
  // Accessible Tabs / Filterable Work Samples
  var tabs = ["tab-all", "tab-support", "tab-sop", "tab-projects"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var allPanels = ["panel-support", "panel-sop", "panel-projects"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if (tabs.length && allPanels.length) {
    function activateTab(index) {
      var activeTab = tabs[index];
      if (!activeTab) return;
      var targetIds = (activeTab.getAttribute("aria-controls") || "").split(/\s+/).filter(Boolean);

      tabs.forEach(function (t, i) {
        var active = i === index;
        t.setAttribute("aria-selected", active ? "true" : "false");
        t.setAttribute("tabindex", active ? "0" : "-1");
        if (active) {
          t.classList.add("bg-light-primary", "text-light-on-primary", "dark:bg-dark-primary", "dark:text-dark-on-primary");
          t.classList.remove("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        } else {
          t.classList.remove("bg-light-primary", "text-light-on-primary", "dark:bg-dark-primary", "dark:text-dark-on-primary");
          t.classList.add("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        }
      });

      allPanels.forEach(function (panel) {
        var shouldShow = targetIds.indexOf(panel.id) !== -1;
        if (shouldShow) {
          panel.removeAttribute("hidden");
          panel.classList.remove("hidden", "panel-reveal");
          panel.style.display = "";
          void panel.offsetWidth;
          panel.classList.add("panel-reveal");
        } else {
          panel.setAttribute("hidden", "");
          panel.classList.add("hidden");
          panel.style.display = "none";
          panel.classList.remove("panel-reveal");
        }
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(index);
      });
      tab.addEventListener("keydown", function (e) {
        var nextIndex = null;
        if (e.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIndex = 0;
        else if (e.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          e.preventDefault();
          activateTab(nextIndex);
          tabs[nextIndex].focus();
        }
      });
    });
  }

  // Scroll Progress Bar & Active Nav Highlight
  var progressBar = document.getElementById("scroll-progress");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav-section]"));
  var sectionIds = ["services", "experience", "samples", "contact"];
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var ticking = false;

  function updateScrollUI() {
    ticking = false;
    var doc = document.documentElement;
    var maxScroll = doc.scrollHeight - window.innerHeight;
    if (progressBar) {
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    var currentId = null;
    var offset = window.scrollY + 140;
    sections.forEach(function (sec) {
      if (sec.offsetTop <= offset) currentId = sec.id;
    });

    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute("data-nav-section") === currentId;
      if (isMatch) {
        link.classList.add("text-light-secondary", "dark:text-dark-secondary");
        link.classList.remove("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
      } else {
        link.classList.remove("text-light-secondary", "dark:text-dark-secondary");
        link.classList.add("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
      }
    });
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  // Subtle Scroll Pop-In for Cards & Sections
  if ("IntersectionObserver" in window) {
    var revealTargets = Array.prototype.slice.call(document.querySelectorAll("main > section:not(#top) article, main > section:not(#top) aside"));
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("scroll-pop");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  // Interactive Hero Card Deck
  var deckCard = document.getElementById("snapshot-deck-card");
  if (deckCard) {
    var deckSlides = Array.prototype.slice.call(deckCard.querySelectorAll("[data-deck-slide]"));
    var deckDots = Array.prototype.slice.call(deckCard.querySelectorAll("[data-deck-dot]"));
    var deckEyebrow = document.getElementById("deck-eyebrow");
    var prevBtn = document.getElementById("deck-prev");
    var nextBtn = document.getElementById("deck-next");
    var deckLabels = [
      "01 / 03 \u2022 Snapshot",
      "02 / 03 \u2022 Track Record",
      "03 / 03 \u2022 Tech Stack"
    ];
    var currentDeckIndex = 0;

    function showDeckCard(nextIndex, direction) {
      var total = deckSlides.length;
      currentDeckIndex = (nextIndex + total) % total;

      deckSlides.forEach(function (slide, i) {
        if (i === currentDeckIndex) {
          slide.removeAttribute("hidden");
        } else {
          slide.setAttribute("hidden", "");
        }
      });

      deckDots.forEach(function (dot, i) {
        var active = i === currentDeckIndex;
        dot.setAttribute("aria-selected", active ? "true" : "false");
        if (active) {
          dot.classList.add("w-6", "bg-light-secondary-container", "dark:bg-dark-secondary");
          dot.classList.remove("w-2", "bg-light-outline/50", "dark:bg-dark-outline/50");
        } else {
          dot.classList.remove("w-6", "bg-light-secondary-container", "dark:bg-dark-secondary");
          dot.classList.add("w-2", "bg-light-outline/50", "dark:bg-dark-outline/50");
        }
      });

      if (deckEyebrow) {
        deckEyebrow.textContent = deckLabels[currentDeckIndex] || "";
      }

      deckCard.classList.remove("deck-deal-next", "deck-deal-prev");
      void deckCard.offsetWidth;
      deckCard.classList.add(direction === "prev" ? "deck-deal-prev" : "deck-deal-next");
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        showDeckCard(currentDeckIndex - 1, "prev");
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        showDeckCard(currentDeckIndex + 1, "next");
      });
    }

    deckDots.forEach(function (dot, i) {
      dot.addEventListener("click", function (e) {
        e.stopPropagation();
        showDeckCard(i, i < currentDeckIndex ? "prev" : "next");
      });
    });

    deckCard.addEventListener("click", function () {
      showDeckCard(currentDeckIndex + 1, "next");
    });

    deckCard.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        showDeckCard(currentDeckIndex + 1, "next");
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showDeckCard(currentDeckIndex - 1, "prev");
      }
    });
  }
})();
