const express = require("express");
const url =process.env.API_URL

const {
  getClient,
  postClient,
  putClient,
} = require("../controllers/client.controller");
const router = express.Router();

router.get(`${url}/clients`, getClient);
router.post(`${url}/clients`, postClient);
router.put(`${url}/clients`, putClient);

module.exports = router;
