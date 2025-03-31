const express = require("express");
const router = express.Router();
const {getEmprestimos, getEmprestimoById, postEmprestimo, putEmprestimo, deleteEmprestimo} = require("../controllers/emprestimos");

// ROTA PARA LISTAR TODOS OS EMPRÉSTIMOS
router.get("/loans", getEmprestimos);

// ROTA PARA OBTER DETALHES DE UM EMPRÉSTIMO PELO ID
router.get("/loans/:id", getEmprestimoById);

// ROTA PARA CADASTRAR UM NOVO EMPRÉSTIMO
router.post("/loans", postEmprestimo);

// ROTA PARA ATUALIZAR DADOS DE UM EMPRÉSTIMO
router.put("/loans/:id", putEmprestimo);

// ROTA PARA DELETAR UM EMPRÉSTIMO
router.delete("/loans/:id", deleteEmprestimo);

module.exports = router;
