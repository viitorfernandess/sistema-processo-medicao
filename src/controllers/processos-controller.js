import processosService from "../services/processos-service"

const create = async (requestAnimationFrame, res) => {
    const processo = await processosService.create(req.body)

    return res.status(201).json(processo)
}

export default {
    create
}