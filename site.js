(function () {
  var page = document.body && document.body.getAttribute("data-page");
  if (!page || !window.LEAD_CONFIG) return;
  var cfg = window.LEAD_CONFIG[page];
  if (!cfg) return;

  var banner = document.getElementById("status-banner");
  var consentText = document.getElementById("consent-text");
  var consent = document.getElementById("consent");
  var continueBtn = document.getElementById("continue-btn");
  var embedWrap = document.getElementById("embed-wrap");
  var embedFrame = document.getElementById("partner-frame");
  var localForm = document.getElementById("quote-form");
  var formStatus = document.getElementById("form-status");

  function configured() {
    if (!cfg.partnerName) return false;
    if (cfg.mode === "link") return Boolean(cfg.url);
    if (cfg.mode === "embed") return Boolean(cfg.embedSrc);
    if (cfg.mode === "form") return Boolean(cfg.formAction);
    return false;
  }

  function setConsentCopy() {
    if (!consentText) return;
    var partner = cfg.partnerName || "one partner business (the name will be shown here before this page takes enquiries)";
    var extra = cfg.shareNote ? " " + cfg.shareNote : "";
    consentText.textContent =
      "I understand this page is run by Oscar Humphery-Smith (ABN 21 200 848 345), who is not a tradie and will not do the work himself. I consent to my details being shared with one partner business, " +
      partner +
      ", so I can be contacted with a quote." +
      extra +
      " I understand Oscar may be paid if my enquiry is passed on, and that I do not have to accept any quote.";
  }

  function live() {
    if (banner) {
      banner.className = "banner ready";
      banner.innerHTML = "<strong>Ready to request a quote.</strong> Please read the consent box and privacy notice first. Your details go to " + cfg.partnerName + " only through the path described below — not to a list of random businesses.";
    }
    if (cfg.mode === "link" && continueBtn) {
      continueBtn.classList.remove("hidden");
      continueBtn.textContent = "Continue to " + cfg.partnerName + " to request a quote";
      continueBtn.setAttribute("href", cfg.url);
    }
    if (cfg.mode === "form" && localForm) {
      localForm.classList.remove("hidden");
      localForm.setAttribute("action", cfg.formAction);
      localForm.removeAttribute("onsubmit");
      Array.prototype.forEach.call(localForm.querySelectorAll("[disabled]"), function (el) {
        if (el.id !== "continue-btn") el.removeAttribute("disabled");
      });
      if (formStatus) formStatus.classList.add("hidden");
    }
    if (consent) consent.removeAttribute("disabled");
  }

  function notLive() {
    if (banner) {
      banner.className = "banner";
      banner.innerHTML = "<strong>This page is not taking enquiries yet.</strong> A paying partner has not been connected. Please do not send personal details until a partner is named here and this notice changes.";
    }
    if (continueBtn) {
      continueBtn.classList.add("hidden");
    }
    if (embedWrap) embedWrap.classList.add("hidden");
    if (localForm) {
      Array.prototype.forEach.call(localForm.querySelectorAll("input, select, textarea, button"), function (el) {
        el.setAttribute("disabled", "disabled");
      });
    }
  }

  function updateCta() {
    var ok = configured() && consent && consent.checked;
    if (continueBtn) {
      if (ok && cfg.mode === "link") {
        continueBtn.removeAttribute("aria-disabled");
        continueBtn.classList.remove("is-disabled");
      } else {
        continueBtn.setAttribute("aria-disabled", "true");
        continueBtn.classList.add("is-disabled");
      }
    }
    if (cfg.mode === "embed" && embedWrap && embedFrame) {
      if (ok) {
        embedWrap.classList.remove("hidden");
        if (embedFrame.getAttribute("src") !== cfg.embedSrc) {
          embedFrame.setAttribute("src", cfg.embedSrc);
          embedFrame.setAttribute("title", "Quote form from " + cfg.partnerName);
        }
      } else {
        embedWrap.classList.add("hidden");
        embedFrame.removeAttribute("src");
      }
    }
  }

  setConsentCopy();
  if (configured()) live();
  else notLive();

  if (continueBtn) {
    continueBtn.addEventListener("click", function (e) {
      if (continueBtn.getAttribute("aria-disabled") === "true" || !consent || !consent.checked || !cfg.url) {
        e.preventDefault();
      }
    });
  }
  if (consent) consent.addEventListener("change", updateCta);
  updateCta();
})();
