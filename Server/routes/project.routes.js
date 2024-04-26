const express = require("express");
const url =process.env.API_URL

const {
  getProjects,
  postProjects,
  putProjects,
} = require("../controllers/project.controller");
const router = express.Router();

router.get(`${url}/project`, getProjects);
router.post(`${url}/project`, postProjects);
router.put(`${url}/project`, putProjects);

module.exports = router;
