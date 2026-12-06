DROP DATABASE IF EXISTS chessplay;

CREATE DATABASE IF NOT EXISTS chessplay;

USE chessplay;

CREATE TABLE IF NOT EXISTS usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL UNIQUE,
    cep VARCHAR(9) NOT NULL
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
    categoria ENUM ('Exército', 'Tabuleiro', 'Relógio') NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    quantidade INT NOT NULL,
    img_url TEXT NOT NULL,
    data_lancamento DATE,
    condicao ENUM ('novo', 'usado') NOT NULL,
    destaque BOOLEAN NOT NULL DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro) VALUES
('Jogo de Peças Artesanal', 'Exército', 'Peças artesanaisfeitas com uma madeira macia e resistente', 'ChessPapoGeeks', 99.99, 10, 'https://example.com/produto1.jpg', '2023-01-01', 'novo', TRUE, DEFAULT),
('Jogo de Xadrez de Acrílico', 'Tabuleiro', 'Jogo de xadrez feito de acrílico, ideal para jogos em ambiente interno e alta decoração', 'PapoisChessGamers', 49.99, 5, 'https://example.com/produto2.jpg', '2023-02-15', 'usado', FALSE, DEFAULT),
('Tabuleiro de Madeira Macia', 'Tabuleiro', 'Tabuleiro feito de madeira macia e resistente de uma árvore em extinção', 'ZaratulstraGames', 149.99, 20, 'https://example.com/produto3.jpg', '2023-03-10', 'novo', TRUE, DEFAULT),
('Peças de Xadrez Neons', 'Exército', 'Peças de xadrez com efeitos neóns, juro que não é radioativo', 'ZaratulstraGames', 29.99, 15, 'https://example.com/produto4.jpg', '2023-04-05', 'usado', FALSE, DEFAULT),
('Tabuleiro de Xadrez Espacial', 'Tabuleiro', 'Tabuleiro com tema espacial, ideal para jogos temáticos e imersão no espaço', 'PapoisChessGamers', 79.99, 8, 'https://example.com/produto5.jpg', '2023-05-20', 'novo', TRUE, DEFAULT),
('Tabuleiro do Chile', 'Tabuleiro', 'Tabuleiro com tema do Chile, ideal para jogos temáticos e imersão cultural', 'ChessPapoGeeks', 59.99, 12, 'https://example.com/produto6.jpg', '2023-06-15', 'usado', FALSE, DEFAULT),
('Tabuleiro do Paint', 'Tabuleiro', 'Tabuleiro com tema do Paint, ideal para jogos temáticos e imersão artística', 'PapoisChessGamers', 39.99, 7, 'https://example.com/produto7.jpg', '2023-07-10', 'novo', TRUE, DEFAULT),
('???????', 'Exército', 'Peças de xadrez misteriosas, não sabemos o que são mas são legais', 'ZaratulstraGames', 19.99, 25, 'https://example.com/produto8.jpg', '2023-08-05', 'usado', FALSE, DEFAULT),
('Bispo Sniper de Elite', 'Exército', 'Peça de bispo com habilidades de sniper, ideal para estratégias avançadas no jogo de xadrez', 'ChessPapoGeeks', 89.99, 3, 'https://example.com/produto9.jpg', '2023-09-01', 'novo', TRUE, DEFAULT),
('Rainha Loba (aura)', 'Exército', 'Peça de rainha com aura especial de loba, ideal para estratégias avançadas no jogo de xadrez', 'PapoisChessGamers', 129.99, 4, 'https://example.com/produto10.jpg', '2023-10-15', 'usado', FALSE, DEFAULT),
('Kit Revolução', 'Exército', 'Kit completo de peças revolucionárias para o jogo de xadrez, ideal para estratégias avançadas e imersão histórica no jogo de xadrez', 'ZaratulstraGames', 199.99, 2, 'https://example.com/produto11.jpg', '2023-11-20', 'novo', TRUE, DEFAULT),
('Relógio do Gothamchess', 'Relógio', 'Relógio temático do Gothamchess, ideal para jogadores que gostam do youtuber Gothamchess', 'ChessPapoGeeks', 59.99, 6, 'https://example.com/produto12.jpg', '2023-12-05', 'usado', FALSE, DEFAULT),
('Relógio comum', 'Relógio', 'Relógio simples e funcional, ideal para jogadores que buscam praticidade e eficiência no jogo de xadrez.', 'PapoisChessGamers', 29.99, 10, 'https://example.com/produto13.jpg', '2024-01-10', 'novo', TRUE, DEFAULT),
('Ampulheta Legal', 'Relógio', 'Ampulheta com design moderno, ideal para jogadores que buscam praticidade e eficiência na hora de virar a vez no jogo de xadrez', 'ZaratulstraGames', 19.99, 25, 'https://example.com/produto14.jpg', '2024-02-15', 'usado', FALSE, DEFAULT);

INSERT INTO usuario (nome, email, senha, cep) VALUES
('Leonardo Canina', 'leonardo.canina@gmail.com', 'senha123', '123456789'),
('Pignata Miguel', 'pignata.miguel@gmail.com', 'senha456', '987654321'),
('Gabriel Pereira', 'gabriel.pereira@gmail.com', 'senha789', '908767654'),
('Matheus Paiato', 'matheus.paiato@gmail.com', 'senha101', '567890123'),
('Buno Vascon', 'buno.vascon@gmail.com', 'senha112', '345678901');


INSERT INTO admins (nome, email, senha) VALUES
('Vitor Parisato', 'vitor.parisato@gmail.com', 'senha123'),
('Trieteo Bonese', 'trieteo.bonese@gmail.com', 'senha456'),
('Felipe Spleff', 'felipe.spleff@gmail.com', 'senha789'),
('Guilherme Barigas', 'guilherme.barigas@gmail.com', 'senha101'),
('Robson Souza', 'robson.souza@gmail.com', 'senha112');

SELECT * FROM usuario;
SELECT * FROM admins;
SELECT * FROM produtos;