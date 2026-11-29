// Comparador de antes e depois: arraste a linha (ou use as setas do teclado)
(function () {
  var quadro = document.querySelector(".comparador");
  if (!quadro) return;
  var barra = quadro.querySelector("input");
  var esquerda = quadro.querySelector(".rotulo.esquerda");
  var direita = quadro.querySelector(".rotulo.direita");
  var arrastando = false, animacao = 0;

  function mostrar(v) {
    v = Math.max(0, Math.min(100, v));
    quadro.style.setProperty("--corte", v + "%");
    barra.value = v;
    esquerda.style.opacity = v < 14 ? 0 : 1;
    direita.style.opacity = v > 86 ? 0 : 1;
  }
  function parar() { cancelAnimationFrame(animacao); }
  function noPonteiro(e) {
    var r = quadro.getBoundingClientRect();
    mostrar((e.clientX - r.left) / r.width * 100);
  }
  quadro.addEventListener("pointerdown", function (e) {
    parar(); arrastando = true; quadro.setPointerCapture(e.pointerId); noPonteiro(e);
  });
  quadro.addEventListener("pointermove", function (e) { if (arrastando) noPonteiro(e); });
  ["pointerup", "pointercancel"].forEach(function (n) { quadro.addEventListener(n, function () { arrastando = false; }); });
  barra.addEventListener("input", function () { parar(); mostrar(Number(barra.value)); });

  // toda vez que o sorriso volta a aparecer, a linha desliza para mostrar a diferença
  function deslizar() {
    parar();
    var pontos = [50, 88, 14, 50], inicio = null, trecho = 1100;
    animacao = requestAnimationFrame(function passo(agora) {
      if (inicio === null) inicio = agora;
      var t = (agora - inicio) / trecho, i = Math.floor(t);
      if (i >= pontos.length - 1) return mostrar(50);
      var f = t - i; f = f * f * (3 - 2 * f);
      mostrar(pontos[i] + (pontos[i + 1] - pontos[i]) * f);
      animacao = requestAnimationFrame(passo);
    });
  }
  if ("IntersectionObserver" in window) {
    var visto = false;
    new IntersectionObserver(function (vistos) {
      var v = vistos[vistos.length - 1];
      if (v.intersectionRatio >= 0.65 && !visto) { visto = true; deslizar(); }
      else if (!v.isIntersecting) { visto = false; parar(); mostrar(50); }
    }, { threshold: [0, 0.65] }).observe(quadro);
  }
})();
