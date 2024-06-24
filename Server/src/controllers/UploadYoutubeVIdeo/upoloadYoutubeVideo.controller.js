const mongoose = require('mongoose');
const multer = require('multer');
const { GoogleAuth } = require('google-auth-library');

// Multer setup for file upload
const storage =multer.memoryStorage()
const upload = multer({storage})

const oauth2Client = new google.auth.OAuth2(
    '62112805825-98a7k7fvkfkoat3ddot4s9afm8fcdb0c.apps.googleusercontent.com',
    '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',
    'http://localhost:5173/dashboard/manage-project'
  );

exports.GoogleOauth=(req, res)=>{
    const authUrl = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: ['https://www.googleapis.com/auth/youtube.upload'],
      });
      res.send({ url: authUrl });
}

// Endpoint to handle OAuth2 callback and store the token
exports.Oauth2Callback('/oauth2callback', async (req, res) => {
  const { code } = req.query;
  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);
  res.send('Authentication successful! You can close this window.');
});
