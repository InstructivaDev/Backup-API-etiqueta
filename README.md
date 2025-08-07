# 📦 **Gerador de Etiquetas - Instructiva**

![GitHub repo size](https://img.shields.io/github/repo-size/luizGervazio/ApiEtiqueta?color=green&label=Tamanho%20do%20Repo)
![GitHub last commit](https://img.shields.io/github/last-commit/luizGervazio/ApiEtiqueta)
![GitHub license](https://img.shields.io/github/license/luizGervazio/ApiEtiqueta?color=blue)

---

## 📌 **Descrição**

O **Gerador de Etiquetas - Instructiva** é um sistema que permite a **geração automatizada de etiquetas de envio**, estruturado em **Node.js para o backend** e **React.js/JavaScript para o frontend**. Os dados são armazenados em **arquivos JSON**, eliminando a necessidade de um banco de dados.

💡 **Principais funcionalidades:**

- 📄 Geração de etiquetas para envio de produtos.
- 🎯 Organização estruturada dos remetentes e destinatários.
- 🌐 Interface web para fácil interação.
- 🛆 Armazenamento e manipulação de etiquetas usando JSON.
- 🔄 Exportação das etiquetas para **PDF**.

---

## 🛠 **Tecnologias Utilizadas**

### **💻 Backend**

- **Node.js** (Runtime para JavaScript)
- **Express.js** (Framework para API)
- **FS (File System)** (Gerenciamento de arquivos JSON)

### **🎨 Frontend**

- **HTML5 / CSS3** (Estilização e estruturação)
- **JavaScript (ES6+)** (Lógica do frontend)
- **React.js** (Caso queira adicionar um framework)

### **📂 Armazenamento**

- **Arquivos JSON** para persistência de dados

### **📌 Outras Ferramentas**

- **Git & GitHub** (Controle de versão)
- **Docker** (Opcional, para deploy)
- **Swagger** (Opcional, para documentação da API)

---

## 📂 **Estrutura do Projeto**

```
PROJECT-ROOT/
│
├── node_modules/                # Dependências do Node.js
├── output/                      # Diretório de saída para etiquetas geradas
│   ├── etiquetas.pdf            # Arquivo de etiquetas gerado
│
├── public/                      # Arquivos públicos acessíveis via frontend
│   ├── css/                     # Arquivos CSS
│   │   ├── reset.css
│   │   └── styles.css
│   │
│   ├── data/                    # Arquivos JSON contendo os dados
│   │   ├── endereco.json
│   │   ├── etiquetas.json
│   │   ├── pedidos.json
│   │
│   ├── img/                     # Imagens usadas no sistema
│   │   ├── icone.png
│   │   ├── logo.png
│   │
│   ├── js/                      # Scripts do frontend
│   │   ├── btn/                 # Scripts dos botões
│   │   │   ├── btnCancelar.js
│   │   │   ├── btnConfirmar.js
│   │   │   ├── btnContinuarGerando.js
│   │   │   ├── btnGerarEtiqueta.js
│   │   │
│   │   ├── controle/            # Scripts de controle
│   │   │   ├── buscarDados.js
│   │   │   ├── controle.js
│   │   │   ├── importar.js
│   │   │   ├── modalAviso.js
│   │   │   ├── verificarCampos.js
│   │   │
│   │   ├── dados/               # Estruturas de dados utilizadas
│   │   │   ├── matriz.js
│   │   │   ├── main.js
│   │
│   ├── index.html               # Página principal do frontend
│
├── src/                         # Código-fonte do backend
│   ├── services/
│   │   ├── api/
│   │   │   ├── server.js        # Configuração e inicialização do servidor
│   │   │   ├── modelTicket.js   # Modelo de dados para etiquetas
│
├── package.json                 # Configuração do Node.js
├── package-lock.json            # Controle de versões das dependências
├── README.md                    # Documentação do projeto
└── .gitignore                   # Arquivos ignorados pelo Git
```

---

## 🚀 **Como Rodar o Projeto**

### 🔹 **1. Clone o repositório**

```sh
git clone https://github.com/seu-usuario/nome-do-repositorio.git
```

### 🔹 **2. Instale as dependências**

```sh
cd nome-do-repositorio
npm install
```

### 🔹 **3. Execute o servidor**

```sh
npm start
```

### 🔹 **4. Acesse no navegador**

```
http://localhost:3000
```

---

## 🛡 **Licença**

Este projeto está sob a licença **INSTRUCTIVA**.

---
