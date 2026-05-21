import dotenv from 'dotenv'

dotenv.config()

const {
  PORT = 4000,
  MONGO_URI = 'mongodb://127.0.0.1:27017/blog_platform',
  JWT_SECRET = 'please_change_this_secret',
  CLIENT_URL = 'http://localhost:5173'
} = process.env

export default {
  PORT,
  MONGO_URI,
  JWT_SECRET,
  CLIENT_URL
}
