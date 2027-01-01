
const express = require("express")
const router = express.Router()

const authenticate = require("../Middleware/authMiddleware")
const authorize = require("../Middleware/roleMiddleware")

const {
    addStaff,
    getAllStaff,
    getStaffById,
    updateStaff,
    deactivateStaff,
    activateStaff
} = require("../Controllers/staffController")

router.use(authenticate)
router.use(authorize("admin"))

router.post("/add", addStaff)

router.get("/all", getAllStaff)

router.get("/:staffId", getStaffById)

router.put("/update/:staffId", updateStaff)

router.delete("/deactivate/:staffId", deactivateStaff)

router.put("/activate/:staffId", activateStaff)

module.exports = router
