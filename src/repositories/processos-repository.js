
import database from "../config/database.js"

const create = async ({
    registro_entrada,
    origem,
    numero_processo,
    link_processo,
    partes,
    link_informacao_a,
    link_informacao_b,
    natureza_relacao,
    funcionario,
    sis_digital,
    contatado,
    motivo_sem_exito
}) => {
    const query = `
        INSERT INTO processos (
            registro_entrada,
            origem,
            numero_processo,
            link_processo,
            partes,
            link_informacao_a,
            link_informacao_b,
            natureza_relacao,
            funcionario,
            sis_digital,
            contatado,
            motivo_sem_exito
        )
        VALUES (
            $1, $2, $3, $4, $5, $6,
            $7, $8, $9, $10, $11, $12
        )
        RETURNING *
    `

    const values = [
        registro_entrada,
        origem,
        numero_processo,
        link_processo,
        partes,
        link_informacao_a,
        link_informacao_b,
        natureza_relacao,
        funcionario,
        sis_digital,
        contatado,
        motivo_sem_exito
    ]

    const result = await database.query(query, values)

    return result.rows[0]
}

const findByNumeroProcesso = async (numero_processo) => {
    const query = `
        SELECT *
        FROM processos
        WHERE numero_processo = $1
    `

    const values = [numero_processo]

    const result = await database.query(query, values)

    return result.rows[0]
}

const findAll = async () => {
    const query = `
    SELECT
        processos.id,
        processos.registro_entrada,
        processos.numero_processo,
        processos.contatado,
        mediacoes.id AS mediacao_id
    FROM processos
    LEFT JOIN mediacoes
        ON processos.id = mediacoes.processo_id
    ORDER BY processos.id ASC
    `

    const result = await database.query(query)

    return result.rows
}

const findBySearch = async (busca) => {
    const query = `
    SELECT
        processos.id,
        processos.registro_entrada,
        processos.numero_processo,
        processos.contatado,
        mediacoes.id AS mediacao_id
    FROM processos
    LEFT JOIN mediacoes
        ON processos.id = mediacoes.processo_id
    WHERE processos.numero_processo ILIKE $1
    OR processos.id = $2
    ORDER BY processos.id ASC
    `

    const id = /^\d+$/.test(busca) ? Number(busca) : -1

    const values = [`%${busca}%`, id]

    const result = await database.query(query, values)

    return result.rows
}

const countAll = async () => {
    const query = `
    SELECT COUNT(*)
    FROM processos
    `

    const result = await database.query(query)

    return result.rows[0].count
}

const countInMediation = async () => {
    const query = `
    SELECT COUNT(*)
    FROM processos
    WHERE contatado = 'Mediação'
    `

    const result = await database.query(query)

    return result.rows[0].count
}

const findById = async (id) => {
    const query = `
    SELECT *
    FROM processos
    WHERE id = $1
    `

    const values = [id]

    const result = await database.query(query, values)

    return result.rows[0]
}

const update = async (id, {
    registro_entrada,
    origem,
    numero_processo,
    link_processo,
    partes,
    link_informacao_a,
    link_informacao_b,
    natureza_relacao,
    funcionario,
    sis_digital,
    contatado,
    motivo_sem_exito
}) => {
    const query = `
        UPDATE processos
        SET
            registro_entrada = $1,
            origem = $2,
            numero_processo = $3,
            link_processo = $4,
            partes = $5,
            link_informacao_a = $6,
            link_informacao_b = $7,
            natureza_relacao = $8,
            funcionario = $9,
            sis_digital = $10,
            contatado = $11,
            motivo_sem_exito = $12
        WHERE id = $13
        RETURNING *
    `

    const values = [
        registro_entrada,
        origem,
        numero_processo,
        link_processo,
        partes,
        link_informacao_a,
        link_informacao_b,
        natureza_relacao,
        funcionario,
        sis_digital,
        contatado,
        motivo_sem_exito,
        id
    ]

    const result = await database.query(query, values)

    return result.rows[0]
}

const deleteById = async (id) => {
    const query = `
    DELETE FROM processos
    WHERE id = $1
    RETURNING *
    `

    const values = [id]

    const result = await database.query(query, values)

    return result.rows[0]
}

const countNotInMediation = async () => {
    const query = `
    SELECT COUNT(*)
    FROM processos
    WHERE contatado = 'Caso sem êxito'
    `

    const result = await database.query(query)

    return result.rows[0].count
}

const countByReason = async () => {
    const query = `
    SELECT
        motivo_sem_exito,
        COUNT(*) AS quantidade
    FROM processos
    WHERE contatado = 'Caso sem êxito'
    GROUP BY motivo_sem_exito
    ORDER BY motivo_sem_exito
    `

    const result = await database.query(query)

    return result.rows
}

export default {
    create,
    findByNumeroProcesso,
    findAll,
    findBySearch,
    countAll,
    countInMediation,
    findById,
    update,
    deleteById,
    countNotInMediation,
    countByReason
}
