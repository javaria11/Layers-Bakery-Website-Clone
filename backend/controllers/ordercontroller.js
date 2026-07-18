const orderModel = require("../models/ordermodel");
const userModel = require("../models/usermodel");

// Place order
const placeOrder = async (req, res) => {
    try {
        const { items, amount, address, paymentMethod } = req.body;
        const userId = req.userId;
       
        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod,
            payment: paymentMethod === "COD" ? false : true,
            date: Date.now()
        };
       
        const newOrder = new orderModel(orderData);
        await newOrder.save();
       
        // Clear user cart
        await userModel.findByIdAndUpdate(userId, { cartData: {} });
       
        res.json({ success: true, message: "Order placed successfully", orderId: newOrder._id });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get user orders
const userOrders = async (req, res) => {
    try {
        const userId = req.userId;
        const orders = await orderModel.find({ userId }).sort({ date: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get all orders (admin) - with populated user data
const allOrders = async (req, res) => {
    try {
        const orders = await orderModel
            .find({})
            .sort({ date: -1 })
            .populate('userId', 'name email'); // Populate user details
        
        // Transform the response to include user data properly
        const ordersWithUser = orders.map(order => ({
            _id: order._id,
            userId: order.userId,
            items: order.items,
            amount: order.amount,
            address: order.address,
            status: order.status,
            paymentMethod: order.paymentMethod,
            payment: order.payment,
            date: order.date,
            user: order.userId ? {
                name: order.userId.name,
                email: order.userId.email
            } : null
        }));
        
        res.json({ success: true, orders: ordersWithUser });
    } catch (error) {
        console.error("Error fetching all orders:", error);
        res.status(500).json({ success: false, error: error.message });
    }
};

// Update order status (admin)
const updateStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        
        // Validate input
        if (!orderId || !status) {
            return res.status(400).json({ 
                success: false, 
                message: "Order ID and status are required" 
            });
        }

        // Validate status value
        const validStatuses = [
            "Order Placed",
            "Pending", 
            "Preparing", 
            "Out for Delivery", 
            "Delivered", 
            "Cancelled"
        ];
        
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid status value" 
            });
        }

        // Update the order
        const updatedOrder = await orderModel.findByIdAndUpdate(
            orderId, 
            { status },
            { new: true } // Return the updated document
        );

        if (!updatedOrder) {
            return res.status(404).json({ 
                success: false, 
                message: "Order not found" 
            });
        }

        res.json({ 
            success: true, 
            message: "Status updated successfully",
            order: updatedOrder 
        });
    } catch (error) {
        console.error("Error updating order status:", error);
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { placeOrder, userOrders, allOrders, updateStatus };