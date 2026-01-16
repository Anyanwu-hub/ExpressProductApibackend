const express = require('express');
const router = express.Router();
const crypto = require('crypto');

const {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/product.controller.js');

const authenticate = require('../middleware/authenticate');
const authorizeRole = require('../middleware/authorizeRole');

// GET all products - any logged-in user
router.get('/', authenticate, getProducts);

// GET single product - any logged-in user
router.get('/:id', authenticate, getProduct);

// CREATE product - only admin
router.post('/', authenticate, authorizeRole('admin'), createProduct);

// UPDATE product - only admin
router.put('/:id', authenticate, authorizeRole('admin'), updateProduct);

// DELETE product - only admin
router.delete('/:id', authenticate, authorizeRole('admin'), deleteProduct);

module.exports = router;
