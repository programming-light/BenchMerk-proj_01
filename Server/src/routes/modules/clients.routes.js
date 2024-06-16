const express = require("express");

const {
  getClient,
  postClient,
  putClient,
} = require("../../controllers/client.controller");
const router = express.Router();

router.get(`/`, getClient);
router.post(`/client`, postClient);
router.put(`/client/:id`, putClient);

module.exports = router;
