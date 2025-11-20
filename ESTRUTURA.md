# Estrutura do Projeto

## 📁 Organização de Arquivos

```
GMAIL-BACKEND-EMAIL/
├── config/
│   └── auth.js              # Configuração OAuth2 e gerenciamento de tokens
├── controllers/
│   ├── authController.js    # Lógica de autenticação
│   └── emailController.js   # Lógica de envio e leitura de emails
├── middleware/
│   └── authMiddleware.js   # Middleware de verificação de autenticação
├── routes/
│   ├── authRoutes.js        # Rotas de autenticação
│   └── emailRoutes.js       # Rotas de email
├── utils/
│   └── emailFormatter.js    # Funções auxiliares para formatação de emails
├── server.js                # Ponto de entrada da aplicação
├── package.json
├── env.example
└── README.md
```

## 🔄 Fluxo de Requisição

1. **Requisição HTTP** → `server.js`
2. **Roteamento** → `routes/` (authRoutes.js ou emailRoutes.js)
3. **Middleware** → `middleware/authMiddleware.js` (se necessário)
4. **Controller** → `controllers/` (processa a lógica)
5. **Config/Utils** → `config/auth.js` ou `utils/emailFormatter.js` (se necessário)
6. **Resposta** → Cliente

## 📝 Descrição dos Módulos

### `config/auth.js`
- Gerencia a configuração OAuth2
- Armazena e gerencia tokens de autenticação
- Exporta funções para verificar autenticação

### `controllers/authController.js`
- `getAuthUrl()` - Gera URL de autenticação OAuth2
- `handleCallback()` - Processa código de autorização
- `setTokensDirectly()` - Define tokens manualmente

### `controllers/emailController.js`
- `sendEmail()` - Envia email via Gmail API
- `listEmails()` - Lista emails da conta
- `getEmailById()` - Obtém email específico por ID
- `searchEmails()` - Busca emails por string

### `middleware/authMiddleware.js`
- `checkAuth()` - Verifica se o usuário está autenticado
- Usado em todas as rotas de email

### `routes/authRoutes.js`
- `/auth/google` - GET - Obtém URL de autenticação
- `/auth/callback` - POST - Processa código de autorização
- `/auth/tokens` - POST - Define tokens diretamente

### `routes/emailRoutes.js`
- `/email/send` - POST - Envia email
- `/email/list` - GET - Lista emails
- `/email/:id` - GET - Obtém email por ID
- `/email/search` - POST - Busca emails

### `utils/emailFormatter.js`
- `extractEmailBody()` - Extrai conteúdo do corpo do email
- `formatEmail()` - Formata email da API do Gmail para resposta JSON

### `server.js`
- Configuração do Express
- Registro de rotas
- Middleware global
- Inicialização do servidor

