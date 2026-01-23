const express = require('express');
const router = express.Router();

const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/product.controller');

const authenticate = require('../middleware/authenticate');
const authorizeRole = require('../middleware/authorizeRole');

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'products',
    allowed_formats: ['jpg', 'jpeg', 'png']
  }
});

const upload = multer({ storage });

// CREATE product with image upload (admin only)
router.post('/', authenticate, authorizeRole('admin'), upload.single('image'), createProduct);


// READ
router.get('/', authenticate, getProducts);
router.get('/:id', authenticate, getProduct);

// UPDATE
router.put('/:id', authenticate, authorizeRole('admin'), updateProduct);

// DELETE
router.delete('/:id', authenticate, authorizeRole('admin'), deleteProduct);

module.exports = router;
