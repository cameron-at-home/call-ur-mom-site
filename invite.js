// The invite page at /invite?code=K7Q4MZ. Shows the code only when it has the form the server
// makes (functions/src/inviteCode.ts in the app repo). The page never asks the server whether
// the code exists: the app checks it when it's entered. The code is only ever set as text.
(function () {
  "use strict";

  var INVITE_CODE = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{6}$/;
  var COPIED_SECONDS = 2;

  /**
   * The code from the link, normalized the way the server normalizes a typed code.
   *
   * @param {string} search The page's query string, e.g. "?code=k7q4-mz".
   * @returns {string|null} The code in capitals without spaces or dashes, or null when there's
   *     no code or it can't be an invite code.
   */
  function inviteCodeFrom(search) {
    var typed = new URLSearchParams(search).get("code");
    if (typed === null) return null;
    var code = typed.replace(/[\s-]/g, "").toUpperCase();
    return INVITE_CODE.test(code) ? code : null;
  }

  /** Selects the code on screen, so it can be copied by hand where the clipboard isn't available. */
  function selectCode(element) {
    var range = document.createRange();
    range.selectNodeContents(element);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function showInvite(code) {
    var codeValue = document.getElementById("code-value");
    var copyLabel = document.getElementById("copy-label");
    var resetTimer = null;

    codeValue.textContent = code;
    document.getElementById("code-in-step").textContent = code;
    document.getElementById("no-code").hidden = true;
    document.getElementById("invited").hidden = false;

    document.getElementById("copy-code").addEventListener("click", function () {
      if (!navigator.clipboard) {
        selectCode(codeValue);
        return;
      }
      navigator.clipboard.writeText(code).then(function () {
        copyLabel.textContent = "Copied";
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          copyLabel.textContent = "Copy code";
        }, COPIED_SECONDS * 1000);
      }, function () {
        selectCode(codeValue);
      });
    });
  }

  var code = inviteCodeFrom(window.location.search);
  if (code === null) {
    document.title = "Get call-ur-mom | call-ur-mom";
  } else {
    showInvite(code);
  }
})();
