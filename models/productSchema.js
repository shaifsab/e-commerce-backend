const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Schema for products
const productSchema = new Schema(
  {
    title: {
      type: String,
      required: true, // Product title is required
    },
    description: {
      type: String,
      required: true, // Product description is required
    },
    slug: {
      type: String,
      required: true,
      unique: true, // Slug must be unique
    },
    price: {
      type: Number,
      required: true, // Product price is required
    },
    stock: {
      type: Number,
      required: true, // Product stock is required
    },
    mainImg: {
      type: String,
      required: true, // Main image of the product
    },
    images: [
      {
        type: String, // Additional product images
      },
    ],
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category", // Reference to the Category model
      required: true,
    },
    status: {
      type: String,
      default: "pending",
      enum: ["active", "pending", "reject"], // Product status
    },
    varients: [
      {
        name: {
          type: String,
          enum: ["color", "size"], // Variants are either color or size
          lowercase: true,
        },
        options: [
          {
            color: {
              type: String, // Color option
            },
            size: {
              type: String, // Size option
            },
            additionalPrice: {
              type: Number,
              default: 0, // Additional price for variants
            },
          },
        ],
      },
    ],
  },
  { timestamps: true } // Automatically add createdAt and updatedAt fields
);

module.exports = mongoose.model("Product", productSchema);
