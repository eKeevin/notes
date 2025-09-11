const jwt = require('jsonwebtoken')
const User = require('../models/user')

const userExtractor = async (req, res, next) => {
  try {
    const authorization = req.get('authorization') // obtener el header de autorizacion
    if (!authorization || !authorization.toLowerCase().startsWith('bearer ')) {
      return res.status(401).json({ error: 'token missing' })
    }

    const token = authorization.substring(7) // extraer el token del header
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET) // verificar el token

    if (!decodedToken.id) { // si el token no es valido
      return res.status(401).json({ error: 'token invalid' })
    }

    req.user = await User.findById(decodedToken.id) // buscar el usuario que creo la nota
    if (!req.user) { // si no se encuentra el usuario
      return res.status(401).json({ error: 'user not found' })
    }

    next() // pasar al siguiente middleware o ruta
  } catch (error) {
    next(error)
  }
}

module.exports = userExtractor
    