import { Router } from "express"
import processosController from "../controllers/processos-controller.js"

const router = Router()

router.post("processos", processosController.create)

export default router