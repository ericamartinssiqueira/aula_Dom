document.getElementById("btnMudarCor").addEventListener("click", function () {

  let itens = document.getElementById("lista").getElementsByTagName("li");

  for (let i = 0; i < itens.length; i++) {
    itens[i].style.color = "purple";
  }

});