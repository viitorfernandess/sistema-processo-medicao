
import processosRepository from "../repositories/processos-repository.js"

const create = async (dadosProcesso) => {
    const processoExistente = await processosRepository.findByNumeroProcesso(
        dadosProcesso.numero_processo
    )

    if (processoExistente) {
        throw new Error("Já existe um processo cadastrado com esse número.")
    }

    const dadosNormalizados = {
        ...dadosProcesso,
        origem: dadosProcesso.origem || null,
        link_processo: dadosProcesso.link_processo || null,
        link_informacao_a: dadosProcesso.link_informacao_a || null,
        link_informacao_b: dadosProcesso.link_informacao_b || null,
        sis_digital: dadosProcesso.sis_digital || null,
        motivo_sem_exito: dadosProcesso.motivo_sem_exito || null
    }

    const processo = await processosRepository.create(dadosNormalizados)

    return processo
}

const update = async (id, dadosProcesso) => {
    const processoExistente = await processosRepository.findByNumeroProcesso(
        dadosProcesso.numero_processo
    )

    if (processoExistente && String(processoExistente.id) !== String(id)) {
        throw new Error("Já existe um processo cadastrado com esse número.")
    }

    const dadosNormalizados = {
        ...dadosProcesso,
        origem: dadosProcesso.origem || null,
        link_processo: dadosProcesso.link_processo || null,
        link_informacao_a: dadosProcesso.link_informacao_a || null,
        link_informacao_b: dadosProcesso.link_informacao_b || null,
        sis_digital: dadosProcesso.sis_digital || null,
        motivo_sem_exito: dadosProcesso.motivo_sem_exito || null
    }

    const processo = await processosRepository.update(id, dadosNormalizados)

    return processo
}

const findAll = async () => {
    const processos = await processosRepository.findAll()

    return processos
}

const findBySearch = async (busca) => {
    const processos = await processosRepository.findBySearch(busca)

    return processos
}

const countAll = async () => {
    const total = await processosRepository.countAll()

    return total
}

const countInMediation = async () => {
    const total = await processosRepository.countInMediation()

    return total
}

const findById = async (id) => {
    const processo = await processosRepository.findById(id)

    return processo
}

const deleteById = async (id) => {
    const processo = await processosRepository.deleteById(id)

    return processo
}

export default {
    create,
    findAll,
    findBySearch,
    countAll,
    countInMediation,
    findById,
    update,
    deleteById
}
