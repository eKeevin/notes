
const app =  require('../app'); // dif 
const mongoose = require('mongoose');
const { initialNotes, api, getAllContents  } = require('./test_helper');
const Note = require('../models/note');




beforeEach(async () => {
  // Limpiar la base de datos antes de cada prueba
  await Note.deleteMany({});
  
  const note1 = new Note(initialNotes[0]);
  await note1.save();
  const note2 = new Note(initialNotes[1]);
  await note2.save();
}); 

test('notes are returned as json', async () => {
  await api
    .get('/api/notes')
    .expect(200)
    .expect('Content-Type', /application\/json/); //expresion regular para verificar que es json
} );

test('there are two notes', async () => {
  const response = await api.get('/api/notes');
  expect(response.body).toHaveLength(initialNotes.length);
} );

test('the first note is about FullStack JS', async () => {
  const response = await api.get('/api/notes');
  expect(response.body[0].content).toBe('Aprendiendo FullStack JS con el curso de Platzi');
} );

test('a valid note can be added', async () => {
  const newNote = {
    content: 'Aprendiendo React con el curso de Platzi new',
    important: true,
  };
  await api
    .post('/api/notes')
    .send(newNote)
    .expect(200)
    .expect('Content-Type', /application\/json/)

    // verificar que la nota fue agregada
 const {contents, response}=  await getAllContents();

    expect (response.body).toHaveLength(initialNotes.length + 1); // la longitud aumenta en 1
    expect(contents).toContain(newNote.content);// el nuevo contenido esta en la lista
});

test('note without content is not added', async () => {
  const newNote = {
    important: true,
  };

  await api
    .post('/api/notes')
    .send(newNote)
    .expect(400);

  const {response} = await getAllContents(); // obtener todas las notas

  expect(response.body).toHaveLength(initialNotes.length); // la longitud no cambia
});

test('a specific note can be deleted', async () => { // eliminar una nota por su id
  const {response: firstResponse} = await getAllContents();
  const noteToDelete = firstResponse.body[0];
  await api
    .delete(`/api/notes/${noteToDelete.id}`)
    .expect(204);
  const {response: secondResponse} = await getAllContents(); // obtener todas las notas nuevamente
  expect(secondResponse.body).toHaveLength(initialNotes.length - 1); // la longitud disminuye en 1
  const contents = secondResponse.body.map(note => note.content); // obtener los contenidos de las notas
  expect(contents).not.toContain(noteToDelete.content); // el contenido de la nota eliminada no debe estar en la lista
});



afterAll(async () => { 
  await mongoose.connection.close();
});
