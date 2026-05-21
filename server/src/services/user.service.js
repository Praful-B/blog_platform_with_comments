import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/user.model.js'
import ApiError from '../utils/ApiError.js'
import env from '../config/env.js'

export const registerUser = async ({ username, email, password }) => {
  const existing = await User.findOne({ $or: [{ email }, { username }] })
  if (existing) {
    throw new ApiError(400, 'Username or email already in use')
  }

  const encryptedPassword = await bcrypt.hash(password, 10)
  const user = await User.create({ username, email, password: encryptedPassword })

  return user
}

export const authenticateUser = async ({ email, password }) => {
  const user = await User.findOne({ email })
  if (!user) {
    throw new ApiError(401, 'Invalid credentials')
  }

  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) {
    throw new ApiError(401, 'Invalid credentials')
  }

  const token = jwt.sign({ id: user._id, username: user.username }, env.JWT_SECRET, {
    expiresIn: '7d'
  })

  return { user, token }
}
