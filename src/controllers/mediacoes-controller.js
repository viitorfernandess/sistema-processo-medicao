import mediacoesService from "../services/mediacoes-service.js"

const newForm = (req, res) => {
    const processoId  =req.params.processoId

    return res.render("cadastro-mediacao", {
        processoId
    })
}

export default {
    newForm
}