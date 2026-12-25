(function () {
  // Pill Selectors
  var selectedTz = "US Eastern / Pacific";
  var selectedRole = "Technical & Customer Support";

  var nameInput = document.getElementById("inq-name");
  var companyInput = document.getElementById("inq-company");
  var notesInput = document.getElementById("inq-notes");
  var sendMailtoBtn = document.getElementById("send-mailto-btn");
  var openGmailBtn = document.getElementById("open-gmail-btn");
  var helperNote = document.getElementById("mailto-helper-note");

  function buildBrief() {
    var rawName = (nameInput && nameInput.value || "").trim();
    var rawCompany = (companyInput && companyInput.value || "").trim();
    var rawNotes = (notesInput && notesInput.value || "").trim();

    var subject = "Inquiry: " + selectedRole + (rawCompany ? " \u2014 " + rawCompany : "");

    var intro = "I came across your portfolio and would like to inquire about a " +
      selectedRole + " opportunity" +
      (rawCompany ? " with " + rawCompany : "") +
      ", aligned to the " + selectedTz + " timezone.";

    var detailsParagraph;
    if (!rawNotes) {
      detailsParagraph = "We would love to share more about our support queue, core tools, and target start date to see how your experience can support our day-to-day operations.";
    } else if (!/[.!?]$/.test(rawNotes) && !/\n/.test(rawNotes) && rawNotes.split(/\s+/).length <= 7) {
      detailsParagraph = "Our workflow involves " + rawNotes + ", and we would love to discuss how your experience can support our day-to-day operations.";
    } else {
      detailsParagraph = /[.!?]$/.test(rawNotes) ? rawNotes : rawNotes + ".";
    }

    var closing = "Please let me know your current availability for a quick intro call and next steps.";

    var signOffLines = ["Best regards,"];
    if (rawName && rawCompany) {
      signOffLines.push(rawName);
      signOffLines.push(rawCompany);
    } else if (rawName) {
      signOffLines.push(rawName);
    } else if (rawCompany) {
      signOffLines.push(rawCompany + " Hiring Team");
    } else {
      signOffLines.push("[Your Name]");
    }

    var body = [
      "Hi Melanio,",
      intro,
      detailsParagraph,
      closing,
      signOffLines.join("\n")
    ].join("\n\n") + "\n";

    return { subject: subject, body: body };
  }

  function syncInquiryLinks() {
    var brief = buildBrief();
    if (sendMailtoBtn) {
      sendMailtoBtn.href = "mailto:casipong12345melanio@gmail.com?subject=" + encodeURIComponent(brief.subject) + "&body=" + encodeURIComponent(brief.body);
    }
    if (openGmailBtn) {
      openGmailBtn.href = "https://mail.google.com/mail/?view=cm&fs=1&to=casipong12345melanio@gmail.com&su=" + encodeURIComponent(brief.subject) + "&body=" + encodeURIComponent(brief.body);
    }
  }

  function wirePills(selector, onSelect) {
    var pills = Array.prototype.slice.call(document.querySelectorAll(selector));
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (p) {
          var active = p === pill;
          p.setAttribute("aria-pressed", active ? "true" : "false");
          if (active) {
            p.classList.add("bg-light-primary", "text-light-on-primary", "dark:bg-dark-primary", "dark:text-dark-on-primary");
            p.classList.remove("bg-light-surface-container-low", "dark:bg-dark-surface-container-high", "border", "border-light-outline-variant", "dark:border-dark-outline-variant", "text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
          } else {
            p.classList.remove("bg-light-primary", "text-light-on-primary", "dark:bg-dark-primary", "dark:text-dark-on-primary");
            p.classList.add("bg-light-surface-container-low", "dark:bg-dark-surface-container-high", "border", "border-light-outline-variant", "dark:border-dark-outline-variant", "text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
          }
        });
        onSelect(pill);
        syncInquiryLinks();
      });
    });
  }

  wirePills(".tz-pill", function (p) { selectedTz = p.getAttribute("data-tz") || selectedTz; });
  wirePills(".role-pill", function (p) { selectedRole = p.getAttribute("data-role") || selectedRole; });

  [nameInput, companyInput, notesInput].forEach(function (el) {
    if (el) {
      el.addEventListener("input", syncInquiryLinks);
      el.addEventListener("change", syncInquiryLinks);
    }
  });

  if (sendMailtoBtn) {
    sendMailtoBtn.addEventListener("mousedown", syncInquiryLinks);
    sendMailtoBtn.addEventListener("focus", syncInquiryLinks);
    sendMailtoBtn.addEventListener("click", function () {
      syncInquiryLinks();
      if (helperNote) {
        helperNote.removeAttribute("hidden");
      }
    });
  }

  if (openGmailBtn) {
    openGmailBtn.addEventListener("mousedown", syncInquiryLinks);
    openGmailBtn.addEventListener("focus", syncInquiryLinks);
    openGmailBtn.addEventListener("click", syncInquiryLinks);
  }

  syncInquiryLinks();

  var form = document.getElementById("hire-inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      syncInquiryLinks();
      if (sendMailtoBtn) sendMailtoBtn.click();
    });
  }

  var copyBriefBtn = document.getElementById("copy-brief-btn");
  var copyBriefLabel = document.getElementById("copy-brief-label");
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", function () {
      var brief = buildBrief();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText("Subject: " + brief.subject + "\n\n" + brief.body).then(function () {
          if (copyBriefLabel) copyBriefLabel.textContent = "Copied!";
          setTimeout(function () {
            if (copyBriefLabel) copyBriefLabel.textContent = "Copy Inquiry Brief";
          }, 1800);
        }).catch(function () {});
      }
    });
  }

  var copyEmailBtn = document.getElementById("copy-email-direct");
  var copyEmailLabel = document.getElementById("copy-email-direct-label");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText("casipong12345melanio@gmail.com").then(function () {
          if (copyEmailLabel) copyEmailLabel.textContent = "Copied!";
          setTimeout(function () {
            if (copyEmailLabel) copyEmailLabel.textContent = "Copy";
          }, 1800);
        }).catch(function () {});
      }
    });
  }
})();
