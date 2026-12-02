import bcrypt from "bcrypt"
import database from "../src/config/database.js"
import readline from "node:readline/promises"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

async function criarUsuario() {
    try {

        const nome = await rl.question("Nome: ")
        const email = await rl.question("E-mail: ")
        const senha = await rl.question("Senha: ")

        if (!nome.trim() || !email.trim() || !senha) {
            console.log("Todos os cammpos são obrigatórios.")
            return

        }

        const senhaHash = await bcrypt.hash(senha, 10)

        const resultado = await database.query(
            `INSERT INTO usuarios (nome, email, senha)
            VALUES ($1, $2, $3)
            RETURNING id, nome, email`,
            [nome.trim(), email.trim().toLowerCase(), senhaHash]
        )

        console.log("Usuário cadastrado com sucesso!")
        console.log(resultado.rows[0])

    } catch (error) {
        console.error("Erro ao cadastrar usuário:", error.message)
    } finally {
        rl.close()
        await database.end()
    }
}

criarUsuario()