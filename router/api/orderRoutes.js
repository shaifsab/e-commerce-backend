const express = require("express");
const { addNewOrder, updateOrder } = require("../../controllers/orderControllers");
const authMiddleware = require("../../middleware/authMiddleware");
const RoleCheck = require("../../middleware/roleMiddleware");
const router = express.Router();

// Route to create a new order
router.post("/create", authMiddleware, addNewOrder);

// Route to update the status of an existing order (only accessible by admins and staff)
router.post("/updatestatus/:orderId", authMiddleware, RoleCheck(["admin", "stuff"]), updateOrder);

module.exports = router;
