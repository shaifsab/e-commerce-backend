var jwt = require('jsonwebtoken');

// Authentication middleware to verify JWT token
const authMiddleware = (req, res, next) => {
  try {
    const token = req.header("authorization");

    // Check if token is provided
    if (token) {
      jwt.verify(token, process.env.JWT_SEC, (err, decoded) => {
        if (err) {
          return res.status(400).send({ error: "Bad request!" });
        }

        if (decoded.data) {
          req.user = decoded.data;  // Attach user data to request
          next();  // Proceed to next middleware
        }
      });
    } else {
      res.status(400).send({ error: "Bad request!" });
    }
  } catch (error) {
    res.status(500).send({ error: "Server error" });
  }
};

module.exports = authMiddleware;
