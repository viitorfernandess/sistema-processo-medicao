import processosRepository from "../repositories/processos-repository.js"
import mediacoesRepository from "../repositories/mediacoes-repository.js"

const getReport = async () => {
    const totalProcessos = await processosRepository.countAll()
    const processosEmMediacao = await processosRepository.countInMediation()
    const processosNaoEncaminhados = await processosRepository.countNotInMediation()
    const casosPorMotivo = await processosRepository.countByReason()

    const totalMediacoes = await mediacoesRepository.countAll()
    const casosEncerrados = await mediacoesRepository.countClosed()
    const casosEmAndamento = await mediacoesRepository.countInProgress()
    const resultadosMediacoes = await mediacoesRepository.countByResult()

    return {
        totalProcessos,
        processosEmMediacao,
        processosNaoEncaminhados,
        totalMediacoes,
        casosEncerrados,
        casosEmAndamento,
        resultadosMediacoes,
        casosPorMotivo
    }
}

export default {
    getReport
}