document.getElementById("btnAdicionarTecnologias").addEventListener("click", function(){

let cursoDigitado = document.getElementById("novoCurso").value;

let novoItem = document.createElement("li");

novoItem.textContent = cursoDigitado;

document.getElementById("lista").appendChild(novoItem);

});

