# API de E-commerce com NestJS e MongoDB

Este é um projeto de API para uma loja virtual (e-commerce) construído com [NestJS](https://nestjs.com/), [TypeScript](https://www.typescriptlang.org/) e [MongoDB](https://www.mongodb.com/). A API oferece funcionalidades completas para gerenciamento de produtos, categorias, carrinho de compras, pedidos e autenticação de usuários.

## 🌟 Funcionalidades Principais

*   **Gestão de Produtos e Categorias:** CRUD completo para produtos e categorias, permitindo a organização da loja.
*   **Carrinho de Compras:** Adicione, remova, atualize e visualize itens no carrinho de compras por usuário.
*   **Sistema de Pedidos:** Crie pedidos a partir do carrinho, visualize o histórico e atualize o status de entrega.
*   **Autenticação JWT:** Sistema de registro e login de usuários com autenticação baseada em JSON Web Tokens (JWT).
*   **Validação de Dados:** Validação robusta de dados de entrada usando `class-validator` e `class-transformer`.
*   **Arquitetura Modular:** Código organizado em módulos para fácil manutenção e escalabilidade.

## 🛠️ Tecnologias Utilizadas

*   [NestJS](https://nestjs.com/)
*   [MongoDB](https://www.mongodb.com/) com [Mongoose](https://mongoosejs.com/)
*   [TypeScript](https://www.typescriptlang.org/)
*   [Passport.js](http://www.passportjs.org/) com estratégia JWT
*   `bcrypt` para criptografia de senhas

## 📁 Estrutura do Projeto

```
ecommerce-api/
├── src/
│   ├── auth/          # Autenticação e JWT
│   ├── users/         # Gerenciamento de usuários
│   ├── categories/    # Gerenciamento de categorias
│   ├── products/      # Gerenciamento de produtos
│   ├── cart/          # Gerenciamento do carrinho
│   ├── orders/        # Gerenciamento de pedidos
│   ├── app.module.ts
│   └── main.ts
├── .env.example
└── package.json
```

## 🚀 Começando

### Pré-requisitos

*   Node.js (v16+)
*   npm ou Yarn
*   MongoDB

### Instalação

1.  Clone o repositório e instale as dependências:

    ```bash
    git clone <URL_DO_REPOSITORIO> ecommerce-api
    cd ecommerce-api
    npm install
    ```

2.  Crie um arquivo `.env` a partir do `.env.example` e configure suas variáveis de ambiente:

    ```env
    MONGODB_URI=mongodb://localhost:27017/ecommerce-db
    JWT_SECRET=sua-chave-secreta
    PORT=3000
    ```

### Executando a Aplicação

```bash
# Modo de desenvolvimento
npm run start:dev
```

A API estará disponível em `http://localhost:3000`.

## 📖 Endpoints da API

### Autenticação (`/auth`)
*   `POST /auth/login`: Login do usuário.
*   `POST /users`: Registro de um novo usuário.

### Categorias (`/categories`)
*   `GET /`: Listar todas as categorias.
*   `POST /`: Criar uma nova categoria.

### Produtos (`/products`)
*   `GET /`: Listar todos os produtos.
*   `GET /category/:categoryId`: Listar produtos por categoria.
*   `POST /`: Criar um novo produto.

### Carrinho (`/cart/:userId`)
*   `GET /`: Visualizar o carrinho do usuário.
*   `POST /`: Adicionar um item ao carrinho.
*   `DELETE /items/:productId`: Remover um item do carrinho.

### Pedidos (`/orders/:userId`)
*   `GET /`: Listar todos os pedidos do usuário.
*   `POST /`: Criar um novo pedido a partir do carrinho.
*   `GET /:id`: Visualizar um pedido específico.
*   `PATCH /:id/status`: Atualizar o status de um pedido (admin).

