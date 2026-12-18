const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.querySelector("#nome").value.trim();
    let email = document.querySelector("#email").value.trim();
    let telefone = document.querySelector("#telefone").value.trim();
    let nascimento = document.querySelector("#nascimento").value.trim();
    let camiseta = document.querySelector("#camiseta").value;
    let termos = document.querySelector("#termos").checked;

    let formularioValido = true;

    const erros = document.querySelectorAll(".erro");

    for (let i = 0; i < erros.length; i++) {
        erros[i].textContent = "";
    }

    document.querySelector("#sucesso").textContent = "";

    if (nome == "" || nome.indexOf(" ") == -1) {
        erros[0].textContent = "Digite seu nome completo.";
        formularioValido = false;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        erros[1].textContent = "Digite um e-mail válido.";
        formularioValido = false;
    }

    if (telefone.length != 15 ||
        telefone[0] != "(" ||
        telefone[3] != ")" ||
        telefone[4] != " " ||
        telefone[10] != "-") {

        erros[2].textContent =
            "Digite o telefone no formato (99) 99999-9999.";

        formularioValido = false;
    }

    if (nascimento.length != 10 ||
        nascimento[2] != "/" ||
        nascimento[5] != "/") {

        erros[3].textContent =
            "Digite a data no formato dd/mm/aaaa.";

        formularioValido = false;
    }

    if (camiseta == "") {
        erros[4].textContent = "Escolha o tamanho da camiseta.";
        formularioValido = false;
    }

    if (termos == false) {
        erros[5].textContent = "Aceite os termos para continuar.";
        formularioValido = false;
    }

    if (formularioValido == true) {
        document.querySelector("#sucesso").textContent =
            "Inscrição realizada com sucesso, " + nome + "!";

        formulario.reset();
    }
});
