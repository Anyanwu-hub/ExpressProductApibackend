const express = require('express')
const mongoose = require('mongoose')
const productRoutes = require('./Routes/product.route.js')


const app = express()

// middleware
app.use(express.json())
app.use('/api/products', productRoutes)
app.use(express.urlencoded({ extended: false }))

const PORT = 3500
const MONGO_URI =
  'mongodb+srv://Acngroe:Donalex2023@backenddb.ponzma3.mongodb.net/BackendDB'

// database connection
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB')

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  })
  .catch(err => {
    console.error('MongoDB connection failed:', err)
  })

// routes
app.use('/api/products', productRoutes)

app.get('/', (req, res) => {
  res.send('Hello, World! Server is running')
})




