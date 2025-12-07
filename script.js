 // Mostra/oculta menu no mobile
    var navToggle = document.getElementById("navToggle");
    var navLinks = document.getElementById("navLinks");

    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("show");
    });

    // Scroll suave para seções
    function scrollSuave(seletor) {
      var elemento = document.querySelector(seletor);
      if (elemento) {
        elemento.scrollIntoView({ behavior: "smooth" });
      }
    }

    // Link base do WhatsApp
    var whatsappBase = "https://wa.me/5518996735608";

    // Botão principal / flutuante
    function irParaWhatsApp() {
      var mensagem = "Ol%C3%A1%2C%20vi%20o%20seu%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20salgados.";
      window.open(whatsappBase + "?text=" + mensagem, "_blank");
    }

    // Botão 'Pedir' dos cards
    function pedidoRapido(produto) {
      var texto = "Ol%C3%A1%2C%20gostaria%20de%20fazer%20um%20pedido%20de%3A%20" + encodeURIComponent(produto);
      window.open(whatsappBase + "?text=" + texto, "_blank");
    }

    // Formulário de contato enviando para o WhatsApp
    function enviarFormulario(event) {
      event.preventDefault();

      var nome = document.getElementById("nome").value;
      var telefone = document.getElementById("telefone").value;
      var tipo = document.getElementById("tipo").value;
      var mensagem = document.getElementById("mensagem").value;

      var texto =
        "Ol%C3%A1%2C%20meu%20nome%20%C3%A9%20" + encodeURIComponent(nome) +
        "%0A%0ATipo%20de%20pedido%3A%20" + encodeURIComponent(tipo) +
        "%0AWhatsApp%3A%20" + encodeURIComponent(telefone) +
        "%0AMensagem%3A%20" + encodeURIComponent(mensagem);

      window.open(whatsappBase + "?text=" + texto, "_blank");
    }

    // Ano automático no rodapé
    document.getElementById("anoAtual").textContent = new Date().getFullYear();




    