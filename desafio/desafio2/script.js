let lista = document.getElementById("lista");
let input = document.getElementById("tarefa");
let contador = document.getElementById("contador");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar(){
localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function atualizarContador(){
contador.textContent = "Tarefas: " + tarefas.length;
}

function renderizar(){

lista.innerHTML = "";

tarefas.forEach((tarefa, index)=>{

let li = document.createElement("li");

if(tarefa.concluida){
li.classList.add("concluida");
}

let span = document.createElement("span");
span.textContent = tarefa.texto;

/* Marcar concluída */

span.addEventListener("click", function(){

tarefas[index].concluida = !tarefas[index].concluida;

salvar();

renderizar();

});

/* Botões */

let div = document.createElement("div");
div.className = "acoes";

/* Editar */

let btnEditar = document.createElement("button");
btnEditar.textContent = "Editar";
btnEditar.className = "btnEditar";

btnEditar.addEventListener("click", function(){

let novoTexto = prompt("Editar tarefa:", tarefa.texto);

if(novoTexto){
tarefas[index].texto = novoTexto;
salvar();
renderizar();
}

});

/* Excluir */

let btnExcluir = document.createElement("button");
btnExcluir.textContent = "Excluir";
btnExcluir.className = "btnExcluir";

btnExcluir.addEventListener("click", function(){

tarefas.splice(index,1);

salvar();

renderizar();

});

div.appendChild(btnEditar);
div.appendChild(btnExcluir);

li.appendChild(span);
li.appendChild(div);

lista.appendChild(li);

});

atualizarContador();

}

/* Adicionar tarefa */

document.getElementById("btnAdicionar").addEventListener("click", function(){

let texto = input.value;

if(texto === "") return;

tarefas.push({
texto:texto,
concluida:false
});

salvar();

renderizar();

input.value="";

});

/* Carregar tarefas salvas */

renderizar();