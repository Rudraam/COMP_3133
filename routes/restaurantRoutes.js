const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

// ============================================
// Route 1: GET /restaurants/Delicatessen
// MUST be defined FIRST (static route before dynamic routes)
// ============================================
router.get('/Delicatessen', async (req, res) => {
    try {
        const restaurants = await Restaurant.find({
            cuisine: "Delicatessen",
            "address.city": { $ne: "Brooklyn" }
        })
            .select({ _id: 0, cuisine: 1, name: 1, "address.city": 1 })
            .sort({ name: 1 });

        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ============================================
// Route 2: GET /restaurants/cuisine/:cuisine
// ============================================
router.get('/cuisine/:cuisine', async (req, res) => {
    try {
        const restaurants = await Restaurant.find({
            cuisine: req.params.cuisine
        });

        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ============================================
// Route 3 & 4: GET /restaurants (with optional sortBy query)
// Handles both:
// - /restaurants?sortBy=ASC or sortBy=DESC (with projection)
// - /restaurants (all fields, no sorting)
// ============================================
router.get('/', async (req, res) => {
    try {
        const { sortBy } = req.query;

        // If sortBy query parameter exists
        if (sortBy) {
            const sortOrder = sortBy.toUpperCase() === 'ASC' ? 1 : -1;

            const restaurants = await Restaurant.find({})
                .select({ _id: 1, cuisine: 1, name: 1, "address.city": 1, restaurant_id: 1 })
                .sort({ restaurant_id: sortOrder });

            return res.json(restaurants);
        }

        // Default: return all restaurants with all fields
        const restaurants = await Restaurant.find({});
        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
