<<<<<<< HEAD
DROP DATABASE IF EXISTS chessplay;

CREATE DATABASE IF NOT EXISTS chessplay;

USE chessplay;

CREATE TABLE IF NOT EXISTS usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    quantidade INT NOT NULL,
    img_url text,
    data_lancamento DATE,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN NOT NULL DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro) VALUES
('Jogo de Peças Artesanal', 'Categoria A', 'Peças artesanaisfeitas com uma madeira macia e resistente', 'ChessPapoGeeks', 99.99, 10, 'https://example.com/produto1.jpg', '2023-01-01', 'novo', TRUE, DEFAULT),
('Jogo de Xadrez de Acrílico', 'Categoria B', 'Jogo de xadrez feito de acrílico, ideal para jogos em ambiente interno e alta decoração', 'PapoisChessGamers', 49.99, 5, 'https://example.com/produto2.jpg', '2023-02-15', 'usado', FALSE, DEFAULT),
('Tabuleiro de Madeira Macia', 'Categoria A', 'Tabuleiro feito de madeira macia e resistente de uma árvore em extinção', 'ZaratulstraGames', 149.99, 20, 'https://example.com/produto3.jpg', '2023-03-10', 'novo', TRUE, DEFAULT),
('Peças de Xadrez Neons', 'Categoria C', 'Peças de xadrez com efeitos neóns, juro que não é radioativo', 'ZaratulstraGames', 29.99, 15, 'https://example.com/produto4.jpg', '2023-04-05', 'usado', FALSE, DEFAULT),
('Tabuleiro de Xadrez Espacial', 'Categoria B', 'Tabuleiro com tema espacial, ideal para jogos temáticos e imersão no espaço', 'PapoisChessGamers', 79.99, 8, 'https://example.com/produto5.jpg', '2023-05-20', 'novo', TRUE, DEFAULT);

INSERT INTO usuario (nome, email, senha) VALUES
('Leonardo Canina', 'leonardo.canina@gmail.com', 'senha123'),
('Pignata Miguel', 'pignata.miguel@gmail.com', 'senha456'),
('Gabriel Pereira', 'gabriel.pereira@gmail.com', 'senha789'),
('Matheus Paiato', 'matheus.paiato@gmail.com', 'senha101'),
('Buno Vascon', 'buno.vascon@gmail.com', 'senha112');


INSERT INTO admins (nome, email, senha) VALUES
('Vitor Parisato', 'vitor.parisato@gmail.com', 'senha123'),
('Trieteo Bonese', 'trieteo.bonese@gmail.com', 'senha456'),
('Felipe Spleff', 'felipe.spleff@gmail.com', 'senha789'),
('Guilherme Barigas', 'guilherme.barigas@gmail.com', 'senha101'),
('Robson Souza', 'robson.souza@gmail.com', 'senha112');

SELECT * FROM usuario;
SELECT * FROM admins;
=======
DROP DATABASE IF EXISTS chessplay;

CREATE DATABASE IF NOT EXISTS chessplay;

USE chessplay;

CREATE TABLE IF NOT EXISTS usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    quantidade INT NOT NULL,
    img_url text,
    data_lancamento DATE,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN NOT NULL DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro) VALUES
('Jogo de Peças Artesanal', 'Categoria A', 'Peças artesanaisfeitas com uma madeira macia e resistente', 'ChessPapoGeeks', 99.99, 10, 'https://example.com/produto1.jpg', '2023-01-01', 'novo', TRUE, DEFAULT),
('Jogo de Xadrez de Acrílico', 'Categoria B', 'Jogo de xadrez feito de acrílico, ideal para jogos em ambiente interno e alta decoração', 'PapoisChessGamers', 49.99, 5, 'https://example.com/produto2.jpg', '2023-02-15', 'usado', FALSE, DEFAULT),
('Tabuleiro de Madeira Macia', 'Categoria A', 'Tabuleiro feito de madeira macia e resistente de uma árvore em extinção', 'ZaratulstraGames', 149.99, 20, 'https://example.com/produto3.jpg', '2023-03-10', 'novo', TRUE, DEFAULT),
('Peças de Xadrez Neons', 'Categoria C', 'Peças de xadrez com efeitos neóns, juro que não é radioativo', 'ZaratulstraGames', 29.99, 15, 'https://example.com/produto4.jpg', '2023-04-05', 'usado', FALSE, DEFAULT),
('Tabuleiro de Xadrez Espacial', 'Categoria B', 'Tabuleiro com tema espacial, ideal para jogos temáticos e imersão no espaço', 'PapoisChessGamers', 79.99, 8, 'https://example.com/produto5.jpg', '2023-05-20', 'novo', TRUE, DEFAULT);

INSERT INTO usuario (nome, email, senha) VALUES
('Leonardo Canina', 'leonardo.canina@gmail.com', 'senha123'),
('Pignata Miguel', 'pignata.miguel@gmail.com', 'senha456'),
('Gabriel Pereira', 'gabriel.pereira@gmail.com', 'senha789'),
('Matheus Paiato', 'matheus.paiato@gmail.com', 'senha101'),
('Buno Vascon', 'buno.vascon@gmail.com', 'senha112');


INSERT INTO admins (nome, email, senha) VALUES
('Vitor Parisato', 'vitor.parisato@gmail.com', 'senha123'),
('Trieteo Bonese', 'trieteo.bonese@gmail.com', 'senha456'),
('Felipe Spleff', 'felipe.spleff@gmail.com', 'senha789'),
('Guilherme Barigas', 'guilherme.barigas@gmail.com', 'senha101'),
('Robson Souza', 'robson.souza@gmail.com', 'senha112');

SELECT * FROM usuario;
SELECT * FROM admins;
>>>>>>> 61d2f15dbcafa6137e67b0cf098e253cb041052f
SELECT * FROM produtos;