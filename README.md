# Sistema de Atendimento Inteligente para Clínicas Médicas

## Descrição do Projeto

Com o avanço da tecnologia na área da saúde, muitas clínicas de pequeno porte buscam soluções simples e eficientes para gerenciar o agendamento de consultas, integrar informações com serviços de terceiros e garantir segurança no acesso de dados. 

Este trabalho propõe a criação de uma aplicação funcional que atende a essa necessidade, sendo planejada, desenvolvida e entregue como produto finalizado.

---

## Objetivos

Uma clínica médica deseja informatizar seu processo de agendamento de consultas. Para isso, precisa de um sistema que permita:

- Cadastro e login seguro de usuários (pacientes e secretários).
- Agendamento de consultas com verificação de horário disponível.
- Consulta automática de endereço pelo CEP informado.
- Integração com uma API de clima para alertar se há previsão de chuva no dia da consulta.
- Um painel administrativo para gerenciamento dos atendimentos.

O sistema é entregue funcional, com deploy e documentação completa.

---

## Tecnologias Utilizadas

- **Frontend:** Vue.js, Vue Router, Axios  
- **Backend:** Node.js, Express, Mongoose  
- **Banco de Dados:** MongoDB Atlas  
- **Autenticação:** JWT (JSON Web Token)  
- **APIs Externas:** ViaCEP (CEP), OpenWeatherMap (Previsão do tempo)

---

## Estrutura do Projeto


projeto-clinica/
│
├── backend/ # API REST com Node.js e Express
│ ├── controllers/ # Lógica das rotas
│ ├── models/ # Modelos Mongoose
│ ├── routes/ # Rotas da API
│ ├── server.js # Servidor principal
│ └── .env # Variáveis de ambiente (não versionado)
│
└── frontend/ # Aplicação frontend em Vue.js
├── src/
│ ├── views/ # Telas do sistema (Login, Cadastro, Agendamento, Admin)
│ ├── router/ # Configuração de rotas
│ ├── assets/ # Arquivos estáticos (CSS, imagens)
│ └── main.js # Entrada da aplicação Vue
└── package.json


---

## Como Rodar o Projeto

### Pré-requisitos

- Node.js instalado  
- Conta ativa no MongoDB Atlas com cluster configurado  
- Chaves para APIs externas configuradas no backend (se aplicável)  

### Backend

1. Navegue até a pasta do backend:

cd backend


Instale as dependências:

npm install


Configure o arquivo .env com as variáveis necessárias:

PORT=3000
JWT_SECRET=seu_segredo_jwt
MONGO_URI=sua_uri_mongodb_atlas


Inicie o servidor:

npm start

Frontend

Navegue até a pasta do frontend:

cd frontend


Instale as dependências:

npm install


Inicie o servidor de desenvolvimento:

npm run serve


Acesse o frontend via http://localhost:8080 (ou porta indicada no terminal).
# ava2-backend
