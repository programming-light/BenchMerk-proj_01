
const express = require("express");
const router = express.Router();  
const {
  getBlog,
  postBlog,
  putBlog,
} = require("../../controllers/blog.controllers");

router.get(`/`, getBlog);
router.post(`/`, postBlog);
router.put(`/`, putBlog);
module.exports = router;
