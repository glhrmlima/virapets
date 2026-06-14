function scrollParaAdocao() {
  document.getElementById("adocao").scrollIntoView({ behavior: "smooth" });
}

const botoesAdotar = document.querySelectorAll(".btn-adotar");

botoesAdotar.forEach((botao) => {
  botao.addEventListener("click", () => {
    alert(
      "Obrigado pelo interesse! Em breve entraremos em contato para iniciar o processo de entrevista. 🐾",
    );
  });
});
