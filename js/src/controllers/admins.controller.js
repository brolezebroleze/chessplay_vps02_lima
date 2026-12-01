const adminsmodel = require("../models/admins.model")

const cadastrar = async (req, res) => {
    const resposta = await adminsmodel.cadastrar(req.body)
    res.status(201).json(resposta).end()
}

const listar = async (req, res) => {
    const resposta = await adminsmodel.listar()
    res.status(200).json(resposta).end()
}

const buscar = async (req, res) => {
    const resposta = await adminsmodel.buscar(req.params.id)
    res.status(200).json(resposta).end()
}

const excluir = async (req, res) => {
    const resposta = await adminsmodel.excluir(req.params.id)
    res.status(200).json(resposta).end()
}

const atualizar = async (req, res) => {
    const resposta = await adminsmodel.atualizar(req.body, req.params.id)
    res.status(200).json(resposta).end()
}

module.exports = {
    cadastrar,
    listar,
    buscar,
    excluir,
    atualizar
}