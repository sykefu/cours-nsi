// Import required packages
require('dotenv').config(); // Loads environment variables from .env file
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Initialize the Express app
const app = express();
const PORT = process.env.PORT || 5000;
console.log(PORT)
// Middleware
app.use(cors()); // Allows cross-origin requests (from your future front-end)
app.use(express.json()); // Allows the server to accept JSON in the body of requests
app.use(express.static('public')) // Allows to acces the public directory from the web

// --- API ROUTES ---

const lessonsRouter = require('./routes/lessons')
app.use('/api/lessons', lessonsRouter)
const usersRouter = require('./routes/users')
app.use('/api/users', usersRouter)

// --- Database Connection ---
const uri = process.env.MONGODB;
mongoose.connect(uri);

const connection = mongoose.connection;
connection.once('open', () => {
  console.log("✅ MongoDB database connection established successfully");
});

// --- API Routes ---
// We will add these later

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port: ${PORT}`);
});