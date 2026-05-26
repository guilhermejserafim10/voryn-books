// Mensagem no console
console.log("VORYN Books carregado com sucesso!");

// Efeito simples ao carregar a página
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {
    card.addEventListener("mouseenter", function () {
      card.style.transition = "0.3s";
    });
  });
});