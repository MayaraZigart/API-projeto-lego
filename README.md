# 🧱 API de Cadastro de Conjuntos LEGO

## 📌 Sobre o projeto

Esta API foi desenvolvida em Node.js com Express e MongoDB, com o objetivo de realizar o cadastro e o gerenciamento de conjuntos LEGO.

O projeto permite cadastrar, consultar, atualizar e excluir conjuntos LEGO.

## 🚀 Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- JavaScript
- dotenv

## ⚙️ Funcionalidades

- **POST /legos** – Cadastrar um novo conjunto LEGO.
- **GET /legos** – Listar todos os conjuntos cadastrados.
- **GET /legos/:id** – Buscar um conjunto pelo ID.
- **PUT /legos/:id** – Atualizar os dados de um conjunto.
- **DELETE /legos/:id** – Excluir um conjunto.

## 📂 Estrutura do projeto

```text
projetolego/
├── node_modules/
├── .env
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## ▶️ Como executar o projeto

1. Clone este repositório.
2. Instale as dependências:

```bash
npm install
```

3. Configure a variável `MONGO_URI` no arquivo `.env`, utilizando sua conexão do MongoDB Atlas.
4. Inicie a API:

```bash
npm start
```

A API será executada na porta 3000, ou na porta definida pelo ambiente.

## 🧪 Testes

As operações da API foram testadas utilizando requisições HTTP pelo PowerShell.

## 👩‍💻 Autora

Projeto desenvolvido como atividade acadêmica.
