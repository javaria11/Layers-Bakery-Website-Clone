const userModel = require("../models/usermodel");
const bcrypt = require("bcryptjs");
const validator = require("validator");
const jwt = require("jsonwebtoken");

// Route for User Login
const loginUser = async(req,res) => {
    try {
        const { email, password } = req.body;
       
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
       
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }
       
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );
       
        res.json({ success: true, message: "Login successful", token });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Route for User Register
const registerUser = async(req,res) => {
    try {
        const { name, email, password } = req.body;
       
        const exist = await userModel.findOne({ email });
        if (exist) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }
        
        if (!name || !email || !password) {
            return res.json({ success: false, message: "All fields are required" });
        }
       
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" });
        }
        
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" });
        }
       
        const hashedPassword = await bcrypt.hash(password, 10);
       
        const user = await userModel.create({
            name,
            email,
            password: hashedPassword
        });
       
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
       
        res.status(201).json({ 
            success: true,
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Route for Admin Login
const adminlogin = async(req,res) => {
    try {
        const { email, password } = req.body;
        
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(
                { id: 'admin', role: 'admin' },
                process.env.JWT_SECRET,
                { expiresIn: '7d' }
            );
            
            return res.json({ success: true, message: "Admin login successful", token });
        }
        
        return res.status(401).json({ success: false, message: "Invalid admin credentials" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { loginUser, registerUser, adminlogin };