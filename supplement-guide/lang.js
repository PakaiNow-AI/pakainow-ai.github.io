// Shows the block matching ?lang=, a saved choice, or the browser language.
(function () {
  var langs = ["en", "ms", "zh-Hans"];
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (langs.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem("lang"); if (langs.indexOf(s) >= 0) return s; } catch (e) {}
    var n = (navigator.language || "en").toLowerCase();
    return n.indexOf("zh") === 0 ? "zh-Hans" : (n.indexOf("ms") === 0 ? "ms" : "en");
  }
  function set(l) {
    document.documentElement.lang = l;
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.set === l); });
    var titles = document.body.dataset;
    if (titles[l.replace("-", "")]) document.title = titles[l.replace("-", "")];
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang button").forEach(function (b) { b.onclick = function () { set(b.dataset.set); }; });
    set(pick());
  });
})();
