import database from "../config/database.js"

const create = async (dadosHistorico) => {
    const query = `
    INSERT INTO historico_mediacoes (
    mediacao_id,
    data_atualizacao,
    descricao   
    )
    VALUES ($1, $2, $3)
    RETURNING *
    `

    const values = [
        dadosHistorico.mediacao_id,
        dadosHistorico.data_atualizacao,
        dadosHistorico.descricao
    ]

    const result = await database.query(query, values)

    return result.rows[0]
}

const findByMediacaoId = async (mediacaoId) => {
    const query = `
    SELECT *
    FROM historico_mediacoes
    WHERE mediacao_id = $1
    ORDER BY data_atualizacao DESC, data_registro DESC
    `

    const values = [mediacaoId]

    const result = await database.query(query, values)

    return result.rows
}

export default {
    create,
    findByMediacaoId
}