const express = require("express");
const { getUsers, postUsers, putUsers } = require("../controllers/user.controllers");
const router = express.Router();

router.get("/user", getUsers);
router.post("/user", postUsers);
router.put("/user", putUsers);

module.exports = router;
