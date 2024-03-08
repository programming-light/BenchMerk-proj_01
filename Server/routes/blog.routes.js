const express = require("express");
const {
  getBlog,
  postBlog,
  putBlog,
} = require("../controllers/blog.controllers");
const router = express.Router();

router.get("/blogs", getBlog);
router.post("/blogs", postBlog);
router.put("/blogs", putBlog);

module.exports = router;
