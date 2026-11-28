# :bookmark_tabs: Teste Prático

Aplicação web para cadastrar comentários em um banco **MySQL** através de uma API
local. Cada comentário pode ser **lido em voz alta** usando o Text to Speech do
**IBM Watson**.

> **Segurança:** a chave do IBM Watson fica **somente no backend**. O front-end
> pede o áudio ao servidor (`/synthesize`), que fala com o Watson e devolve o
> áudio — a credencial nunca é enviada ao navegador.

## :gear: Arquitetura

```
server/   API em Node + Express + Knex (MySQL) + proxy do Watson TTS
web/      Front-end em React (Create React App + TypeScript)
```

## :arrow_down: Instalação

Em cada pasta (`server` e `web`), instale as dependências:

```sh
cd server && npm install
cd ../web && npm install
```

## :wrench: Configuração

### Server (`server/.env`)

Crie o `.env` a partir do exemplo e preencha:

```sh
cp .env.example .env
```

- `DB_CONNECTION` — string de conexão do MySQL, no formato
  `mysql://USUARIO:SENHA@localhost:3306/NOME_DO_BANCO`
- `WATSON_TTS_APIKEY` — a ApiKey do serviço Text to Speech do IBM Watson
- `WATSON_TTS_URL` — a URL do serviço (campo *URL* nas credenciais do Watson)

Depois, rode as migrations para criar a tabela de comentários:

```sh
npm run knex:migrate
```

### Web (`web/.env`)

```sh
cp .env.example .env
```

- `REACT_APP_API_URL` — URL do backend (padrão `http://localhost:3333`)

## :rocket: Execução

Em dois terminais:

```sh
# terminal 1
cd server && npm start

# terminal 2
cd web && npm start
```

O front sobe em `http://localhost:3000` e conversa com a API em
`http://localhost:3333`.
