require('dotenv').config();
const config = {
  port: process.env.PORT,
  db_url: process.env.MONGO_URI,
  client_url: process.env.client_site,
  server_url:process.env.server_url,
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


  // youtube
  youtube: {
    access_token: process.env.access_token,
    client_id: process.env.client_id,
    client_secret: process.env.client_secret,
    refresh_token: process.env.refresh_token,
    expiry_date_of_access_token:process.env.expiry_date_of_access_token
  }
}


module.exports = config