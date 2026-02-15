const mongoose = require('mongoose');

// Regular Expressions for Validation as per Lab Description
const nameRegex = /^[A-Za-z\s]+$/; // Alphabets and spaces only
const websiteRegex = /^(http|https):\/\/[^ "]+$/; // http or https URL
const zipRegex = /^\d{5}-\d{4}$/; // DDDDD-DDDD format
const phoneRegex = /^1-\d{3}-\d{3}-\d{4}$/; // 1-DDD-DDD-DDDD format
const emailRegex = /^\S+@\S+\.\S+$/; // Valid email format

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        minlength: [4, "Username must be at least 4 characters long"],
        maxlength: [100, "Username cannot exceed 100 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [emailRegex, "Please enter a valid email address"]
    },
    address: {
        city: {
            type: String,
            required: [true, "City is required"],
            match: [nameRegex, "City name can only contain alphabets and spaces"]
        },
        zipcode: {
            type: String,
            required: [true, "Zip Code is required"],
            match: [zipRegex, "Zip Code format must be DDDDD-DDDD"]
        }
    },
    website: {
        type: String,
        required: [true, "Website URL is required"],
        match: [websiteRegex, "Website URL must be valid (http or https)"]
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"],
        match: [phoneRegex, "Phone format must be 1-DDD-DDD-DDDD"]
    }
});

// Create Mongoose Model
const User = mongoose.model("User", UserSchema);
module.exports = User;
