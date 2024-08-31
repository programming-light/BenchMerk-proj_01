const mongoose = require('mongoose');
const multer = require('multer');
const stream = require('stream');
const fs = require('fs');
const { google } = require('googleapis');
const config = require('../../config/configs');




// Initialize OAuth2 Client
const oauth2Client = new google.auth.OAuth2(
  config.youtube.client_id,
  config.youtube.client_secret,
  config.server_url + '/project/youtube/oauth2callback'
);



// Endpoint to generate the Google OAuth URL
exports.GoogleOauth = (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: [
      'https://www.googleapis.com/auth/youtube.upload',
      'https://www.googleapis.com/auth/youtube.force-ssl',
      'https://www.googleapis.com/auth/youtube'
    ],
    // prompt: 'consent'
  });
  res.send(authUrl)
};

// Endpoint to handle OAuth2 callback and store the token
exports.Oauth2Callback = async (req, res) => {
  const code = req.query.code;
  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);


    res.redirect(config.client_url + `/dashboard/manage-projects/tabAddProject?expiry_date_of_access_token=${tokens.expiry_date}&access_token=${tokens.access_token}`);
  } catch (error) {
    console.error('Error during OAuth callback:', error);
    res.status(500).send('Authentication failed');
  }
}

// Endpoint to upload video
// Controller
exports.uploadVideoToYoutube = async (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  const name = req.body?.name || '';
  const tags = req.body?.tags ? JSON.parse(req.body?.tags) : [];
  const visibility = req.body?.visibility || 'Public';
  const accessToken = req.body?.token;
  const video = req.file;
  const videoStream = new stream.PassThrough();
  videoStream.end(video.buffer);

  const youtube = google.youtube({
    version: 'v3',
    auth: oauth2Client,
  });

  console.log("🚀 ~ exports.uploadVideoToYoutube= ~ accessToken:", accessToken)
  console.log("🚀 ~ exports.uploadVideoToYoutube= ~ accessToken:", video)
  if (accessToken) {
    // Use provided access token
    oauth2Client.setCredentials({ access_token: accessToken });
  } else {
    // Check if the access token is expired and refresh if necessary
    if (oauth2Client.isTokenExpiring()) {
      try {
        const { credentials } = await oauth2Client.refreshAccessToken();
        oauth2Client.setCredentials(credentials);
      } catch (error) {
        console.error('Error refreshing access token:', error);
        return res.redirect(config.server_url + '/project/youtube/auth-url');
      }
    }
  }



  try {
    const response = await youtube.videos.insert({
      part: 'snippet,status',
      requestBody: {
        snippet: {
          title: name,
          tags: tags,
          categoryId: '28',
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

    // const playlistResponse = await youtube.playlists.list({
    //   part: 'snippet',
    //   mine: true,
    //   maxResults: 5,
    // });

    // const bmclTestPlaylist = playlistResponse.data.items.find(
    //   playlist => playlist.snippet.title === 'BMCL TEST'
    // );

    // if (!bmclTestPlaylist) {
    //   console.error('Playlist "BMCL TEST" not found.');
    //   return res.status(404).send('Playlist "BMCL TEST" not found.');
    // }

    // const playlistId = bmclTestPlaylist.id;

    // await youtube.playlistItems.insert({
    //   part: 'snippet',
    //   requestBody: {
    //     snippet: {
    //       playlistId: playlistId,
    //       resourceId: {
    //         kind: 'youtube#video',
    //         videoId: videoId,
    //       },
    //     },
    //   },
    // });
    res.send({ videoId });
  } catch (error) {
    console.error('Error uploading video:', error);
    // res.status(500).send('Error uploading video');
    res.send({ refAuth: config.server_url + '/project/youtube/auth-url', message: 'Error uploading video' });
  }
};

// Middleware to handle file upload
exports.upload = multer({ storage: multer.memoryStorage() }).single('video');
