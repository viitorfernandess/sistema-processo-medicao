import { Router } from "express"

const router = Router()

router.get("/", (req, res) => {
    res.send("Sistema de Processos de Mediação")
})

export default router