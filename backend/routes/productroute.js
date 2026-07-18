const express = require('express');
const productRouter = express.Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productcontroller');

// CRUD routes
productRouter.post('/', createProduct);          // Create product
productRouter.get('/', getAllProducts);          // Get all products
productRouter.get('/:id', getProductById);       // Get single product
productRouter.put('/:id', updateProduct);        // Update product
productRouter.delete('/:id', deleteProduct);     // Delete product

module.exports = productRouter;