import authService from "../services/auth-service.js"

const login = async (req, res) => {
    const { email, senha } = req.body

    try {
        const user = await authService.login(email, senha)

        req.session.user = {
            id: user.id,
            nome: user.nome,
            email: user.email
        }

        req.session.save((error) => {
            if (error) {
                return res.status(500).send("Erro ao iniciiar sessão.")
            }

            return res.redirect("/")
        })
    } catch (error) {
        return res.status(401).render("auth/login", {
            erro: error.message
        })
    }
}

export default {
    login
}