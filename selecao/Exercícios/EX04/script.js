var itensLista = document.getElementsByTagName("li");

// Primeiro curso
document.getElementById("btnPrimeiroCurso").addEventListener("click", function(){

document.getElementById("inputPrimeiroCurso").value = itensLista[0].textContent;

});

// Segundo curso
document.getElementById("btnSegundoCurso").addEventListener("click", function(){

document.getElementById("inputSegundoCurso").value = itensLista[1].textContent;

});

// Terceiro curso
document.getElementById("btnTerceiroCurso").addEventListener("click", function(){

document.getElementById("inputTerceiroCurso").value = itensLista[2].textContent;

});