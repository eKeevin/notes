const notesRouter = require('express').Router()
const Note = require('../models/note')
const userExtractor = require('../utils/userExtractor')

// Ruta para listar todas las notas
notesRouter.get('/', async (req, res) => {
   const notes = await Note.find({}).populate('user', {username: 1, name: 1}) // populate para popular el usuario de cada nota, solo con username y name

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
notesRouter.post('/', userExtractor, async (req, res, next) => {
  try {
    const body = req.body
    const user = req.user
    
    const note = new Note({
      content: body.content,
      important: body.important || false,
      user: user._id
    })

    const savedNote = await note.save()
    user.notes = user.notes.concat(savedNote._id)
    await user.save()
   
    res.status(200).json(savedNote)
  }
  catch(exception) {
    next(exception)
  } 
})

// eliminar
notesRouter.delete('/:id', userExtractor, async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id)
    if (!note) {
      return res.status(404).json({ error: 'note not found' })
    }
    
    if (note.user.toString() !== req.user.id.toString()) {
      return res.status(401).json({ error: 'only the creator can delete this note' })
    }
    
    await Note.findByIdAndDelete(req.params.id)
    res.status(204).end()
  } catch(exception) {
    next(exception)
  }
})

// actualizar
notesRouter.put('/:id', userExtractor, async(req, res, next) => {
  try {
    const body = req.body
    const noteToUpdate = await Note.findById(req.params.id)
    
    if (!noteToUpdate) {
      return res.status(404).json({ error: 'note not found' })
    }
    
    if (noteToUpdate.user.toString() !== req.user.id.toString()) {
      return res.status(401).json({ error: 'only the creator can update this note' })
    }
    
    const note = { content: body.content, important: body.important }
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, note, { new: true })
    res.json(updatedNote)
  } catch (exception) {
    next(exception)
  }
})

module.exports = notesRouter