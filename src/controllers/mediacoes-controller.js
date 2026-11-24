import mediacoesService from "../services/mediacoes-service.js"
import processosService from "../services/processos-service.js"

const newForm = async (req, res) => {
    const processoId = req.params.processoId

    const processo = await processosService.findById(processoId)

    if (!processo) {
        return res.redirect("/processos")
    }

    const mediacao = await mediacoesService.findByProcessoId(processoId)

    if (mediacao) {
        return res.redirect("/processos")
    }

    return res.render("cadastro-mediacao", {
        processoId
    })
}

export default {
    newForm
}