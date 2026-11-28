import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import routes from './routes';

// Criação da API
const app = express();
app.use(cors());

// Limite: 20MB
app.use(express.urlencoded({ limit: '20mb', extended: true }));
app.use(express.json({ limit: '20mb' }));

// Liga as rotas
app.use(routes);

// Porta
const PORT = Number(process.env.PORT) || 3333;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
