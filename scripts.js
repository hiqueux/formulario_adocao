document.getElementById("formAdocao").addEventListener("submit", function(event) {
    event.preventDefault();


    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let cpf = document.getElementById("cpf").value;
    let idade = document.getElementById("idade").value;
    let cidade = document.getElementById("cidade").value;
    let moradia = document.getElementById("moradia").value;


    let quintalSelecionado = document.querySelector('input[name="quintal"]:checked');
    let petSelecionado = document.querySelector('input[name="pet"]:checked');


    let quintal = quintalSelecionado ? quintalSelecionado.value : null;
    let pet = petSelecionado ? petSelecionado.value : null;


    let horas = document.getElementById("horas").value;
    let motivo = document.getElementById("motivo").value;


    let permite = document.getElementById("permite").checked;
    let financeiro = document.getElementById("financeiro").checked;
    let impulso = document.getElementById("impulso").checked;
    let termo = document.getElementById("termo").checked;


    let cpfCadastrado = ["12345678900", "98765432100"];


    // validações
    if(nome.length < 3) return alert("Nome inválido!");
    if(!email.includes("@")) return alert("Email inválido!");
    if(telefone.length < 8) return alert("Telefone inválido!");
    if(cpf == "") return alert("CPF obrigatório!");
    if(cpfCadastrado.includes(cpf)) return alert("CPF já cadastrado!");
    if(idade < 18) return alert("Precisa ser maior de idade!");
    if(cidade == "") return alert("Cidade obrigatória!");
    if(moradia == "") return alert("Moradia obrigatória!");
    if(!quintal) return alert("Informe sobre o quintal!");
    if(!pet) return alert("Informe sobre pets!");
    if(horas == "" || isNaN(horas)) return alert("Informe horas!");
    if(motivo.length < 10) return alert("Motivo inválido!");
    if(!termo) return alert("Aceite os termos!");


    // regras
    if (moradia == "apartamento" && quintal == "sim") {
        return alert("Apartamento não pode ter quintal!");
    }


    if (moradia == "apartamento" && !permite) {
        return alert("Apartamento não permite animais!");
    }


    if (horas > 8) {
        return alert("Pet ficará muito tempo sozinho!");
    }


    if (pet == "nao") {
        alert("A ONG poderá acompanhar sua adaptação!");
    }


    if (!financeiro) {
        return alert("Sem condições financeiras!");
    }


    if (impulso) {
        return alert("Cuidado com decisão impulsiva!");
    }


    document.getElementById("resultado").innerHTML =
        `Cadastro realizado com sucesso! <br>
        Nome: ${nome} <br>
        Email: ${email} <br>
        Telefone: ${telefone} <br>
        CPF: ${cpf}`;
});