 /* ========================================
   MENU MOBILE
   ======================================== */

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

/* ========================================
   NAVEGAÇÃO SUAVE
   ======================================== */

function scrollSuave(seletor) {
  const elemento = document.querySelector(seletor);
  if (elemento) {
    elemento.scrollIntoView({ behavior: "smooth" });
  }
}

/* ========================================
   WHATSAPP
   ======================================== */

const WHATSAPP_BASE = "https://wa.me/5518996735608";

function irParaWhatsApp() {
  const mensagem = "Olá, vi o seu site e gostaria de mais informações sobre os salgados.";
  window.open(WHATSAPP_BASE + "?text=" + encodeURIComponent(mensagem), "_blank");
}

function pedidoRapido(produto) {
  const texto = "Olá, gostaria de fazer um pedido de: " + produto;
  window.open(WHATSAPP_BASE + "?text=" + encodeURIComponent(texto), "_blank");
}

/* ========================================
   RODAPÉ - ANO AUTOMÁTICO
   ======================================== */

document.getElementById("anoAtual").textContent = new Date().getFullYear();document.getElementById("anoAtual").textContent = new Date().getFullYear();




