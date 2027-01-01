
const express = require("express")
const router = express.Router()

const { login } = require("../Controllers/authController")

const rateLimit = require("express-rate-limit")

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        status: "error",
        message: "Too many login attempts. Please try again later."
    }
})

router.post("/login", loginLimiter, login)

module.exports = router
