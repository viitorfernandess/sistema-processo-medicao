import relatoriosService from "../services/relatorios-service.js"

const index = async (req, res) => {
    const relatorio = await relatoriosService.getReport()

    return res.render("relatorios", {
        relatorio
    })
}

export default {
    index
}