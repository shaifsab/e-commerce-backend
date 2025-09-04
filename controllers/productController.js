const productSchema = require("../models/productSchema");
const cloudinary = require("../helpers/cloudinary");
const fs = require("fs");
const generateSlug = require("../helpers/slugGerarator");
const SearchRegx = require("../helpers/SearchRegx");
const categorySchema = require("../models/categorySchema");

// Create a new product
const createProduct = async (req, res) => {
  const { title, description, price, stock, category, varients } = req.body;

  if (!title) return res.status(400).send({ message: "Product title is required!" });
  if (!description) return res.status(400).send({ message: "Product description is required!" });
  if (!price) return res.status(400).send({ message: "Price is required!" });
  if (!stock) return res.status(400).send({ message: "Stock is required!" });
  if (!category) return res.status(400).send({ message: "Category is required!" });
  if (varients.length < 1) return res.status(400).send({ message: "At least one variant is required." });
  if (!req.files.mainImg) return res.status(400).send({ message: "Main image is required!" });

  const slug = generateSlug(title);

  const existingProduct = await productSchema.findOne({ slug: slug });
  if (existingProduct)
    return res.status(400).send({ message: "Product title already used." });

  // Validate variants
  varients.map((items) => {
    if (!["color", "size"].includes(items.name)) {
      return res.status(400).send({ message: "Invalid variant name, only 'color' and 'size' are allowed." });
    }

    if (items.name === "color") {
      items.options.forEach((colorOption) => {
        if (!colorOption.hasOwnProperty("color"))
          return res.status(400).send({ message: "In 'color' variant, 'color name' is required." });
      });
    }

    if (items.name === "size") {
      items.options.forEach((sizeOption) => {
        if (!sizeOption.hasOwnProperty("size"))
          return res.status(400).send({ message: "In 'size' variant, 'size' is required." });
      });
    }
  });

  // Upload images
  let mainImg;
  for (const item of req.files.mainImg) {
    const result = await cloudinary.uploader.upload(item.path, { folder: "products" });
    fs.unlinkSync(item.path); // Remove the file from the local server
    mainImg = result.url;
  }

  let productImages = [];
  if (req.files.images.length > 0) {
    for (const item of req.files.images) {
      const result = await cloudinary.uploader.upload(item.path, { folder: "products" });
      fs.unlinkSync(item.path); // Remove the file
      productImages.push(result.url);
    }
  }

  const product = new productSchema({
    title,
    description,
    slug,
    price,
    stock,
    category,
    varients,
    mainImg,
    images: productImages,
  });

  await product.save();
  res.status(201).send({ message: "Product created successfully.", product });
};

module.exports = { createProduct };
