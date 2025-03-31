const Emprestimos = require("../models/Emprestimos");

// LISTAR TODOS OS EMPRÉSTIMOS
const getEmprestimos = async (req, res) => {
  try {
    const emprestimos = await Emprestimos.findAll();

    const formattedEmprestimos = emprestimos.map((emprestimo) => ({
      id: emprestimo.id,
      user_id: emprestimo.user_id,
      book_id: emprestimo.book_id,
      loan_date: emprestimo.loan_date,
      due_date: emprestimo.due_date,
      return_date: emprestimo.return_date,
      preco: emprestimo.preco,
    }));

    res.status(200).json({ result: formattedEmprestimos });
  } catch (error) {
    console.error("Erro ao buscar empréstimos: ", error);
    res.status(500).json({ msg: "Erro ao buscar empréstimos.", error });
  }
};

// OBTER DETALHES DE UM EMPRÉSTIMO PELO ID
const getEmprestimoById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ msg: "ID não fornecido." });
  }

  try {
    const emprestimo = await Emprestimos.findByPk(id);

    if (!emprestimo) {
      return res.status(404).json({ msg: "Empréstimo não encontrado." });
    }

    res.status(200).json({
      result: {
        id: emprestimo.id,
        user_id: emprestimo.user_id,
        book_id: emprestimo.book_id,
        loan_date: emprestimo.loan_date,
        due_date: emprestimo.due_date,
        return_date: emprestimo.return_date,
        preco: emprestimo.preco,
      },
    });
  } catch (error) {
    console.error("Erro ao buscar empréstimo: ", error);
    res.status(500).json({ msg: "Erro ao buscar empréstimo.", error });
  }
};

// CADASTRAR UM NOVO EMPRÉSTIMO
const postEmprestimo = async (req, res) => {
  const { user_id, book_id, due_date, preco } = req.body;

  if (!user_id || !book_id || !due_date) {
    return res.status(400).json({ msg: "user_id, book_id e due_date são obrigatórios." });
  }

  try {
    const newEmprestimo = await Emprestimos.create({
      user_id,
      book_id,
      due_date,
      preco,
    });

    res.status(201).json({ msg: "Empréstimo registrado com sucesso.", emprestimo: newEmprestimo });
  } catch (error) {
    console.error("Erro ao registrar empréstimo:", error);
    res.status(500).json({ msg: "Erro ao registrar empréstimo.", error });
  }
};

// ATUALIZAR DADOS DE UM EMPRÉSTIMO
const putEmprestimo = async (req, res) => {
  const { id } = req.params;
  const { return_date, preco } = req.body;

  try {
    const emprestimo = await Emprestimos.findByPk(id);

    if (!emprestimo) {
      return res.status(404).json({ msg: "Empréstimo não encontrado." });
    }

    const updates = {};

    if (return_date) {
      updates.return_date = return_date;
    }

    if (preco) {
      updates.preco = preco;
    }

    await emprestimo.update(updates);

    res.status(200).json({ msg: "Empréstimo atualizado com sucesso.", emprestimo });
  } catch (error) {
    console.error("Erro ao atualizar o empréstimo:", error);
    res.status(500).json({ msg: "Erro ao atualizar o empréstimo.", error });
  }
};

// DELETAR UM EMPRÉSTIMO
const deleteEmprestimo = async (req, res) => {
  const { id } = req.params;

  try {
    const emprestimo = await Emprestimos.findByPk(id);

    if (!emprestimo) {
      return res.status(404).json({ msg: "Empréstimo não encontrado." });
    }

    await emprestimo.destroy();

    res.status(200).json({ msg: "Empréstimo removido com sucesso." });
  } catch (error) {
    console.error("Erro ao excluir o empréstimo:", error);
    res.status(500).json({ msg: "Erro ao excluir o empréstimo.", error });
  }
};

module.exports = {
  getEmprestimos,
  getEmprestimoById,
  postEmprestimo,
  putEmprestimo,
  deleteEmprestimo,
};
