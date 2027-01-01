
const jwt = require("jsonwebtoken")
const db = require("../Utils/dbConnection")
const { AppError } = require("../Utils/util")

async function authenticate(req, res, next) {

    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new AppError("Authentication token required", 401))
    }

    const token = authHeader.split(" ")[1]

    if (!token) {
        return next(new AppError("Invalid authentication token", 401))
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const [users] = await db.execute(
        "SELECT user_id, name, email, role, status FROM users WHERE user_id = ?",
        [decoded.user_id]
    )

    if (users.length === 0) {
        return next(new AppError("User not found", 401))
    }

    const user = users[0]

    if (user.status !== "active") {
        return next(new AppError("Your account is inactive", 403))
    }

    if (user.role !== decoded.role) {
        return next(new AppError("Invalid authentication token", 401))
    }

    req.user = {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role
    }

    next()
}

module.exports = authenticate
