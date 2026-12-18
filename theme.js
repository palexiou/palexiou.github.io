// Set the theme before the stylesheet loads so navigation doesn't flash the other palette.
(() => {
  const key = "panos-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let choice;
  let toggle;

  function applyTheme() {
    const dark = choice ? choice === "dark" : system.matches;
    root.dataset.theme = dark ? "dark" : "light";
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  function readTheme() {
    try {
      const saved = localStorage.getItem(key);
      choice = saved === "light" || saved === "dark" ? saved : null;
    } catch {
      // Storage may be disabled. Keep any choice made on this page.
    }
    applyTheme();
  }

  readTheme();
  system.addEventListener("change", applyTheme);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) readTheme();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) readTheme();
  });

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector(".theme-toggle");
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      choice = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme();
      try {
        localStorage.setItem(key, choice);
      } catch {
        // The toggle still works for this page without storage.
      }
    });
  });
})();
