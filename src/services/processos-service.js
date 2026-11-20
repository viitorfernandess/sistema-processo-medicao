import processosRepository from "../repositories/processos-repository.js"

const create = async (dadosProcesso) => {
    const processoExistente = await processosRepository.findByNumeroProcesso(
        dadosProcesso.numero_processo
    )

    if (processoExistente) {
        throw new Error("Já existe um processo cadastrado com esse número.")
    }

    const processo = await processosRepository.create(dadosProcesso)

    return processo
}

export default {
    create
}