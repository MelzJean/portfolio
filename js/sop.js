(function () {
  // Interactive SOP Checklist Progress
  var checks = Array.prototype.slice.call(document.querySelectorAll(".sop-step-check"));
  var progressLabel = document.getElementById("sop-progress-label");
  var progressBar = document.getElementById("sop-progress-bar");
  var resetBtn = document.getElementById("sop-reset-btn");

  function updateProgress() {
    var done = checks.filter(function (c) { return c.checked; }).length;
    var total = checks.length || 1;
    if (progressLabel) progressLabel.textContent = done + " / " + total + " completed";
    if (progressBar) progressBar.style.transform = "scaleX(" + (done / total).toFixed(2) + ")";
  }

  checks.forEach(function (check) {
    check.addEventListener("change", updateProgress);
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      checks.forEach(function (c) { c.checked = false; });
      updateProgress();
    });
  }

  // Copy Welcome Email Template
  var copyBtn = document.getElementById("copy-email-btn");
  var copyLabel = document.getElementById("copy-email-label");
  var emailBody = document.getElementById("welcome-email-body");

  if (copyBtn && emailBody) {
    copyBtn.addEventListener("click", function () {
      var text = emailBody.innerText || emailBody.textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (copyLabel) copyLabel.textContent = "Copied!";
          setTimeout(function () {
            if (copyLabel) copyLabel.textContent = "Copy Template";
          }, 1800);
        }).catch(function () {});
      }
    });
  }
})();
