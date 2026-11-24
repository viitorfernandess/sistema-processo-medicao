import mediacoesRepository from "../repositories/mediacoes-repository.js"

const findByProcessoId = async (processoId) => {
    const mediacao = await mediacoesRepository.findByProcessoId(processoId)

    return mediacao
}

const create = async (dadosMediacao) => {
    const mediacao = await mediacoesRepository.create(dadosMediacao)

    return mediacao
}

export default {
    findByProcessoId,
    create
}