const bcrypt = require('bcrypt')
const usersRouter = require('express').Router()
const User = require('../models/user')


// obtener todos los usuarios

usersRouter.get('/', async (request, response) => {
  const users = await User.find({}).populate('notes', {content: 1, important: 1}) // populate para popular las notas de cada usuario, solo con content e important
  response.json(users)
})


// Ruta para crear un nuevo usuario
usersRouter.post('/', async (request, response) => {
  const {body} = request
  const {username, name, password} = body

  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)

  const newUser = new User({
    username,
    name,
    passwordHash,
  })

    await newUser.save()
    response.status(201).json(newUser)
})

module.exports = usersRouter