const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config();

// external imports
const configs = require('./src/config/configs');
const jsonFile = require("./src/db/users.json");
const dbConnection = require('./src/db/dbConnection')
const routes = require("./src/routes/routes");
const limiter = require('./src/middlewares/rateLimit');
const config = require("./src/config/configs");
const handleValidationErrors = require("./src/middlewares/validation/handleValidationErrors");
const app = express();
const port = process.env.PORT || configs.env;



// CORS Configuration
const corsOptions = {
  origin: [config.client_url, 'http://localhost:5173', 'https://bconsbd.com'],
  credentials: true,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  allowedHeaders: 'Origin,X-Requested-With,Content-Type,Accept,Authorization'
};

app.use(cors(corsOptions));

// Preflight request handling
app.options('*', cors(corsOptions));

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

// rate limit
app.use(limiter.useLimiter)



// db Connection
dbConnection()


// routes
app.get("/", (req, res) => {
  res.json({ message: "benchMark Server is running" });
});
app.get("/users", (req, res) => {
  res.status(200).json(jsonFile)
})


app.use('/api/v1/', routes)





// validation error 
app.use(handleValidationErrors);
// Error handling middleware

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err)
  } else {
    console.error(err);
    res.status(500).json({ error: err });
  }
});

// Start server
app.listen(port, () => {
  console.log("BenchMark Server is listening on port:", port);
});
