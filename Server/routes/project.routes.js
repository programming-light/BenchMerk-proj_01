const express = require("express");
const url =process.env.API_URL

const {
  getProjects,
  postProjects,
  putProjects,
  getSingleProject,
} = require("../controllers/project.controller");
const router = express.Router();

router.get(`/`, getProjects);
router.post(`/`, postProjects);
router.put(`/`, putProjects);
// get single projects
router.get(`/single_project/:id`, getSingleProject);

module.exports = router;
