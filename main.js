(function () {
  "use strict";
  var data = window.__BRAND__ || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.warn(e); } }
  function waLink(msg) {
    var num = String(data.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  document.documentElement.classList.add("js");

  // Enlaces de WhatsApp: usan el número de lib/manifest.js
  function initWhatsApp() {
    if (!data.whatsapp) return;
    $$("[data-wa-msg]").forEach(function (a) { a.href = waLink(a.getAttribute("data-wa-msg")); });
  }

  // Menú móvil
  function initMenu() {
    var burger = $("#burger"), menu = $("#menu");
    if (!burger || !menu) return;
    function close() { menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", close); });
  }

  // Sombra de la barra al bajar
  function initNav() {
    var nav = $("#nav");
    if (!nav) return;
    var on = function () { nav.classList.toggle("is-scrolled", window.scrollY > 10); };
    window.addEventListener("scroll", on, { passive: true }); on();
  }

  // Filtros del catálogo
  function initFilters() {
    var chips = $$(".chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var f = chip.getAttribute("data-filter");
        chips.forEach(function (c) { var a = c === chip; c.classList.toggle("is-active", a); c.setAttribute("aria-pressed", a ? "true" : "false"); });
        $$("#grid .card").forEach(function (card) {
          var cat = card.getAttribute("data-cat");
          var show = f === "all" || cat === f || cat === "all";
          card.classList.toggle("is-hidden", !show);
          if (show) card.classList.add("is-in");
        });
      });
    });
  }

  // Foto grande
  function initLightbox() {
    var lb = $("#lightbox");
    if (!lb) return;
    var img = $("img", lb), cap = $("figcaption", lb), lastFocus = null;
    function close() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
    $$(".card-media").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lastFocus = btn;
        img.src = btn.getAttribute("data-full");
        img.alt = btn.getAttribute("data-title");
        cap.textContent = btn.getAttribute("data-title");
        lb.hidden = false; document.body.style.overflow = "hidden";
        $(".lb-close", lb).focus();
      });
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-close")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) close(); });
  }

  // Formulario "Arma tu pedido" -> mensaje de WhatsApp listo
  function initOrderForm() {
    var form = $("#orderForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var nombre = f.nombre.value.trim();
      if (!nombre) { f.nombre.classList.add("is-invalid"); f.nombre.focus(); return; }
      f.nombre.classList.remove("is-invalid");
      var lines = ["Hola! Soy " + nombre + " 😊", "Quiero: " + f.tipo.value, "Ocasión: " + f.ocasion.value];
      if (f.idea.value.trim()) lines.push("Mi idea: " + f.idea.value.trim());
      if (f.fecha.value) {
        var p = f.fecha.value.split("-");
        lines.push("La necesito para el: " + p[2] + "/" + p[1] + "/" + p[0]);
      }
      if (f.ciudad.value.trim()) lines.push("Comuna/ciudad: " + f.ciudad.value.trim());
      lines.push("(Te escribo desde la página web)");
      var url = waLink(lines.join("\n"));
      var fb = document.getElementById("orderFallback");
      if (fb) { fb.querySelector("a").href = url; fb.hidden = false; }
      try { window.open(url, "_blank", "noopener"); } catch (err) {}
    });
    form.elements.nombre.addEventListener("input", function () { this.classList.remove("is-invalid"); });
  }

  // Aparición suave al hacer scroll
  function initReveal() {
    var els = $$(".reveal");
    var showAll = function () { els.forEach(function (el) { el.classList.add("is-in"); }); };
    if (!("IntersectionObserver" in window)) return showAll();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.05, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(showAll, 4000); // red de seguridad
  }

  // Burbuja del botón de WhatsApp aparece un momento
  function initBubble() {
    var b = $(".wa-float");
    if (!b) return;
    setTimeout(function () { b.classList.add("show-bubble"); setTimeout(function () { b.classList.remove("show-bubble"); }, 5000); }, 3500);
  }

  safe(initWhatsApp); safe(initMenu); safe(initNav); safe(initFilters);
  safe(initLightbox); safe(initOrderForm); safe(initReveal); safe(initBubble);
})();
