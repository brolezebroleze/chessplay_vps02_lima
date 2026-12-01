const con = require("../config/db")

const adicionar = async ({ nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro }) => {
    const [resultado] = await con.query(
        "INSERT INTO produtos VALUES (DEFAULT, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro]
    )
    return {
    id: resultado.insertId,
    nome: resultado.nome,
    categoria: resultado.categoria,
    descricao: resultado.descricao,
    marca: resultado.marca,
    preco: resultado.preco,
    quantidade: resultado.quantidade,
    img_url: resultado.img_url,
    data_lancamento: resultado.data_lancamento,
    condicao: resultado.condicao,
    destaque: resultado.destaque,
    data_cadastro: resultado.data_cadastro
    }
}

const listar = async () => {
    const [resultado] = await con.query("SELECT id, nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro FROM produtos")

    return resultado
}

const buscar = async (nome) => {
    const [resultado] = await con.query(
        "SELECT id, nome, categoria, descricao, marca, preco, quantidade, img_url, data_lancamento, condicao, destaque, data_cadastro FROM produtos WHERE nome LIKE CONCAT('%', ?, '%')",
        [nome]
    );

    return resultado;
}

const excluir = async (id) => {
    const [resultado] = await con.query("DELETE FROM produtos WHERE id = ?", [id])

    return resultado
}

const editar = async (dados, id) => {
    const [resultado] = await con.query("UPDATE produtos SET ? WHERE id = ?", [dados, id])
    
    return resultado
}

module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}