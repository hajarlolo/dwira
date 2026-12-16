/* DWIIRA contact dialog: copy address, open mail app, open Gmail.
   Load after i18n.js (needs window.t and the "langchange" event). */
(function () {
  // Change these two lines to your real business address.
  var USER = "lotfihajarlotfihajar", HOST = "gmail.com";
  var EMAIL = USER + "@" + HOST; // built in JS so it isn't plain text in the HTML

  var dlg = document.getElementById("mail-dialog");
  if (!dlg) return;

  var subjectEl = dlg.querySelector("#mail-subject");
  var bodyEl = dlg.querySelector("#mail-body");
  var nameEl = dlg.querySelector("#mail-name");
  var statusEl = dlg.querySelector("#mail-status");
  var copyBtn = dlg.querySelector("[data-mail-copy]");
  var appBtn = dlg.querySelector("[data-mail-app]");
  var gmailBtn = dlg.querySelector("[data-mail-gmail]");
  var copyLabel = copyBtn.querySelector("span");
  
  // On phones, mailto opens the mail app with the draft. The Gmail web link loses the prefill.
  if (window.matchMedia("(pointer: coarse) and (hover: none)").matches) {
    gmailBtn.style.display = "none";
  }

  var subjectDirty = false, bodyDirty = false, copyTimer = null;

  function tr(k) { return window.t ? window.t(k) : k; }

  // Show the address wherever the page asks for it
  document.querySelectorAll("[data-mail-address]").forEach(function (el) {
    el.textContent = EMAIL;
  });

  function fillDefaults() {
    if (!subjectDirty) subjectEl.value = tr("mail.subject.default");
    if (!bodyDirty) bodyEl.value = tr("mail.body.default");
    nameEl.placeholder = tr("mail.name.ph");
  }

  subjectEl.addEventListener("input", function () { subjectDirty = true; });
  bodyEl.addEventListener("input", function () { bodyDirty = true; });

  function buildBody() {
    var body = bodyEl.value.replace(/\s+$/, "");
    var name = nameEl.value.trim();
    if (name) body += "\n" + name;
    return body;
  }

  function links() {
    var s = encodeURIComponent(subjectEl.value);
    var b = encodeURIComponent(buildBody().replace(/\r?\n/g, "\r\n"));
    return {
      mailto: "mailto:" + EMAIL + "?subject=" + s + "&body=" + b,
      gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(EMAIL) +
        "&su=" + s + "&body=" + b
    };
  }

  function say(msg) { statusEl.textContent = msg || ""; }

  function resetCopyLabel() {
    copyLabel.textContent = tr("mail.copy");
    copyBtn.classList.remove("done");
  }

  function fallbackCopy() {
    var ta = document.createElement("textarea");
    ta.value = EMAIL;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    dlg.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { }
    dlg.removeChild(ta);
    return ok;
  }

  function copied(ok) {
    clearTimeout(copyTimer);
    if (ok) {
      copyLabel.textContent = tr("mail.copied");
      copyBtn.classList.add("done");
      say("");
      copyTimer = setTimeout(resetCopyLabel, 2000);
    } else {
      say(tr("mail.copyfail"));
    }
  }

  copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(
        function () { copied(true); },
        function () { copied(fallbackCopy()); }
      );
    } else {
      copied(fallbackCopy());
    }
  });

  // Links are built at click time so they always include the latest edits
  appBtn.addEventListener("click", function () {
    window.location.href = links().mailto;
  });
  gmailBtn.addEventListener("click", function () {
    window.open(links().gmail, "_blank", "noopener");
  });

  // Open / close
  function open() {
    fillDefaults();
    resetCopyLabel();
    say("");
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }
  function close() {
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
  }

  document.querySelectorAll("[data-mail-open]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      open();
    });
  });
  dlg.querySelectorAll("[data-mail-close]").forEach(function (b) {
    b.addEventListener("click", close);
  });
  // Click on the dark backdrop closes it (the padding lives on .mail-box, not the dialog)
  dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });

  // Keep defaults and labels in sync when the language changes
  document.addEventListener("langchange", function () {
    fillDefaults();
    resetCopyLabel();
    say("");
  });

  fillDefaults();
})();
