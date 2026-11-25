import { Router } from "express"
import mediacoesController from "../controllers/mediacoes-controller.js"

const router = Router()

router.get("/mediacoes/novo/:processoId", mediacoesController.newForm)
router.post("/mediacoes", mediacoesController.create)
router.get("/mediacoes/:id/editar", mediacoesController.editForm) //abre o formulário preenchido com os dados atuais.
router.post("/mediacoes/:id/editar", mediacoesController.update) //recebe os dados alterados e salva no banco.

export default router