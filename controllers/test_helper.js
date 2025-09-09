const supertest = require('supertest');
const app =  require('../app');
const api = supertest(app);


const initialNotes = [
  {
    content: 'Aprendiendo FullStack JS con el curso de Platzi',
  },
  {
    content: 'Aprendiendo Node.js con el curso de Platzi',
  },
];

const getAllContents =  async () => { // funcion para obtener todos los contenidos en los tests de forma mas sencilla

const response = await api.get('/api/notes')
return{
  contents: response.body.map(note => note.content),
  response
}};

module.exports = {
  initialNotes, api, getAllContents
};