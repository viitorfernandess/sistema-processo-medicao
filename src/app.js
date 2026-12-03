import express from "express"
import session from "express-session"
import connectPgSimple from "connect-pg-simple"
import database from "./config/database.js"

import ensureAuthenticated from "./middleware/ensure-authenticated.js"
import homeRoutes from "./routes/home-routes.js"
import processosRoutes from "./routes/processos-routes.js"
import mediacoesRoutes from "./routes/mediacoes-routes.js"
import historicoMediacoesRoutes from "./routes/historico-mediacoes-routes.js"
import relatoriosRoutes from "./routes/relatorios-routes.js"
import authRoutes from "./routes/auth-routes.js"

const app = express()

const PostgresStore = connectPgSimple(session)

const sessionStore = new PostgresStore({
    pool: database,
    createTableIfMissing: true
})

app.use(express.static("public"))

app.set("view engine", "ejs")
app.set("views", "./src/views")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(session({
    store: sessionStore,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 8,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    }
}))

app.use(authRoutes)

app.use(ensureAuthenticated)

app.use(homeRoutes)
app.use(processosRoutes)
app.use(mediacoesRoutes)
app.use(historicoMediacoesRoutes)
app.use(relatoriosRoutes)


export default app
