require('dotenv').config();
const express = require('express');
const cors = require('cors');
// const livros = require('./src/routes/livros');
const rotas = require('./src/routes')

const app = express();
app.use(cors());
app.use(express.json());
rotas(app)
// app.use('/livros', livros);


const PORT = process.env.PORT || 8080;

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
