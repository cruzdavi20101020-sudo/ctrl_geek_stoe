
const API_URL = "http://localhost:3000";

const lista = document.getElementById("listarProdutos");
const mensagem = document.getElementById("mensagemVazia");

// Carregar produtos
async function carregarProdutos() {

    try {
        const resposta = await fetch(API_URL + "/listar");
        const produtos = await resposta.json();

        lista.innerHTML = "";

        if (produtos.length == 0) {
            mensagem.textContent = "Nenhum produto cadastrado.";
            lista.appendChild(mensagem);
            return;
        }

        produtos.forEach(produto => {
            criarCard(produto);
        });

    } catch (erro) {
        mensagem.textContent = "Não foi possível carregar os produtos.";
        lista.appendChild(mensagem);
        console.log("Erro ao carregar produtos:", erro);
    }
}

// Criar cards
function criarCard(produto) {

    const card = document.createElement("article");
    card.classList.add("card-produto");

    const imagem = document.createElement("img");
    imagem.src = produto.imagem_url;
    imagem.alt = produto.nome;

    const info = document.createElement("div");
    info.classList.add("info-produto");

    const nome = document.createElement("h3");
    nome.textContent = produto.nome;

    const categoria = document.createElement("p");
    categoria.textContent = "Categoria: " + produto.categoria;

    const marca = document.createElement("p");
    marca.textContent = "Marca: " + produto.marca;

    const descricao = document.createElement("p");
    descricao.textContent = produto.descricao;

    const preco = document.createElement("strong");
    preco.classList.add("preco");

    preco.textContent = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const estoque = document.createElement("p");

    if (produto.quantidade > 0) {
        estoque.textContent = "Disponível em estoque";
    } else {
        estoque.textContent = "Produto indisponível";
    }

    const botao = document.createElement("a");
    botao.href = "mailto:contato@ctrlgeek.com?subject=Interesse%20no%20produto";
    botao.textContent = "Comprar";
    botao.classList.add("btn-produto");

    info.append(nome, categoria, marca, descricao, preco, estoque, botao);

    card.append(imagem, info);

    lista.appendChild(card);
}

// Iniciar página
carregarProdutos();
