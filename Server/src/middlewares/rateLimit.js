const { rateLimit } = require('express-rate-limit')
exports.useLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 20,

    message: "Too many request !!!  Try Later."

})
