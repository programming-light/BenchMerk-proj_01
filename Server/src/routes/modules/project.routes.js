const express = require("express");

const {
  getProjects,
  postProjects,
  putProjects,
  getSingleProject,
} = require("../../controllers/project.controller");
const checkLogin = require("../../middlewares/checkLogin");
const router = express.Router();

router.get(`/`, getProjects);
router.post(`/add-project`, checkLogin, postProjects);
router.put(`/update-project`, checkLogin,  putProjects);
// get single projects
router.get(`/single_project/:id`, checkLogin,  getSingleProject);

module.exports = router;
