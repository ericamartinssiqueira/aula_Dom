document.getElementById("btnCor").addEventListener("click", function(){

const cores = ["blue", "green", "yellow", "pink", "orange"];

const corAleatoria = cores[Math.floor(Math.random() * cores.length)];

document.body.style.backgroundColor = corAleatoria;

});