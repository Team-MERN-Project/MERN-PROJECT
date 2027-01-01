
const db = require("../Utils/dbConnection")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { success, AppError, isValidEmail } = require("../Utils/util")

async function login(req, res) {

    const { email, password } = req.body

    if (!email || !password) {
        throw new AppError("Email and password are required", 400)
    }

    if (!isValidEmail(email)) {
        throw new AppError("Enter a valid email address", 400)
    }

    const [users] = await db.execute(
        `SELECT user_id, name, email, password, phone,
                designation, role, status
         FROM users
         WHERE email = ?`,
        [email.trim().toLowerCase()]
    )

    if (users.length === 0) {
        throw new AppError("Invalid email or password", 401)
    }

    const user = users[0]

    if (user.status !== "active") {
        throw new AppError("Your account is inactive", 403)
    }

    const passwordMatch = await bcrypt.compare(password, user.password)

    if (!passwordMatch) {
        throw new AppError("Invalid email or password", 401)
    }

    const token = jwt.sign(
        {
            user_id: user.user_id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    )

    const userData = {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        designation: user.designation,
        role: user.role
    }

    res.status(200).json(
        success({
            user: userData,
            token
        }, "Login successful")
    )
}

module.exports = {
    login
}
