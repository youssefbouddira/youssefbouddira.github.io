(function () {
  var html = document.documentElement;
  var btn = document.getElementById("lang");

  function read() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem("lang", v); } catch (e) {}
  }
  function apply(lang) {
    html.lang = lang;
    btn.textContent = lang === "fr" ? "EN" : "FR";
    document.title = lang === "fr"
      ? "Youssef Bouddira – Consultant supervision et observabilité"
      : "Youssef Bouddira – Monitoring and observability consultant";
  }

  var initial = read() || ((navigator.language || "fr").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");
  apply(initial);

  btn.addEventListener("click", function () {
    var next = html.lang === "fr" ? "en" : "fr";
    apply(next);
    save(next);
  });
})();
