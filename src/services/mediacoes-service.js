import mediacoesRepository from "../repositories/mediacoes-repository.js"

const findByProcessoId = async (processoId) => {
    const mediacao = await mediacoesRepository.findByProcessoId(processoId)

    return mediacao
}

const create = async (dadosMediacao) => {
    const dadosNormalizados = {
        ...dadosMediacao,
        resultado_mediacao: dadosMediacao.resultado_mediacao || null,
        tipo_informacao_final: dadosMediacao.tipo_informacao_final || null
    }

    const mediacao = await mediacoesRepository.create(dadosNormalizados)

    return mediacao
}

export default {
    findByProcessoId,
    create
}