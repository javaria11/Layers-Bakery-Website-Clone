const express = require('express');
const { placeOrder, userOrders, allOrders, updateStatus } = require('../controllers/ordercontroller');
const authMiddleware = require('../middleware/auth');

const orderRouter = express.Router();

orderRouter.post('/place', authMiddleware, placeOrder);
orderRouter.post('/userorders', authMiddleware, userOrders);
orderRouter.get('/list', allOrders);
orderRouter.post('/status', updateStatus);

module.exports = orderRouter;