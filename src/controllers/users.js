const Users = require('../models/Users');


// LISTAR TODOS OS LIVROS
const getUsers = async (req, res) => {
    try {
        const users = await Users.findAll();

        const formattedUsers = users.map((user) => ({
            id: user.id,
            nome: user.nome,
            username: user.username,
            password: user.password,
            cargo: user.cargo
        }));

        res.status(200).json({ result: formattedUsers });
    } catch (error) {
        console.error('Erro ao buscar usuários: ', error);
        res.status(500).json({ mes: "Erro ao buscar usuários: ", error });
    }
}

//GET DETALHE LIVROS
const getDetalhesUser = async (req, res) => {
    const { id_user } = req.params;

    if (!id_user) {
        return res.status(400).json({ msg: "ID não fornecido." });
    }

    try {
        const user = await User.findAll({
            where: {
                id: id_user
            }
        });

        const formattedUsers = users.map((user) => ({
            id: user.id,
            nome: user.nome,
            username: user.username,
            password: user.password,
            cargo: user.cargo
        }));
        res.status(200).json({ result: formattedUsers });

    } catch (error) {
        console.error('Erro ao buscar usuário: ', error);
        res.status(500).json({ msg: "Erro ao buscar usuário: ", error });
    }
};

//CADASTRO DOS LIVROS
const postUser = async (req, res) => {
    const { nome, username, password, cargo } = req.body;

    if (!nome || !username || !cargo || !password) {
        return res.status(400).json({ msg: "Todos os campos são obrigatórios." });
    }

    try {
        const newUser = await Users.create(
            {
                nome,
                username,
                password,
                cargo
            });
        res.status(201).json({ msg: "Usuário registrado com sucesso.", user: newUser });
    } catch (error) {
        console.log("Ocorreu um erro ao registrar o usuário.", error);
        res.status(500).json({ msg: "Ocorreu um erro ao registrar o usuário.", error });
    }
};

//EDITA LIVRO
const putUser = async (req, res) => {
    const { id } = req.params;
    const { nome, username, password, cargo } = req.body;

    try {
        const user = await Users.findOne({ where: { id } });

        if (!user) {
            return res.status(404).json({ msg: "Usuário não encontrado." });
        }

        const updates = {};

        if (nome) {
            updates.nome = nome;
        }
        if (username) {
            updates.username = username;
        }
        if (password) {
            updates.password = password;
        }
        if (cargo) {
            updates.cargo = cargo;
        }

        await user.update(updates);

        res.status(200).json({ msg: "Usuário atualizado com sucesso.", livro });
    } catch (error) {
        console.log("Erro ao atualizar o usuário:", error);
        res.status(500).json({ msg: "Erro ao atualizar o usuário.", error });
    }
};

//DELETA LIVRO
const deleteUser = async (req, res) => {
    const id = req.params.id;

    try {
        const user = await Users.findByPk(id);
        if (!user) {
            return res.status(404).json({ msg: "Usuário não existe no banco de dados." })
        }

        await user.destroy();
        res.status(200).json({ msg: "Usuário foi removido com sucesso." })
    } catch (error) {
        console.error('Erro ao excluir o registro:', error);
        res.status(500).json({ msg: "Erro ao excluir o registro:", error });
    }
};


module.exports = {
    getUsers,
    getDetalhesUser,
    postUser,
    putUser,
    deleteUser
}