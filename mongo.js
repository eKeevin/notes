/*const app = require('./app') // importa la app ya configurada
const config = require('./utils/config')
const logger = require('./utils/logger')

app.listen(config.PORT, () => {
  logger.info(`Server running on port ${config.PORT}`)
})
/////////////////////////////////////////////////////////////////////////////////

const mongoose = require('mongoose')
const express = require('express')
const app = express()
const Note = require('./models/note')
const logger = require('./utils/logger')
const { PORT, MONGODB_URI } = require('./utils/config')

// Permite que Express entienda JSON
app.use(express.json())



// Tomamos la contraseña desde la consola
// const password = process.argv[2] 

// if (!password) {
//   console.log('Por favor, proporciona la contraseña de MongoDB como argumento')
//   process.exit(1)
// }
// Conexión a la base de datos

logger.info('Connecting to', MONGODB_URI)

mongoose.set('strictQuery', false)
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error de conexión:', err))




// -----------------------------
// Ruta para listar todas las notas
app.get('/api/notes', (request, response) => {
  Note.find({}).then(notes => {
    response.json(notes)
  })
})

// -----------------------------
// Ruta opcional para agregar una nota desde el navegador
app.post('/api/notes', (request, response) => {
  const body = request.body

  if (body.content === undefined) {
    return response.status(400).json({ error: 'content missing' })
  }

  const note = new Note({
    content: body.content,
    important: body.important || false,
  })

  note.save().then(savedNote => {
    response.json(savedNote)
  })
})
// -----------------------------
// Ruta para obtener una nota por su ID
app.get('/api/notes/:id', (request, response, next) => {
  Note.findById(request.params.id).then(note => {
   if (note) {
        response.json(note) }
   else {
        response.status(404).end()
      }
  })
   .catch(error => next(error))
})

app.delete('/api/notes/:id', (request, response, next) => {
  Note.findByIdAndDelete(request.params.id)
    .then(result => {
      response.status(204).end()
    })
    .catch(error => next(error))
})

// Middleware para endpoint desconocido
const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}
app.use(unknownEndpoint)

// Middleware para manejo de errores
const errorHandler = (error, request, response, next) => {
  logger.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  }

  next(error)
}
app.use(errorHandler)




// -----------------------------

app.listen(PORT, () => {
  logger.info(`Servidor corriendo en el puerto ${PORT}`)
}) */