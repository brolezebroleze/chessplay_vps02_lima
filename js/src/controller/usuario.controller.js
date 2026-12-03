const usuariomodel = require("../model/usuario.model")

const adicionar = async (req, res) => {
    try {
    const resposta = await usuariomodel.adicionar(req.body)
    res.status(201).json(resposta).end()
    } catch (error) {
        console.error("Erro ao adicionar usuário:", error)
        res.status(500).json({ error: "Erro ao adicionar usuário" }).end()
    }
}

const listar = async (req, res) => {
    try {
        const resposta = await usuariomodel.listar()
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao listar os usuários:", error)
        res.status(500).json({ error: "Erro ao listar os usuários" }).end()
    }
}

const buscar = async (req, res) => {
    try {
        const { nome } = req.params;
        const resultado = await usuariomodel.buscar(nome);
        res.status(200).json(resultado).end();
    } catch (error) {
        console.error("Erro ao buscar pelo usuário:", error)
        res.status(500).json({ error: "Erro ao buscar pelo usuário" }).end()
    }
}

const excluir = async (req, res) => {
    try {
        const resposta = await usuariomodel.excluir(req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao excluir o usuário:", error)
        res.status(500).json({ error: "Erro ao excluir o usuário" }).end()
    }
}

const editar = async (req, res) => {
    try {
        const resposta = await usuariomodel.editar(req.body, req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao editar as informações do usuário:", error)
        res.status(500).json({ error: "Erro ao editar as informações do usuário" }).end()
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}