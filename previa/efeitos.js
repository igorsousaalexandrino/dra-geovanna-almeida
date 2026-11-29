// Mensagem pronta para o WhatsApp
var msg = encodeURIComponent("Olá, Dra. Geovanna! Vi o seu site e gostaria de agendar uma avaliação.");
document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = "https://wa.me/5561986365663?text=" + msg; });

// A foto da capa se move só quando a pessoa chega nela
var capa = document.querySelector(".capa");
if ("IntersectionObserver" in window) {
  new IntersectionObserver(function (vistos) {
    var v = vistos[vistos.length - 1];
    if (v.intersectionRatio >= 0.35) capa.classList.add("tocar");
    else if (!v.isIntersecting || v.intersectionRatio < 0.02) capa.classList.remove("tocar");
  }, { threshold: [0, 0.02, 0.35] }).observe(capa);
}

// Elementos aparecem suavemente ao rolar a página
var itens = document.querySelectorAll(".surge");
if ("IntersectionObserver" in window) {
  var olho = new IntersectionObserver(function (vistos) {
    vistos.forEach(function (v) {
      if (v.isIntersecting) { v.target.classList.add("visivel"); olho.unobserve(v.target); }
    });
  }, { threshold: 0.12 });
  itens.forEach(function (el) { olho.observe(el); });
} else {
  itens.forEach(function (el) { el.classList.add("visivel"); });
}

// Topo muda ao rolar e as imagens de fundo se movem mais devagar que o texto
var topo = document.querySelector(".topo");
var fundos = document.querySelectorAll("[data-paralaxe]");
var esperando = false;

// Menu das telas menores
var menuBotao = document.querySelector(".menu-botao");
function menu(abrir) {
  topo.classList.toggle("aberto", abrir);
  menuBotao.setAttribute("aria-expanded", abrir);
}
menuBotao.addEventListener("click", function () { menu(!topo.classList.contains("aberto")); });
topo.querySelector("nav").addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && topo.classList.contains("aberto")) { menu(false); menuBotao.focus(); }
});
document.addEventListener("pointerdown", function (e) { if (!topo.contains(e.target)) menu(false); });
topo.addEventListener("focusout", function (e) { if (e.relatedTarget && !topo.contains(e.relatedTarget)) menu(false); });
window.matchMedia("(min-width: 921px)").addEventListener("change", function () { menu(false); });

// Fundos em movimento só trabalham quando estão perto da tela
if ("IntersectionObserver" in window) {
  var descanso = new IntersectionObserver(function (vistos) {
    vistos.forEach(function (v) { v.target.classList.toggle("fora", !v.isIntersecting); });
  }, { rootMargin: "200px 0px" });
  document.querySelectorAll(".caminho, .respiro, .contato").forEach(function (s) { descanso.observe(s); });
}

function rolar() {
  esperando = false;
  topo.classList.toggle("rolou", window.scrollY > 30);
  fundos.forEach(function (f) {
    var caixa = f.parentElement.getBoundingClientRect();
    if (caixa.bottom < 0 || caixa.top > window.innerHeight) return;
    var desvio = (caixa.top + caixa.height / 2 - window.innerHeight / 2) * -f.dataset.paralaxe;
    var limite = caixa.height * (f.parentElement.classList.contains("respiro") ? 0.29 : 0.13);
    f.style.transform = "translate3d(0," + Math.max(-limite, Math.min(limite, desvio)) + "px,0)";
  });
}
window.addEventListener("scroll", function () {
  if (!esperando) { esperando = true; requestAnimationFrame(rolar); }
}, { passive: true });
rolar();
