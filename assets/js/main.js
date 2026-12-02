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

// GitHub ao vivo: busca os números na API pública. Se falhar (sem internet,
// limite de requisições), a página segue com os valores escritos no HTML.
(function () {
  var USER = "kiraadeveloper";
  var CACHE_KEY = "linknabio-gh";
  var MAX_AGE = 60 * 60 * 1000; // 1 hora

  function setAll(name, value) {
    document.querySelectorAll('[data-gh="' + name + '"]').forEach(function (el) {
      el.textContent = value;
    });
  }

  function show(name) {
    document.querySelectorAll('[data-gh-item="' + name + '"]').forEach(function (el) {
      el.hidden = false;
    });
  }

  function render(data) {
    if (typeof data.repos === "number") setAll("repos", String(data.repos));
    if (data.langs && data.langs.length) {
      setAll("langs-count", String(data.langs.length));
      setAll("langs", data.langs.slice(0, 3).join(" · "));
      show("langs");
    }
  }

  function readCache() {
    try {
      var raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return Date.now() - parsed.at < MAX_AGE ? parsed.data : null;
    } catch (e) { return null; }
  }

  function writeCache(data) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: data })); } catch (e) { /* sem cache */ }
  }

  function getJSON(url) {
    return fetch(url, { headers: { Accept: "application/vnd.github+json" } }).then(function (res) {
      if (!res.ok) throw new Error("GitHub API " + res.status);
      return res.json();
    });
  }

  var cached = readCache();
  if (cached) { render(cached); return; }
  if (!window.fetch) return;

  Promise.all([
    getJSON("https://api.github.com/users/" + USER),
    getJSON("https://api.github.com/users/" + USER + "/repos?per_page=100&sort=pushed")
  ]).then(function (results) {
    var counts = {};
    results[1].forEach(function (repo) {
      if (repo.fork || !repo.language) return;
      counts[repo.language] = (counts[repo.language] || 0) + 1;
    });
    var langs = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    var data = { repos: results[0].public_repos, langs: langs };
    render(data);
    writeCache(data);
  }).catch(function () { /* mantém os valores do HTML */ });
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
