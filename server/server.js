require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const connectDB = require('./config/db');
const contactRoutes = require('./routes/contact');
const { verifyEmailJS } = require('./utils/emailjs');

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// --- Database ---
connectDB();

// --- Security & parsing middleware ---
app.use(helmet({ contentSecurityPolicy: false })); // relaxed for the SPA; tighten for production
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic rate limiting on the form endpoints to reduce spam/abuse
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  message: { success: false, message: 'Too many requests. Please try again later.' }
});

// --- API routes ---
app.use('/api/contact', formLimiter, contactRoutes);

// --- Health check ---
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

// --- Serve the built React app in production ---
// After running `npm run build` inside /client, the compiled assets land in
// /client/dist. In development, run the Vite dev server separately (npm run dev
// inside /client) and it will proxy /api requests here — see client/vite.config.js.
if (process.env.NODE_ENV === 'production') {
  const clientDist = path.join(__dirname, '..', 'client', 'dist');
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// --- Centralized error handler ---
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'An unexpected error occurred.' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  verifyEmailJS();
});
