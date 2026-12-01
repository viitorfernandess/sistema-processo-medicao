import relatoriosService from "../services/relatorios-service.js"

const index = async (req, res) => {
    const relatorio = await relatoriosService.getReport()

    const dataGeracao = new Date()

    return res.render("relatorios", {
        relatorio,
        dataGeracao
    })
}

export default {
    index
}