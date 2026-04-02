let lista = document.getElementById("lista");
let nome = document.getElementById("nome");
let idade = document.getElementById("idade");
let email = document.getElementById("email");
let contador = document.getElementById("contador");

let areaLista = document.getElementById("areaLista");
let btnMostrar = document.getElementById("btnMostrar");

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// Função Salvar
function salvar() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// Contador
function atualizarContador() {
  contador.textContent = "Total de usuários: " + usuarios.length;
}

// Função Renderizar
function renderizar() {
  lista.innerHTML = "";

  usuarios.forEach((user, index) => {
    let li = document.createElement("li");

    let texto = document.createElement("span");
    texto.textContent = `${user.nome} - ${user.idade} anos - ${user.email}`;

    let div = document.createElement("div");
    div.className = "acoes";

    // Função EDITAR
    let btnEditar = document.createElement("button");
    btnEditar.innerHTML = "Editar";
    btnEditar.classList.add("btnEditar");

    btnEditar.addEventListener("click", function () {
      let novoNome = prompt("Novo nome:", user.nome);
      let novaIdade = prompt("Nova idade:", user.idade);
      let novoEmail = prompt("Novo email:", user.email);
      let novoEndereco = prompt("Novo endereço:", user.endereco);

      if (novoNome && novaIdade && novoEmail && novoEndereco) {
        usuarios[index] = {
          nome: novoNome,
          idade: parseInt(novaIdade),
          email: novoEmail,
          endereco: novoEndereco  
        };
        salvar();
        renderizar();
      }
    });

    // Função EXCLUIR
    let btnExcluir = document.createElement("button");
    btnExcluir.innerHTML = "Excluir";
    btnExcluir.classList.add("btnExcluir");

    btnExcluir.addEventListener("click", function () {
      usuarios.splice(index, 1);
      salvar();
      renderizar();
    });

    div.appendChild(btnEditar);
    div.appendChild(btnExcluir);

    li.appendChild(texto);
    li.appendChild(div);

    lista.appendChild(li);
  });

  atualizarContador();
}

// Função Cadastrar
document.getElementById("btnCadastrar").addEventListener("click", function () {
  if (nome.value === "" || idade.value === "" || email.value === "") {
    alert("Preencha todos os campos!");
    return;
  }

  if (!email.value.includes("@")) {
    alert("Email inválido!");
    return;
  }

  usuarios.push({
    nome: nome.value,
    idade: parseInt(idade.value),
    email: email.value
  });

  salvar();

  nome.value = "";
  idade.value = "";
  email.value = "";
});

// Função Mostrar Lista
btnMostrar.addEventListener("click", function () {

  if (areaLista.style.display === "none" || areaLista.style.display === "") {
    areaLista.style.display = "block";
    btnMostrar.textContent = "Ocultar Lista";
    renderizar();
  } else {
    areaLista.style.display = "none";
    btnMostrar.textContent = "Ver Lista";
  }


});