
const { error } = require("../Utils/util")

function errorMiddleware(err, req, res, next) {

    console.error("Error:", err.message)

    let statusCode = err.statusCode || 500
    let message = err.message || "Internal server error"

    if (err.name === "JsonWebTokenError" ||
        err.name === "TokenExpiredError") {
        statusCode = 401
        message = "Invalid or expired authentication token"
    }

    if (err.code === "ER_DUP_ENTRY") {
        statusCode = 409
        message = "Record already exists"
    }

    if (err.code === "ER_NO_REFERENCED_ROW_2" ||
        err.code === "ER_ROW_IS_REFERENCED_2") {
        statusCode = 409
        message = "Operation conflicts with existing related records"
    }

    if (statusCode >= 500) {
        message = "Internal server error"
    }

    res.status(statusCode).json(error(message))
}

module.exports = errorMiddleware
