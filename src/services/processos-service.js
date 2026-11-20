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
        link_processo: dadosProcesso.link_processo || null,
        link_informacao: dadosProcesso.link_informacao || null,
        observacoes: dadosProcesso.observacoes || null,
        sis_digital: dadosProcesso.sis_digital || null,
        motivo_sem_exito: dadosProcesso.motivo_sem_exito || null
    }

    const processo = await processosRepository.create(dadosNormalizados)

    return processo
}

export default {
    create
}