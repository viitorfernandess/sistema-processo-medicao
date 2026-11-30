import { Router } from "express"
import relatoriosController from "../controllers/relatorios-controller.js"

const router = Router()

router.get("/relatorios", relatoriosController.index)

export default router