const express = require("express");
const url =process.env.API_URL
console.log(`${url}/users`)
const { getUsers, postUsers, putUsers } = require("../controllers/user.controllers");
const router = express.Router();

router.get(`${url}/users`, getUsers);
router.post(`${url}/user`, postUsers);
router.put(`${url}/user`, putUsers);

module.exports = router;
