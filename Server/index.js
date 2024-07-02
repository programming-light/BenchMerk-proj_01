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
const app = express();
const port = process.env.PORT || configs.env;



// db Connection
dbConnection()



// request parser
app.use(cors({
  origin: config.client_url,
  credentials: true,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

// rate limit
app.use(limiter.useLimiter)



// routes
app.get("/", (req, res) => {
  res.json({ message: "benchMark Server is running" });
});
app.get("/users", (req, res) => {
  res.status(200).json(jsonFile)
})


app.use('/api/v1/', routes)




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
