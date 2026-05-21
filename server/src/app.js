import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import routes from './routes/index.js'
import errorHandler from './middlewares/error.middleware.js'
import env from './config/env.js'

const app = express()

app.use(cors({ origin: env.CLIENT_URL, credentials: true }))
app.use(morgan('dev'))
app.use(express.json())
app.use('/api', routes)
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Not found' })
})
app.use(errorHandler)

export default app
