// Tema claro/escuro: respeita a escolha salva e, se não houver, a preferência do sistema.
(function () {
  var root = document.documentElement;
  var button = document.getElementById("themeToggle");
  var KEY = "linknabio-theme";

  function readSaved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* sem storage, segue sem salvar */ }
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f6f6f8" : "#0b0b0f");
  }

  var saved = readSaved();
  var prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  apply(saved || (prefersLight ? "light" : "dark"));

  button.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    apply(next);
    save(next);
  });
})();

// Prévia do perfil de cada rede (.network): abre ao passar o mouse (CSS) e
// fixa/desfixa ao clicar ou tocar. Só uma prévia fica fixada por vez.
(function () {
  var networks = document.querySelectorAll(".network");

  function setOpen(box, open) {
    box.classList.toggle("open", open);
    var toggle = box.querySelector(".link-button");
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
  }

  networks.forEach(function (box) {
    var toggle = box.querySelector(".link-button");
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      var willOpen = !box.classList.contains("open");
      networks.forEach(function (other) { setOpen(other, false); });
      setOpen(box, willOpen);
    });
  });
})();
