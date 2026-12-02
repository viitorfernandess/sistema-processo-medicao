import express from "express"
import session from "express-session"
import connectPgSimple from "connect-pg-simple"
import database from "./config/database.js"

import homeRoutes from "./routes/home-routes.js"
import processosRoutes from "./routes/processos-routes.js"
import mediacoesRoutes from "./routes/mediacoes-routes.js"
import historicoMediacoesRoutes from "./routes/historico-mediacoes-routes.js"
import relatoriosRoutes from "./routes/relatorios-routes.js"

const app = express()

app.use(express.static("public"))

app.set("view engine", "ejs")
app.set("views", "./src/views")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(homeRoutes)
app.use(processosRoutes)
app.use(mediacoesRoutes)
app.use(historicoMediacoesRoutes)
app.use(relatoriosRoutes)

export default app