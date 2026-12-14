# UniFECAF Flix API

API REST desenvolvida em **Node.js**, **Express** e **MySQL** seguindo o padrão arquitetural **MVC (Model-View-Controller)** para consulta, busca por identificador e filtragem de catálogo de filmes.

Projeto acadêmico desenvolvido para a disciplina **Web Programming For Back-End** (UniFECAF).

---

## Tecnologias Utilizadas

- **Node.js** — Ambiente de execução JavaScript server-side
- **Express** — Framework web para gerenciamento de rotas e middlewares
- **MySQL** — Banco de dados relacional
- **mysql2** — Driver de conexão com suporte a `Promise` e *Connection Pool*
- **dotenv** — Gerenciamento de variáveis de ambiente
- **Postman** — Testes e validação dos endpoints REST

---

## Arquitetura do Projeto (MVC)

```text
unifecaf-flix-api/
├── src/
│   ├── config/
│   │   └── db.js                 # Configuração do pool de conexões com o MySQL
│   ├── controllers/
│   │   └── filmeController.js    # Regras de negócio, validações e respostas HTTP
│   ├── models/
│   │   └── filmeModel.js         # Consultas SQL parametrizadas na tabela tbl_filme
│   ├── routes/
│   │   └── filmeRoutes.js        # Definição das rotas da API
│   └── app.js                    # Configuração do Express e middlewares
├── .env                          # Variáveis de ambiente (não versionado)
├── .gitignore                    # Arquivos e pastas ignorados pelo Git
├── package.json                  # Dependências e scripts do projeto
├── script_filmes.sql             # Script DDL/DML do banco unifecaf_flix
└── server.js                     # Ponto de entrada da aplicação