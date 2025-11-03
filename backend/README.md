# Backend do Site Atomic Escalada

Este é o backend do site da Atomic Escalada, responsável por processar inscrições e enviar notificações por email.

## Configuração

1. Instale as dependências:
```bash
cd backend
npm install
```

2. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

3. Edite o arquivo `.env` com suas configurações:
- Configure a porta do servidor em `PORT`
- Para email, use uma conta Gmail com senha de aplicativo:
  1. Ative autenticação de 2 fatores no Gmail
  2. Gere uma senha de aplicativo em Configurações > Segurança
  3. Use esta senha em EMAIL_PASS

## Executando o Servidor

Para desenvolvimento (com hot-reload):
```bash
npm run dev
```

Para produção:
```bash
npm start
```

## Estrutura do Projeto

```
backend/
  ├── db/
  │   ├── database.js     # Configuração do SQLite
  │   └── inscricoes.db   # Banco de dados (criado automaticamente)
  ├── services/
  │   └── email.js        # Serviço de envio de emails
  ├── server.js           # Servidor Express
  ├── .env               # Variáveis de ambiente
  └── package.json       # Dependências e scripts
```

## API Endpoints

### POST /api/inscricao

Recebe inscrições do formulário do site.

**Body:**
```json
{
  "nome": "string",
  "email": "string",
  "telefone": "string",
  "experiencia": "string",
  "mensagem": "string" (opcional)
}
```

**Resposta de Sucesso:**
```json
{
  "mensagem": "Inscrição realizada com sucesso!",
  "id": number
}
```