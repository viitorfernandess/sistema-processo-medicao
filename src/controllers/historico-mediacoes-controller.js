import historicoMediacoesServices from "../services/historico-mediacoes-services.js"

const create = async (req, res) => {
    const dadosHistorico = req.body

    await historicoMediacoesServices.create(dadosHistorico)

    return res.redirect( `/mediacoes/${dadosHistorico.mediacao_id}/detalhes`)
}

const findByMediacaoId = async (mediacaoId) => {
    const historico = await historicoMediacoesServices.findByMediacaoId(mediacaoId)

    return historico
}

export default {
    create, 
    findByMediacaoId
}