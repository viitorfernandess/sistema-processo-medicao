import database from "../config/database.js"

const findByEmail = async (email) => {

    const query = `
    SELECT id, nome, email, senha
    FROM usuarios
    WHERE email = $1
    `

    const values = [email]

    const result = await database.query(query, values)

    if (result.rows.length === 0) {
        return null
    }

    return result.rows[0]
}

export default {
    findByEmail
}