const express = require("express");
const router = express.Router();

// All Routes
const clientsRoute = require("./modules/clients.routes");
const blogRoute = require("./modules/blog.routes");
const projRoute = require("./modules/project.routes");
const userRoute = require("./modules/user.routes");
const youtubeRoute = require("./modules/youtube/youtube.routes");
const serviceRoute = require("./modules/service.routes");
const attendanceRouter = require("./modules/attendance.router");

const { getDashboardData } = require("../controllers/dashboard.controller");
const { DashboardUseLimiter } = require("../middlewares/rateLimit");
const checkLogin = require("../middlewares/checkLogin");


// routes endpoints
router.get(`/dashboard`, DashboardUseLimiter, checkLogin, getDashboardData);
router.use(`/projects`, projRoute);
router.use(`/users`, userRoute);
router.use(`/clients`, clientsRoute);
router.use('/project/youtube', youtubeRoute)
router.use('/service', serviceRoute)
router.use(`/attendance`, attendanceRouter);

module.exports = router;
