import { Router } from "express"
import processosController from "../controllers/processos-controller.js"

const router = Router()

router.post("/processos", processosController.create)
router.get("/processos/novo", processosController.newForm)
router.get("/processos/:id/editar", processosController.editForm)
router.get("/processos", processosController.findAll)
router.get("/processos/busca", processosController.findBySearch)
router.post("/processos/:id/editar", processosController.update)
router.post("/processos/:id/excluir", processosController.deleteById)

export default router