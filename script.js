// script.js

// Função chamada ao clicar no botão da página dicas.html
function mostrarMensagem() {
    alert("Ótima escolha! Você está ajudando o planeta!");
}

// Função chamada ao clicar no botão da página carbono.html
function calcularCO2() {
    // Pegando o valor digitado no campo de input
    const km = document.getElementById('km').value;

    // Verificando se o campo está vazio
    if (km === "") {
        alert("Por favor, insira uma quantidade de quilômetros.");
        return;
    }

    // Calculando a emissão de CO2 (0.2 kg por km)
    const resultado = km * 0.2;

    // Mostrando o resultado na tela
    document.getElementById('resultado').innerText = 
        `Você emite aproximadamente ${resultado.toFixed(2)} kg de CO2 por mês.`;
}
