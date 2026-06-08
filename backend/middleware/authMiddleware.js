const jwt = require('jsonwebtoken')

const protect = (req, res, next) => {
  // Get token from request header
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized. No token found.' })
  }

  const token = authHeader.split(' ')[1]

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded  // attach user info to request
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized. Token invalid or expired.' })
  }
}

module.exports = protect