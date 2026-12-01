
const API_URL = "http://localhost:3000";

const btnCadastrar = document.getElementById("btnCadastrar");
const btnCancelar = document.getElementById("btnCancelar");
const modal = document.getElementById("modalCadastro");
const form = document.getElementById("formProduto");
const lista = document.getElementById("listarProdutos");
const mensagem = document.getElementById("mensagemVazia");
const pesquisa = document.getElementById("pesquisa");

let idEditando = null;
let produtos = [];

// Abrir cadastro
btnCadastrar.addEventListener("click", () => {
    form.reset();
    idEditando = null;
    modal.showModal();
});

// Fechar cadastro
btnCancelar.addEventListener("click", () => {
    modal.close();
});

// Limpar formulário
modal.addEventListener("close", () => {
    form.reset();
    idEditando = null;
});

// Listar produtos
async function carregarProdutos() {

    try {
        const resposta = await fetch(API_URL + "/listar");
        produtos = await resposta.json();

        mostrarProdutos(produtos);

    } catch (erro) {
        alert("Erro ao carregar produtos!");
        console.log(erro);
    }
}

// Mostrar produtos
function mostrarProdutos(listaProdutos) {

    lista.innerHTML = "";

    if (listaProdutos.length == 0) {
        mensagem.hidden = false;
        return;
    }

    mensagem.hidden = true;

    listaProdutos.forEach(produto => {
        criarLinha(produto);
    });
}

// Salvar produto
form.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    const produto = {
        nome: document.getElementById("nome").value,
        categoria: document.getElementById("categoria").value,
        descricao: document.getElementById("descricao").value,
        marca: document.getElementById("marca").value,
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem_url: document.getElementById("imagem_url").value,
        data_lancamento: document.getElementById("data_lancamento").value,
        condicao: document.querySelector('input[name="condicao"]:checked').value,
        destaque: document.getElementById("destaque").checked
    };

    let url = API_URL + "/cadastrar";
    let metodo = "POST";

    if (idEditando != null) {
        url = API_URL + "/atualizar/" + idEditando;
        metodo = "PUT";
    }

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(produto)
        });

        if (resposta.ok) {
            alert("Produto salvo com sucesso!");
            modal.close();
            carregarProdutos();
        } else {
            alert("Erro ao salvar produto!");
        }

    } catch (erro) {
        alert("Erro de conexão com o servidor!");
        console.log(erro);
    }
});

// Excluir produto
async function excluirProduto(id) {

    if (confirm("Deseja excluir este produto?")) {

        try {
            const resposta = await fetch(API_URL + "/deletar/" + id, {
                method: "DELETE"
            });

            if (resposta.ok) {
                alert("Produto excluído com sucesso!");
                carregarProdutos();
            } else {
                alert("Erro ao excluir produto!");
            }

        } catch (erro) {
            alert("Erro de conexão!");
            console.log(erro);
        }
    }
}

// Criar linha da tabela
function criarLinha(produto) {

    const linha = document.createElement("tr");

    const imagem = document.createElement("td");
    const foto = document.createElement("img");

    foto.src = produto.imagem_url;
    foto.alt = produto.nome;
    foto.classList.add("imagem-produto");

    imagem.appendChild(foto);

    const nome = document.createElement("td");
    nome.textContent = produto.nome;

    const categoria = document.createElement("td");
    categoria.textContent = produto.categoria;

    const marca = document.createElement("td");
    marca.textContent = produto.marca;

    const preco = document.createElement("td");
    preco.textContent = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const quantidade = document.createElement("td");
    quantidade.textContent = produto.quantidade;

    const acoes = document.createElement("td");
    acoes.classList.add("acoes");

    // Editar
    const editar = document.createElement("button");
    editar.textContent = "Editar";
    editar.classList.add("btn-editar");

    editar.addEventListener("click", () => {

        idEditando = produto.id;

        document.getElementById("nome").value = produto.nome;
        document.getElementById("categoria").value = produto.categoria;
        document.getElementById("descricao").value = produto.descricao;
        document.getElementById("marca").value = produto.marca;
        document.getElementById("preco").value = produto.preco;
        document.getElementById("quantidade").value = produto.quantidade;
        document.getElementById("imagem_url").value = produto.imagem_url;

        document.getElementById("data_lancamento").value =
            produto.data_lancamento
            ? String(produto.data_lancamento).substring(0, 10)
            : "";

        document.querySelector(
            'input[name="condicao"][value="' + produto.condicao + '"]'
        ).checked = true;

        document.getElementById("destaque").checked = Boolean(produto.destaque);

        modal.showModal();
    });

    // Excluir
    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.classList.add("btn-excluir");

    excluir.addEventListener("click", () => {
        excluirProduto(produto.id);
    });

    acoes.append(editar, excluir);

    linha.append(imagem, nome, categoria, marca, preco, quantidade, acoes);

    lista.appendChild(linha);
}

// Pesquisar produtos
pesquisa.addEventListener("input", () => {

    const nome = pesquisa.value.toLowerCase();

    const encontrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(nome)
    );

    mostrarProdutos(encontrados);
});

// Iniciar página
carregarProdutos();
