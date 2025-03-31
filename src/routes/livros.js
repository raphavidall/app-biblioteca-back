const express = require("express");
const { postLivros, getLivros, getDetalhesLivros, putLivro, deleteLivro} = require('../controllers/livros');
const router = express.Router();

router.get("/books", getLivros);
router.get("/books/:id", getDetalhesLivros);
router.post("/books", postLivros);
router.put("/books/:id", putLivro);
router.delete("/books/:id", deleteLivro);

module.exports = router;

