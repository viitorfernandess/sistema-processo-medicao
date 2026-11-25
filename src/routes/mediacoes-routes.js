import { Router } from "express"
import mediacoesController from "../controllers/mediacoes-controller.js"

const router = Router()

router.get("/mediacoes/novo/:processoId", mediacoesController.newForm)
router.post("/mediacoes", mediacoesController.create)

export default router