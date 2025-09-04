const cartSchema = require("../models/cartSchema");

// Add product to cart
const addToCart = async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId)
    return res.status(400).send({ message: "Product data required!" });

  try {
    // Find or create a cart for the user
    let cart = await cartSchema.findOne({ user: req.user.id });

    if (!cart) {
      cart = new cartSchema({
        user: req.user.id,
        items: [],
      });
    }

    // Check if the product already exists in the cart
    const index = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (index > -1) {
      // Product already in cart, update quantity
      cart.items[index].quantity += quantity;
    } else {
      // New product, add it to the cart
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();
    res.status(200).send({ message: "Product added to cart", cart });
  } catch (error) {
    res.status(500).send({ message: "Internal server error" });
  }
};

// Update cart item quantity
const updateCartItem = async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || quantity === undefined || quantity < 0) {
    return res.status(400).json({ message: "Invalid product ID or quantity." });
  }

  try {
    let cart = await cartSchema.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found." });
    }

    const index = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (index === -1) {
      return res.status(404).json({ message: "Product not found in cart." });
    }

    // Update quantity of the product in the cart
    cart.items[index].quantity = quantity;

    await cart.save();
    res.status(200).json({ message: "Cart updated successfully.", cart });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// Remove item from cart
const deleteCartItem = async (req, res) => {
  const productId = req.params.productId;

  try {
    let cart = await cartSchema.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found." });
    }

    const initialLength = cart.items.length;
    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    if (cart.items.length === initialLength) {
      return res.status(404).json({ message: "Product not found in cart." });
    }

    await cart.save();
    res.status(200).json({ message: "Item removed from cart.", cart });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get user's cart
const getCart = async (req, res) => {
  try {
    const cart = await cartSchema
      .findOne({ user: req.user.id })
      .populate("items.product");

    res.status(200).json({ message: "Cart fetched successfully.", cart });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { addToCart, updateCartItem, deleteCartItem, getCart };
