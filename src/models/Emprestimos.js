const Sequelize = require("sequelize");
const db = require("../config/db");

const Emprestimos = db.define("loans", {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
  user_id: { // Chave estrangeira para o usuário
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "users", // Nome da tabela no banco
      key: "id",
    },
    onUpdate: "CASCADE",
    onDelete: "CASCADE",
  },
  book_id: { // Chave estrangeira para o livro
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "books",
      key: "id",
    },
    onUpdate: "CASCADE",
    onDelete: "CASCADE",
  },
  loan_date: { // Data do empréstimo, padrão como NOW()
    type: Sequelize.DATE,
    allowNull: false,
    defaultValue: Sequelize.NOW,
  },
  due_date: { // Data limite para devolução
    type: Sequelize.DATE,
    allowNull: false,
  },
  return_date: { // Data da devolução (pode ser null até que o livro seja devolvido)
    type: Sequelize.DATE,
    allowNull: true,
  },
  preco: { // Mantido do backend original (caso necessário)
    type: Sequelize.DOUBLE,
  },
});

Emprestimos.sync({ alter: true })
  .then(() => {
    console.log("A tabela 'loans' foi criada/alterada com sucesso.");
  })
  .catch((error) => {
    console.error("Houve um erro ao criar/alterar a tabela:", error);
  });

module.exports = Emprestimos;
