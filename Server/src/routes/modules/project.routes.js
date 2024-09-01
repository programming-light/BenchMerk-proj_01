const express = require("express");

const {
  getProjects,
  getClients,
  postProjects,
  putProjects,
  getSingleProject,
  deleteProject,
  getCarousels,
  getRelatedProjects,
} = require("../../controllers/project.controller");
const checkLogin = require("../../middlewares/checkLogin");
const router = express.Router();

router.get(`/`, getProjects);
router.get(`/carousels`, getCarousels);
router.get(`/related/:service`, getRelatedProjects);
router.get(`/clients`, checkLogin, getClients);
router.post(`/add-project`, checkLogin, postProjects);
router.put(`/update_project`, checkLogin, putProjects);

// get single projects
router.get(`/single_project/:id`, getSingleProject);
router.delete(`/:id`, checkLogin, deleteProject);

module.exports = router;
