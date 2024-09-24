const mongoose = require('mongoose');
const multer = require('multer');
const stream = require('stream');
const { google } = require('googleapis');
const config = require('../../config/configs');

// Initialize OAuth2 Client
const oauth2Client = new google.auth.OAuth2(
  process.env.YOUTUBE_CLIENT_ID,
  process.env.YOUTUBE_CLIENT_SECRET,
  process.env.SERVER_URL + '/project/youtube/oauth2callback'
);

// Generate Google OAuth URL
exports.GoogleOauth = (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: [
      'https://www.googleapis.com/auth/youtube.upload',
      'https://www.googleapis.com/auth/youtube.force-ssl',
      'https://www.googleapis.com/auth/youtube',
    ],
  });
  res.send(authUrl);
};

// Handle OAuth2 callback
exports.Oauth2Callback = async (req, res) => {
  const code = req.query.code;
  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    res.redirect(`${process.env.CLIENT_URL}/dashboard/manage-projects/tabAddProject?expiry_date_of_access_token=${tokens.expiry_date}&access_token=${tokens.access_token}`);
  } catch (error) {
    console.error('Error during OAuth callback:', error);
    res.status(500).send('Authentication failed');
  }
};

// Video Upload Controller
exports.uploadVideoToYoutube = async (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  const name = req.body.name || '';
  const tags = req.body.tags ? JSON.parse(req.body.tags) : [];
  const visibility = req.body.visibility || 'Public';
  const accessToken = req.body.token;
  const video = req.file;

  const videoStream = new stream.PassThrough();
  videoStream.end(video.buffer);

  const youtube = google.youtube({
    version: 'v3',
    auth: oauth2Client,
  });

  try {
    if (accessToken) {
      // Set the provided access token
      oauth2Client.setCredentials({ access_token: accessToken });
    } else if (oauth2Client.isTokenExpiring()) {
      // Refresh token if necessary
      const { credentials } = await oauth2Client.refreshAccessToken();
      oauth2Client.setCredentials(credentials);
    }

    // Upload video to YouTube
    const response = await youtube.videos.insert({
      part: 'snippet,status',
      requestBody: {
        snippet: {
          title: name,
          tags: tags,
          categoryId: '28', // Assuming category ID for Tech
          defaultLanguage: 'en',
          defaultAudioLanguage: 'bn',
        },
        status: {
          privacyStatus: visibility,
          selfDeclaredMadeForKids: false,
        },
      },
      media: {
        body: videoStream,
      },
    });

    const videoId = response.data.id;
    res.send({ videoId });
  } catch (error) {
    console.error('Error uploading video:', error);
    res.send({ refAuth: process.env.SERVER_URL + '/project/youtube/auth-url', message: 'Error uploading video' });
  }
};

// Middleware to handle file uploads
exports.upload = multer({ storage: multer.memoryStorage() }).single('video');
