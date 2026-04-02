document.getElementById("btnAdicionar").addEventListener("click", function(){

let diciplinaDigitada = document.getElementById("novo").value;

let novoItem = document.createElement("li");

novoItem.textContent = diciplinaDigitada;

document.getElementById("lista").appendChild(novoItem);

});

