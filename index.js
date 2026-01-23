require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const productRoutes = require('./Routes/product.route');
const authRoutes = require('./Routes/auth.route');

const app = express();

// connect MongoDB
connectDB();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
// todo routes
const todoRoutes = require('./Routes/todo.route');
app.use('/api/todo', todoRoutes);


app.get('/', (req, res) => {
  res.send('Hello, World! Server is running');
});

const PORT = process.env.PORT || 3500;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
