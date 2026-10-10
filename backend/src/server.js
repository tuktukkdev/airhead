const app = require('./app')
const { sequelize } = require('./models')

const PORT = 3000

sequelize.authenticate()
  .then(() => {
    console.log('DB connected')
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    )
  })
  .catch(err => console.error(err))
