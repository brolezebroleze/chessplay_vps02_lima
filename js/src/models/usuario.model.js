const con = require("../config/db")

const adicionar = async ({ nome, email, senha }) => {
    const [resultado] = await con.query(
        "INSERT INTO usuario VALUES (DEFAULT, ?, ?, ?)",
        [nome, email, senha]
    )
    return {
        id: resultado.insertId,
        nome: resultado.nome,
        email: resultado.email
    }
}

const listar = async () => {
    const [resultado] = await con.query("SELECT id, nome, email FROM usuario")

    return resultado
}

const buscar = async (nome) => {
    const [resultado] = await con.query(
        "SELECT id, nome, email FROM usuario WHERE nome LIKE CONCAT('%', ?, '%')",
        [nome]
    );

    return resultado;
}

const excluir = async (id) => {
    const [resultado] = await con.query("DELETE FROM usuario WHERE id = ?", [id])

    return resultado
}

const editar = async (dados, id) => {
    const [resultado] = await con.query("UPDATE usuario SET ? WHERE id = ?", [dados, id])
    
    return resultado
}
module.exports = {
    adicionar,
    listar,
    buscar,
    excluir,
    editar
}