var itensLista = document.getElementsByTagName("li");

// Primeiro curso
document.getElementById("btnDisciplinas").addEventListener("click", function(){

    document.getElementById("inputDisciplina1").value = itensLista[0].textContent;

});

// Segundo curso
document.getElementById("btnDisciplinas2").addEventListener("click", function(){

    document.getElementById("inputDisciplina2").value = itensLista[1].textContent;

});

// Terceiro curso
document.getElementById("btnDisciplinas3").addEventListener("click", function(){

    document.getElementById("inputDisciplina3").value = itensLista[2].textContent;

});

// Todas as disciplinas     
document.getElementById('btnTodas').addEventListener('click', function() {
    
    var todosItens = document.querySelectorAll('li');   
    var texto = [];  
    todosItens.forEach(function(item) {      
    texto.push(item.textContent);

    });

document.getElementById('inputTodas').value = texto.join(', ');
    
});


