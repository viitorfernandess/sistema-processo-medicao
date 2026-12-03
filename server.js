import dotenv from "dotenv"

import app from "./src/app.js"

import "./src/config/database.js"

dotenv.config()

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})