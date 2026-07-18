const express = require('express');
const { addToCart, getCart, updateCart } = require('../controllers/cartcontroller');
const authMiddleware = require('../middleware/auth');

const cartRouter = express.Router();

cartRouter.post('/add', authMiddleware, addToCart);
cartRouter.post('/get', authMiddleware, getCart);
cartRouter.post('/update', authMiddleware, updateCart);

module.exports = cartRouter;