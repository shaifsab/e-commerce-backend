const express = require('express');
const apiRoute = require('./api/apiRoutes'); // Main API route that groups all sub-routes
const router = express.Router();

// Use the API routes defined in the 'api' folder
router.use(process.env.API_ROUTE, apiRoute);

// A simple welcome route
router.get("/", (req, res) => {
  res.send("Hello! Welcome to the server.");
});

// 404 route for undefined endpoints
router.use((req, res) => {
  res.status(404).send("Page not found!");
});

module.exports = router;
