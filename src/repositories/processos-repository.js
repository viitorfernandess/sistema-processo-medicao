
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

export default {
    create,
    findByNumeroProcesso
}
