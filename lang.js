(function () {
  var html = document.documentElement;
  var params = new URLSearchParams(location.search);
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = params.get("lang") || saved ||
    ((navigator.language || "en").toLowerCase().indexOf("fi") === 0 ? "fi" : "en");
  if (lang !== "fi" && lang !== "en") lang = "en";
  function apply(l) {
    html.setAttribute("data-lang", l);
    html.setAttribute("lang", l);
    var b = document.querySelectorAll(".langsw button");
    for (var i = 0; i < b.length; i++) b[i].className = b[i].getAttribute("data-set") === l ? "on" : "";
    var t = document.querySelector("title[data-fi]");
    if (t) document.title = t.getAttribute("data-" + l);
  }
  apply(lang);
  document.addEventListener("click", function (e) {
    var l = e.target && e.target.getAttribute && e.target.getAttribute("data-set");
    if (!l) return;
    try { localStorage.setItem("lang", l); } catch (err) {}
    apply(l);
  });
})();
