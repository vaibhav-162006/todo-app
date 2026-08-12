
const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
    const token = req.headers.token;

    try {
        const decoded = jwt.verify(token,  process.env.JWT_SECRET);

        if (decoded.userId) {
            req.userId = decoded.userId;
            next();
        } else {
            res.status(403).json({
                message: "Token Invalid or not Found"
            });
        }
    } catch (error) {
        res.status(403).json({
            message: "Token Invalid or not Found"
        });
    }
}

module.exports = {
    authMiddleware
};