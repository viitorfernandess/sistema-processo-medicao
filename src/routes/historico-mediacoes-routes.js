import { Router } from "express"
import historicoMediacoesController from "../controllers/historico-mediacoes-controller.js"

const router = Router()

router.post("/historico-mediacoes", historicoMediacoesController.create)

export default router