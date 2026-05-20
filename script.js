const titulo = document.querySelector('#titulo');
const botao = document.querySelector('#btn-mudar');
const caixa = document.querySelector('#caixa-magica');
const texto = document.querySelector('p');

let altura = 200;
let largura = 200;
// # ->
// . -> classe
botao.addEventListener('click', () => {
    titulo.innertText = "DOM Manipulado com sucesso!";
    titulo.style.color = "purple";
    document.body.style.backgroundColor = "#f0f0f0";
});

window.addEventListener('keydown', (event) => {
    console.log("Você apertou a tecla " + event.key);

    if (event.key === "r") {
        caixa.style.backgroundColor = "red";
    }

    if (event.key === "b") {
        caixa.style.backgroundColor = "blue";
    }

    if (event.key === "g") {
        caixa.style.backgroundColor = "green";
    }

    if (event.key === "Enter") {
        largura += 20;
        altura += 20;

        caixa.style.width = largura + "px";
        caixa.style.height = altura + "px";
    }

    if (event.key === "Backspace") {
        texto.textContent = "";
    } else {
        texto.textContent = event.key;
    }


    if (event.key === "Shift") {
        largura -= 20;
        altura -= 20;

        caixa.style.width = largura + "px";
        caixa.style.height = altura + "px";
    }
});