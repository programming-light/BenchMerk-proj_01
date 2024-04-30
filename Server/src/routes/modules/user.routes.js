const express = require("express");

const { getUsers, postUsers, putUsers, loginUser } = require("../../controllers/user.controllers");
const { registerValidate, registerValidationHandler } = require("../../middlewares/Users/registationValidation");
const router = express.Router();

router.get(`/`, getUsers);
router.post(`/user`,registerValidate, registerValidationHandler , postUsers);
router.post(`/login`, loginUser);
router.put(`/user`, putUsers);

module.exports = router;
