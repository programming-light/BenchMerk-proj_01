const express = require("express");
const router = express.Router();

// All Routes
const clientsRoute = require("./modules/clients.routes");
const blogRoute = require("./modules/blog.routes");
const projRoute = require("./modules/project.routes");
const userRoute = require("./modules/user.routes");


// routes endpoints
router.use(`/projects`, projRoute);
router.use(`/blogs`, blogRoute);
router.use(`/users`, userRoute);
router.use(`/clients`, clientsRoute);

module.exports = router;
