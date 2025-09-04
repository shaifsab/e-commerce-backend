// Role check middleware to authorize users based on their role
const RoleCheck = (role) => {
  return (req, res, next) => {
    // Check if the user role is included in the allowed roles
    if (role.includes(req.user.role)) {
      next();  // Proceed to next middleware
    } else {
      res.status(400).send({ error: "Invalid user role!" });
    }
  };
};

module.exports = RoleCheck;
