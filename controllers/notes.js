const notesRouter = require('express').Router()
const Note = require('../models/note')

// Ruta para listar todas las notas
notesRouter.get('/', async (req, res) => {
   const notes = await Note.find({})

   res.json(notes) 
}) // version simplificada de //  /*Note.find({}).then(notes => res.json(notes)) */

// Ruta para obtener una nota por su ID

notesRouter.get('/:id', async (req, res, next) => {
  try {
  Note.findById(req.params.id)
  if (note) {
    res.json(note)
  } else {
    res.status(404).end()
  }
  } catch(exception){
    next(exception)
  }
})

/* notesRouter.get('/:id', (req, res, next) => {
  Note.findById(req.params.id)
    .then(note => note ? res.json(note) : res.status(404).end())
    .catch(error => next(error))
}) */

// Ruta para crear una nueva nota

// crear
notesRouter.post('/', async (req, res, next) => {
  const body = req.body
  const note = new Note({
    content: body.content,
    important: body.important || false,
  })
  try {
   const savedNote = await note.save()
   res.status(200).json(savedNote) 
  }
  catch(exception){
    next(exception)
  } 
})

// eliminar
notesRouter.delete('/:id', async (req, res, next) => {
  try { 
   await Note.findByIdAndDelete(req.params.id)
    res.status(204).end()
  } catch(exception){
    next(exception)
  }
})

// actualizar
notesRouter.put('/:id', async(req, res, next) => {
  const body = req.body
  const note = { content: body.content, important: body.important }
  try {
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, note, { new: true })
    res.json(updatedNote)
  } catch (exception) {
    next(exception)
  }
})

module.exports = notesRouter