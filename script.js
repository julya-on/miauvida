
const formulario = document.getElementById("formularioAdocao");

const mensagemConfirmacao = document.getElementById("mensagemConfirmacao");

const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbyZ-oBojt8S9JytprXJzeUmXeIU0ZQUL2Yocu_3O_YhZYRqZJvoGQffWJ5aOepHyDeVwA/exec";

const campoTelefone = document.getElementById("telefone");

campoTelefone.addEventListener("input", function() {

    let numeros = campoTelefone.value.replace(/\D/g, "");

    numeros = numeros.substring(0, 11);

    if (numeros.length > 7) {
        numeros = numeros.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
    } else if (numeros.length > 2) {
        numeros = numeros.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
    } else if (numeros.length > 0) {
        numeros = numeros.replace(/^(\d*)/, "($1");
    }

    campoTelefone.value = numeros;

});

formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const botao = formulario.querySelector("button");

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const animal = document.getElementById("animal").value;
    const tipoAjuda = document.getElementById("tipoAjuda").value;
    const site = document.getElementById("site").value;
    console.log("Campo de proteção:", site);

    botao.disabled = true;
    botao.textContent = "Enviando...";

    try {

        await fetch(URL_SCRIPT, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify({
                nome: nome,
                email: email,
                telefone: telefone,
                animal: animal,
                tipoAjuda: tipoAjuda,
                site: site
            })
        });

        formulario.reset();

        mensagemConfirmacao.textContent =
            "Obrigada, " + nome +
            "! Sua manifestação de interesse foi registrada. " +
            "Agradecemos por querer fazer parte dessa iniciativa! 🐾";

    } catch (erro) {

        mensagemConfirmacao.textContent =
            "Não foi possível enviar sua solicitação. Tente novamente.";

    } finally {

        botao.disabled = false;
        botao.textContent = "Enviar interesse";

    }

});

const visualizador = document.getElementById("visualizador");
const fotoAmpliada = document.getElementById("fotoAmpliada");
const fecharFoto = document.getElementById("fecharFoto");

// Abre a foto ao clicar nela
document.querySelectorAll(".foto-animal img").forEach(function(foto) {
    foto.addEventListener("click", function() {
        fotoAmpliada.src = foto.src;
        visualizador.style.display = "flex";
    });
});

// Fecha ao clicar no botão
fecharFoto.addEventListener("click", function() {
    visualizador.style.display = "none";
});

// Fecha ao clicar fora da foto
visualizador.addEventListener("click", function(event) {
    if (event.target === visualizador) {
        visualizador.style.display = "none";
    }
});
