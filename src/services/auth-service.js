import bcrypt from "bcrypt"
import authRepository from "../repositories/auth-repository.js"

const login = async (email, senha) => {
    const user = await authRepository.findByEmail(email)

    if (!user) {
        throw new Error("E-mail ou senha inválidos.")
    }

    const senhaValida = await bcrypt.compare(senha, user.senha)

    if (!senhaValida) {
        throw new Error("E-mail ou senha inválidos.")
    }

    return {
        id: user.id,
        nome: user.nome,
        email: user.email
    }
}

export default {
    login
}