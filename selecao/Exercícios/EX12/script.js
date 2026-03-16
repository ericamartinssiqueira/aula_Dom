document.getElementById("btnAdicionar").addEventListener("click", function(){

let input = document.getElementById("cursoInput");
let nomeCurso = input.value;

if(nomeCurso === ""){
alert("Digite um curso");
return;
}

let li = document.createElement("li");
li.textContent = nomeCurso + " ";

let btnEditar = document.createElement("button");
btnEditar.textContent = "Editar";

btnEditar.onclick = function(){

let novoNome = prompt("Editar curso:", li.firstChild.textContent);

if(novoNome !== null && novoNome !== ""){
li.firstChild.textContent = novoNome + " ";
}

};

let btnRemover = document.createElement("button");
btnRemover.textContent = "Remover";

btnRemover.onclick = function(){

li.remove();

};

li.appendChild(btnEditar);
li.appendChild(btnRemover);

document.getElementById("listaCursos").appendChild(li);

input.value = "";

});