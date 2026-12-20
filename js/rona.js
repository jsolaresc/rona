(function () {
  "use strict";

  var T = {
    es: {
      _title: "Rona Videogames",
      _desc: "Rona Videogames. Creadores de Quinze, un juego de cartas con baraja española.",
      "nav.juegos": "Juegos", "nav.contacto": "Contacto", "nav.privacidad": "Privacidad",
      idioma: "Cambiar idioma", bajar: "Ver juegos",
      "juegos.titulo": "Juegos",
      "quinze.tag1": "Cartas", "quinze.tag2": "Baraja española",
      "quinze.desc": "Un juego de cartas con baraja española. Armá manos que sumen 15, juntá Monos que cambian las reglas y llegá hasta el Jefe de cada nivel.",
      "quinze.play": "Google Play · próximamente", "quinze.privacidad": "Privacidad",
      "contacto.titulo": "Contacto",
      "contacto.texto": "Consultas, errores, prensa o soporte de nuestros juegos:",
      "contacto.copiar": "Copiar", "contacto.copiado": "¡Copiado!"
    },
    en: {
      _title: "Rona Videogames",
      _desc: "Rona Videogames. Makers of Quinze, a card game played with the Spanish deck.",
      "nav.juegos": "Games", "nav.contacto": "Contact", "nav.privacidad": "Privacy",
      idioma: "Change language", bajar: "See games",
      "juegos.titulo": "Games",
      "quinze.tag1": "Cards", "quinze.tag2": "Spanish deck",
      "quinze.desc": "A card game played with the Spanish deck. Build hands that add up to 15, collect Monos that bend the rules and make it to each level's Boss.",
      "quinze.play": "Google Play · coming soon", "quinze.privacidad": "Privacy",
      "contacto.titulo": "Contact",
      "contacto.texto": "Questions, bugs, press or support for our games:",
      "contacto.copiar": "Copy", "contacto.copiado": "Copied!"
    },
    pt: {
      _title: "Rona Videogames",
      _desc: "Rona Videogames. Criadores de Quinze, um jogo de cartas com baralho espanhol.",
      "nav.juegos": "Jogos", "nav.contacto": "Contato", "nav.privacidad": "Privacidade",
      idioma: "Mudar idioma", bajar: "Ver jogos",
      "juegos.titulo": "Jogos",
      "quinze.tag1": "Cartas", "quinze.tag2": "Baralho espanhol",
      "quinze.desc": "Um jogo de cartas com baralho espanhol. Monte mãos que somem 15, junte Monos que mudam as regras e chegue até o Chefe de cada nível.",
      "quinze.play": "Google Play · em breve", "quinze.privacidad": "Privacidade",
      "contacto.titulo": "Contato",
      "contacto.texto": "Dúvidas, erros, imprensa ou suporte dos nossos jogos:",
      "contacto.copiar": "Copiar", "contacto.copiado": "Copiado!"
    },
    fr: {
      _title: "Rona Videogames",
      _desc: "Rona Videogames. Créateurs de Quinze, un jeu de cartes avec le jeu espagnol.",
      "nav.juegos": "Jeux", "nav.contacto": "Contact", "nav.privacidad": "Confidentialité",
      idioma: "Changer de langue", bajar: "Voir les jeux",
      "juegos.titulo": "Jeux",
      "quinze.tag1": "Cartes", "quinze.tag2": "Jeu de cartes espagnol",
      "quinze.desc": "Un jeu de cartes avec le jeu espagnol. Formez des mains qui font 15, collectionnez des Monos qui changent les règles et atteignez le Boss de chaque niveau.",
      "quinze.play": "Google Play · bientôt", "quinze.privacidad": "Confidentialité",
      "contacto.titulo": "Contact",
      "contacto.texto": "Questions, bugs, presse ou assistance pour nos jeux :",
      "contacto.copiar": "Copier", "contacto.copiado": "Copié !"
    },
    it: {
      _title: "Rona Videogames",
      _desc: "Rona Videogames. Creatori di Quinze, un gioco di carte con il mazzo spagnolo.",
      "nav.juegos": "Giochi", "nav.contacto": "Contatti", "nav.privacidad": "Privacy",
      idioma: "Cambia lingua", bajar: "Vedi i giochi",
      "juegos.titulo": "Giochi",
      "quinze.tag1": "Carte", "quinze.tag2": "Mazzo spagnolo",
      "quinze.desc": "Un gioco di carte con il mazzo spagnolo. Componi mani che sommano 15, raccogli Monos che cambiano le regole e arriva fino al Boss di ogni livello.",
      "quinze.play": "Google Play · in arrivo", "quinze.privacidad": "Privacy",
      "contacto.titulo": "Contatti",
      "contacto.texto": "Domande, bug, stampa o assistenza per i nostri giochi:",
      "contacto.copiar": "Copia", "contacto.copiado": "Copiato!"
    }
  };

  // Las páginas legales existen en español e inglés: el resto de los idiomas usa la versión en inglés.
  var LEGAL = { privacidad: { es: "privacidad/", otro: "privacy/" } };

  var actual = "es";

  function guardar(l) { try { localStorage.setItem("rona-idioma", l); } catch (e) {} }
  function leer() { try { return localStorage.getItem("rona-idioma"); } catch (e) { return null; } }

  function aplicar(l) {
    if (!T[l]) l = "es";
    actual = l;
    var d = T[l];
    document.documentElement.lang = l;
    document.title = d._title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", d._desc);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (d[k] != null) el.setAttribute("aria-label", d[k]);
    });
    document.querySelectorAll("[data-legal]").forEach(function (el) {
      var r = LEGAL[el.getAttribute("data-legal")];
      if (r) el.setAttribute("href", l === "es" ? r.es : r.otro);
    });

    var cod = document.querySelector(".idioma-cod");
    if (cod) cod.textContent = l.toUpperCase();
    document.querySelectorAll(".idioma-lista [data-lang]").forEach(function (b) {
      b.setAttribute("aria-checked", b.getAttribute("data-lang") === l ? "true" : "false");
    });
  }

  // Idioma inicial: ?lang= en la URL, si no el elegido antes, si no español.
  var param = null;
  try { param = new URLSearchParams(location.search).get("lang"); } catch (e) {}
  aplicar((param && T[param]) ? param : (leer() || "es"));

  // Selector de idioma
  var caja = document.getElementById("idiomas");
  if (caja) {
    var btn = caja.querySelector(".idioma-btn");
    var lista = caja.querySelector(".idioma-lista");
    var abrir = function (si) {
      lista.hidden = !si;
      btn.setAttribute("aria-expanded", si ? "true" : "false");
      caja.classList.toggle("abierto", si);
      if (si) {
        var marcado = lista.querySelector('[aria-checked="true"]') || lista.querySelector("button");
        marcado.focus();
      }
    };
    btn.addEventListener("click", function (e) { e.stopPropagation(); abrir(lista.hidden); });
    lista.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang]");
      if (!b) return;
      var l = b.getAttribute("data-lang");
      aplicar(l); guardar(l); abrir(false); btn.focus();
    });
    lista.addEventListener("keydown", function (e) {
      var items = Array.prototype.slice.call(lista.querySelectorAll("button"));
      var i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });
    document.addEventListener("click", function (e) { if (!caja.contains(e.target)) abrir(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lista.hidden) { abrir(false); btn.focus(); }
    });
  }

  // Barra con fondo al scrollear
  var barra = document.getElementById("barra");
  var marcar = function () { if (barra) barra.classList.toggle("scrolleada", window.scrollY > 12); };
  marcar();
  window.addEventListener("scroll", marcar, { passive: true });

  // Copiar mail
  var copiar = document.getElementById("copiar");
  if (copiar) {
    copiar.addEventListener("click", function () {
      var mail = "ronavideogames@gmail.com";
      var ok = function () {
        copiar.textContent = T[actual]["contacto.copiado"];
        copiar.classList.add("hecho");
        setTimeout(function () {
          copiar.textContent = T[actual]["contacto.copiar"];
          copiar.classList.remove("hecho");
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(ok, function () {});
      }
    });
  }

  // Aparición suave al scrollear
  var rev = document.querySelectorAll(".revelar");
  if (document.documentElement.classList.contains("con-revelar")) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    rev.forEach(function (el) { io.observe(el); });
  }
})();
