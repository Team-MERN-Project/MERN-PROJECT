
require("dotenv").config()

const express = require("express")
const cors = require("cors")
const helmet = require("helmet")

const app = express()

const authRoutes = require("./Routes/authRoutes")
const staffRoutes = require("./Routes/staffRoutes")

const errorMiddleware = require("./Middleware/errorMiddleware")
const { success, AppError } = require("./Utils/util")

// Check essential environment variables
if (!process.env.JWT_SECRET || !process.env.DB_APPDB) {
    throw new Error("Required environment variables are missing")
}

// Security middleware
app.use(helmet())

// CORS configuration
const allowedOrigins = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(",").map(url => url.trim())
    : ["http://localhost:5173"]

app.use(cors({
    origin: (origin, callback) => {

        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true)
        }

        callback(new AppError("Origin not allowed by CORS", 403))
    }
}))

// Parse JSON requests
app.use(express.json({ limit: "10kb" }))

// Public health check
app.get("/test", (req, res) => {
    res.status(200).json(success({
        server: "running"
    }, "Course Management API is working"))
})

// Routes
app.use("/auth", authRoutes)
app.use("/staff", staffRoutes)

// Unknown API route
app.use((req, res, next) => {
    next(new AppError("API route not found", 404))
})

// Central error handler - must be last
app.use(errorMiddleware)

// Start server
const PORT = process.env.PORT || 4444

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})
