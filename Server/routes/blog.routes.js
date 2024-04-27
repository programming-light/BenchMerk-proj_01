
const express = require("express");
const {
  getBlog,
  postBlog,
  putBlog,
} = require("../controllers/blog.controllers");
const router = express.Router();

router.get(`/`, getBlog);
router.post(`/`, postBlog);
router.put(`/`, putBlog);
module.exports = router;
