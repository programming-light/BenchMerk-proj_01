import { rateLimit } from 'express-rate-limit'
const limiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 5,
    message: "Too many request !!!  Try Later."
})

module.exports = limiter