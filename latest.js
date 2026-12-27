// Asks GitHub for the newest release, to link straight to its files. If that
// does not work, the page stays as it is, with links to the release page.
(function () {
  var home = "https://github.com/emilyastranova/OpenOutpost/releases/download/";
  if (!window.fetch) return;
  fetch("https://api.github.com/repos/emilyastranova/OpenOutpost/releases/latest").then(function (r) {
    if (!r.ok) throw 0;
    return r.json();
  }).then(function (x) {
    var v = /^v(\d+\.\d+\.\d+)$/.exec(x.tag_name)[1], files = {}, all = true;
    x.assets.forEach(function (a) { if (a.browser_download_url.indexOf(home) === 0) files[a.name] = a.browser_download_url; });
    document.querySelectorAll("[data-file]").forEach(function (a) {
      var url = files["openoutpost-" + v + "-" + a.getAttribute("data-file")];
      if (!url) { all = false; return; }
      a.href = url;
      if (a.nextElementSibling) a.nextElementSibling.hidden = true;
    });
    document.querySelectorAll("[data-version]").forEach(function (e) { e.textContent = " " + v; });
    document.querySelector("[data-pick]").hidden = all;
  }).catch(function () {});
})();
