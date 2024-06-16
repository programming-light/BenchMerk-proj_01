require('dotenv').config();
const config = {
    port: process.env.PORT,
    db_url: process.env.MONGO_URI,
    env: process.env.NODE_ENV,
    jwt: {
      secret: process.env.JWT_SECRET,
    //   refresh_secret: process.env.JWT_REFRESH_SECRET,
      expires_in: process.env.JWT_EXPIRES_IN,
    //   refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN,
    },
   
    // email: {
    //   sender: process.env.EMAIL_SENDER,
    //   reply_to: process.env.EMAIL_REPLY_TO,
    //   company_name: process.env.COMPANY_NAME,
    //   sendin_blue_api_key: process.env.SENDIN_BLUE_API_KEY,
    // },
  }
  

  module.exports = config