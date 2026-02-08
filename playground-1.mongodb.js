/* global use, db */

// ============================================
// COMP 3133 - Lab 03: Restaurant Database Setup
// ============================================
// This script initializes the restaurantDB database
// and seeds the restaurants collection with sample data
// ============================================

// 1. Select/Create the database
use("restaurantDB");
print("✓ Connected to restaurantDB");

// 2. Drop existing collection for re-runnability
db.restaurants.drop();
print("✓ Dropped existing 'restaurants' collection (if it existed)");

// 3. Insert sample restaurant data
const restaurants = [
    {
        restaurant_id: "40356018",
        name: "Vella",
        cuisine: "Italian",
        borough: "Manhattan",
        address: {
            building: "537",
            street: "Columbus Avenue",
            zipcode: "10024",
            city: "New York"
        },
        grades: [
            { date: new Date("2024-01-15"), grade: "A", score: 12 },
            { date: new Date("2023-06-20"), grade: "A", score: 10 }
        ]
    },
    {
        restaurant_id: "40356019",
        name: "Tokyo Sushi Bar",
        cuisine: "Japanese",
        borough: "Brooklyn",
        address: {
            building: "225",
            street: "Bedford Avenue",
            zipcode: "11211",
            city: "Brooklyn"
        },
        grades: [
            { date: new Date("2024-02-10"), grade: "A", score: 8 }
        ]
    },
    {
        restaurant_id: "40356020",
        name: "Murray's Delicatessen",
        cuisine: "Delicatessen",
        borough: "Manhattan",
        address: {
            building: "500",
            street: "6th Avenue",
            zipcode: "10011",
            city: "New York"
        },
        grades: [
            { date: new Date("2024-01-20"), grade: "A", score: 11 }
        ]
    },
    {
        restaurant_id: "40356021",
        name: "Brooklyn Delicatessen",
        cuisine: "Delicatessen",
        borough: "Brooklyn",
        address: {
            building: "789",
            street: "Atlantic Avenue",
            zipcode: "11217",
            city: "Brooklyn"
        },
        grades: [
            { date: new Date("2023-12-15"), grade: "B", score: 15 }
        ]
    },
    {
        restaurant_id: "40356022",
        name: "Le Bernardin",
        cuisine: "French",
        borough: "Manhattan",
        address: {
            building: "155",
            street: "West 51st Street",
            zipcode: "10019",
            city: "New York"
        },
        grades: [
            { date: new Date("2024-03-01"), grade: "A", score: 5 }
        ]
    },
    {
        restaurant_id: "40356023",
        name: "Katz's Delicatessen",
        cuisine: "Delicatessen",
        borough: "Manhattan",
        address: {
            building: "205",
            street: "East Houston Street",
            zipcode: "10002",
            city: "New York"
        },
        grades: [
            { date: new Date("2024-02-28"), grade: "A", score: 9 }
        ]
    },
    {
        restaurant_id: "40356024",
        name: "Artichoke Basille's Pizza",
        cuisine: "Italian",
        borough: "Manhattan",
        address: {
            building: "328",
            street: "East 14th Street",
            zipcode: "10003",
            city: "New York"
        },
        grades: [
            { date: new Date("2024-01-10"), grade: "A", score: 13 }
        ]
    },
    {
        restaurant_id: "40356025",
        name: "Levain Bakery",
        cuisine: "Bakery",
        borough: "Manhattan",
        address: {
            building: "167",
            street: "West 74th Street",
            zipcode: "10023",
            city: "New York"
        },
        grades: [
            { date: new Date("2024-02-05"), grade: "A", score: 7 }
        ]
    },
    {
        restaurant_id: "40356026",
        name: "Sushi Nakazawa",
        cuisine: "Japanese",
        borough: "Manhattan",
        address: {
            building: "23",
            street: "Commerce Street",
            zipcode: "10014",
            city: "New York"
        },
        grades: [
            { date: new Date("2024-03-10"), grade: "A", score: 6 }
        ]
    },
    {
        restaurant_id: "40356027",
        name: "Grimaldi's Pizzeria",
        cuisine: "Italian",
        borough: "Brooklyn",
        address: {
            building: "1",
            street: "Front Street",
            zipcode: "11201",
            city: "Brooklyn"
        },
        grades: [
            { date: new Date("2024-01-25"), grade: "A", score: 10 }
        ]
    }
];

const result = db.restaurants.insertMany(restaurants);
print(`✓ Inserted ${result.insertedIds.length} restaurant documents`);

// 4. Create indexes for query performance
db.restaurants.createIndex({ restaurant_id: 1 });
print("✓ Created index on 'restaurant_id'");

db.restaurants.createIndex({ cuisine: 1 });
print("✓ Created index on 'cuisine'");

// 5. Verification - Display collection stats
const count = db.restaurants.countDocuments();
print(`\n✅ SUCCESS: Database initialized with ${count} restaurants`);
print("✅ Ready for Mongoose queries");
