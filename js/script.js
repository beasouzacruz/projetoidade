function calcularIdade() {
    let anoNascimento = Number(prompt("Digite o ano de nascimento:"));
    let anoAtual = Number(prompt("Digite o ano atual:"));

    let idade = anoAtual - anoNascimento;

    document.getElementById("resultado").innerText =
        "Você tem ou fará " + idade + " anos neste ano.";
}
