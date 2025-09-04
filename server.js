require("dotenv").config(); // Load environment variables from .env file
const express = require("express");
const dbConfig = require("./dbConfig/db"); // Import DB connection configuration
const router = require("./router"); // Import router for handling routes
const cors = require("cors");

const app = express(); // Initialize the Express app

// Middleware to parse incoming JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS for cross-origin requests
app.use(cors());

// Connect to the database
dbConfig();

// Use the router for handling all API routes
app.use(router);

// Start the server and listen on port 8000
app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
