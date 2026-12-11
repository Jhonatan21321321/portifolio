// js/artigos.js — sumário com scroll-spy, botão de copiar código e busca/filtro do hub
(function () {
  function pronto(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  pronto(function () {
    /* ---------- sumário ---------- */
    var toc = document.querySelector(".art-toc");
    if (toc) {
      var det = toc.querySelector("details");
      var mq = window.matchMedia("(max-width: 980px)");
      var ajustar = function () { if (det) det.open = !mq.matches; };
      ajustar();
      if (mq.addEventListener) mq.addEventListener("change", ajustar);

      var links = Array.prototype.slice.call(toc.querySelectorAll("a"));
      var alvos = links
        .map(function (a) { return document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1))); })
        .filter(Boolean);
      if ("IntersectionObserver" in window && alvos.length) {
        var visiveis = {};
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { visiveis[e.target.id] = e.isIntersecting; });
          var atual = null;
          for (var i = 0; i < alvos.length; i++) { if (visiveis[alvos[i].id]) { atual = alvos[i].id; break; } }
          if (!atual) return;
          links.forEach(function (a) {
            var ativo = decodeURIComponent(a.getAttribute("href").slice(1)) === atual;
            a.classList.toggle("ativo", ativo);
            if (ativo && !mq.matches) {
              var topo = a.offsetTop, h = toc.clientHeight;
              if (topo < toc.scrollTop || topo > toc.scrollTop + h - 40) toc.scrollTop = topo - h / 3;
            }
          });
        }, { rootMargin: "-80px 0px -65% 0px" });
        alvos.forEach(function (t) { io.observe(t); });
      }
      links.forEach(function (a) {
        a.addEventListener("click", function () { if (mq.matches && det) det.open = false; });
      });
    }

    /* ---------- copiar código ---------- */
    document.querySelectorAll(".art-content pre").forEach(function (pre) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "copiar"; b.textContent = "Copiar";
      b.addEventListener("click", function () {
        var t = pre.querySelector("code") ? pre.querySelector("code").innerText : pre.innerText;
        var ok = function () { b.textContent = "Copiado"; setTimeout(function () { b.textContent = "Copiar"; }, 1500); };
        if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () {});
      });
      pre.appendChild(b);
    });

    /* ---------- hub: busca + filtro ---------- */
    var lista = document.getElementById("hub-lista");
    if (lista) {
      var busca = document.getElementById("busca");
      var filtros = document.getElementById("hub-filtros");
      var vazio = document.getElementById("hub-vazio");
      var prov = "TODOS";
      var aplicar = function () {
        var q = (busca.value || "").trim().toLowerCase();
        var total = 0;
        lista.querySelectorAll(".art-grupo").forEach(function (g) {
          var n = 0;
          g.querySelectorAll(".art-card").forEach(function (c) {
            var ok = (prov === "TODOS" || g.dataset.grupo === prov) && (!q || c.dataset.busca.indexOf(q) !== -1);
            c.hidden = !ok; if (ok) n++;
          });
          g.hidden = n === 0; total += n;
        });
        vazio.hidden = total !== 0;
      };
      busca.addEventListener("input", aplicar);
      filtros.addEventListener("click", function (e) {
        var b = e.target.closest(".certs-filtro");
        if (!b) return;
        filtros.querySelectorAll(".certs-filtro").forEach(function (x) { x.classList.remove("ativo"); });
        b.classList.add("ativo"); prov = b.dataset.f; aplicar();
      });
    }
  });
})();
