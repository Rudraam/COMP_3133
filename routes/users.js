const express = require('express');
const User = require('../models/User');
const router = express.Router();

// POST /users - Create a new user
router.post('/users', async (req, res) => {
    try {
        console.log("Received data:", req.body); // Log for debugging
        const user = new User(req.body);
        await user.save();
        res.status(201).json({
            message: "User created successfully",
            user: user
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({
                error: "Validation Error",
                messages: messages
            });
        }
        if (err.code === 11000) {
            return res.status(400).json({
                error: "Duplicate Key Error",
                message: `Duplicate field value entered: ${JSON.stringify(err.keyValue)}`
            });
        }
        res.status(500).json({
            error: "Server Error",
            message: err.message
        });
    }
});

module.exports = router;
