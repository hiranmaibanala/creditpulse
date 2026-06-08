const User = require('../models/User')
const jwt  = require('jsonwebtoken')

// Helper: generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
}

// ─── SIGNUP ───────────────────────────────
exports.signup = async (req, res) => {
  try {
    const { name, email, password, businessName } = req.body

    // Check all fields are provided
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill all required fields' })
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered. Please login.' })
    }

    // Create new user (password is hashed automatically by model)
    const user = await User.create({ name, email, password, businessName })

    // Generate token
    const token = generateToken(user._id)

    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: {
        id:           user._id,
        name:         user.name,
        email:        user.email,
        businessName: user.businessName,
        role:         user.role,
      },
    })
  } catch (err) {
    console.error('Signup error:', err.message)
    res.status(500).json({ message: 'Server error during signup' })
  }
}

// ─── LOGIN ────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' })
    }

    // Find user by email
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: 'No account found with this email' })
    }

    // Check password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect password' })
    }

    // Generate token
    const token = generateToken(user._id)

    res.json({
      message: 'Login successful',
      token,
      user: {
        id:           user._id,
        name:         user.name,
        email:        user.email,
        businessName: user.businessName,
        role:         user.role,
      },
    })
  } catch (err) {
    console.error('Login error:', err.message)
    res.status(500).json({ message: 'Server error during login' })
  }
}

// ─── GET CURRENT USER ─────────────────────
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
}