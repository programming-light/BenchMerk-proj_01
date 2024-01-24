const express = require("express");
const {
  getClient,
  postClient,
  putClient,
} = require("../controllers/client.controller");
const router = express.Router();

router.get("/clients", getClient);
router.post("/clients", postClient);
router.put("/clients", putClient);

module.exports = router;
