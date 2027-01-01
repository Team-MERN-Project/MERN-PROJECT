
function success(data, message = "Success") {
    return {
        status: "success",
        message,
        data
    }
}

function error(message) {
    return {
        status: "error",
        message
    }
}

class AppError extends Error {
    constructor(message, statusCode = 400) {
        super(message)
        this.statusCode = statusCode
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isPositiveInteger(value) {
    return /^\d+$/.test(String(value)) && Number(value) > 0
}

module.exports = {
    success,
    error,
    AppError,
    isValidEmail,
    isPositiveInteger
}
