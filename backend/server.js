const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

const usuarioRoutes = require("../js/src/routes/usuario.routes")
app.use("/usuario", usuarioRoutes)

const produtosRoutes = require("../js/src/routes/produtos.routes")
app.use("/produtos", produtosRoutes)

const adminsRoutes = require("../js/src/routes/admins.routes")
app.use("/admins", adminsRoutes)

app.listen(3000, () => {
    console.log("Servidor Online")
})