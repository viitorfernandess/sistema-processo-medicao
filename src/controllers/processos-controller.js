import processosService from "../services/processos-service.js"

const create = async (req, res) => {
    const processo = await processosService.create(req.body)

    if (processo.contatado === "Mediação") {
        return res.redirect(`/mediacoes/novo/${processo.id}`)
    }

    return res.redirect("/")
}

const newForm = (req, res) => {
    return res.render("cadastro-processo")
}

const findAll = async (req, res) => {
    const processos = await processosService.findAll()

    return res.render("consultar-processos", {
        processos
    })
}

export default {
    create,
    newForm,
    findAll
}