import mediacoesRepository from "../repositories/mediacoes-repository.js"

const findByProcessoId = async (processoId) => {
    const mediacao = await mediacoesRepository.findByProcessoId(processoId)

    return mediacao
}

export default {
    findByProcessoId
}