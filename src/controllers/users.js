const Users = require("../models/Users");
const bcrypt = require("bcryptjs");

// LISTAR TODOS OS USUÁRIOS
const getUsers = async (req, res) => {
  try {
    const users = await Users.findAll({
      attributes: ["id", "name", "username", "email", "role"],
    });

    res.status(200).json({ result: users });
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    res.status(500).json({ msg: "Erro ao buscar usuários", error });
  }
};

// OBTER DETALHES DO USUÁRIO POR ID
const getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await Users.findByPk(id, {
      attributes: ["id", "name", "username", "email", "role"],
    });

    if (!user) {
      return res.status(404).json({ msg: "Usuário não encontrado." });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    res.status(500).json({ msg: "Erro ao buscar usuário", error });
  }
};

// CADASTRAR UM NOVO USUÁRIO
const registerUser = async (req, res) => {
  const { name, username, email, password, role } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ msg: "Username, email e senha são obrigatórios." });
  }

  try {
    // Verifica se já existe um usuário com o mesmo username ou email
    const existingUser = await Users.findOne({ where: { username } });
    const existingEmail = await Users.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ msg: "Nome de usuário já está em uso." });
    }

    if (existingEmail) {
      return res.status(400).json({ msg: "E-mail já cadastrado." });
    }

    const newUser = await Users.create({
      name,
      username,
      email,
      password, // O hash já será tratado pelo hook beforeCreate do modelo
      role: role || "visitante",
    });

    res.status(201).json({ msg: "Usuário registrado com sucesso.", user: newUser });
  } catch (error) {
    console.error("Erro ao registrar usuário:", error);
    res.status(500).json({ msg: "Erro ao registrar usuário", error });
  }
};

// ATUALIZAR DADOS DO USUÁRIO
const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, username, email, password, role } = req.body;

  try {
    const user = await Users.findByPk(id);

    if (!user) {
      return res.status(404).json({ msg: "Usuário não encontrado." });
    }

    // Atualiza apenas os campos fornecidos na requisição
    if (name) user.name = name;
    if (username) user.username = username;
    if (email) user.email = email;
    if (role) user.role = role;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    res.status(200).json({ msg: "Usuário atualizado com sucesso.", user });
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);
    res.status(500).json({ msg: "Erro ao atualizar usuário", error });
  }
};

// DELETAR USUÁRIO
const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await Users.findByPk(id);

    if (!user) {
      return res.status(404).json({ msg: "Usuário não encontrado." });
    }

    await user.destroy();
    res.status(200).json({ msg: "Usuário removido com sucesso." });
  } catch (error) {
    console.error("Erro ao excluir usuário:", error);
    res.status(500).json({ msg: "Erro ao excluir usuário", error });
  }
};

module.exports = {
  getUsers,
  getUserById,
  registerUser,
  updateUser,
  deleteUser,
};
