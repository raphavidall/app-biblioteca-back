const Sequelize = require("sequelize");
const db = require("../config/db");

const Livros = db.define("books", {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  title: { // Alterado de 'nome_livro' para 'title'
    type: Sequelize.STRING,
    allowNull: false,
  },
  author: { // Alterado de 'autor' para 'author'
    type: Sequelize.STRING,
    allowNull: false,
  },
  isbn: { // Novo campo, único
    type: Sequelize.STRING,
    allowNull: false,
    unique: true,
  },
  quantity: { // Novo campo
    type: Sequelize.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  available: { // Novo campo
    type: Sequelize.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  sinopse: { // Mantido do backend original
    type: Sequelize.STRING,
  },
  preco: { // Mantido do backend original (caso necessário)
    type: Sequelize.DOUBLE,
  },
});

Livros.sync({ alter: true })
  .then(() => {
    console.log("A tabela 'books' foi criada/alterada com sucesso.");
  })
  .catch((error) => {
    console.error("Houve um erro ao criar/alterar a tabela:", error);
  });

module.exports = Livros;
