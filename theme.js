// The light/dark switch. The page follows the device until someone chooses,
// and again when they choose what the device already has.
(function () {
  var root = document.documentElement, system = window.matchMedia("(prefers-color-scheme: dark)"), chosen = null;
  try { chosen = localStorage.getItem("theme"); } catch (e) {}
  if (chosen !== "light" && chosen !== "dark") chosen = null;
  function dark() { return chosen ? chosen === "dark" : system.matches; }
  root.style.colorScheme = chosen || "";
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector("[data-theme]");
    if (!b) return;
    function show() {
      var say = dark() ? "Switch to light" : "Switch to dark";
      b.setAttribute("aria-label", say);
      b.title = say;
      b.querySelector("path").setAttribute("d", b.getAttribute(dark() ? "data-sun" : "data-moon"));
    }
    b.addEventListener("click", function () {
      var want = dark() ? "light" : "dark";
      chosen = want === (system.matches ? "dark" : "light") ? null : want;
      root.style.colorScheme = chosen || "";
      try { if (chosen) localStorage.setItem("theme", chosen); else localStorage.removeItem("theme"); } catch (e) {}
      show();
    });
    if (system.addEventListener) system.addEventListener("change", show);
    show();
    b.hidden = false;
  });
})();
