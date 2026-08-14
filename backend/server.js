const express    = require('express');
const dotenv     = require('dotenv');
const cors       = require('cors');
const connectDB  = require('./config/db');
const errorHandler = require('./middleware/error');

// Load env vars
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ── Middleware ──
app.use(cors());
app.use(express.json());

// ── Routes ──
app.use('/api/auth',      require('./routes/auth'));
app.use('/api/needs',     require('./routes/needs'));
app.use('/api/donations', require('./routes/donations'));

// ── Health check ──
app.get('/', (req, res) => res.json({ message: 'NGO Buddy API is running 🚀' }));

// ── Global error handler ──
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
