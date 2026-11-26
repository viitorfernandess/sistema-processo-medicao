import { Router } from "express"
import historicoMediacoesController from "../controllers/historico-mediacoes-controller.js"
import mediacoesController from "../controllers/mediacoes-controller.js"

const router = Router()

router.post("/historico-mediacoes", historicoMediacoesController.create)
router.get("/mediacoes/:id/detalhes", mediacoesController.details)

export default router