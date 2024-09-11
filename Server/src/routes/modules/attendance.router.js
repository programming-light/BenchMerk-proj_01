const express = require("express");
const router = express.Router();
const { createAttendee, getAttendees, updateAttendance, getAllUsersMonthlyAttendees, getSingleUserMonthlyAttendance, deleteAttendee, deleteSingleDateAttendanceSheet, deleteSingleDateWeekend, setSingleDateWeekend, delete2YearsOldAttendance, getIsWeekend, requestForAttendance, updateAttendanceReq } = require("../../controllers/attendance.controller.js");
const checkLogin = require("../../middlewares/checkLogin.js");

// router.get(`/`, getBlog);
router.get(`/`, checkLogin, getAttendees);
router.get(`/all-users/month`, checkLogin, getAllUsersMonthlyAttendees);
router.get(`/single-user/month`, getSingleUserMonthlyAttendance);
router.get('/is-weekend', getIsWeekend)
router.get(`/`, checkLogin, getAttendees);
// post routes
router.post('/requests-attendance', checkLogin, requestForAttendance)
router.post(`/`, checkLogin, createAttendee);
router.post('/set-weekend', checkLogin, setSingleDateWeekend)
// update
router.put(`/`, checkLogin, updateAttendance);
router.patch('/requests-attendance/:requestId', checkLogin, updateAttendanceReq)
// delete routes
router.delete(`/delete`, checkLogin, deleteAttendee);
router.delete('/attendance/delete', deleteSingleDateAttendanceSheet)//to delete a sheet
router.delete('/delete-weekend', deleteSingleDateWeekend)//to delete a weekend
router.delete('/attendance/delete-old', delete2YearsOldAttendance)//to delete 2 years old attendance

module.exports = router;
