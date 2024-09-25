const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require("helmet");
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
  origin: ['https://bconsbd.com', 'https://www.bconsbd.com', 'http://localhost:5173', configs.client_url],
  credentials: true,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  allowedHeaders: 'Origin,X-Requested-With,Content-Type,Accept,Authorization',
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
// Apply middleware before routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use((req, res, next) => {
  req.setTimeout(0); // Disable timeout
  next();
});
app.use('/api/v1/', routes);
// Rate limit
app.use(limiter.useLimiter);

// X - Content - Type - Options: Prevent MIME type sniffing.
app.use(helmet.noSniff());
// X - Frame - Options: Protect against clickjacking.
app.use(helmet.frameguard({ action: 'deny' }));
// Strict - Transport - Security: Enforce HTTPS.
app.use(
  helmet.hsts({
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  })
);

app.use(
  helmet.frameguard({
    action: 'deny' // or 'sameorigin' to allow framing only from the same origin
  })
);

// CSP using helmet
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:"],
    },
  })
);


// DB Connection
dbConnection();

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'benchMark Server is running' });
});


app.get('/users', (req, res) => {
  res.status(200).json(jsonFile);
});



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
