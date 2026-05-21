import { registerUser, authenticateUser } from '../services/user.service.js'
import { success } from '../utils/ApiResponse.js'
import asyncHandler from '../utils/asyncHandler.js'

export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body

  if (!username || !email || !password) {
    return res.status(400).json({ success: false, message: 'Fill all fields' })
  }

  const user = await registerUser({ username, email, password })
  success(res, { id: user._id, username: user.username, email: user.email }, 'Registered successfully', 201)
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide email and password' })
  }

  const { user, token } = await authenticateUser({ email, password })
  success(res, { token, user: { id: user._id, username: user.username, email: user.email } }, 'Logged in successfully')
})
