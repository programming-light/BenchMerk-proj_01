const express = require("express");

const {
  getProjects,
  postProjects,
  putProjects,
  getSingleProject,
} = require("../../controllers/project.controller");
const router = express.Router();

router.get(`/`, getProjects);
router.post(`/add-project`, postProjects);
router.put(`/update-project`, putProjects);
// get single projects
router.get(`/single_project/:id`, getSingleProject);

module.exports = router;
