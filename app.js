const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoutes = require('./routes/users');
const cors = require('cors'); // Use cors for cross-origin requests

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;

// Connect to MongoDB Atlas
connectDB();

// Middleware
app.use(express.json()); // Parses incoming JSON
app.use(cors()); // Allow cross-origin requests

// Routes
// It's common to mount routes at /api or / But prompt says "POST http://localhost:8081/users"
// So the route definition in routes/users.js is router.post('/users').
// If I use app.use(userRoutes), it will be /users.
// Correct.
app.use(userRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
