const mongoose = require('mongoose')
const express = require('express')
const app = express()
const Note = require('./models/note')
const logger = require('./utils/logger')
const { PORT, MONGODB_URI } = require('./utils/config')
const cors = require('cors')
const middleware = require('./utils/middleware')
const usersRouter = require('./controllers/users')
const notesRouter = require('./controllers/notes')
const loginRouter = require('./controllers/login')


// Permite que Express entienda JSON
app.use(express.json())


// configuracion de la conexion a la base de datos
const connectionString = MONGODB_URI;
logger.info('Connecting to', connectionString);
mongoose.set('strictQuery', false);
mongoose.connect(connectionString)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error de conexión:', err));
  

// importacion de middlewares y rutas
app.use(cors())
app.use(express.static('dist'))
app.use(express.json())
app.use(middleware.requestLogger)


// rutas
app.use('/api/notes', notesRouter)

// users
app.use('/api/users', usersRouter)

//login
app.use('/api/login', loginRouter)


// manejo de errores
app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

module.exports = app

// app trae todo lo que necesita para funcionar