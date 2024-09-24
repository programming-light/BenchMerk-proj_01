const { rateLimit } = require('express-rate-limit')
exports.useLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 50,

    message: "Too many request !!!  Try Later."

})
exports.DashboardUseLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 80,

    message: "Too many request !!!  Try Later."

})
