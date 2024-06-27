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
  config.server_url+'/project/youtube/oauth2callback'
);

// Function to update .env file
const updateEnvFile = (data) => {
  const envFile = '.env';
  let envData = fs.readFileSync(envFile, 'utf8').split('\n');

  // Find and replace the key-value pairs
  envData = envData.map(line => {
    if (line.startsWith('access_token')) return `access_token=${data.access_token || ''}`;
    if (line.startsWith('expiry_date_of_access_token')) return `expiry_date_of_access_token=${data.expiry_date_of_access_token || ''}`;
    if (line.startsWith('refresh_token')) return `refresh_token=${data.refresh_token || ''}`;
    return line;
  });

  fs.writeFileSync(envFile, envData.join('\n'), 'utf8');
}

// Endpoint to generate the Google OAuth URL
exports.GoogleOauth = (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: [
      'https://www.googleapis.com/auth/youtube.upload', // Scope for uploading videos
      'https://www.googleapis.com/auth/youtube.force-ssl', // Scope for managing playlists
      'https://www.googleapis.com/auth/youtube' // help to 
    ],
    // prompt: 'consent',  // This ensures that the user is prompted for consent every time
  });
res.redirect(authUrl)
};

// Endpoint to handle OAuth2 callback and store the token
exports.Oauth2Callback = async (req, res) => {
  const code = req.query.code;
  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    // Store tokens in .env file
    // updateEnvFile({
    //   access_token: tokens.access_token,
    //   expiry_date_of_access_token: tokens.expiry_date,
    //   refresh_token: tokens.refresh_token,
    // });

    res.redirect(config.client_url + `/dashboard/manage-projects?expiry_date_of_access_token=${tokens.expiry_date}&access_token=${tokens.access_token}`);
  } catch (error) {
    console.error('Error during OAuth callback:', error);
    res.status(500).send('Authentication failed');
  }
}

// Endpoint to upload video
exports.uploadVideoToYoutube = async (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  const video = req.file;
  const videoStream = new stream.PassThrough();
  videoStream.end(video.buffer);

  // Refresh the access token if it's expired
  if (new Date().getTime() >= Number(config.youtube.expiry_date_of_access_token)) {
    try {
      const { credentials } = await oauth2Client.refreshAccessToken();
      oauth2Client.setCredentials(credentials);

      // Update the .env file with the new access token and expiry date
      updateEnvFile({
        access_token: credentials.access_token,
        expiry_date_of_access_token: credentials.expiry_date,
      });
    } catch (error) {
      console.error('Error refreshing access token:', error);
      return  res.redirect(config.server_url+'/project/youtube/auth-url')

      // return res.status(500).send('Error refreshing access token');
    }
  }

  const youtube = google.youtube({
    version: 'v3',
    auth: oauth2Client,
  });

  try {
    // Upload the video
    const response = await youtube.videos.insert({
      part: 'snippet,status',
      requestBody: {
        snippet: {
          title: 'Benchmark Project',
          description: 'This is a description of Benchmark Project.',
          tags: ['bmcl', 'project'], // Add relevant tags
          categoryId: '28', // Set the appropriate category ID
          defaultLanguage: 'en', // Set default language
          defaultAudioLanguage: 'bn', // Set default audio language
        },
        status: {
          privacyStatus: 'public', // Set privacy status to unlisted
          selfDeclaredMadeForKids: false, // Declare if video is made for kids
        },
      },
      media: {
        body: videoStream,
      },
    });

    const videoId = response.data.id;
    console.log('Video uploaded:', videoId);

    // Retrieve the playlist ID for 'BMCL TEST'
    const playlistResponse = await youtube.playlists.list({
      part: 'snippet',
      mine: true,
      maxResults: 5,
    });

    const bmclTestPlaylist = playlistResponse.data.items.find(
      playlist => playlist.snippet.title === 'BMCL TEST'
    );

    if (!bmclTestPlaylist) {
      console.error('Playlist "BMCL TEST" not found.');
      return res.status(404).send('Playlist "BMCL TEST" not found.');
    }

    const playlistId = bmclTestPlaylist.id;
    console.log('Playlist ID:', playlistId);

    // Add the video to the playlist
    const addVideoToPlaylistResponse = await youtube.playlistItems.insert({
      part: 'snippet',
      requestBody: {
        snippet: {
          playlistId: playlistId,
          resourceId: {
            kind: 'youtube#video',
            videoId: videoId,
          },
        },
      },
    });

    console.log('Video added to playlist:', addVideoToPlaylistResponse.data.id);

    const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
    res.send({ videoUrl });

  } catch (error) {
    
    
    console.error('Error uploading video:', error);
    // res.redirect(config.server_url+'/api/v1/project/youtube/auth-url')
    res.status(500).send('Error uploading video');
    
  }
};


// Middleware to handle file upload
exports.upload = multer({ storage: multer.memoryStorage() }).single('video');
