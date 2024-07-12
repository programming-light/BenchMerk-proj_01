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
router.post('/upload', checkLogin, upload.single('video'), uploadVideoToYoutube)

module.exports = router