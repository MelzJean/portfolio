(function () {
  var toggleBtn = document.getElementById("theme-toggle");
  var themeIcon = document.getElementById("theme-icon");

  function syncThemeUI() {
    var isDark = document.documentElement.classList.contains("dark");
    if (toggleBtn) toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    if (themeIcon) themeIcon.textContent = isDark ? "light_mode" : "dark_mode";
  }

  syncThemeUI();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var isDark = document.documentElement.classList.toggle("dark");
      try {
        localStorage.setItem("boss-mel-theme", isDark ? "dark" : "light");
      } catch (e) {}
      syncThemeUI();
    });
  }
})();
