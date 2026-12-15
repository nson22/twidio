import { app } from './app'
import createConnection from './database'

createConnection().then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server on port ${process.env.PORT} \nhttp://localhost:${process.env.PORT}`)
  })
})
