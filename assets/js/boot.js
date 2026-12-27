(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    root.setAttribute("data-theme", localStorage.getItem("theme") || "dark");
  } catch (e) {}

  var supported = ["en", "fr", "ru", "de"];
  var lang = "en";
  try {
    var param = new URLSearchParams(window.location.search).get("lang");
    if (param && supported.indexOf(param) !== -1) {
      lang = param;
      localStorage.setItem("lang", param);
    } else {
      var stored = localStorage.getItem("lang");
      if (stored && supported.indexOf(stored) !== -1) lang = stored;
    }
  } catch (e) {}
  root.setAttribute("lang", lang);
  window.CURRENT_LANG = lang;
})();
