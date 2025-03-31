require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rotas = require('./src/routes')

const corsOptions = {
  origin: "http://localhost:3000",  // Substitua pelo seu domínio/URL de origem
  credentials: true, // Permitir credenciais (cookies, cabeçalhos de autenticação)
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());
rotas(app)

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
