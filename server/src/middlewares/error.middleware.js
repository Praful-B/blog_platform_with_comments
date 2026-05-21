import ApiError from '../utils/ApiError.js'

const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500
  const message = err.message || 'Internal server error'
  console.error(err)

  if (err instanceof ApiError) {
    return res.status(status).json({ success: false, message })
  }

  res.status(status).json({ success: false, message })
}

export default errorHandler
