// manejo de variables entorno
require('dotenv').config()

const { MONGODB_URI, MONGODB_URI_TEST, NODE_ENV, PORT } = process.env

const connectionString = NODE_ENV === 'test' ? MONGODB_URI_TEST : MONGODB_URI

module.exports = {
  MONGODB_URI: connectionString,
  PORT
}