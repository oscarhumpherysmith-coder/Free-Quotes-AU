(function () {
  var ALLOWED_AREAS = {
    Sydney: true,
    Newcastle: true,
    "Central Coast": true,
    Brisbane: true,
    Melbourne: true
  };
  var UNCOVERED = {
    single_item: true,
    small_job: true,
    rubbish: true
  };
  var UNCOVERED_MESSAGE =
    "E Team Removals only quotes for full home or office moves in Sydney, Newcastle, the Central Coast, Brisbane and Melbourne. They do not take single items, small jobs or rubbish removal, so this form cannot be used for that kind of request. Sorry about that.";

  var form = document.getElementById("quote-form");
  if (!form) return;

  var moveType = document.getElementById("move-type");
  var moveMsg = document.getElementById("move-type-message");
  var fromArea = document.getElementById("from-area");
  var toArea = document.getElementById("to-area");
  var submitBtn = form.querySelector("button[type='submit']");

  function uncovered() {
    return Boolean(moveType && UNCOVERED[moveType.value]);
  }

  function areaOk(select) {
    return Boolean(select && ALLOWED_AREAS[select.value]);
  }

  function updateMoveType() {
    var blocked = uncovered();
    if (moveMsg) {
      if (blocked) {
        moveMsg.textContent = UNCOVERED_MESSAGE;
        moveMsg.classList.remove("hidden");
      } else {
        moveMsg.textContent = "";
        moveMsg.classList.add("hidden");
      }
    }
    if (moveType) {
      moveType.setCustomValidity(blocked ? "E Team Removals does not quote for this type of job." : "");
    }
    if (submitBtn) submitBtn.disabled = blocked;
    return !blocked;
  }

  function checkAreas() {
    var ok = true;
    [fromArea, toArea].forEach(function (select) {
      if (!select) return;
      if (!select.value) {
        select.setCustomValidity("");
        return;
      }
      if (!areaOk(select)) {
        select.setCustomValidity("Please choose Sydney, Newcastle, Central Coast, Brisbane or Melbourne.");
        ok = false;
      } else {
        select.setCustomValidity("");
      }
    });
    return ok;
  }

  if (moveType) moveType.addEventListener("change", updateMoveType);
  if (fromArea) fromArea.addEventListener("change", checkAreas);
  if (toArea) toArea.addEventListener("change", checkAreas);

  form.addEventListener("submit", function (e) {
    var moveOk = updateMoveType();
    var areasOk = checkAreas();
    if (!moveOk || !areasOk) {
      e.preventDefault();
      if (!moveOk && moveType && moveType.scrollIntoView) {
        moveType.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });

  updateMoveType();
})();
