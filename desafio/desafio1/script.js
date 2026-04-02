// ALTERAR TÍTULO

document.getElementById("btnTitulo").addEventListener("click", function(){

document.getElementById("titulo").textContent = "Minhas Tarefas de Estudo";

});


// ADICIONAR TAREFA

document.getElementById("btnAdicionar").addEventListener("click", function(){

let texto = document.getElementById("tarefa").value;

let novoItem = document.createElement("li");

novoItem.textContent = texto;

document.getElementById("lista").appendChild(novoItem);

document.getElementById("tarefa").value = "";

});


// MOSTRAR TODAS AS TAREFAS

document.getElementById("btnMostrar").addEventListener("click", function(){

let tarefas = document.getElementsByTagName("li");

let resultado = "";

for(let i = 0; i < tarefas.length; i++){

resultado += tarefas[i].textContent;

if(i < tarefas.length - 1){
resultado += ", ";
}

}

document.getElementById("resultado").value = resultado;

});


// CONTAR TAREFAS

document.getElementById("btnContar").addEventListener("click", function(){

let lista = document.getElementById("lista");

let total = lista.children.length;

document.getElementById("resultado").value = total;

});


// MOSTRAR PRIMEIRA TAREFA

document.getElementById("btnPrimeira").addEventListener("click", function(){

let lista = document.getElementById("lista");

document.getElementById("resultado").value = lista.firstElementChild.textContent;

});


// MOSTRAR ÚLTIMA TAREFA

document.getElementById("btnUltima").addEventListener("click", function(){

let lista = document.getElementById("lista");

document.getElementById("resultado").value = lista.lastElementChild.textContent;

});


// DESTACAR TAREFAS

document.getElementById("btnDestacar").addEventListener("click", function(){

let tarefas = document.getElementsByTagName("li");

for(let i = 0; i < tarefas.length; i++){

tarefas[i].style.color = "purple";

}

});


// REMOVER ÚLTIMA TAREFA

document.getElementById("btnRemover").addEventListener("click", function(){

let lista = document.getElementById("lista");

lista.removeChild(lista.lastElementChild);

});