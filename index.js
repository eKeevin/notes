const app = require('./app') // importa la app ya configurada
const config = require('./utils/config')
const logger = require('./utils/logger')

const server= app.listen(config.PORT, () => {
  logger.info(`Server running on port ${config.PORT}`)
})

module.exports = { server } // Exporta server para usar en tests