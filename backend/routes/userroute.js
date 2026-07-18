const express = require('express');
const { loginUser, registerUser, adminlogin } = require('../controllers/usercontroller');

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/admin', adminlogin);

module.exports = userRouter;
