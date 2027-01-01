
const { AppError } = require("../Utils/util")

function authorize(...allowedRoles) {

    return (req, res, next) => {

        if (!req.user) {
            return next(new AppError("Please login first", 401))
        }

        if (!allowedRoles.includes(req.user.role)) {
            return next(new AppError("Access denied. Insufficient permissions", 403))
        }

        next()
    }
}

module.exports = authorize
