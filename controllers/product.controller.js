const crypto = require('crypto');

// In-memory storage for simplicity
const products = [];

// GET all products
const getProducts = (req, res) => {
  res.json(products);
};

// GET single product
const getProduct = (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

// CREATE product - admin only
const createProduct = (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) return res.status(400).json({ message: 'Missing name or price' });

  const product = { id: crypto.randomUUID(), name, price };
  products.push(product);
  res.status(201).json(product);
};

// UPDATE product - admin only
const updateProduct = (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const { name, price } = req.body;
  if (name) product.name = name;
  if (price) product.price = price;

  res.json(product);
};

// DELETE product - admin only
const deleteProduct = (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });

  products.splice(index, 1);
  res.json({ message: 'Product deleted' });
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
