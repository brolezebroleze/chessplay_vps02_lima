const adminsmodel = require("../model/admins.model")

const adicionar = async (req, res) => {
    try {
        const resposta = await adminsmodel.adicionar(req.body)
        res.status(201).json(resposta).end()
    } catch (error) {
        res.status(500).json({ error: "Confira se nenhuma informação está duplicada, incorreta, inválida ou a sintese errada" }).end()
    }
}

const listar = async (req, res) => {
    try {
        const resposta = await adminsmodel.listar()
        res.status(200).json(resposta).end()
    } catch (error) {
        res.status(500).json({ error: "Erro ao conectar ao banco de dados" }).end()
    }
}

const buscar = async (req, res) => {
    try {
    const { nome } = req.params;
    const resultado = await adminsmodel.buscar(nome); 
    return res.json(resultado);
    } catch (error) {
        res.status(500).json({ error: error.message }).end()
    }
}

const excluir = async (req, res) => {
    try {
        const resposta = await adminsmodel.excluir(req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        res.status(500).json({ error: error.message }).end()
    }
}

const editar = async (req, res) => {
    try {
        const resposta = await adminsmodel.editar(req.body, req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        res.status(500).json({ error: error.message }).end()
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}