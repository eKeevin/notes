const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
const User = require('../models/user')
const { api, getAllUsers } = require('./test_helper')

describe('creating a new user', () => {
    beforeEach(async () => {
        await User.deleteMany({})   
        const passwordHash = await bcrypt.hash('sekret', 10)
        const user = new User({ username: 'kevinroot', passwordHash })
        await  user.save()
    })


    test('works as expected creating a fresh username', async () => {

        const users = await User.find({}) 
        const usernames = users.map(user => user.username) // recupera los nombres de usuario
        const newUser = {
            username: 'nuevoUsuario',
            name: 'Nuevo Usuario',
            password: 'newpassword',
        }

        await api
        .post('/api/users')
        .send(newUser)
        .expect(201)
        .expect('Content-Type', /application\/json/)


        // verificar que el usuario fue agregado
        const usersAtEnd = await getAllUsers()
        expect(usersAtEnd).toHaveLength(users.length + 1) // se espera que la longitud aumenta en 1
        
        const usernamesAtEnd = usersAtEnd.map(user => user.username)
        expect(usernamesAtEnd).toContain(newUser.username) //se espera que el nuevo usuario este en la lista
    });

}); 

afterAll(async () => { 
  await mongoose.connection.close();
});
