const usuariomodel = require("../models/usuario.model")

const adicionar = async (req, res) => {
    const resposta = await usuariomodel.adicionar(req.body)
    res.status(201).json(resposta).end()
}

const listar = async (req, res) => {
    const resposta = await usuariomodel.listar()
    res.status(200).json(resposta).end()
}

const buscar = async (req, res) => {
    const { nome } = req.params;
    const resultado = await usuariomodel.buscar(nome); 
    return res.json(resultado);
}

const excluir = async (req, res) => {
    const resposta = await usuariomodel.excluir(req.params.id)
    res.status(200).json(resposta).end()
}

const editar = async (req, res) => {
    const resposta = await usuariomodel.editar(req.body, req.params.id)
    res.status(200).json(resposta).end()
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}