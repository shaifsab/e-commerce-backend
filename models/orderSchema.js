const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Schema for order items
const OrderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product", // Reference to the Product model
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1, // Minimum quantity should be 1
  },
  selectedVariants: [
    {
      variantType: String, // e.g., 'color', 'size'
      option: String, // e.g., 'Red', 'M'
    },
  ],
  price: {
    type: Number, // Calculated based on base price + additionalPrice from variants
    required: true,
  },
});

// Schema for the order
const orderSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User", // Reference to the User model
    },
    orderItems: [OrderItemSchema], // Array of ordered items
    shippingAddress: {
      address: { type: String, required: true }, // Shipping address
    },
    phone: {
      type: String,
      required: true, // Customer's phone number
    },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    paymentResult: {
      id: { type: String },
      status: {
        type: String,
        default: "pending",
        enum: ["pending", "complete"],
      },
      update_time: { type: String },
    },
    totalPrice: { type: Number, required: true },
    isPaid: { type: Boolean, default: false },
    paidAt: { type: Date },
    isDelivered: { type: Boolean, default: false },
    deliveredAt: { type: Date },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Reference to the User model for the user who updated the order
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

module.exports = mongoose.model("Order", orderSchema);
