const checkLogin = (req, res, next) => {
    const { Authorization } = req.headers
try{
    if (Authorization) {
        const token = Authorization.split(" ")[1];

        decoded = jwt.verify(token, process.env.PRIVATE_CRYPTO_CODE);
        req.email = decoded?.email
        next()
    } else {
        next("Authentication Failure 🤔")
    }}catch{
        next("Authentication Failure 🤔")
    }
}
module.exports = checkLogin