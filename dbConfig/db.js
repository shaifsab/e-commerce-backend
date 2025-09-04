const mongoose = require('mongoose');

// MongoDB connection function
const dbConfig = () => {
  return mongoose.connect(process.env.DB_CONECTION_STRING)
    .then(() => console.log('Database connected successfully!'))
    .catch((error) => console.log('Database connection error:', error));
}

module.exports = dbConfig;
