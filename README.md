# Market FrontEnd

Interface web do sistema de gerenciamento de supermercado desenvolvida em React + Vite.

O projeto consome a API do backend em Flask para autenticação, gerenciamento de produtos, vendas, dashboard e administração do sistema.

---

## Tecnologias utilizadas

| Tecnologia        | Uso                         |
| ----------------- | --------------------------- |
| React             | Construção da interface     |
| Vite              | Ambiente de desenvolvimento |
| JavaScript        | Lógica da aplicação         |
| CSS               | Estilização                 |
| Axios / Fetch API | Consumo da API              |
| Node.js           | Ambiente de execução        |
| npm               | Gerenciador de pacotes      |

---

## Funcionalidades

* Login de usuários
* Cadastro de mercados
* Ativação de conta
* Dashboard administrativo
* Cadastro de produtos
* Controle de estoque
* Registro de vendas
* Integração com API Flask
* Comunicação via JWT

---

## Estrutura do projeto

```bash
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── routes/
│   └── App.jsx
├── package.json
├── vite.config.js
└── README.md
```

---

## Pré-requisitos

Antes de começar, é necessário ter instalado na máquina:

* Node.js
* npm
* Git

Download do Node.js:

[https://nodejs.org/](https://nodejs.org/)

---

## Como rodar o projeto

Clone o repositório:

```bash
git clone https://github.com/EveMerces/Market-FrontEnd.git
```

Entre na pasta do projeto:

```bash
cd Market-FrontEnd
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

O frontend será iniciado localmente, normalmente em:

```bash
http://localhost:3000
```

---

## Backend da aplicação

O frontend depende da API do backend em Flask.

Certifique-se de que o backend esteja rodando em:

```bash
http://127.0.0.1:5000
```

Repositório do backend:

[https://github.com/EveMerces/Market-BackEnd.git](https://github.com/EveMerces/Market-BackEnd.git)

---

## Comunicação com API

A aplicação consome endpoints REST para:

* autenticação
* produtos
* vendas
* dashboard
* gerenciamento administrativo

As requisições utilizam JWT para autenticação.

---

## Executando frontend + backend

Abra dois terminais:

### Terminal 1 — Backend

```bash
git clone https://github.com/EveMerces/Market-BackEnd.git
cd Market-BackEnd
python3 -m venv .venv
.venv\Scripts\activate
.venv/bin/python -m pip install -r requirements.txt
python run.py
```

### Terminal 2 — Frontend

```bash
npm install
npm run dev
```

---

## Objetivo do projeto

Projeto desenvolvido para fins acadêmicos e apresentação de um sistema fullstack de gerenciamento de supermercado.

---


