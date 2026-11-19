import express from "express"
import homeRoutes from "./routes/home-routes.js"

const app = express()

app.use(express.static("public"))

app.set("view engine", "ejs")
app.set("views", "./src/views")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(homeRoutes)

export default app