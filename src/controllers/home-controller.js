import processosService from "../services/processos-service.js"

const index = async (req, res) => {
    const totalProcessos = await processosService.countAll()

    const processosEmMediacao = await processosService.countInMediation()

    return res.render("home", {
        totalProcessos,
        processosEmMediacao
    })
}

export default {
    index
}