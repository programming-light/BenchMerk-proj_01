
const express = require("express");
const url =process.env.API_URL
console.log(url)
const {
  getBlog,
  postBlog,
  putBlog,
} = require("../controllers/blog.controllers");
const router = express.Router();

router.get(`${url}/blogs`, getBlog);
router.post(`${url}/blogs`, postBlog);
router.put(`${url}/blogs`, putBlog);
module.exports = router;
