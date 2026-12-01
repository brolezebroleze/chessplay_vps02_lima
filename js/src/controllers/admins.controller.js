const adminsmodel = require("../models/admins.model")

const adicionar = async (req, res) => {
    const resposta = await adminsmodel.adicionar(req.body)
    res.status(201).json(resposta).end()
}

const listar = async (req, res) => {
    const resposta = await adminsmodel.listar()
    res.status(200).json(resposta).end()
}

const buscar = async (req, res) => {
    const { nome } = req.params;
    const resultado = await adminsmodel.buscar(nome); 
    return res.json(resultado);
}

const excluir = async (req, res) => {
    const resposta = await adminsmodel.excluir(req.params.id)
    res.status(200).json(resposta).end()
}

const editar = async (req, res) => {
    const resposta = await adminsmodel.editar(req.body, req.params.id)
    res.status(200).json(resposta).end()
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}