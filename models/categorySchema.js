const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Schema for categories
const categorySchema = new Schema({
  name: {
    type: String,
    required: true, // Category name is required
  },
  image: {
    type: String,
    required: true, // Category image URL is required
  }
}, {
  timestamps: true, // Automatically add createdAt and updatedAt fields
});

module.exports = mongoose.model("Category", categorySchema);
