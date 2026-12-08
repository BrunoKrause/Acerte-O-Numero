
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;

const palpite = document.querySelector("#palpite");
const btnVerificar = document.querySelector("#btn-verificar");
const btnReiniciar = document.querySelector("#btn-reiniciar");
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

btnVerificar.addEventListener("click", verificarNumero);

palpite.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        verificarNumero();
    }
});

btnReiniciar.addEventListener("click", reiniciarJogo);

function verificarNumero() {
    const numero = Number(palpite.value);

    if (palpite.value === "" || numero < 1 || numero > 100 || !Number.isInteger(numero)) {
        mensagem.textContent = "Digite um número inteiro entre 1 e 100!";
        return;
    }

    tentativas++;
    contador.textContent = tentativas;

    if (numero === numeroSecreto) {
        mensagem.textContent = "Parabéns! Você acertou!";
        mensagem.style.color = "#4caf50";
        finalizarJogo();
    } else if (numero < numeroSecreto) {
        mensagem.textContent = "O número secreto é MAIOR!";
        mensagem.style.color = "#d4af64";
    } else {
        mensagem.textContent = "O número secreto é MENOR!";
        mensagem.style.color = "#ff7777";
    }

    palpite.value = "";
    palpite.focus();
}

function finalizarJogo() {
    btnVerificar.disabled = true;
    palpite.disabled = true;
}

function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;

    contador.textContent = tentativas;
    mensagem.textContent = "Boa sorte!";
    mensagem.style.color = "#ffffff";

    palpite.value = "";
    palpite.disabled = false;
    btnVerificar.disabled = false;

    palpite.focus();
}
