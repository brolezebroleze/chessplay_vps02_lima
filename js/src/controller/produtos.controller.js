const produtosmodel = require("../model/produtos.model")

const adicionar = async (req, res) => {
    try {
        const resposta = await produtosmodel.adicionar(req.body)
        res.status(201).json(resposta).end()
    } catch (error) {
        console.error("Erro ao adicionar produto:", error)
        res.status(500).json({ error: "Erro ao adicionar produto" }).end()
    }
}

const listar = async (req, res) => {
    try {
        const resposta = await produtosmodel.listar()
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao listar os produtos:", error)
        res.status(500).json({ error: "Erro ao listar os produtos" }).end()
    }
}

const buscar = async (req, res) => {
    try {
    const { nome } = req.params;
    const resultado = await produtosmodel.buscar(nome); 
    return res.json(resultado);
    } catch (error) {
        console.error("Erro ao buscar pelo produto:", error)
        res.status(500).json({ error: "Erro ao buscar pelo produto" }).end()
    }
    
}


const excluir = async (req, res) => {
    try {
        const resposta = await produtosmodel.excluir(req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao excluir o produto:", error)
        res.status(500).json({ error: "Erro ao excluir o produto" }).end()
    }
}

const editar = async (req, res) => {
    try {
        const resposta = await produtosmodel.editar(req.body, req.params.id)
        res.status(200).json(resposta).end()
    } catch (error) {
        console.error("Erro ao editar as informações do produto:", error)
        res.status(500).json({ error: "Erro ao editar as informações do produto" }).end()
    }
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}