const express = require("express");
const {
  getProjects,
  postProjects,
  putProjects,
} = require("../controllers/project.controller");
const router = express.Router();

router.get("/project", getProjects);
router.post("/project", postProjects);
router.put("/project", putProjects);

module.exports = router;
