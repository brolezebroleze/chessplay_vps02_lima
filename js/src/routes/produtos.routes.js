const express = require("express")
const routes = express.Router()

const {adicionar, listar, buscar, excluir, editar} = require("../controllers/produtos.controller")

routes.post("/adicionar", adicionar)

routes.get("/listar", listar)

routes.get("/buscar/:nome", buscar)

routes.delete("/excluir/:id", excluir)

routes.patch("/editar/:id", editar)

module.exports = routes