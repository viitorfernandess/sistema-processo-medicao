import historicoMediacoesRepository from "../repositories/historico-mediacoes-repository.js"

const create = async (dadosHistorico) => {
    const historico = await historicoMediacoesRepository.create(dadosHistorico)

    return historico
}

const findByMediacaoId = async (mediacaoId) => {
    const historico = await historicoMediacoesRepository.findByMediacaoId(mediacaoId)

    return historico
}

export default {
    create,
    findByMediacaoId
}



