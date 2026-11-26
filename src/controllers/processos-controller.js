import processosService from "../services/processos-service.js"

const create = async (req, res) => {
    const processo = await processosService.create(req.body)

    if (processo.contatado === "Mediação") {
        return res.redirect(`/mediacoes/novo/${processo.id}`)
    }

    return res.redirect("/")
}

const newForm = (req, res) => {
    return res.render("cadastro-processo", {
        processo: {}
    })
}

const findAll = async (req, res) => {
    const processos = await processosService.findAll()

    return res.render("consultar-processos", {
        processos
    })
}

const findBySearch = async (req, res) => {
    const busca = req.query.busca

    if (!busca) {
        return res.redirect("/processos")
    }
    const processos = await processosService.findBySearch(busca)

    return res.render("consultar-processos", {
        processos
    })
}

const editForm = async (req, res) => {
    const id = req.params.id

    const processo = await processosService.findById(id)

    if (!processo) {
        return res.redirect("/processos")
    }

    return res.render("cadastro-processo", {
        processo
    })
}

const update = async (req, res) => {
    const id = req.params.id
    const dadosProcesso = req.body

   const processo = await processosService.update(id, dadosProcesso)

    if (processo.contatado === "Mediação") {
        return res.redirect(`/mediacoes/novo/${processo.id}`)
    }

    return res.redirect("/processos")
}

const deleteById = async (req, res) => {
    const id = req.params.id

    await processosService.deleteById(id)

    return res.redirect("/processos")
}

export default {
    create,
    newForm,
    findAll,
    findBySearch,
    editForm,
    update,
    deleteById
}