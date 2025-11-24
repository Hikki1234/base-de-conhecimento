let cardcontainer = document.querySelector("main");
let dados = [];

// Seleciona o campo de input e o botão de busca pelo ID (assumindo que eles tenham esses IDs no seu HTML)
const inputBusca = document.getElementById("input-busca"); 
const botaoBusca = document.getElementById("botao-busca");

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);

    // Adiciona um evento para o clique no botão
    botaoBusca.addEventListener("click", realizarBusca);

    // A linha abaixo foi comentada para desativar a busca em tempo real
    // inputBusca.addEventListener("keyup", realizarBusca);
}

function realizarBusca() {
    const termoBusca = inputBusca.value.toLowerCase(); // Pega o valor do input e converte para minúsculas
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados); // Renderiza apenas os cards filtrados
}

function renderizarCards(dados) {
    cardcontainer.innerHTML = ""; // Limpa o container antes de adicionar novos cards
    for (let dado of dados) {
        let article = document.createElement("article");
        // A classe "card" não estava sendo usada no seu CSS, mas a tag "article" sim.
        // O conteúdo agora é dinâmico, vindo do arquivo JSON.
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.descrição}</p>
            <p><strong>Ano:</strong> ${dado.ano}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardcontainer.appendChild(article); // Adiciona o novo artigo ao container
    } 
}

iniciarBusca(); // Chama a função para iniciar o processo