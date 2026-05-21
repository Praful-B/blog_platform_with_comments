import mongoose from 'mongoose'
import env from './env.js'

export const connectDb = async () => {
  try {
    await mongoose.connect(env.MONGO_URI)
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  }
}
