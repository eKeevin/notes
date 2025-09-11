const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const loginRouter = require('express').Router()
const User = require('../models/user')


loginRouter.post('/', async (request, response) => {
    const { body } = request
    const { username, password } = body

    const user = await User.findOne({ username })
    const passwordCorrect = user === null
        ? false
        : await bcrypt.compare(password, user.passwordHash) // compara la contraseña con el hash

        if (!(user && passwordCorrect)) {
            return response.status(401).json({
                error: 'invalid username or password'
            })
        }

        const userForToken = { // crear el token
            username: user.username,
            id: user._id,
        }

        // El token expirará en 24 horas (86400 segundos)
        const token = jwt.sign( // firmar el token
            userForToken, 
            process.env.JWT_SECRET,
            { expiresIn: 86400 } // 24 horas en segundos
        )

        response.send({
            username: user.username,
            name: user.name,
            token, // enviar el token al cliente
        })
    })

module.exports = loginRouter