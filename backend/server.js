const express    = require('express');
const path       = require('path');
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
app.use(express.static(path.join(__dirname, 'public')));

// ── Routes ──
app.use('/api/auth',      require('./routes/auth'));
app.use('/api/needs',     require('./routes/needs'));
app.use('/api/donations', require('./routes/donations'));

// ── Frontend entry point ──
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Health check ──
app.get('/api/health', (req, res) => res.json({ message: 'NGO Buddy API is running 🚀' }));

// ── Global error handler ──
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
