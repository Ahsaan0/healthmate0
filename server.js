// -------------------- IMPORTS --------------------
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// 1️⃣ Environment variables load karna
dotenv.config();

const app = express();

// 2️⃣ Middleware: JSON data ko read karne ke liye
app.use(express.json());

// -------------------- DATABASE CONNECTION --------------------
const connectDB = async () => {
  try {
    // ✅ .env se Mongo URI lena (Make sure key name is MONGO_URI)
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB Connected Successfully!');
  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1); // Error hone par server band kar do
  }
};

// Database connect karna
connectDB();

// -------------------- ROUTES --------------------
app.use('/api/auth', require('./routes/auth'));     // Login/Register routes
app.use('/api/vitals', require('./routes/vitals')); // Manual Vitals routes
app.use('/api/files', require('./routes/files'));   // File Upload + AI Analysis routes

// -------------------- BASIC TEST ROUTE --------------------
app.get('/', (req, res) => {
  res.send('✅ HealthMate Backend API is Running!');
});

// -------------------- SERVER START --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
