//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const input = document.getElementById("amigo");
const tabelaBody = document.querySelector("#tabelaAmigos tbody");
const resultado = document.getElementById("resultado");

let nomes = [];

// Adicionar amigo à tabela
function adicionarAmigo() {
    const nome = input.value.trim();

    if (nome === "") {
        alert("Digite um nome válido!");
        return;
    }

    nomes.push(nome);

    // Criar nova linha no corpo da tabela
    const novaLinha = document.createElement("tr");

    const celulaIndex = document.createElement("td");
    celulaIndex.textContent = nomes.length;

    const celulaNome = document.createElement("td");
    celulaNome.textContent = nome;

    novaLinha.appendChild(celulaIndex);
    novaLinha.appendChild(celulaNome);

    tabelaBody.appendChild(novaLinha);

    input.value = "";
    input.focus();
}

// Sortear amigo
function sortearAmigo() {
    if (nomes.length < 1) {
        alert("Adicione pelo menos um nome antes de sortear.");
        return;
    }

    // Escolhe índice aleatório
    const sorteadoIndex = Math.floor(Math.random() * nomes.length);
    const sorteado = nomes[sorteadoIndex];

    // Mostra resultado
    resultado.innerHTML = `<li>${sorteado}</li>`;

    // Remove da lista para não repetir
    nomes.splice(sorteadoIndex, 1);
}


