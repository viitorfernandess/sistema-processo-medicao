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
        processoId,
        mediacao: null
    })
}

const create = async (req, res) => {
    const dadosMediacao = req.body

    const mediacao = await mediacoesService.create(dadosMediacao)

    return res.redirect("/processos")
}

const editForm = async (req, res) => {
    const id = req.params.id

    const mediacao = await mediacoesService.findById(id)

    if (!mediacao) {
        return res.redirect("/ processos")
    }

    return res.render("cadastro-mediacao", {
        mediacao,
        processoId: mediacao.processo_id
    })
}

const update = async (req, res) => {
    const id = req.params.id
    const dadosMediacao = req.body
}


export default {
    newForm,
    create,
    editForm,
    update
}