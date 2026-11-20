import processosService from "../services/processos-service.js"

const create = async (req, res) => {
    const processo = await processosService.create(req.body)

    return res.status(201).json(processo)
}

const newForm = (req, res) => {
    return res.render("cadastro-processo")
}

export default {
    create,
    newForm
}