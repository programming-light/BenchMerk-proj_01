const express = require("express");

const { getUsers, postUsers, putUsers, loginUser, deleteUser, requestPasswordReset, resetPassword, getLeaderBoard } = require("../../controllers/user.controllers");
const { registerValidate, registerValidationHandler } = require("../../middlewares/Users/registationValidation");
const checkLogin = require("../../middlewares/checkLogin");
const router = express.Router();

router.get(`/`, checkLogin, getUsers);
router.get(`/leaderboard`, checkLogin, getLeaderBoard);
router.post(`/register-user`, checkLogin, postUsers);
router.post(`/login`, loginUser);
router.post(`/auth/request-reset-password`, requestPasswordReset);
router.post(`/auth/reset-password/:token`, resetPassword);
router.put(`/update`, checkLogin, putUsers);
router.delete(`/:id`, checkLogin, deleteUser);

module.exports = router;