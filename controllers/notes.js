const notesRouter = require('express').Router()
const Note = require('../models/note')

// Ruta para listar todas las notas
notesRouter.get('/', (req, res) => {
  Note.find({}).then(notes => res.json(notes))
})

// Ruta para obtener una nota por su ID

notesRouter.get('/:id', (req, res, next) => {
  Note.findById(req.params.id)
    .then(note => note ? res.json(note) : res.status(404).end())
    .catch(error => next(error))
})

// Ruta para crear una nueva nota

// crear
notesRouter.post('/', (req, res, next) => {
  const body = req.body
  const note = new Note({
    content: body.content,
    important: body.important || false,
  })
   note.save()
    .then(savedNote => res.json(savedNote))
    .catch(error => next(error))
})

// eliminar
notesRouter.delete('/:id', (req, res, next) => {
  Note.findByIdAndDelete(req.params.id)
    .then(() => res.status(204).end())
    .catch(error => next(error))
})

// actualizar
notesRouter.put('/:id', (req, res, next) => {
  const body = req.body
  const note = { content: body.content, important: body.important }

  Note.findByIdAndUpdate(req.params.id, note, { new: true })
    .then(updatedNote => res.json(updatedNote))
    .catch(error => next(error))
})

module.exports = notesRouter