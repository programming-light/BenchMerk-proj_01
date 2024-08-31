const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const configs = require('./src/config/configs');
const jsonFile = require('./src/db/users.json');
const dbConnection = require('./src/db/dbConnection');
const routes = require('./src/routes/routes');
const limiter = require('./src/middlewares/rateLimit');
const handleValidationErrors = require('./src/middlewares/validation/handleValidationErrors');
const app = express();
const port = process.env.PORT || configs.env || 3000;

// CORS Configuration
const corsOptions = {
  origin: ['https://bconsbd.com', 'http://localhost:5173', configs.client_url],
  credentials: true,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  allowedHeaders: 'Origin,X-Requested-With,Content-Type,Accept,Authorization',
};

app.use(cors(corsOptions));

// Apply middleware before routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limit
app.use(limiter.useLimiter);

// DB Connection
dbConnection();

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'benchMark Server is running' });
});
app.get('/users', (req, res) => {
  res.status(200).json(jsonFile);
});
app.use('/api/v1/', routes);

// Validation error handling
app.use(handleValidationErrors);

// Error handling middleware
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  } else {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(port, () => {
  console.log('BenchMark Server is listening on port:', port);
});
