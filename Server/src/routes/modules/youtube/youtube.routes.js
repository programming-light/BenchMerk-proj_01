const express = require('express');
const multer = require('multer');
// internal Import
const { GoogleOauth, Oauth2Callback, uploadVideoToYoutube } = require('../../../controllers/UploadYoutubeVIdeo/upoloadYoutubeVideo.controller');
const checkLogin = require('../../../middlewares/checkLogin');
const router = express.Router()



// Multer setup for file upload
const storage = multer.memoryStorage()
const upload = multer({ storage })
// const upload = multer({ dest: 'uploads/' })



router.post('/auth-url', GoogleOauth)
router.get('/oauth2callback', Oauth2Callback)

router.options('/upload', (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', 'https://bconsbd.com');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    res.sendStatus(200);
});

router.post('/upload', checkLogin, upload.single('video'), uploadVideoToYoutube)

module.exports = router