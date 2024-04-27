const express = require("express");
const url =process.env.API_URL

const { getUsers, postUsers, putUsers } = require("../controllers/user.controllers");
const router = express.Router();

router.get(`/`, getUsers);
router.post(`/user`, postUsers);
router.put(`/user`, putUsers);

module.exports = router;
