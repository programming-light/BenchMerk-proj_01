const { getServices, postService, updateService, deleteService, getSingleService, getServicesTitleAndID } = require("../../controllers/service.controller");
const checkLogin = require("../../middlewares/checkLogin");

const router = require("express").Router();

router.get(`/`, getServices);
router.get(`/title&id`, getServicesTitleAndID);
router.get('/services/:id', checkLogin, getSingleService)
router.post(`/`, checkLogin, postService);
router.put(`/`, checkLogin, updateService);
router.delete(`/:id`, checkLogin, deleteService);
module.exports = router;
