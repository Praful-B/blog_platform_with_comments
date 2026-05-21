import app from './src/app.js'
import { connectDb } from './src/config/db.js'
import env from './src/config/env.js'

const startServer = async () => {
  await connectDb()
  app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT}`)
  })
}

startServer()
