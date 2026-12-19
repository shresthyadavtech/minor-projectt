require('dotenv').config();
const express = require('express');
const cors = require('cors');
const UserRouter = require('./routers/userRouter');
const ApiRouter = require('./routers/ApiRouter');

// Initialize database connection
require('./connection');

const app = express();
const port = process.env.PORT || 5000;

// Enable CORS for frontend requests
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger for live debugging
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Primary Routes
app.use('/user', UserRouter);
app.use('/api', ApiRouter);

// Base Health Check
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'online',
    message: 'APIHub Backend Server is active and operational',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /user/add',
        login: 'POST /user/authenticate',
        profile: 'GET /user/me',
        list: 'GET /user/getall',
      },
      apis: {
        list: 'GET /api/getall',
        publish: 'POST /api/add',
        search: 'GET /api/search?q=:query',
        test: 'POST /api/test-call',
        generateKey: 'POST /api/generate-key',
      },
    },
  });
});

// Global 404 handler
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found on this server.` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'production' ? {} : err.stack,
  });
});

const server = app.listen(port, () => {
  console.log(`===============================================`);
  console.log(`🚀 APIHub Backend running on http://localhost:${port}`);
  console.log(`📡 Ready to accept requests from frontend`);
  console.log(`===============================================`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${port} is already in use by another process.`);
    console.error(`👉 Run 'Stop-Process -Name node -Force' to free up the port.`);
  } else {
    console.error('Server startup error:', err);
  }
});

module.exports = app;
