const produtosmodel = require("../models/produtos.model")

const adicionar = async (req, res) => {
    const resposta = await produtosmodel.adicionar(req.body)
    res.status(201).json(resposta).end()
}

const listar = async (req, res) => {
    const resposta = await produtosmodel.listar()
    res.status(200).json(resposta).end()
}

const buscar = async (req, res) => {
    const { nome } = req.params;
    const resultado = await produtosmodel.buscar(nome); 
    return res.json(resultado);
}


const excluir = async (req, res) => {
    const resposta = await produtosmodel.excluir(req.params.id)
    res.status(200).json(resposta).end()
}

const editar = async (req, res) => {
    const resposta = await produtosmodel.editar(req.body, req.params.id)
    res.status(200).json(resposta).end()
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}