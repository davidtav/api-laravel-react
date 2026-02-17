# 🚀 API Laravel + React

Projeto Full Stack desenvolvido para prática de integração entre **Laravel (API REST)** e **React (Frontend SPA)**.

Este projeto demonstra a criação de uma API em Laravel consumida por uma aplicação React utilizando Axios.

---

## 🧱 Estrutura do Projeto (Monorepo)
```bash
api-laravel-react/
├── backend/ → API Laravel
├── frontend/ → Aplicação React (Vite)
└── README.md
```
---

## 🛠️ Tecnologias Utilizadas

###  Backend
- PHP 8+
- Laravel
- Eloquent ORM
- Migrations
- API Resources
- Validações com Form Request

###  Frontend
- React
- Vite
- Axios
- Componentização
- CSS Modular
> ⚠️ Observação: O frontend teve como base o projeto disponível em:
> https://github.com/edutekabr/eduteka-course-apirest-frontend  
> O código foi adaptado e expandido para integração com uma API Laravel desenvolvida neste repositório.

---

## ⚙️ Como Executar o Projeto

### 🔹 1️⃣ Backend (Laravel)

> Executado via WSL

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```
A API será executada em:

```bash
http://127.0.0.1:8000
```
🔹 2️⃣ Frontend (React)

Executado no Windows
```bash
cd frontend
npm install
npm run dev

```
Aplicação disponível em:
```bash
http://localhost:5173
```
---
🔗 Integração

O frontend consome a API através de requisições Axios configuradas em:
```bash
frontend/src/services/api.js
```
---
📌 Funcionalidades Implementadas

* CRUD de usuários
* Validação de dados no backend
* API Resources para formatação de resposta
* Componentização no React
* Tratamento de erros
* Organização por camadas


---
📚 Objetivo do Projeto

Este projeto foi desenvolvido para:

* Prática de arquitetura Full Stack
* Integração entre frontend e backend
* Estruturação de monorepo
* Aplicação de boas práticas com Git
---
🧠 Conceitos Aplicados

* REST API
* Separação de responsabilidades
* Monorepo
* Controle de versão com Git
* Estrutura modular no React
* Migrations no Laravel
---

## 📝 Licença

Este projeto está sob a licença [MIT](./LICENSE). sendo para fins de estudo e prática. Sinta-se à vontade para usar como referência!

---
## 👨‍💻 Autor
Desenvolvido por [David Tavares](https://github.com/davidtav) 🚀
