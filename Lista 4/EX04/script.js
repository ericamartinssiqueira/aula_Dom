var itensLista = document.getElementsByTagName("li");

// Primeiro Item
document.getElementById("btnPrimeiroItem").addEventListener("click", function(){

document.getElementById("inputPrimeiroItem").value = itensLista[0].textContent;

});


var itensLista = document.getElementsByTagName("li");

// Último Item
document.getElementById("btnUltimoItem").addEventListener("click", function(){

document.getElementById("inputUltimoItem").value = itensLista[itensLista.length - 1].textContent;

});