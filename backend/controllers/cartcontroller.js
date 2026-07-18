const userModel = require("../models/usermodel");

// Add to cart
const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.userId;
        
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        
        let cartData = user.cartData || {};
        
        if (cartData[productId]) {
            cartData[productId] += quantity;
        } else {
            cartData[productId] = quantity;
        }
        
        await userModel.findByIdAndUpdate(userId, { cartData });
        
        res.json({ success: true, message: "Product added to cart", cartData });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get cart
const getCart = async (req, res) => {
    try {
        const userId = req.userId;
        
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        
        res.json({ success: true, cartData: user.cartData || {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Update cart
const updateCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.userId;
        
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        
        let cartData = user.cartData || {};
        
        if (quantity === 0) {
            delete cartData[productId];
        } else {
            cartData[productId] = quantity;
        }
        
        await userModel.findByIdAndUpdate(userId, { cartData });
        
        res.json({ success: true, message: "Cart updated", cartData });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { addToCart, getCart, updateCart };