const express = require("express");

const {
  getProjects,
  postProjects,
  putProjects,
  getSingleProject,
  deleteProject,
} = require("../../controllers/project.controller");
const checkLogin = require("../../middlewares/checkLogin");
const router = express.Router();

router.get(`/`, getProjects);
router.post(`/add-project`, checkLogin, postProjects);
router.put(`/update_project`, checkLogin,  putProjects);
// get single projects
router.get(`/single_project/:id`, checkLogin,  getSingleProject);
router.delete(`/:id`, checkLogin,  deleteProject);

module.exports = router;
