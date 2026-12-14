CREATE DATABASE IF NOT EXISTS unifecaf_flix;
USE unifecaf_flix;

CREATE TABLE IF NOT EXISTS tbl_filme (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    sinopse TEXT NOT NULL,
    data_lancamento DATE,
    duracao INT,
    foto_capa VARCHAR(255)
);

INSERT INTO tbl_filme (nome, sinopse, data_lancamento, duracao, foto_capa) VALUES
('Interestelar', 'Um grupo de astronautas viaja através de um buraco de minhoca no espaço na tentativa de garantir a sobrevivência da humanidade.', '2014-11-07', 169, 'https://exemplo.com/interestelar.jpg'),
('Matrix', 'Um hacker descobre a verdadeira natureza da realidade e seu papel na guerra contra os controladores.', '1999-05-21', 136, 'https://exemplo.com/matrix.jpg'),
('O Senhor dos Anéis: A Sociedade do Anel', 'Um jovem hobbit herda um anel poderoso e precisa levá-lo até o Monte da Perdição para destruí-lo.', '2002-01-01', 178, 'https://exemplo.com/lotr1.jpg'),
('Clube da Luta', 'Um trabalhador de escritório insone e um fabricante de sabonetes formam um clube de luta clandestino com regras próprias.', '1999-10-29', 139, 'https://exemplo.com/fightclub.jpg'),
('A Viagem de Chihiro', 'Uma garota entra em um mundo mágico governado por bruxas e espíritos onde aqueles que não obedecem são transformados em animais.', '2003-07-18', 125, 'https://exemplo.com/chihiro.jpg');