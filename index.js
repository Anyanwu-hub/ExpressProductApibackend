const express = require('express');
const productRoutes = require('./Routes/product.route.js');

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('Hello, World! Server is running');
});

const PORT = 3500;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
