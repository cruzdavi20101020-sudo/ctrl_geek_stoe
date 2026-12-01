
CREATE DATABASE IF NOT EXISTS db_ctrlgeek;
USE db_ctrlgeek;

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Produtos iniciais
INSERT INTO produtos
(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
VALUES
('Action Figure Naruto', 'Action Figures', 'Figura colecionável do personagem Naruto.', 'Bandai', 189.90, 10, 'https://cdn.awsli.com.br/2657/2657807/produto/2348836038c02526dd7.jpg', '2025-01-10', 'Novo', TRUE),

('Funko Pop Homem-Aranha', 'Funko Pop', 'Miniatura colecionável do Homem-Aranha.', 'Funko', 129.90, 15, 'https://m.media-amazon.com/images/I/61mXOds9nYL._AC_UF894,1000_QL80_.jpg', '2025-02-15', 'Novo', TRUE),

('Estátua Goku', 'Estátuas', 'Estátua colecionável do personagem Goku.', 'Banpresto', 249.90, 5, 'https://m.media-amazon.com/images/I/51azECdultL.jpg', '2025-03-20', 'Novo', TRUE),

('Miniatura Batmóvel', 'Miniaturas', 'Miniatura colecionável do veículo do Batman.', 'Hot Wheels', 89.90, 20, 'https://imageswscdn.wslojas.com.br/files/29701/PROD_413737557388.jpg', '2025-04-05', 'Novo', FALSE),

('Action Figure Homem de Ferro', 'Action Figures', 'Figura colecionável do Homem de Ferro.', 'Marvel', 219.90, 8, 'https://cdn.awsli.com.br/2657/2657807/produto/234867942bc71f98bb8.jpg', '2025-05-12', 'Novo', TRUE);
