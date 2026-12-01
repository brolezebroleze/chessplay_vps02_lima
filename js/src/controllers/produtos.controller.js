const produtosmodel = require("../models/produtos.model")

const cadastrar = async (req, res) => {
    const resposta = await produtosmodel.cadastrar(req.body)
    res.status(201).json(resposta).end()
}

const listar = async (req, res) => {
    const resposta = await produtosmodel.listar()
    res.status(200).json(resposta).end()
}

const buscar = async (req, res) => {
    const resposta = await produtosmodel.buscar(req.params.id)
    res.status(200).json(resposta).end()
}

const excluir = async (req, res) => {
    const resposta = await produtosmodel.excluir(req.params.id)
    res.status(200).json(resposta).end()
}

const atualizar = async (req, res) => {
    const resposta = await produtosmodel.atualizar(req.body, req.params.id)
    res.status(200).json(resposta).end()
}

module.exports = {
    cadastrar,
    listar,
    buscar,
    excluir,
    atualizar
}