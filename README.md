# Sistema de Atendimento Inteligente para Clínicas Médicas  

Este projeto tem como objetivo informatizar o processo de **agendamento de consultas médicas** em clínicas de pequeno porte, oferecendo uma solução **simples, segura e funcional**, desde a autenticação de usuários até a integração com APIs externas e deploy final.  

## Funcionalidades  

- **Cadastro e login seguro** de usuários (pacientes e secretários) com autenticação JWT.  
- **Agendamento de consultas** com verificação de horários disponíveis.  
- **Consulta automática de endereço** pelo CEP informado (API ViaCEP).  
- **Integração com API de clima** (OpenWeatherMap) para alertar se haverá chuva no dia da consulta.  
- **Painel administrativo** para gerenciamento dos atendimentos.  

---

## Tecnologias Utilizadas  

### Backend (Node.js + Express)  
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- JWT (JSON Web Token) para autenticação  
- Axios (requisições para APIs externas)  

### Frontend (Vue.js)  
- Vue.js 3  
- Vue Router  
- Axios (consumo da API do backend)  
- TailwindCSS / Bootstrap (se utilizado no seu projeto)  

---

## Estrutura do Projeto  

```
projeto-clinica/
│── backend/          # Código do servidor Node.js
│   ├── src/
│   │   ├── controllers/   # Lógica de negócio
│   │   ├── models/        # Modelos do MongoDB
│   │   ├── routes/        # Definição das rotas da API
│   │   ├── middlewares/   # Autenticação JWT
│   │   └── server.js      # Arquivo principal do backend
│
│── frontend/         # Código do cliente Vue.js
│   ├── src/
│   │   ├── components/    # Componentes Vue
│   │   ├── views/         # Telas (Login, Cadastro, Agendamento, Painel)
│   │   ├── router/        # Configuração do Vue Router
│   │   └── App.vue
│
└── README.md         # Documentação do projeto
```

---

## Como Rodar o Projeto  

### Backend  

1. Acesse a pasta do backend:  
   ```bash
   cd backend
   ```
2. Instale as dependências:  
   ```bash
   npm install
   ```
3. Configure as variáveis de ambiente (`.env`):  
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/clinica
   JWT_SECRET=sua_chave_secreta
   WEATHER_API_KEY=sua_chave_openweathermap
   ```
4. Inicie o servidor:  
   ```bash
   npm start
   ```

---

### Frontend  

1. Acesse a pasta do frontend:  
   ```bash
   cd frontend
   ```
2. Instale as dependências:  
   ```bash
   npm install
   ```
3. Inicie a aplicação Vue:  
   ```bash
   npm run serve
   ```

A aplicação ficará disponível em:  
Frontend: `http://localhost:8080`  
Backend: `http://localhost:5000`  

---

## Integrações Externas  

- **ViaCEP** → Preenchimento automático de endereço pelo CEP informado.  
- **OpenWeatherMap** → Verificação de clima no dia da consulta (alerta de chuva).  

---

## Autenticação JWT  

- Usuários fazem login e recebem um **token JWT**.  
- Esse token deve ser enviado no **header Authorization** em todas as requisições protegidas.  
- Exemplo:  
  ```
  Authorization: Bearer seu_token_jwt
  ```

---

## Painel Administrativo  

- Listagem de consultas agendadas.  
- Filtros por paciente e data.  
- Exclusão e gerenciamento de agendamentos.  

---

## Documentação  

- Arquivo **README.md** (este documento).  
- Endpoints documentados com exemplos de uso.  
- Deploy do sistema (Heroku, Vercel ou servidor próprio).  

---

## Deploy  

Sugestões de deploy:  
- **Backend (Node.js + MongoDB Atlas)** → Heroku / Render / Railway  
- **Frontend (Vue.js)** → Vercel / Netlify  

---

## Autores  

Desenvolvido como projeto acadêmico para demonstrar a aplicação de:  
- **Autenticação segura** com JWT.  
- **Integração com APIs externas** (ViaCEP + OpenWeatherMap).  
- **Boas práticas de desenvolvimento web**.  
