
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

// Conexão com o banco
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_ctrlgeek"
});

db.connect((erro) => {
    if (erro) {
        console.log("Erro ao conectar o mysql:", erro);
    } else {
        console.log("Conectado ao banco de dados!");
    }
});

// Criar servidor
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const porta = 3000;

// Listar produtos
app.get("/listar", (req, res) => {

    const sql = "SELECT * FROM produtos";

    db.query(sql, (erro, resultados) => {
        if (erro) {
            return res.status(500).send("Erro ao listar produtos");
        }

        res.send(resultados);
    });
});

// Cadastrar produto
app.post("/cadastrar", (req, res) => {

    const {
        nome, categoria, descricao, marca, preco,
        quantidade, imagem_url, data_lancamento,
        condicao, destaque
    } = req.body;

    if (
        !nome || !categoria || !descricao || !marca ||
        preco === undefined || quantidade === undefined ||
        !imagem_url || !condicao
    ) {
        return res.status(400).send("Preencha todos os campos");
    }

    if (
        Number(preco) < 0 ||
        !Number.isFinite(Number(preco)) ||
        !Number.isInteger(Number(quantidade)) ||
        Number(quantidade) < 0
    ) {
        return res.status(400).send("Preço ou quantidade inválidos");
    }

    const sql = `INSERT INTO produtos
    (nome, categoria, descricao, marca, preco, quantidade,
    imagem_url, data_lancamento, condicao, destaque)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const valores = [
        nome, categoria, descricao, marca, preco,
        quantidade, imagem_url, data_lancamento || null,
        condicao, destaque ? 1 : 0
    ];

    db.query(sql, valores, (erro, resultado) => {
        if (erro) {
            return res.status(500).send("Erro ao cadastrar produto");
        }

        res.send("Produto cadastrado com sucesso");
    });
});

// Atualizar produto
app.put("/atualizar/:id", (req, res) => {

    const { id } = req.params;

    const {
        nome, categoria, descricao, marca, preco,
        quantidade, imagem_url, data_lancamento,
        condicao, destaque
    } = req.body;

    if (
        !nome || !categoria || !descricao || !marca ||
        preco === undefined || quantidade === undefined ||
        !imagem_url || !condicao
    ) {
        return res.status(400).send("Preencha todos os campos");
    }

    if (
        Number(preco) < 0 ||
        !Number.isFinite(Number(preco)) ||
        !Number.isInteger(Number(quantidade)) ||
        Number(quantidade) < 0
    ) {
        return res.status(400).send("Preço ou quantidade inválidos");
    }

    const sql = `UPDATE produtos SET
    nome = ?, categoria = ?, descricao = ?, marca = ?,
    preco = ?, quantidade = ?, imagem_url = ?,
    data_lancamento = ?, condicao = ?, destaque = ?
    WHERE id = ?`;

    const valores = [
        nome, categoria, descricao, marca, preco,
        quantidade, imagem_url, data_lancamento || null,
        condicao, destaque ? 1 : 0, id
    ];

    db.query(sql, valores, (erro, resultado) => {
        if (erro) {
            return res.status(500).send("Erro ao atualizar produto");
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).send("Produto não encontrado");
        }

        res.send("Produto atualizado com sucesso");
    });
});

// Excluir produto
app.delete("/deletar/:id", (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM produtos WHERE id = ?";

    db.query(sql, [id], (erro, resultado) => {
        if (erro) {
            return res.status(500).send("Erro ao excluir produto");
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).send("Produto não encontrado");
        }

        res.send("Produto excluído com sucesso");
    });
});

// Iniciar servidor
app.listen(porta, () => {
    console.log(`CTRL GEEK funcionando na porta ${porta}!`);
});
