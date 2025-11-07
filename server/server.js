const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/test', (req, res) => {
  res.json({ message: 'API working fine!' });
});

app.use('/api/auth', authRoutes);

// MongoDB Connection
const connectDB = require('./config/db');

// Server
const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT} and MongoDB connected.`);
  });
}).catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

