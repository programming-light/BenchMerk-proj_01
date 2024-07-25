const mongoose = require('mongoose')
const config = require('../config/configs')


const dbConnection = async () => {
  try {
    if (!config.db_url) {
      console.log('❌ No MONGO_URI found in .env file')
      // process.exit(1)
    }
    mongoose.connect(config.db_url)
    console.log(`Database connected 🛢️`)
  } catch (err) {
    console.log(`❌ Error connecting to database: ${err}`)
  }
}

module.exports = dbConnection
