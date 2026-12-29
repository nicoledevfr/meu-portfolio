# API Backend - Portfolio

Servidor Node.js com Express para gerenciar contatos do portfolio.

## 📋 Instalação

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` baseado em `.env.example`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais:

- `EMAIL_USER`: Seu email Gmail
- `EMAIL_PASSWORD`: Sua senha de app do Google
- `OWNER_EMAIL`: Email do proprietário do portfolio

### 3. Obter senha de app Google

1. Acesse https://myaccount.google.com/security
2. Ative verificação em duas etapas
3. Vá em "Senhas de app" e selecione "Mail" e "Windows Computer"
4. Copie a senha gerada de 16 caracteres
5. Cole em `EMAIL_PASSWORD` no `.env`

## 🚀 Executar

**Modo desenvolvimento** (com auto-reload):

```bash
npm run dev
```

**Modo produção**:

```bash
npm start
```

O servidor estará disponível em `http://localhost:3000`

## 🔌 Endpoints

### Projetos

O campo `url_do_site` é opcional no cadastro de projetos e guarda o endereço
publicado para projetos Frontend ou FullStack. Antes de iniciar a API, aplique
`server/migrations/20261229_add_url_do_site.sql` no banco PostgreSQL.

### POST /api/contato

Enviar um novo contato

**Request:**

```json
{
  "nome": "João Silva",
  "email": "joao@example.com",
  "mensagem": "Olá, gostaria de trabalhar com você!"
}
```

**Response (sucesso):**

```json
{
  "message": "Email enviado com sucesso!",
  "data": {
    "nome": "João Silva",
    "email": "joao@example.com"
  }
}
```

**Response (erro):**

```json
{
  "error": "Nome, email e mensagem são obrigatórios"
}
```

### GET /health

Verificar status do servidor

**Response:**

```json
{
  "status": "Server is running"
}
```

## 📁 Estrutura do Projeto

```
server/
├── src/
│   ├── server.js              # Arquivo principal
│   ├── config/
│   │   └── database.js        # Configuração do banco de dados
│   ├── controllers/
│   │   └── contatoController.js  # Lógica do contato
│   ├── routes/
│   │   └── contatoRoutes.js   # Rotas da API
│   └── middlewares/
│       └── validators.js      # Validações e middlewares
├── .env.example               # Exemplo de variáveis de ambiente
├── .gitignore                 # Arquivos ignorados no git
├── package.json               # Dependências do projeto
└── README.md                  # Este arquivo
```

## 🔧 Tecnologias

- **Express.js** - Framework web
- **CORS** - Compartilhamento de recursos entre origens
- **Dotenv** - Gerenciar variáveis de ambiente
- **Nodemailer** - Envio de emails
- **PostgreSQL** - Banco de dados (opcional)
- **Nodemon** - Auto-reload em desenvolvimento

## 💡 Usando com email real

Para usar com Nodemailer de verdade, altere a rota em `src/routes/contatoRoutes.js`:

```javascript
import { enviarContato } from "../controllers/contatoController.js";
// ...
router.post("/contato", enviarContato);
```

## 🧪 Testar a API

Com o servidor rodando, abra outro terminal:

```bash
# Testar endpoint de health
curl http://localhost:3000/health

# Testar envio de contato
curl -X POST http://localhost:3000/api/contato \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Seu Nome",
    "email": "seu@email.com",
    "mensagem": "Sua mensagem aqui"
  }'
```

## 📝 Notas

- Por padrão, a API está usando modo **simulado** de email (veja console)
- Para ativar envio real, configure as credenciais do Gmail
- CORS está configurado para aceitar requests do frontend em `http://localhost:5173`
- Em produção, altere `FRONTEND_URL` para o domínio real

## 📄 Licença

ISC
