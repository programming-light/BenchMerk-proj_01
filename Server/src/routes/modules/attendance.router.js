const express = require("express");
const router = express.Router();
const { createAttendee, getAttendees, updateAttendance, getAllUsersMonthlyAttendees, getSingleUserMonthlyAttendance, deleteAttendee } = require("../../controllers/attendance.controller.js");
const checkLogin = require("../../middlewares/checkLogin.js");

// router.get(`/`, getBlog);
router.get(`/`, checkLogin, getAttendees);
router.get(`/all-users/month`, getAllUsersMonthlyAttendees);
router.get(`/single-user/month`, getSingleUserMonthlyAttendance);
router.delete(`/delete`, deleteAttendee);
router.get(`/`, checkLogin, getAttendees);
router.post(`/`, checkLogin, createAttendee);
router.put(`/`, checkLogin, updateAttendance);

module.exports = router;
