// Todas as disciplinas     
document.getElementById('btnExibirTecnologias').addEventListener('click', function() {
    
    var todosItens = document.querySelectorAll('li');   
    var texto = [];  
    todosItens.forEach(function(item) {      
    texto.push(item.textContent);

    });

document.getElementById('inputTodas').value = texto.join(', ');
    
});


