import jwt from 'jsonwebtoken'
import ApiError from '../utils/ApiError.js'
import env from '../config/env.js'

const auth = (req, res, next) => {
  const authorization = req.headers.authorization
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return next(new ApiError(401, 'Missing authorization token'))
  }

  const token = authorization.split(' ')[1]
  try {
    const payload = jwt.verify(token, env.JWT_SECRET)
    req.user = payload
    next()
  } catch (error) {
    next(new ApiError(401, 'Invalid or expired token'))
  }
}

export default auth
