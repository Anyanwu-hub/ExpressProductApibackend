const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const users = require('../data/users')

const router = express.Router()

// SIGN UP
router.post('/signup', async (req, res) => {
  const { email, password, role } = req.body

  if (!email || !password || !role) {
    return res.status(400).json({ message: 'Missing fields' })
  }

  const exists = users.find(u => u.email === email)
  if (exists) {
    return res.status(409).json({ message: 'User already exists' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  users.push({
    id: crypto.randomUUID(),
    email,
    password: hashedPassword,
    role,
    token: null
  })

  res.status(201).json({ message: 'User created' })
})

// SIGN IN
router.post('/signin', async (req, res) => {
  const { email, password } = req.body

  const user = users.find(u => u.email === email)
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const token = jwt.sign(
    {
      userId: user.id,
      entropy: crypto.randomBytes(16).toString('hex')
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  )

  user.token = token

  res.json({ token })
})

// SIGN OUT
router.post('/signout', (req, res) => {
  const authHeader = req.headers.authorization
  if (!authHeader) {
    return res.status(400).json({ message: 'No token' })
  }

  const token = authHeader.split(' ')[1]
  const user = users.find(u => u.token === token)

  if (user) user.token = null

  res.json({ message: 'Signed out' })
})

module.exports = router
