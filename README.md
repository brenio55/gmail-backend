# Gmail Backend Email API

Backend para enviar e ler emails do Gmail através de uma API REST.

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- Conta Google/Gmail
- Credenciais OAuth2 do Google Cloud Console

## Recomendado:
- Postman/Insomnia/Firefox Developer Edition

## 🚀 Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar Google Cloud Console

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a API do Gmail:
   - Vá em "APIs & Services" > "Library"
   - Procure por "Gmail API"
   - Clique em "Enable"
4. Crie credenciais OAuth2:
   - Vá em "APIs & Services" > "Credentials"
   - Clique em "Create Credentials" > "OAuth client ID"
   - Escolha "Web application"
   - Adicione `http://localhost:3000/auth/callback` como URI de redirecionamento autorizado
   - Copie o Client ID e Client Secret

### 3. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione suas credenciais:

```
CLIENT_ID=seu_client_id_aqui
CLIENT_SECRET=seu_client_secret_aqui
REDIRECT_URI=http://localhost:3000/auth/callback
PORT=3000
```

### 4. Iniciar o servidor

```bash
npm start
```

Para desenvolvimento com auto-reload:

```bash
npm run dev
```

## 📡 Endpoints da API

### Autenticação

#### `GET /auth/google`
Obtém a URL de autenticação OAuth2.

**Resposta:**
```json
{
  "authUrl": "https://accounts.google.com/o/oauth2/v2/auth?..."
}
```

Antes de clicar na URL de autenticação que irá abrir um popup do Google para que seja confirmada a conta, vá no console em Google Auth Platform > Público Alvo e adicione um usuário de teste com o e-mail Gmail que você quer testar.

Feito isto, pode clicar na AuthUrl para receber o token de autorização, ele virá na URL tentando chamar por callback, como parâmetro "code".

#### `POST /auth/callback`
Processa o código de autorização após o usuário autorizar.

Após recebido o parâmetro, envie uma nova requisição pelo seu postman em formato Raw Json com o código fornecido. 

**Body:**
```json
{
  "code": "código_de_autorização"
}
```

Após isto, você deve conseguir fazer todas as requisições normalmente.

#### `POST /auth/tokens`
Define tokens de acesso diretamente (útil para desenvolvimento).

**Body:**
```json
{
  "access_token": "seu_access_token",
  "refresh_token": "seu_refresh_token"
}
```

### Enviar Email

#### `POST /email/send`
Envia um email através do Gmail.

**Body:**
```json
{
  "to": "destinatario@example.com",
  "subject": "Assunto do Email",
  "text": "Conteúdo em texto simples",
  "html": "<h1>Conteúdo em HTML</h1>"
}
```

**Resposta:**
```json
{
  "message": "Email enviado com sucesso",
  "messageId": "1234567890"
}
```

### Ler Emails

#### `GET /email/list`
Lista os emails da conta.

**Query Parameters:**
- `maxResults` (opcional): Número máximo de resultados (padrão: 10)
- `query` (opcional): Query de busca do Gmail (ex: "from:example@gmail.com")

**Resposta:**
```json
{
  "total": 2,
  "emails": [
    {
      "id": "1234567890",
      "threadId": "0987654321",
      "from": "remetente@example.com",
      "to": "voce@gmail.com",
      "subject": "Assunto",
      "date": "Mon, 1 Jan 2024 12:00:00 -0300",
      "snippet": "Preview do email...",
      "body": "Conteúdo completo do email",
      "labels": ["UNREAD", "INBOX"]
    }
  ]
}
```

#### `GET /email/:id`
Obtém um email específico por ID.

**Resposta:**
```json
{
  "id": "1234567890",
  "threadId": "0987654321",
  "from": "remetente@example.com",
  "to": "voce@gmail.com",
  "subject": "Assunto",
  "date": "Mon, 1 Jan 2024 12:00:00 -0300",
  "snippet": "Preview do email...",
  "body": "Conteúdo completo do email",
  "labels": ["UNREAD", "INBOX"]
}
```

#### `POST /email/search`
Busca emails por string no conteúdo.

**Body:**
```json
{
  "query": "texto a buscar",
  "maxResults": 10
}
```

**Resposta:**
```json
{
  "query": "texto a buscar",
  "total": 1,
  "emails": [...]
}
```

### Health Check

#### `GET /health`
Verifica o status do servidor e autenticação.

**Resposta:**
```json
{
  "status": "OK",
  "authenticated": true
}
```

## 🔐 Fluxo de Autenticação

1. Faça uma requisição `GET /auth/google` para obter a URL de autenticação
2. Abra a URL retornada no navegador
3. Autorize o acesso à sua conta Gmail
4. Copie o código de autorização da URL de callback
5. Envie o código via `POST /auth/callback` com o body `{ "code": "código" }`
6. Agora você pode usar os endpoints de email

## 📝 Exemplos de Uso

### Enviar Email

```bash
curl -X POST http://localhost:3000/email/send \
  -H "Content-Type: application/json" \
  -d '{
    "to": "destinatario@example.com",
    "subject": "Teste",
    "html": "<h1>Olá!</h1><p>Este é um teste.</p>"
  }'
```

### Listar Emails

```bash
curl http://localhost:3000/email/list?maxResults=5
```

### Buscar Email por ID

```bash
curl http://localhost:3000/email/1234567890
```

### Buscar Emails por String

```bash
curl -X POST http://localhost:3000/email/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "importante",
    "maxResults": 10
  }'
```

## ⚠️ Notas Importantes

- Os tokens são armazenados em memória. Em produção, use um banco de dados seguro
- O refresh token é necessário para manter a autenticação ativa
- Certifique-se de que as credenciais OAuth2 estão configuradas corretamente
- A API do Gmail tem limites de quota. Consulte a documentação oficial

## 📚 Documentação Adicional

- [Gmail API Documentation](https://developers.google.com/gmail/api)
- [Google OAuth2 Documentation](https://developers.google.com/identity/protocols/oauth2)

