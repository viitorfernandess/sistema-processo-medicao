import database from "../config/database.js"

const findByProcessoId = async (processoId) => {
    const query = `
    SELECT *
    FROM mediacoes 
    WHERE processo_id = $1
    `
    const values = [processoId]

    const result = await database.query(query, values)

    return result.rows[0]
}

const create = async (dadosMediacao) => {
    const query = `
        INSERT INTO mediacoes (
            processo_id,
            numero_caso,
            data_inicio,
            partes_mediandos,
            resultado_mediacao,
            tipo_informacao_final,
            link_informacao_final,
            grupo
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
    `

    const values = [
        dadosMediacao.processo_id,
        dadosMediacao.numero_caso,
        dadosMediacao.data_inicio,
        dadosMediacao.partes_mediandos,
        dadosMediacao.resultado_mediacao,
        dadosMediacao.tipo_informacao_final,
        dadosMediacao.link_informacao_final,
        dadosMediacao.grupo
    ]

    const result = await database.query(query, values)

    return result.rows[0]
}

const update = async (id, dadosMediacao) => {
    const query = `
    UPDATE mediacoes
    SET
        numero_caso = $1,
        data_inicio = $2,
        partes_mediandos = $3,
        resultado_mediacao = $4,
        tipo_informacao_final = $5,
        link_informacao_final = $6,
        grupo = $7
    WHERE id = $8
    RETURNING *
`

    const values = [
        dadosMediacao.numero_caso,
        dadosMediacao.data_inicio,
        dadosMediacao.partes_mediandos,
        dadosMediacao.resultado_mediacao,
        dadosMediacao.tipo_informacao_final,
        dadosMediacao.link_informacao_final,
        dadosMediacao.grupo,
        id
    ]

    const result = await database.query(query, values)

    return result.rows[0]
}

const findById = async (id) => {
    const query = `
SELECT *
FROM mediacoes
WHERE id = $1
`

    const values = [id]

    const result = await database.query(query, values)

    return result.rows[0]
}

export default {
    findByProcessoId,
    create,
    update,
    findById
}