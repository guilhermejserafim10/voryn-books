console.log("VORYN Books carregado com sucesso!");

document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card");

  cards.forEach(function (card) {
    card.addEventListener("mouseenter", function () {
      card.style.transition = "0.3s";
    });
  });
});

const botaoTema = document.getElementById("botao-tema");
const temaSite = document.getElementById("tema-site");

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "claro") {
  temaSite.setAttribute("href", "css/style-light.css");
  botaoTema.innerHTML = '<i class="fa-solid fa-sun"></i>';
} else {
  temaSite.setAttribute("href", "css/style.css");
  botaoTema.innerHTML = '<i class="fa-solid fa-moon"></i>';
}

botaoTema.addEventListener("click", () => {
  const temaAtual = temaSite.getAttribute("href");

  if (temaAtual === "css/style.css") {
    temaSite.setAttribute("href", "css/style-light.css");
    botaoTema.innerHTML = '<i class="fa-solid fa-sun"></i>';
    localStorage.setItem("tema", "claro");
  } else {
    temaSite.setAttribute("href", "css/style.css");
    botaoTema.innerHTML = '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem("tema", "escuro");
  }
});