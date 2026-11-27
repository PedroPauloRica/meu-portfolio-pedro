const botaoMenu = document.getElementById("botaoMenu");
const listaMenu = document.getElementById("listaMenu");

botaoMenu.addEventListener("click", function () {
    listaMenu.classList.toggle("aberto");

    const menuEstaAberto = listaMenu.classList.contains("aberto");
    botaoMenu.setAttribute("aria-expanded", menuEstaAberto);
});

const linksMenu = document.querySelectorAll(".lista-menu a");

linksMenu.forEach(function (link) {
    link.addEventListener("click", function () {
        listaMenu.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
    });
});

document.getElementById("anoAtual").textContent = new Date().getFullYear();

const formulario = document.getElementById("formularioContato");
const mensagemFormulario = document.getElementById("mensagemFormulario");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (!formulario.checkValidity()) {
        mensagemFormulario.textContent = "Preencha todos os campos corretamente.";
        formulario.reportValidity();
        return;
    }

    mensagemFormulario.textContent = "Formulário preenchido corretamente! Para receber mensagens, configure seu e-mail no projeto.";
    formulario.reset();
});
