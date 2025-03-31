const express = require("express");
const router = express.Router();
const {getUsers, getUserById, registerUser, updateUser, deleteUser} = require("../controllers/users");

// ROTA PARA LISTAR TODOS OS USUÁRIOS
router.get("/users", getUsers);

// ROTA PARA OBTER DETALHES DE UM USUÁRIO PELO ID
router.get("/users/:id", getUserById);

// ROTA PARA CADASTRAR UM NOVO USUÁRIO
router.post("/register", registerUser);

// ROTA PARA ATUALIZAR DADOS DO USUÁRIO
router.put("/users/:id", updateUser);

// ROTA PARA DELETAR UM USUÁRIO
router.delete("/users/:id", deleteUser);

module.exports = router;
