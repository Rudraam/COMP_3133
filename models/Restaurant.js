const mongoose = require('mongoose');

// Define Restaurant Schema
const restaurantSchema = new mongoose.Schema({
    restaurant_id: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    cuisine: {
        type: String,
        required: true
    },
    borough: {
        type: String,
        required: true
    },
    address: {
        building: String,
        street: String,
        zipcode: String,
        city: String
    },
    grades: [{
        date: Date,
        grade: String,
        score: Number
    }]
});

module.exports = mongoose.model('Restaurant', restaurantSchema);
