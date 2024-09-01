const mongoose = require('mongoose')
const config = require('../config/configs')
const green = '\x1b[32m';
const cyan = '\x1b[36m';
const reset = '\x1b[0m';

const dbConnection = async () => {
  try {
    if (!config.db_url) {
      console.error('❌ No MONGO_URI found in .env file')
      // process.exit(1)
    }
    mongoose.connect(config.db_url)
    console.log(`${cyan} \x1b[5m Database connected 🛢️${reset}`)
  } catch (err) {
    console.error(`❌ Error connecting to database: ${err}`)
  }
}

module.exports = dbConnection
