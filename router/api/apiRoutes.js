const express = require("express");
const router = express.Router();
const authRoute = require("./auth"); // Authentication-related routes
const productRoute = require("./categoryProductRoutes"); // Product-related routes
const orderRoute = require("./orderRoutes"); // Order-related routes

// Grouping routes based on their functionalities
router.use("/auth", authRoute); // Routes for user authentication and management
router.use("/product", productRoute); // Routes for product management
router.use("/order", orderRoute); // Routes for order management

module.exports = router;
