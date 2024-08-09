const config = require("../config/configs");
const jwt = require("jsonwebtoken");
const checkLogin = async (req, res, next) => {
    const { authorization } = req.headers
    const headers = req.headers

    try {
        if (authorization) {
            const token = authorization.split(" ")[1];

            const decoded = await jwt.verify(token, config.jwt.secret);
            req.email = decoded?.email
            req.role = decoded?.role
            console.log("decoded: ",decoded)
            next()
        } else {
            // next("Authentication Failure 🤔")
            res.status(401).send({ success: false, error: "Authentication Failure 🤔"})
        }
    } catch (error){

        if (error.name === 'TokenExpiredError') {
            res.status(401).send({ success: false, error: "Token expired, please log in again." });
        } else if (error.name === 'JsonWebTokenError') {
            res.status(401).send({ success: false, error: "Invalid token, please log in again."});
        } else {
            res.status(401).send({ success: false, error: "Authentication Failure 🤔"});
        }

        next("Authentication Failure 🤔")
    }
}
module.exports = checkLogin