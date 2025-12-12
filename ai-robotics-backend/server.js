const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth'); // Your existing auth routes
const contactRoutes = require('./routes/contactRoutes'); // <--- NEW: Import contact routes

dotenv.config();
connectDB();

const app = express();

console.log('Attempting to load CORS middleware...');
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));
console.log('CORS middleware loaded.');

app.use(express.json());

// --- Routes ---
app.use('/api/auth', authRoutes); // Your existing auth routes
app.use('/api/contact', contactRoutes); // <--- NEW: Mount contact routes

app.get('/', (req, res) => {
  res.send('API is running...');
});
// --- END Routes ---

const PORT = process.env.PORT || 5001; // Ensure this is 5001
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
