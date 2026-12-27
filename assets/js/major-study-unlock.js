(() => {
  const form = document.querySelector("[data-study-password]");
  if (!form) return;

  const input = form.querySelector("input");
  const toggle = form.querySelector("button");
  const status = form.querySelector('[role="status"]');
  const dialog = form.closest("[data-major-study-dialog]");
  const gate = form.closest("[data-major-study-gate]");
  const content = document.querySelector("[data-major-study-content]");
  const storageKey = (path) => `major-study-content:${path}`;

  let target;
  let payload;
  let timer;
  let revision = 0;

  function setVisible(visible) {
    input.type = visible ? "text" : "password";
    toggle.setAttribute("aria-label", visible ? "Hide password" : "Show password");
  }

  function cancelCheck() {
    clearTimeout(timer);
    revision++;
    status.textContent = "";
    input.removeAttribute("aria-invalid");
  }

  function reset() {
    cancelCheck();
    input.value = "";
    setVisible(false);
  }

  function showNote(html) {
    reset();
    gate.hidden = true;
    content.innerHTML = html;
    content.hidden = false;
    content.focus();
  }

  async function check() {
    cancelCheck();
    if (!input.value || (dialog && !dialog.open)) return;
    if (!window.MajorStudyCrypto || !payload) {
      status.textContent = "Unable to open this note.";
      return;
    }

    // Discard results if the input changed or the dialog was closed.
    const request = revision;
    let html;
    try {
      html = await window.MajorStudyCrypto.decrypt(input.value, payload);
    } catch {
      if (request !== revision) return;
      input.setAttribute("aria-invalid", "true");
      status.textContent = "Incorrect password.";
      return;
    }
    if (request !== revision) return;

    if (!dialog) {
      showNote(html);
      return;
    }
    if (!dialog.open) return;

    try {
      sessionStorage.setItem(storageKey(target.pathname), html);
      reset();
      dialog.close();
      location.assign(target.href);
    } catch {
      status.textContent = "Unable to open this note in the current browser session.";
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    check();
  });

  input.addEventListener("input", (event) => {
    cancelCheck();
    if (input.value && !event.isComposing) timer = setTimeout(check, 400);
  });

  toggle.addEventListener("click", () => {
    setVisible(input.type === "password");
    input.focus();
  });

  if (dialog) {
    document.querySelectorAll("[data-major-study-link]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        reset();
        target = link;
        payload = {
          salt: link.dataset.majorStudySalt,
          iv: link.dataset.majorStudyIv,
          ciphertext: link.dataset.majorStudyCiphertext,
        };
        dialog.setAttribute("aria-label", link.dataset.majorStudyTitle);
        dialog.showModal();
        input.focus();
      });
    });
    dialog.querySelector("[data-major-study-dialog-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", reset);
    return;
  }

  // Consume the one-time handoff from the feed, or unlock directly on this page.
  try {
    const key = storageKey(location.pathname);
    const html = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    if (html !== null) {
      showNote(html);
      return;
    }
  } catch {
    // Direct entry also works with browser storage disabled.
  }

  try {
    payload = JSON.parse(document.querySelector("[data-major-study-payload]").textContent);
  } catch {
    status.textContent = "This note is not configured correctly.";
    input.disabled = true;
  }
})();
